import { makeECRClient } from "@nomoss/aws-sdk/ecr";
import {
  CreateRepositoryRequest,
  Repository,
  Tag,
} from "@nomoss/aws-sdk/ecr/schemas";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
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
  String as Str,
  Stream,
  Struct,
} from "effect";
import { Digest } from "effect/crypto";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
  resourceGeneration,
} from "nomoss/core/resource/model";
import {
  ResourceCommandStackName,
  ResourceUpdateRejected,
} from "nomoss/core/resource/resourceCommandPolicy";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AwsEnvironment } from "../../awsEnvironment.js";
import {
  type AWSRepositoryRequest,
  AWSRepositoryRequestSchema,
} from "../../generated/resources/ecr/repository.js";
import { AwsResourceTags } from "../resourceTags.js";
import { repositoryIdentity, repositoryOutputs } from "./repositoryIdentity.js";

const missing = AwsServiceError.hasCode("RepositoryNotFoundException");
const missingAccess = AwsServiceError.hasCode(
  "RepositoryPolicyNotFoundException",
);
const missingLifecycle = AwsServiceError.hasCode(
  "LifecyclePolicyNotFoundException",
);
const document = Schema.fromJsonString(Schema.JsonObject);
const parse = Schema.decodeEffect(document);
const encode = Schema.encodeEffect(document);
const seed = Schema.fromJsonString(
  Schema.Tuple([Schema.String, Schema.String, Schema.Int]),
);

const observation = repositoryIdentity.mapFields(
  Struct.assign({ current: Schema.optionalKey(Repository) }),
);

const observe = Effect.fnUntraced(function* (current: Repository | undefined) {
  const identity = yield* repositoryOutputs(current);

  return yield* Schema.decodeUnknownEffect(observation)(
    Struct.assign(identity, { current }),
  );
});

/**
 * The imageSettings helper restores ECR defaults only for settings that the
 * preceding declaration managed. An adopted repository can keep its existing
 * scanning and tag settings while the stack changes its access policy.
 *
 * @see ../../../../refs/aws-api-models/models/ecr/service/2015-09-21/ecr-2015-09-21.json (CreateRepositoryRequest and PutImageTagMutability)
 */
const imageSettings = (
  props: AWSRepositoryRequest,
  previous: AWSRepositoryRequest,
) => {
  const filters = props.ImageTagMutabilityExclusionFilters?.map((entry) => ({
    filterType: entry.ImageTagMutabilityExclusionFilterType,
    filter: entry.ImageTagMutabilityExclusionFilterValue,
  }));

  const manageTags =
    props.ImageTagMutability !== undefined ||
    previous.ImageTagMutability !== undefined ||
    filters !== undefined ||
    previous.ImageTagMutabilityExclusionFilters !== undefined;

  const imageTagMutability = props.ImageTagMutability ?? "MUTABLE";
  const mutability = Bool.match(manageTags, {
    onTrue: () =>
      Option.match(Option.fromUndefinedOr(filters), {
        onNone: () => ({ imageTagMutability }),
        onSome: (imageTagMutabilityExclusionFilters) => ({
          imageTagMutability,
          imageTagMutabilityExclusionFilters,
        }),
      }),
    onFalse: () => undefined,
  });

  const scanning = Bool.match(
    props.ImageScanningConfiguration !== undefined ||
      previous.ImageScanningConfiguration !== undefined,
    {
      onTrue: () => ({
        scanOnPush: props.ImageScanningConfiguration?.ScanOnPush ?? false,
      }),
      onFalse: () => undefined,
    },
  );

  const tagsMatch = (current: Repository) =>
    !mutability ||
    (current.imageTagMutability === mutability.imageTagMutability &&
      Equal.equals(
        current.imageTagMutabilityExclusionFilters ?? [],
        filters ?? [],
      ));

  const scanMatches = (current: Repository) =>
    !scanning ||
    (current.imageScanningConfiguration?.scanOnPush ?? false) ===
      scanning.scanOnPush;

  return { mutability, filters, scanning, tagsMatch, scanMatches };
};

