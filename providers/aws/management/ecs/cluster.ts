import { makeECSClient } from "@nomoss/aws-sdk/ecs";
import {
  CapacityProviderStrategyItem,
  Cluster,
  ClusterConfiguration,
  ClusterServiceConnectDefaultsRequest,
  ClusterSetting,
  CreateClusterRequest,
  ExecuteCommandConfiguration,
  ExecuteCommandLogConfiguration,
  ManagedStorageConfiguration,
  Tag,
  UpdateClusterRequest,
} from "@nomoss/aws-sdk/ecs/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Equal,
  Layer,
  Match,
  Option,
  Order,
  Record,
  Schema,
  Stream,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSClusterRequestSchema } from "../../generated/resources/ecs/cluster.js";
import { makeAwsResourceName } from "../resourceName.js";
import { resourceRequest } from "../resourceRequest.js";
import { AwsResourceTags } from "../resourceTags.js";

const identity = Schema.Struct({
  Arn: AwsArn.pipe(Schema.brand("AwsEcsClusterArn")),
});
const tag = Tag.mapFields(
  Struct.assign({ key: Schema.requiredKey(Tag.fields.key) }),
);
const tagsSchema = Schema.Array(tag);
const clusterRequest = resourceRequest(
  CreateClusterRequest.mapFields(
    Struct.assign({
      tags: Schema.optionalKey(Schema.Array(resourceRequest(tag))),
      settings: Schema.optionalKey(
        Schema.Array(resourceRequest(ClusterSetting)),
      ),
      configuration: Schema.optionalKey(
        resourceRequest(
          ClusterConfiguration.mapFields(
            Struct.assign({
              executeCommandConfiguration: Schema.optionalKey(
                resourceRequest(
                  ExecuteCommandConfiguration.mapFields(
                    Struct.assign({
                      logConfiguration: Schema.optionalKey(
                        resourceRequest(ExecuteCommandLogConfiguration),
                      ),
                    }),
                  ),
                ),
              ),
              managedStorageConfiguration: Schema.optionalKey(
                resourceRequest(ManagedStorageConfiguration),
              ),
            }),
          ),
        ),
      ),
      defaultCapacityProviderStrategy: Schema.optionalKey(
        Schema.Array(resourceRequest(CapacityProviderStrategyItem)),
      ),
      serviceConnectDefaults: Schema.optionalKey(
        resourceRequest(ClusterServiceConnectDefaultsRequest),
      ),
    }),
  ),
  { settings: "ClusterSettings" },
);
const observation = identity.pipe(
  Schema.fieldsAssign({
    ClusterName: Schema.requiredKey(Cluster.fields.clusterName),
    cluster: Schema.optionalKey(Cluster),
    tags: Schema.optionalKey(tagsSchema),
  }),
);
const absent = AwsServiceError.hasCode("ClusterNotFoundException");
const releasable = (cluster: Cluster) => cluster.status !== "INACTIVE";
const decodeObservation = Schema.decodeUnknownEffect(observation);
const capacityNames = (values: ReadonlyArray<string> = []) =>
  Arr.sort(Arr.dedupe(values), Order.String);
const strategy = (values: ReadonlyArray<CapacityProviderStrategyItem> = []) =>
  Arr.sortWith(
    values.map(({ capacityProvider, base, weight }) => ({
      capacityProvider,
      base: base ?? 0,
      weight: weight ?? 0,
    })),
    ({ capacityProvider }) => capacityProvider,
    Order.String,
  );
const ownFieldsMatch = <Fields extends object>(
  desired: Fields,
  observed: Fields,
) => Equal.equals(desired, Struct.pick(observed, Record.keys(desired)));
const fieldsWithdrawn = <Fields extends object>(
  previous: Fields | undefined,
  next: Fields | undefined,
) =>
  previous !== undefined &&
  (next === undefined ||
    Record.keys(previous).some((key) => !Record.has(next, key)));

class EcsClusterSettingRemovalRequiresValue extends Data.TaggedError(
  "EcsClusterSettingRemovalRequiresValue",
)<{ readonly message: string }> {}

class EcsClusterCapacityUpdateFailed extends Data.TaggedError(
  "EcsClusterCapacityUpdateFailed",
)<{ readonly message: string }> {}

/**
 * Services can keep their cluster ARN while a stack changes the capacity
 * providers available for new tasks. ECS deletes the cluster only after its
 * workloads and registered container instances are gone.
 *
 * @see ../../../../refs/aws-api-models/models/ecs/service/2014-11-13/ecs-2014-11-13.json (PutClusterCapacityProviders and DeleteCluster)
 */
