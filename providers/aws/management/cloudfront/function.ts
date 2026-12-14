import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import * as CloudFront from "@nomoss/aws-sdk/cloudfront/schemas";
import {
  AwsArn,
  AwsArnFromString,
  AwsServiceError,
} from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Boolean as Bool,
  Context,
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
import { Base64 } from "effect/encoding";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { AWSFunctionRequestSchema } from "../../generated/resources/cloudfront/function.js";
import { AwsResourceTags } from "../resourceTags.js";

const identity = Schema.Struct({ FunctionARN: AwsArn });
const revision = CloudFront.DeleteFunctionRequest.fields.IfMatch;
const stage = identity.mapFields(
  Struct.assign({
    FunctionConfig: Schema.toType(CloudFront.FunctionConfig),
    FunctionCode: CloudFront.CreateFunctionRequest.fields.FunctionCode,
    ETag: revision,
  }),
);
const observation = identity.mapFields(
  Struct.assign({
    Stage: Schema.optionalKey(CloudFront.FunctionStage),
    Development: Schema.optionalKey(stage),
    Live: Schema.optional(stage),
  }),
);
const absent = AwsServiceError.hasCode("NoSuchFunctionExists");
const wait = "2 minutes";

const sameVersion = (
  desired: Pick<
    CloudFront.UpdateFunctionRequest,
    "FunctionCode" | "FunctionConfig"
  >,
  actual: typeof stage.Type | undefined,
) =>
  actual !== undefined &&
  desired.FunctionCode === actual.FunctionCode &&
  desired.FunctionConfig.Comment === actual.FunctionConfig.Comment &&
  desired.FunctionConfig.Runtime === actual.FunctionConfig.Runtime &&
  Equal.equals(
    desired.FunctionConfig.KeyValueStoreAssociations?.Items ?? [],
    actual.FunctionConfig.KeyValueStoreAssociations?.Items ?? [],
  );

/**
 * A distribution can use the function ARN after CloudFront confirms the
 * declared code in LIVE. The same ARN stays attached when publication copies
 * a newer DEVELOPMENT version to LIVE.
 *
 * @see ../../../../refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (PublishFunction)
 */
