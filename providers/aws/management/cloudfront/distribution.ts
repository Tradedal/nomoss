import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import * as CloudFront from "@nomoss/aws-sdk/cloudfront/schemas";
import {
  AwsAccountId,
  AwsArn,
  AwsServiceError,
} from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import { Digest } from "effect/crypto";
import type { ResourceCommand } from "nomoss/core/resource/lifecycle";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
  resourceInstanceKey,
} from "nomoss/core/resource/model";
import {
  ResourceCommandCreation,
  ResourceCommandStackName,
  ResourceUpdateRejected,
} from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { AwsEnvironment } from "../../awsEnvironment.js";
import { AWSDistributionRequestSchema } from "../../generated/resources/cloudfront/distribution.js";
import { AwsResourceTags } from "../resourceTags.js";
import {
  distributionConfiguration,
  distributionConfigurationMatches,
} from "./distributionConfiguration.js";

const id = Schema.NonEmptyString.pipe(
  Schema.brand("AwsCloudFrontDistributionId"),
);
const identity = Schema.Struct({ Id: id });
const outputs = identity.mapFields(
  Struct.assign({ DomainName: Schema.NonEmptyString }),
);
const version = Schema.NonEmptyString.pipe(
  Schema.brand("AwsCloudFrontDistributionETag"),
);
const observation = outputs.mapFields(
  Struct.assign({
    ARN: Schema.optionalKey(AwsArn),
    ETag: Schema.optionalKey(version),
    Status: Schema.optionalKey(Schema.NonEmptyString),
    DistributionConfig: Schema.optionalKey(
      Schema.toType(CloudFront.DistributionConfig),
    ),
  }),
);
const adoption = Schema.Struct({ account: AwsAccountId, id });
const decodeAdoption = Schema.decodeUnknownEffect(adoption);
const decodeOutputs = Schema.decodeUnknownEffect(outputs);
const decodeObservation = Schema.decodeUnknownEffect(observation);
const decodeSaved = Schema.decodeUnknownOption(identity);
const missing = AwsServiceError.hasCode("NoSuchDistribution");
const seed = Schema.fromJsonString(
  Schema.Tuple([Schema.String, Schema.String]),
);

class DistributionRejected extends Data.TaggedError("DistributionRejected")<{
  readonly message: string;
}> {}

/**
 * A distribution becomes available to dependents after CloudFront reports
 * Deployed. Its ID and hostname remain valid across configuration changes.
 * Removal disables the distribution, waits for that change to deploy, then
 * uses the disabled version's ETag to delete it.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (GetDistribution, UpdateDistribution and DeleteDistribution)
 */