export class EcsClusterPolicy extends Context.Service<EcsClusterPolicy>()(
  "@nomoss/aws-provider/management/ecs/cluster/EcsClusterPolicy",
  {
    make: Effect.gen(function* () {
      const ecs = yield* makeECSClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const nameFor = yield* makeAwsResourceName;
      const tagsService = yield* AwsResourceTags;
      const tags = tagsService.forResource({
        declared: tagsSchema,
        observed: tagsSchema,
        key: ({ key }) => key,
        equivalent: (expected, observed) =>
          (expected.value ?? "") === (observed.value ?? ""),
      });
      const decode = (cluster: Cluster) =>
        decodeObservation({
          Arn: cluster.clusterArn,
          ClusterName: cluster.clusterName,
          cluster,
          tags: cluster.tags ?? [],
        });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ Arn }) =>
            ecs
              .describeClusters({
                clusters: [Arn],
                include: ["ATTACHMENTS", "CONFIGURATIONS", "SETTINGS", "TAGS"],
              })
              .pipe(
                Effect.flatMap(({ clusters, failures }) =>
                  Arr.findFirst(clusters ?? [], releasable).pipe(
                    Option.map(decode),
                    Effect.transposeOption,
                    Effect.filterOrFail(
                      (found) =>
                        Option.isSome(found) ||
                        (failures ?? []).every(
                          ({ reason }) => reason === "MISSING",
                        ),
                      () =>
                        new EcsClusterCapacityUpdateFailed({
                          message: `ECS could not describe cluster ${Arn}.`,
                        }),
                    ),
                  ),
                ),
                Effect.catchIf(absent, () => Effect.succeedNone),
              ),
          projectOutputs: ({ Arn, ClusterName }) => ({ Arn, ClusterName }),
          ownership: {
            matches: (saved, actual) => saved.Arn === actual.Arn,
            onMismatch: ({ Arn }) =>
              new ResourceIdentityMismatch({
                property: "Arn",
                expected: Arn,
                actual: null,
              }),
          },
          confirmationFailure: ({ cluster }) =>
            Option.liftPredicate(
              cluster,
              (seen) => seen?.attachmentsStatus === "UPDATE_FAILED",
            ).pipe(
              Option.map(
                () =>
                  new EcsClusterCapacityUpdateFailed({
                    message: "ECS rejected the capacity provider update.",
                  }),
              ),
            ),
        },
        "10 minutes",
      );

      const decodeProps = Effect.fnUntraced(function* (node: ResourceNode) {
        const props = yield* model.decodeProps(node, AWSClusterRequestSchema);
        return yield* Schema.decodeUnknownEffect(clusterRequest)(props);
      });
      const prepare = Effect.fn("EcsClusterPolicy.prepare")(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const next = yield* decodeProps(node);
        const previous = yield* Option.map(update, ({ current }) =>
          decodeProps(current),
        ).pipe(Effect.transposeOption);
        const prior = Option.getOrUndefined(previous);
        const clusterName = yield* Option.match(
          Option.fromUndefinedOr(next.clusterName),
          {
            onNone: () => nameFor(node),
            onSome: Effect.succeed,
          },
        );
        const ownedTags = yield* tags.prepare(next.tags ?? []);
        const priorTags = yield* tags.prepare(prior?.tags ?? []);
        const settingsWithdrawn = (prior?.settings ?? []).some(
          ({ name }) =>
            !next.settings?.some((setting) => setting.name === name),
        );
        const previousConfiguration = prior?.configuration;
        const configuration = next.configuration;
        const previousExec = previousConfiguration?.executeCommandConfiguration;
        const nextExec = configuration?.executeCommandConfiguration;
        const configurationWithdrawn =
          fieldsWithdrawn(previousConfiguration, configuration) ||
          fieldsWithdrawn(previousExec, nextExec) ||
          fieldsWithdrawn(
            previousExec?.logConfiguration,
            nextExec?.logConfiguration,
          ) ||
          fieldsWithdrawn(
            previousConfiguration?.managedStorageConfiguration,
            configuration?.managedStorageConfiguration,
          );
        yield* new EcsClusterSettingRemovalRequiresValue({
          message:
            "Specify replacement cluster settings or configuration before removing values previously managed by this stack.",
        }).pipe(
          Effect.when(
            Effect.succeed(settingsWithdrawn || configurationWithdrawn),
          ),
        );

        return {
          request: Struct.assign(next, {
            clusterName,
            tags: Record.values(ownedTags),
          }),
          serviceConnectDefaults:
            next.serviceConnectDefaults ??
            Option.getOrUndefined(
              Option.map(
                Option.fromUndefinedOr(prior?.serviceConnectDefaults),
                () => ({ namespace: "" }),
              ),
            ),
          managesProviders:
            next.capacityProviders !== undefined ||
            prior?.capacityProviders !== undefined,
          managesStrategy:
            next.defaultCapacityProviderStrategy !== undefined ||
            prior?.defaultCapacityProviderStrategy !== undefined,
          tags: tags.reconcile(ownedTags, priorTags),
        };
      });
      const capacityMatches = (
        desired: Effect.Success<ReturnType<typeof prepare>>,
        seen: Cluster,
      ) =>
        (!desired.managesProviders ||
          Equal.equals(
            capacityNames(desired.request.capacityProviders),
            capacityNames(seen.capacityProviders),
          )) &&
        (!desired.managesStrategy ||
          Equal.equals(
            strategy(desired.request.defaultCapacityProviderStrategy),
            strategy(seen.defaultCapacityProviderStrategy),
          ));
      const configurationMatches = (
        desired: Effect.Success<ReturnType<typeof prepare>>,
        seen: Cluster,
      ) => {
        const configuration = desired.request.configuration;
        const namespace = desired.serviceConnectDefaults?.namespace;

        return (
          (desired.request.settings ?? []).every((setting) =>
            seen.settings?.some((actual) => Equal.equals(setting, actual)),
          ) &&
          (configuration === undefined ||
            ownFieldsMatch(configuration, seen.configuration ?? {})) &&
          (namespace === undefined ||
            namespace === (seen.serviceConnectDefaults?.namespace ?? ""))
        );
      };

      return lifecycle.direct({
        checkpoint: observation,
        prepare,
        create: ({ request }) =>
          ecs.createCluster(request).pipe(
            Effect.flatMap(({ cluster }) => Effect.fromNullishOr(cluster)),
            Effect.flatMap(decode),
          ),
        matches: (desired, { cluster, tags }) =>
          cluster?.status === "ACTIVE" &&
          cluster.attachmentsStatus !== "UPDATE_IN_PROGRESS" &&
          capacityMatches(desired, cluster) &&
          configurationMatches(desired, cluster) &&
          desired.tags.matches(tags ?? []),
        update: Effect.fnUntraced(function* (desired, saved) {
          const cluster = yield* Effect.fromNullishOr(saved.cluster);
          const settingsChanged = !configurationMatches(desired, cluster);
          const capacityChanged = !capacityMatches(desired, cluster);
          const { settings, configuration } = desired.request;
          const { serviceConnectDefaults } = desired;
          const configurationRequest = Record.filter(
            {
              cluster: saved.Arn,
              settings,
              configuration,
              serviceConnectDefaults,
            },
            (value) => value !== undefined,
          );

          yield* Schema.decodeUnknownEffect(UpdateClusterRequest)(
            configurationRequest,
          ).pipe(
            Effect.flatMap(ecs.updateCluster),
            Effect.when(Effect.succeed(settingsChanged)),
          );
          yield* ecs
            .putClusterCapacityProviders({
              cluster: saved.Arn,
              capacityProviders: Option.fromUndefinedOr(
                desired.request.capacityProviders,
              ).pipe(
                Option.getOrElse(() =>
                  Match.value(desired.managesProviders).pipe(
                    Match.when(true, () => []),
                    Match.orElse(() => cluster.capacityProviders ?? []),
                  ),
                ),
              ),
              defaultCapacityProviderStrategy: Option.fromUndefinedOr(
                desired.request.defaultCapacityProviderStrategy,
              ).pipe(
                Option.getOrElse(() =>
                  Match.value(desired.managesStrategy).pipe(
                    Match.when(true, () => []),
                    Match.orElse(
                      () => cluster.defaultCapacityProviderStrategy ?? [],
                    ),
                  ),
                ),
              ),
            })
            .pipe(Effect.when(Effect.succeed(capacityChanged)));

          yield* Effect.succeed(saved.tags ?? []).pipe(
            desired.tags.planWrites.incremental,
            Stream.runForEach((write) =>
              Match.value(write).pipe(
                Match.tagsExhaustive({
                  RemoveTags: ({ tags }) =>
                    ecs.untagResource({
                      resourceArn: saved.Arn,
                      tagKeys: Arr.map(tags, ({ key }) => key),
                    }),
                  UpsertTags: ({ tags }) =>
                    ecs.tagResource({ resourceArn: saved.Arn, tags }),
                }),
              ),
            ),
          );
        }),
        destroy: ({ Arn }) =>
          ecs
            .deleteCluster({ cluster: Arn })
            .pipe(Effect.catchIf(absent, () => Effect.void)),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(EcsClusterPolicy, EcsClusterPolicy.make);
}