export class CloudFrontFunctionPolicy extends Context.Service<CloudFrontFunctionPolicy>()(
  "@nomoss/aws-provider/management/cloudfront/function/CloudFrontFunctionPolicy",
  {
    make: Effect.gen(function* () {
      const cloudFront = yield* makeCloudFrontClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const stabilization = yield* ResourceStabilization;
      const tags = (yield* AwsResourceTags).forResource({
        declared: Schema.Array(CloudFront.Tag),
        observed: Schema.Array(CloudFront.Tag),
        key: ({ Key }) => Key,
      });

      const nameFromArn = Effect.fnUntraced(function* (arn: AwsArn) {
        const { resource } =
          yield* Schema.decodeUnknownEffect(AwsArnFromString)(arn);
        return yield* Schema.decodeUnknownEffect(
          CloudFront.DescribeFunctionRequest.fields.Name,
        )(/^function\/(.+)$/.exec(resource)?.[1]);
      });

      // DescribeFunction provides the current revision and configuration.
      // GetFunction provides the code for the same stage as raw bytes, while
      // the XML requests carry the code as base64 text.
      // See refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (DescribeFunction and GetFunction)
      // and refs/smithy/docs/source-2.0/aws/protocols/aws-restxml-protocol.rst (Shape serialization).
      const readStage = Effect.fnUntraced(
        function* (Name: string, Stage: CloudFront.FunctionStage) {
          const { FunctionSummary, ETag } = yield* cloudFront.describeFunction({
            Name,
            Stage,
          });
          const { FunctionCode } = yield* cloudFront.getFunction({
            Name,
            Stage,
          });
          const bytes = yield* Schema.decodeUnknownEffect(
            Schema.requiredKey(
              CloudFront.GetFunctionResult.fields.FunctionCode,
            ),
          )(FunctionCode);

          return yield* Schema.decodeUnknownEffect(stage)({
            ...FunctionSummary?.FunctionMetadata,
            FunctionConfig: FunctionSummary?.FunctionConfig,
            FunctionCode: Base64.encode(bytes),
            ETag,
          });
        },
        Effect.asSome,
        Effect.catchIf(absent, () =>
          Effect.succeed(Option.none<typeof stage.Type>()),
        ),
      );

      const verifyArn = (expected: AwsArn, actual: AwsArn) =>
        Effect.fail(
          new ResourceIdentityMismatch({
            property: "FunctionARN",
            expected,
            actual,
          }),
        ).pipe(Effect.when(Effect.succeed(expected !== actual)));

      const lookup = Effect.fnUntraced(function* ({
        FunctionARN,
      }: typeof identity.Type) {
        const Name = yield* nameFromArn(FunctionARN);
        const development = yield* readStage(Name, "DEVELOPMENT");

        return yield* development.pipe(
          Option.map(
            Effect.fnUntraced(function* (Development) {
              yield* verifyArn(FunctionARN, Development.FunctionARN);
              const live = yield* readStage(Name, "LIVE");
              yield* live.pipe(
                Option.map((entry) =>
                  verifyArn(FunctionARN, entry.FunctionARN),
                ),
                Effect.transposeOption,
              );

              const Stage = Option.match(live, {
                onNone: () => "DEVELOPMENT",
                onSome: () => "LIVE",
              });

              return yield* Schema.decodeUnknownEffect(observation)({
                FunctionARN,
                Development,
                Live: Option.getOrUndefined(live),
                Stage,
              });
            }),
          ),
          Effect.transposeOption,
        );
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup,
          projectOutputs: Struct.pick(["FunctionARN", "Stage"]),
        },
        wait,
      );

      const prepare = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* model.decodeProps(node, AWSFunctionRequestSchema);
        const Items = props.FunctionConfig.KeyValueStoreAssociations ?? [];
        const request = yield* Schema.decodeUnknownEffect(
          Schema.toType(CloudFront.CreateFunctionRequest),
        )({
          Name: props.Name,
          FunctionConfig: {
            ...props.FunctionConfig,
            KeyValueStoreAssociations: { Quantity: Items.length, Items },
          },
          FunctionCode: Base64.encode(
            new TextEncoder().encode(props.FunctionCode),
          ),
        });
        const ownedTags = yield* tags.prepare(props.Tags ?? []);

        return { request, ownedTags, publish: props.AutoPublish === true };
      });

      const readTags = (Resource: AwsArn) =>
        cloudFront
          .listTagsForResource({ Resource })
          .pipe(Effect.map(({ Tags }) => Tags.Items ?? []));
      const reconcile = Effect.fnUntraced(function* (
        FunctionARN: AwsArn,
        desired: Effect.Success<ReturnType<typeof prepare>>,
        previous?: Effect.Success<ReturnType<typeof prepare>>,
      ) {
        const found = yield* lookup({ FunctionARN }).pipe(
          Effect.flatMap(Effect.fromOption),
        );

        yield* Schema.decodeUnknownEffect(revision)(
          found.Development?.ETag,
        ).pipe(
          Effect.flatMap((IfMatch) =>
            cloudFront.updateFunction({ ...desired.request, IfMatch }),
          ),
          Effect.when(
            Effect.succeed(!sameVersion(desired.request, found.Development)),
          ),
        );

        // PublishFunction requires the current DEVELOPMENT ETag. A retry can
        // leave the desired code in DEVELOPMENT while LIVE has an older copy.
        // See refs/aws-api-models/models/cloudfront/service/2020-05-31/cloudfront-2020-05-31.json (PublishFunctionRequest.IfMatch).
        yield* readStage(desired.request.Name, "DEVELOPMENT").pipe(
          Effect.map(
            Option.filter((entry) => sameVersion(desired.request, entry)),
          ),
          stabilization.waitForPresence(wait),
          Effect.tap((entry) => verifyArn(FunctionARN, entry.FunctionARN)),
          Effect.flatMap(({ ETag: IfMatch }) =>
            cloudFront.publishFunction({ Name: desired.request.Name, IfMatch }),
          ),
          Effect.when(
            Effect.succeed(
              desired.publish && !sameVersion(desired.request, found.Live),
            ),
          ),
        );

        const changes = tags.reconcile(desired.ownedTags, previous?.ownedTags);

        yield* readTags(FunctionARN).pipe(
          changes.planWrites.incremental,
          Stream.runForEach((write) =>
            Match.value(write).pipe(
              Match.tagsExhaustive({
                UpsertTags: ({ tags: Items }) =>
                  cloudFront.tagResource({
                    Resource: FunctionARN,
                    Tags: { Items },
                  }),
                RemoveTags: ({ tags }) =>
                  cloudFront.untagResource({
                    Resource: FunctionARN,
                    TagKeys: { Items: Arr.map(tags, ({ Key }) => Key) },
                  }),
              }),
            ),
          ),
        );

        return (actual: typeof observation.Type) =>
          Effect.succeed(
            sameVersion(desired.request, actual.Development) &&
              (!desired.publish || sameVersion(desired.request, actual.Live)),
          ).pipe(
            Effect.flatMap(
              Bool.match({
                onTrue: () => changes.confirm(readTags(FunctionARN)),
                onFalse: () => Effect.succeed(false),
              }),
            ),
          );
      });

      const create = Effect.fnUntraced(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          cloudFront
            .createFunction({
              ...desired.request,
              Tags: { Items: Record.values(desired.ownedTags) },
            })
            .pipe(
              Effect.flatMap(({ FunctionSummary }) =>
                Schema.decodeUnknownEffect(observation)(
                  FunctionSummary?.FunctionMetadata,
                ),
              ),
            ),
          { checkpoint: observation },
        );
        const matches = yield* reconcile(observed.outputs.FunctionARN, desired);

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(({ outputs }) => matches(outputs)),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fnUntraced(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { desired, previous, saved } = yield* Effect.all({
          desired: prepare(node),
          previous: prepare(current),
          saved: model.decodeOutputs(current, identity),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );
        const matches = yield* reconcile(saved.FunctionARN, desired, previous);
        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filterEffect(({ outputs }) => matches(outputs)),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(
        ({ identity: { FunctionARN }, observed }) =>
          Effect.gen(function* () {
            const Name = yield* nameFromArn(FunctionARN);
            const IfMatch = yield* Schema.decodeUnknownEffect(revision)(
              observed.Development?.ETag,
            );

            yield* cloudFront.deleteFunction({ Name, IfMatch });
          }).pipe(Effect.catchIf(absent, () => Effect.void)),
      );

      return {
        execute: Effect.fn("ResourceLifecycle.execute")(
          ResourceLifecycle.commandAction,
          Effect.flatMap(
            ResourceLifecycle.commands({
              Create: create,
              Read: lifecycle.observe,
              Update: update,
              Destroy: destroy,
            }),
          ),
        ),
      };
    }),
  },
) {
  static readonly layer = Layer.effect(
    CloudFrontFunctionPolicy,
    CloudFrontFunctionPolicy.make,
  );
}