export class CloudFrontDistributionPolicy extends Context.Service<CloudFrontDistributionPolicy>()(
  "@nomoss/aws-provider/management/cloudfront/distribution/CloudFrontDistributionPolicy",
  {
    make: Effect.gen(function* () {
      const cloudFront = yield* makeCloudFrontClient;
      const environment = yield* AwsEnvironment;
      const aws = yield* Effect.cached(environment.resolve());
      const model = yield* ResourceModel;
      const resourceLifecycle = yield* ResourceLifecycle;
      const stabilization = yield* ResourceStabilization;
      const digest = yield* Digest.Digest;
      const tags = (yield* AwsResourceTags).forResource({
        declared: Schema.Array(CloudFront.Tag),
        observed: Schema.Array(CloudFront.Tag),
        key: ({ Key }) => Key,
      });

      const arnFor = (Id: typeof id.Type) =>
        aws.pipe(
          Effect.flatMap((current) =>
            environment.formatArn(current, {
              service: "cloudfront",
              region: "",
              resource: `distribution/${Id}`,
            }),
          ),
        );
      const lookup = ({ Id }: typeof identity.Type) =>
        cloudFront.getDistribution({ Id }).pipe(
          Effect.flatMap(({ Distribution, ETag }) =>
            decodeObservation({ ...Distribution, ETag }),
          ),
          Effect.asSome,
          Effect.catchIf(missing, () => Effect.succeedNone),
        );
      const lifecycle = resourceLifecycle.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["Id", "DomainName"]),
          ownership: {
            matches: (saved, actual) => saved.Id === actual.Id,
            onMismatch: ({ Id }) =>
              new ResourceIdentityMismatch({
                property: "Id",
                expected: Id,
                actual: null,
              }),
          },
        },
        "20 minutes",
      );

      const prepare = Effect.fn("CloudFrontDistribution.prepare")(function* (
        node: ResourceNode,
        callerReference: string,
      ) {
        const props = yield* model.decodeProps(
          node,
          AWSDistributionRequestSchema,
        );
        const configuration = yield* distributionConfiguration(
          props.DistributionConfig,
          callerReference,
        );
        const ownedTags = yield* tags.prepare(props.Tags ?? []);

        return { configuration, ownedTags };
      });
      const readTags = (Resource: AwsArn) =>
        cloudFront
          .listTagsForResource({ Resource })
          .pipe(Effect.map(({ Tags }) => Tags.Items ?? []));
      const matches = (
        expected: CloudFront.DistributionConfig,
        actual: typeof observation.Type,
      ) =>
        actual.Status === "Deployed" &&
        actual.DistributionConfig !== undefined &&
        distributionConfigurationMatches(expected, actual.DistributionConfig);

      const create = Effect.fn("CloudFrontDistribution.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const stack = yield* ResourceCommandStackName.pipe(
          Effect.flatMap(Effect.fromOption),
        );
        const encoded = yield* Schema.encodeEffect(seed)([
          stack,
          resourceInstanceKey(node),
        ]);
        const callerReference = yield* digest.digestHex(
          Digest.sha256,
          new TextEncoder().encode(encoded),
        );
        const desired = yield* prepare(node, callerReference);

        const { observed } = yield* lifecycle.create(
          node,
          cloudFront
            .createDistributionWithTags({
              DistributionConfigWithTags: {
                DistributionConfig: desired.configuration,
                Tags: { Items: Record.values(desired.ownedTags) },
              },
            })
            .pipe(
              Effect.flatMap(({ Distribution }) => decodeOutputs(Distribution)),
            ),
          {
            checkpoint: observation,
            matches: (_, actual) => matches(desired.configuration, actual),
          },
        );

        return lifecycle.created(observed);
      });

      const adopt = Effect.fn("CloudFrontDistribution.adopt")(function* ({
        node,
        identity: selected,
      }: Extract<ResourceCommand, { _tag: "Adopt" }>) {
        const { account, id: Id } = yield* decodeAdoption(selected);
        const active = yield* aws;
        const expectedArn = yield* arnFor(Id);
        const found = yield* lookup({ Id }).pipe(
          Effect.flatMap(Effect.fromOption),
        );
        const config = yield* Schema.decodeUnknownEffect(
          Schema.toType(CloudFront.DistributionConfig),
        )(found.DistributionConfig);
        const desired = yield* prepare(node, config.CallerReference);
        const sameTags = yield* tags
          .reconcile(desired.ownedTags)
          .confirm(readTags(expectedArn));
        const identifiesDistribution =
          account === active.account &&
          found.Id === Id &&
          found.ARN === expectedArn;
        const matchesDeclaration =
          matches(desired.configuration, found) && sameTags;

        yield* Effect.fail(
          new DistributionRejected({
            message: `Distribution ${Id} does not match the adoption account, deployed configuration, or declared tags.`,
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(!identifiesDistribution || !matchesDeclaration),
          ),
        );
        const creation = yield* ResourceCommandCreation.pipe(
          Effect.flatMap(Effect.fromOption),
        );
        const owner = yield* creation.findOwner(
          (candidate) =>
            candidate.schema.provider === "aws" &&
            candidate.schema.service === "cloudfront" &&
            candidate.schema.resource === "distribution" &&
            Option.exists(
              decodeSaved(candidate.outputs),
              (other) => other.Id === Id,
            ),
        );

        yield* Effect.fail(
          new DistributionRejected({
            message: `Distribution ${Id} already has a Nomoss owner.`,
          }),
        ).pipe(Effect.when(Effect.succeed(Option.isSome(owner))));

        const adopted = yield* model.withOutputs(
          node,
          Struct.pick(found, ["Id", "DomainName"]),
        );

        return lifecycle.created({ node: adopted });
      });

      const update = Effect.fn("CloudFrontDistribution.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const live = yield* lifecycle.readForUpdate(current);
        const { Id } = live;
        const snapshot = yield* Schema.decodeUnknownEffect(
          Schema.toType(CloudFront.DistributionConfig),
        )(live.DistributionConfig);
        const { desired, previous, IfMatch } = yield* Effect.all({
          desired: prepare(node, snapshot.CallerReference),
          previous: prepare(current, snapshot.CallerReference),
          IfMatch: Schema.decodeUnknownEffect(version)(live.ETag),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const Resource = yield* arnFor(Id);
        // UpdateDistribution replaces the entire configuration. Keep fields
        // returned by CloudFront that the stack never declared, including the
        // values AWS supplied when it created the distribution.
        // See refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (UpdateDistribution).
        const retained = Record.filter<string, Schema.Json>(
          snapshot,
          (_, field) =>
            !Record.has<string, Schema.Json>(previous.configuration, field) ||
            Record.has<string, Schema.Json>(desired.configuration, field),
        );
        const DistributionConfig = yield* Schema.decodeEffect(
          Schema.toType(CloudFront.DistributionConfig),
        )({
          // UpdateDistribution requires an empty DefaultRootObject to clear
          // a filename the stack previously managed. A retained or newly
          // declared filename overrides this default. See
          // refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (DistributionConfig.DefaultRootObject).
          DefaultRootObject: "",
          ...retained,
          ...desired.configuration,
        });

        yield* cloudFront
          .updateDistribution({
            Id,
            IfMatch,
            DistributionConfig,
          })
          .pipe(
            Effect.when(
              Effect.succeed(
                !Equal.equals(previous.configuration, desired.configuration) ||
                  !distributionConfigurationMatches(
                    desired.configuration,
                    snapshot,
                  ),
              ),
            ),
          );

        const changes = tags.reconcile(desired.ownedTags, previous.ownedTags);

        yield* readTags(Resource).pipe(
          changes.planWrites.incremental,
          Stream.runForEach((write) =>
            Match.value(write).pipe(
              Match.tagsExhaustive({
                UpsertTags: ({ tags: Items }) =>
                  cloudFront.tagResource({ Resource, Tags: { Items } }),
                RemoveTags: ({ tags }) =>
                  cloudFront.untagResource({
                    Resource,
                    TagKeys: { Items: Arr.map(tags, ({ Key }) => Key) },
                  }),
              }),
            ),
          ),
        );

        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filter(({ outputs }) =>
            matches(desired.configuration, outputs),
          ),
          Stream.filterEffect(() => changes.confirm(readTags(Resource))),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(({ identity: target, observed }) =>
        Effect.gen(function* () {
          const { Id } = target;
          const DistributionConfig = yield* Schema.decodeUnknownEffect(
            Schema.toType(CloudFront.DistributionConfig),
          )(observed.DistributionConfig);
          const currentVersion = yield* Schema.decodeUnknownEffect(version)(
            observed.ETag,
          );

          yield* cloudFront
            .updateDistribution({
              Id,
              IfMatch: currentVersion,
              DistributionConfig: { ...DistributionConfig, Enabled: false },
            })
            .pipe(Effect.when(Effect.succeed(DistributionConfig.Enabled)));
          const disabled = yield* lookup(target).pipe(
            Effect.map((seen) =>
              Option.filter(
                seen,
                (entry: typeof observation.Type) =>
                  entry.Status === "Deployed" &&
                  entry.DistributionConfig?.Enabled === false,
              ),
            ),
            stabilization.waitForPresence("20 minutes"),
          );
          const IfMatch = yield* Schema.decodeUnknownEffect(version)(
            disabled.ETag,
          );

          yield* cloudFront.deleteDistribution({ Id, IfMatch });
        }).pipe(Effect.catchIf(missing, () => Effect.void)),
      );

      const execute = Effect.fn("ResourceLifecycle.execute")(
        ResourceLifecycle.commandAction,
        Effect.flatMap(
          ResourceLifecycle.commands({
            Create: create,
            Read: lifecycle.observe,
            Update: update,
            Destroy: destroy,
          }),
        ),
      );

      return {
        execute: (command: ResourceCommand) =>
          Match.value(command).pipe(
            Match.tag("Adopt", adopt),
            Match.orElse(execute),
          ),
      };
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudFrontDistributionPolicy,
    CloudFrontDistributionPolicy.make,
  );
}