/**
 * The EcrRepositoryPolicy service manages a private repository by its full
 * name and checks the returned ARN before changing it. ECR rejects removal
 * of a nonempty repository until the stack explicitly sets EmptyOnDelete.
 *
 * @see ../../../../refs/aws-api-models/models/ecr/service/2015-09-21/ecr-2015-09-21.json (DescribeRepositories and DeleteRepository)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (create and remove)
 */
export class EcrRepositoryPolicy extends Context.Service<EcrRepositoryPolicy>()(
  "@nomoss/aws-provider/management/ecr/repository/EcrRepositoryPolicy",
  {
    make: Effect.gen(function* () {
      const ecr = yield* makeECRClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const digest = yield* Digest.Digest;
      const environment = yield* AwsEnvironment;
      const resolve = yield* Effect.cached(environment.resolve());

      const tags = (yield* AwsResourceTags).forResource({
        declared: Schema.Array(Tag),
        observed: Schema.Array(Tag),
        key: ({ Key }) => Key,
      });

      const lifecycle = resources.forResource(
        {
          identity: repositoryIdentity,
          lookup: ({ RepositoryName }) =>
            ecr
              .describeRepositories({ repositoryNames: [RepositoryName] })
              .pipe(
                Effect.flatMap(({ repositories }) =>
                  observe(repositories?.[0]),
                ),
                Effect.asSome,
                Effect.catchIf(missing, () => Effect.succeedNone),
              ),
          projectOutputs: (seen) =>
            Struct.pick(seen, ["Arn", "RepositoryName", "RepositoryUri"]),
          ownership: {
            matches: (saved, seen) =>
              saved.Arn === seen.Arn &&
              saved.RepositoryName === seen.RepositoryName,
            onMismatch: ({ Arn }) =>
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: Arn,
                actual: null,
              }),
          },
        },
        "2 minutes",
      );

      const propsOf = (node: ResourceNode) =>
        model.decodeProps(node, AWSRepositoryRequestSchema);

      const generatedName = Effect.fn("EcrRepositoryPolicy.generatedName")(
        function* (node: ResourceNode) {
          const stack = yield* ResourceCommandStackName.pipe(
            Effect.flatMap(Effect.fromOption),
          );
          const input = yield* Schema.encodeEffect(seed)([
            stack,
            node.key.logicalId,
            resourceGeneration(node),
          ]);
          const hash = yield* digest.digestHex(
            Digest.sha256,
            new TextEncoder().encode(input),
          );

          return `nomoss-${Str.takeLeft(48)(hash)}`;
        },
      );

      // The prepare operation validates both policy documents before any write.
      // A lifecycle policy can select a registry explicitly. It must address the
      // same account as the repository owned by the stack.
      const prepare = Effect.fn("EcrRepositoryPolicy.prepare")(function* (
        node: ResourceNode,
      ) {
        const props = yield* propsOf(node);
        const registry = props.LifecyclePolicy?.RegistryId;
        const { account } = yield* resolve;

        yield* Effect.fail(
          new ResourceIdentityMismatch({
            property: "RegistryId",
            expected: account,
            actual: registry ?? null,
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(registry !== undefined && registry !== account),
          ),
        );

        const access = yield* Match.value(props.RepositoryPolicyText).pipe(
          Match.when(Match.string, parse),
          Match.orElse((value) => Effect.succeed(value)),
        );
        const lifecyclePolicy = yield* Option.fromUndefinedOr(
          props.LifecyclePolicy?.LifecyclePolicyText,
        ).pipe(
          Option.map(parse),
          Effect.transposeOption,
          Effect.map(Option.getOrUndefined),
        );
        const owned = yield* tags.prepare(props.Tags ?? []);

        return { props, access, lifecyclePolicy, owned };
      });

      // ECR stores access and expiration rules separately. Only remove a
      // document when the previous declaration supplied it. The confirmation
      // read compares JSON values because ECR can reformat the text.
      // See ../../../../refs/aws-api-models/models/ecr/service/2015-09-21/ecr-2015-09-21.json (GetRepositoryPolicy and GetLifecyclePolicy).
      const configure = Effect.fn("EcrRepositoryPolicy.configure")(function* (
        saved: typeof observation.Type,
        desired: Effect.Success<ReturnType<typeof prepare>>,
        previous?: Effect.Success<ReturnType<typeof prepare>>,
      ) {
        const repositoryName = saved.RepositoryName;
        const resourceArn = saved.Arn;
        const settings = imageSettings(desired.props, previous?.props ?? {});
        const current = saved.current ?? {};

        yield* Option.fromUndefinedOr(settings.mutability).pipe(
          Option.filter(() => !settings.tagsMatch(current)),
          Option.map((mutability) =>
            ecr.putImageTagMutability(
              Struct.assign({ repositoryName }, mutability),
            ),
          ),
          Effect.transposeOption,
        );

        yield* Option.fromUndefinedOr(settings.scanning).pipe(
          Option.filter(() => !settings.scanMatches(current)),
          Option.map((imageScanningConfiguration) =>
            ecr.putImageScanningConfiguration({
              repositoryName,
              imageScanningConfiguration,
            }),
          ),
          Effect.transposeOption,
        );

        const readAccess = Effect.fnUntraced(function* () {
          return yield* ecr.getRepositoryPolicy({ repositoryName }).pipe(
            Effect.flatMap(({ policyText }) =>
              Schema.decodeUnknownEffect(document)(policyText),
            ),
            Effect.catchIf(missingAccess, () => Effect.undefined),
          );
        });
        const readLifecycle = Effect.fnUntraced(function* () {
          return yield* ecr.getLifecyclePolicy({ repositoryName }).pipe(
            Effect.flatMap(({ lifecyclePolicyText }) =>
              Schema.decodeUnknownEffect(document)(lifecyclePolicyText),
            ),
            Effect.catchIf(missingLifecycle, () => Effect.undefined),
          );
        });

        const accessManaged =
          desired.access !== undefined || previous?.access !== undefined;
        const lifecycleManaged =
          desired.lifecyclePolicy !== undefined ||
          previous?.lifecyclePolicy !== undefined;

        yield* Option.match(Option.fromUndefinedOr(desired.access), {
          onSome: (value) =>
            encode(value).pipe(
              Effect.flatMap((policyText) =>
                ecr.setRepositoryPolicy({ repositoryName, policyText }),
              ),
              Effect.asVoid,
            ),
          onNone: () =>
            ecr.deleteRepositoryPolicy({ repositoryName }).pipe(
              Effect.catchIf(missingAccess, () => Effect.void),
              Effect.asVoid,
            ),
        }).pipe(
          Effect.when(
            Effect.succeed(
              accessManaged &&
                !Equal.equals(yield* readAccess(), desired.access),
            ),
          ),
        );

        yield* Option.match(Option.fromUndefinedOr(desired.lifecyclePolicy), {
          onSome: (value) =>
            encode(value).pipe(
              Effect.flatMap((lifecyclePolicyText) =>
                ecr.putLifecyclePolicy({
                  repositoryName,
                  lifecyclePolicyText,
                }),
              ),
              Effect.asVoid,
            ),
          onNone: () =>
            ecr.deleteLifecyclePolicy({ repositoryName }).pipe(
              Effect.catchIf(missingLifecycle, () => Effect.void),
              Effect.asVoid,
            ),
        }).pipe(
          Effect.when(
            Effect.succeed(
              lifecycleManaged &&
                !Equal.equals(yield* readLifecycle(), desired.lifecyclePolicy),
            ),
          ),
        );

        // The tag reconciliation service limits removals to keys previously
        // managed by this declaration. External tags survive an update.
        const changes = tags.reconcile(desired.owned, previous?.owned);
        const list = Effect.fnUntraced(function* () {
          const { tags } = yield* ecr.listTagsForResource({ resourceArn });
          return tags ?? [];
        });

        yield* list().pipe(
          changes.planWrites.incremental,
          Stream.runForEach((change) =>
            Match.value(change).pipe(
              Match.tagsExhaustive({
                RemoveTags: ({ tags }) =>
                  ecr.untagResource({
                    resourceArn,
                    tagKeys: Arr.map(tags, ({ Key }) => Key),
                  }),
                UpsertTags: ({ tags }) =>
                  ecr.tagResource({ resourceArn, tags }),
              }),
            ),
          ),
        );

        return Effect.fnUntraced(function* ({
          outputs,
        }: {
          readonly outputs: typeof observation.Type;
        }) {
          const found = outputs.current ?? {};

          return (
            settings.tagsMatch(found) &&
            settings.scanMatches(found) &&
            (!accessManaged ||
              Equal.equals(yield* readAccess(), desired.access)) &&
            (!lifecycleManaged ||
              Equal.equals(yield* readLifecycle(), desired.lifecyclePolicy)) &&
            (yield* changes.confirm(list()))
          );
        });
      });

      const create = Effect.fn("EcrRepositoryPolicy.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const desired = yield* prepare(node);
        const { props } = desired;
        const repositoryName = yield* Option.match(
          Option.fromUndefinedOr(props.RepositoryName),
          {
            onSome: Effect.succeed,
            onNone: () => generatedName(node),
          },
        );
        const encryption = props.EncryptionConfiguration;
        const settings = imageSettings(props, {});

        const request = yield* Schema.decodeUnknownEffect(
          CreateRepositoryRequest,
        )(
          Record.filter(
            {
              repositoryName,
              tags: Record.values(desired.owned),
              imageTagMutability: settings.mutability?.imageTagMutability,
              imageTagMutabilityExclusionFilters: settings.filters,
              imageScanningConfiguration: settings.scanning,
              encryptionConfiguration:
                encryption &&
                Record.filter(
                  {
                    encryptionType: encryption.EncryptionType,
                    kmsKey: encryption.KmsKey,
                  },
                  (value) => value !== undefined,
                ),
            },
            (value) => value !== undefined,
          ),
        );

        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          ecr
            .createRepository(request)
            .pipe(Effect.flatMap(({ repository }) => observe(repository))),
          {
            checkpoint: observation,
            definitiveRejection: AwsServiceError.hasCode(
              "RepositoryAlreadyExistsException",
              "InvalidParameterException",
            ),
          },
        );

        const confirmed = yield* configure(observed.outputs, desired);

        return yield* afterConfiguration.pipe(
          Stream.filterEffect(confirmed),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("EcrRepositoryPolicy.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const { saved, desired, previous } = yield* Effect.all({
          saved: lifecycle.readForUpdate(current),
          desired: prepare(node),
          previous: prepare(current),
        }).pipe(
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const confirmed = yield* configure(saved, desired, previous);
        const observations = yield* lifecycle.observeUpdate(
          node,
          current.outputs,
        );

        return yield* observations.pipe(
          Stream.filterEffect(confirmed),
          lifecycle.confirmUpdate,
        );
      });

      const destroy = lifecycle.remove(
        Effect.fnUntraced(function* ({ identity, node }) {
          const props = yield* propsOf(node);

          yield* ecr
            .deleteRepository({
              repositoryName: identity.RepositoryName,
              force: props.EmptyOnDelete === true,
            })
            .pipe(Effect.catchIf(missing, () => Effect.void));
        }),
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

      return { execute };
    }),
  },
) {
  static readonly layer = Layer.effect(
    EcrRepositoryPolicy,
    EcrRepositoryPolicy.make,
  );
}
