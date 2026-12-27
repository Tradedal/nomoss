import { makeRDSClient } from "@nomoss/aws-sdk/rds";
import * as Api from "@nomoss/aws-sdk/rds/schemas";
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
  Record,
  Schema,
  String as Str,
  Stream,
  Struct,
} from "effect";
import type { ResourceRemoval } from "nomoss/core/resource/lifecycle";
import {
  ResourceIdentityMismatch,
  ResourceModel,
  type ResourceNode,
} from "nomoss/core/resource/model";
import { ResourceUpdateRejected } from "nomoss/core/resource/resourceCommandPolicy";
import { planResourceEntries } from "nomoss/core/resource/resourceEntries";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import {
  type AWSDBProxyTargetGroupRequest,
  AWSDBProxyTargetGroupRequestSchema,
} from "../../generated/resources/rds/dbproxytargetgroup.js";
import { containsSettings } from "../resourceRequest.js";

const identity = Schema.Struct({ TargetGroupArn: AwsArn });

const observation = identity.pipe(
  Schema.fieldsAssign({
    group: Schema.optionalKey(Schema.toType(Api.DBProxyTargetGroup)),
    targets: Schema.optionalKey(Schema.Array(Schema.toType(Api.DBProxyTarget))),
  }),
);

const missing = AwsServiceError.hasCode(
  "DBProxyNotFoundFault",
  "DBProxyTargetGroupNotFoundFault",
);

const timeout = "20 minutes";

class TargetGroupConflict extends Data.TaggedError("TargetGroupConflict")<{
  readonly message: string;
}> {}

const names = (values: readonly string[] = []) =>
  Record.fromIterableBy(values, (value) => Str.toLowerCase(value));

const membership = (
  desired: readonly string[] = [],
  previous: readonly string[] = [],
) =>
  planResourceEntries(
    names(desired),
    names(previous),
    (name) => Str.toLowerCase(name),
    () => true,
  );

/**
 * The registrations function treats a cluster's member instances as
 * part of its single registration. RDS can include both the tracked
 * cluster and its database instances in DescribeDBProxyTargets.
 *
 * @see ../../../../refs/aws-api-models/models/rds/service/2014-10-31/rds-2014-10-31.json (DBProxyTarget.TrackedClusterId and RdsResourceId)
 */
const registrations = (targets: readonly Api.DBProxyTarget[] = []) => ({
  DBInstanceIdentifiers: Arr.flatMapNullishOr(
    targets.filter(
      (target) => target.Type === "RDS_INSTANCE" && !target.TrackedClusterId,
    ),
    (target) => target.RdsResourceId,
  ),
  DBClusterIdentifiers: Arr.flatMapNullishOr(targets, (target) =>
    Match.value(target.Type).pipe(
      Match.when(
        "TRACKED_CLUSTER",
        () => target.TrackedClusterId || target.RdsResourceId,
      ),
      Match.orElse(() => target.TrackedClusterId || undefined),
    ),
  ),
});

const matchesPool = (
  expected: Api.ConnectionPoolConfiguration,
  group?: Api.DBProxyTargetGroup,
) => {
  const { SessionPinningFilters, ...settings } = expected;
  const actual = group?.ConnectionPoolConfig;

  return (
    containsSettings(settings, { InitQuery: "", ...actual }) &&
    (SessionPinningFilters === undefined ||
      Equal.equals(SessionPinningFilters, actual?.SessionPinningFilters ?? []))
  );
};

/**
 * The RdsDbProxyTargetGroupPolicy service records the ARN of the default
 * group RDS creates with its proxy. A retry can then finish the declared
 * changes. Teardown withdraws the stack's registrations and settings while
 * RDS keeps the group for the lifetime of the proxy.
 *
 * @see ../../../../refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-rds-dbproxytargetgroup.json (primaryIdentifier and handlers)
 * @see ../../../../src/core/resource/resourceLifecycle.ts (create and remove)
 */
export class RdsDbProxyTargetGroupPolicy extends Context.Service<RdsDbProxyTargetGroupPolicy>()(
  "@nomoss/aws-provider/management/rds/dbProxyTargetGroup/RdsDbProxyTargetGroupPolicy",
  {
    make: Effect.gen(function* () {
      const rds = yield* makeRDSClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const stabilization = yield* ResourceStabilization;

      const declaration = (node: ResourceNode) =>
        model.decodeProps(node, AWSDBProxyTargetGroupRequestSchema);

      /**
       * The lookup operation checks the proxy and group names before
       * the shared lifecycle compares the ARN. All pages of registrations
       * count toward confirmation of a withdrawal.
       *
       * @see ../../../../refs/aws-api-models/models/rds/service/2014-10-31/rds-2014-10-31.json (DescribeDBProxyTargetGroups and DescribeDBProxyTargets)
       * @see ../../../../refs/effect/packages/effect/src/Stream.ts (flattenIterable and runCollect)
       */
      const lookup = Effect.fnUntraced(
        function* (props: AWSDBProxyTargetGroupRequest) {
          const key = yield* Schema.decodeEffect(
            Schema.toType(Api.DescribeDBProxyTargetGroupsRequest),
          )(props);

          const group = yield* rds.describeDBProxyTargetGroupsPages(key).pipe(
            Stream.map((page) => page.TargetGroups ?? []),
            Stream.flattenIterable,
            Stream.runHead,
          );

          return yield* group.pipe(
            Option.map(
              Effect.fnUntraced(function* (group) {
                const expected =
                  group.DBProxyName?.toLowerCase() ===
                    props.DBProxyName.toLowerCase() &&
                  group.TargetGroupName === props.TargetGroupName &&
                  group.IsDefault === true;

                yield* Effect.fail(
                  new TargetGroupConflict({
                    message: "RDS returned a different proxy or target group.",
                  }),
                ).pipe(Effect.when(Effect.succeed(!expected)));

                const targets = yield* rds
                  .describeDBProxyTargetsPages(key)
                  .pipe(
                    Stream.map((page) => page.Targets ?? []),
                    Stream.flattenIterable,
                    Stream.runCollect,
                    Effect.catchIf(
                      AwsServiceError.hasCode("DBProxyTargetNotFoundFault"),
                      () => Effect.succeed([]),
                    ),
                  );

                return yield* Schema.decodeUnknownEffect(observation)({
                  ...group,
                  group,
                  targets,
                });
              }),
            ),
            Effect.transposeOption,
          );
        },
        Effect.catchIf(missing, () => Effect.succeedNone),
      );

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: (_, node) => declaration(node).pipe(Effect.flatMap(lookup)),
          ownership: {
            matches: Schema.toEquivalence(identity),
            onMismatch: ({ TargetGroupArn }) =>
              new ResourceIdentityMismatch({
                property: "TargetGroupArn",
                expected: TargetGroupArn,
                actual: null,
              }),
          },
          projectOutputs: ({ TargetGroupArn }) => ({ TargetGroupArn }),
        },
        timeout,
      );

      /**
       * The prepare operation resets only fields that the stack withdrew.
       * RDS defaults the idle limit to half the maximum. SQL Server uses
       * a smaller default maximum than the other engines.
       *
       * @see ../../../../refs/aws-api-models/models/rds/service/2014-10-31/rds-2014-10-31.json (ConnectionPoolConfiguration)
       * @see ../../../../refs/effect/packages/effect/src/Struct.ts (pick)
       */
      const prepare = Effect.fnUntraced(function* (
        props: AWSDBProxyTargetGroupRequest,
        previous: readonly AWSDBProxyTargetGroupRequest[] = [],
      ) {
        const key = Struct.pick(props, ["DBProxyName", "TargetGroupName"]);

        const pool = props.ConnectionPoolConfigurationInfo ?? {};

        yield* Effect.fail(
          new TargetGroupConflict({
            message:
              "Specify MaxConnectionsPercent with MaxIdleConnectionsPercent.",
          }),
        ).pipe(
          Effect.when(
            Effect.succeed(
              pool.MaxIdleConnectionsPercent !== undefined &&
                pool.MaxConnectionsPercent === undefined,
            ),
          ),
        );

        const owned = Arr.flatMap(previous, (request) =>
          Struct.keys(request.ConnectionPoolConfigurationInfo ?? {}),
        );

        const defaultMaximum = yield* Schema.decodeEffect(
          Schema.toType(Api.DescribeDBProxiesRequest),
        )(key).pipe(
          Effect.flatMap(rds.describeDBProxies),
          Effect.flatMap(({ DBProxies }) =>
            Effect.fromNullishOr(
              DBProxies?.find(
                (proxy) =>
                  proxy.DBProxyName?.toLowerCase() ===
                  props.DBProxyName.toLowerCase(),
              )?.EngineFamily,
            ),
          ),
          Effect.map((engine) =>
            Match.value(engine).pipe(
              Match.when("SQLSERVER", () => 10),
              Match.orElse(() => 100),
            ),
          ),
          Effect.when(
            Effect.succeed(
              owned.includes("MaxConnectionsPercent") &&
                pool.MaxConnectionsPercent === undefined,
            ),
          ),
        );

        const maximum =
          pool.MaxConnectionsPercent ??
          Option.getOrElse(defaultMaximum, () => 100);

        const defaults = Struct.pick(
          {
            MaxConnectionsPercent: maximum,
            MaxIdleConnectionsPercent: Math.floor(maximum / 2),
            ConnectionBorrowTimeout: 120,
            InitQuery: "",
            SessionPinningFilters: [],
          },
          owned,
        );

        const settings = yield* Schema.decodeEffect(
          Schema.toType(Api.ModifyDBProxyTargetGroupRequest),
        )(
          Struct.assign(key, {
            ConnectionPoolConfig: Struct.assign(defaults, pool),
          }),
        );

        const instances = membership(
          props.DBInstanceIdentifiers,
          Arr.flatMap(
            previous,
            (request) => request.DBInstanceIdentifiers ?? [],
          ),
        );
        const clusters = membership(
          props.DBClusterIdentifiers,
          Arr.flatMap(
            previous,
            (request) => request.DBClusterIdentifiers ?? [],
          ),
        );

        const changes = ({ targets }: typeof observation.Type) => {
          const live = registrations(targets);

          const instance = Option.getOrUndefined(
            instances.changes(live.DBInstanceIdentifiers),
          );
          const cluster = Option.getOrUndefined(
            clusters.changes(live.DBClusterIdentifiers),
          );

          const members = (action: "changed" | "removed") =>
            Record.filter(
              {
                DBInstanceIdentifiers: instance?.[action] ?? [],
                DBClusterIdentifiers: cluster?.[action] ?? [],
              },
              Arr.isReadonlyArrayNonEmpty,
            );

          return { add: members("changed"), remove: members("removed") };
        };

        const matches = (seen: typeof observation.Type) => {
          const { add, remove } = changes(seen);

          return (
            Record.isEmptyReadonlyRecord(add) &&
            Record.isEmptyReadonlyRecord(remove) &&
            matchesPool(settings.ConnectionPoolConfig ?? {}, seen.group)
          );
        };

        return { key, settings, changes, matches };
      });

      /**
       * The configure operation releases a withdrawn database before it
       * registers its replacement. RDS currently accepts one database
       * per group. An interrupted update can resume from the live members.
       *
       * @see ../../../../refs/aws-api-models/models/rds/service/2014-10-31/rds-2014-10-31.json (DBProxyTargetGroup, DeregisterDBProxyTargets and RegisterDBProxyTargets)
       */
      const configure = Effect.fnUntraced(function* (
        { key, settings, changes }: Effect.Success<ReturnType<typeof prepare>>,
        seen: typeof observation.Type,
        current?: ResourceNode,
      ) {
        const { add, remove } = changes(seen);

        yield* rds
          .modifyDBProxyTargetGroup(settings)
          .pipe(
            Effect.when(
              Effect.succeed(
                !matchesPool(settings.ConnectionPoolConfig ?? {}, seen.group),
              ),
            ),
          );

        yield* Schema.decodeEffect(
          Schema.toType(Api.DeregisterDBProxyTargetsRequest),
        )({ ...key, ...remove }).pipe(
          Effect.flatMap(rds.deregisterDBProxyTargets),
          Effect.catchIf(
            AwsServiceError.hasCode("DBProxyTargetNotFoundFault"),
            () => Effect.void,
          ),
          Effect.when(Effect.succeed(!Record.isEmptyReadonlyRecord(remove))),
        );

        yield* Option.fromUndefinedOr(current).pipe(
          Option.filter(
            () =>
              !Record.isEmptyReadonlyRecord(remove) &&
              !Record.isEmptyReadonlyRecord(add),
          ),
          Option.map((node) =>
            lifecycle
              .readForUpdate(node)
              .pipe(
                stabilization.waitFor(
                  (live) => Record.isEmptyReadonlyRecord(changes(live).remove),
                  timeout,
                ),
              ),
          ),
          Effect.transposeOption,
        );

        yield* Schema.decodeEffect(
          Schema.toType(Api.RegisterDBProxyTargetsRequest),
        )({ ...key, ...add }).pipe(
          Effect.flatMap(rds.registerDBProxyTargets),
          Effect.when(Effect.succeed(!Record.isEmptyReadonlyRecord(add))),
        );
      });

      const create = Effect.fn("RdsDbProxyTargetGroup.create")(function* ({
        node,
      }: {
        readonly node: ResourceNode;
      }) {
        const props = yield* declaration(node);
        const desired = yield* prepare(props);

        const registering =
          Arr.isReadonlyArrayNonEmpty(props.DBInstanceIdentifiers ?? []) ||
          Arr.isReadonlyArrayNonEmpty(props.DBClusterIdentifiers ?? []);

        const { observed, afterConfiguration } = yield* lifecycle.create(
          node,
          lookup(props).pipe(
            stabilization.waitForPresence<typeof observation.Type>(timeout),
            Effect.filterOrFail(
              ({ targets }) =>
                !registering || Arr.isReadonlyArrayEmpty(targets ?? []),
              () =>
                new TargetGroupConflict({
                  message: "The proxy already has a registered target.",
                }),
            ),
          ),
          {
            checkpoint: observation,
            definitiveRejection: (error) =>
              error instanceof TargetGroupConflict,
          },
        );

        yield* configure(desired, observed.outputs);

        return yield* afterConfiguration.pipe(
          Stream.filter(
            ({ outputs }) =>
              outputs.group?.Status === "available" && desired.matches(outputs),
          ),
          lifecycle.confirmCreated,
        );
      });

      const update = Effect.fn("RdsDbProxyTargetGroup.update")(function* ({
        node,
        current,
      }: ResourceUpdate) {
        const desired = yield* Effect.all({
          props: declaration(node),
          previous: declaration(current),
        }).pipe(
          Effect.flatMap(({ props, previous }) => prepare(props, [previous])),
          Effect.mapError((cause) => new ResourceUpdateRejected({ cause })),
        );

        const observed = yield* lifecycle.readForUpdate(current);

        yield* configure(desired, observed, current);

        const changes = yield* lifecycle.observeUpdate(node, current.outputs);

        return yield* changes.pipe(
          Stream.filter(
            ({ outputs }) =>
              outputs.group?.Status === "available" && desired.matches(outputs),
          ),
          lifecycle.confirmUpdate,
        );
      });

      /**
       * The destroy operation also withdraws registrations from an
       * unfinished update. RDS keeps the group, so confirmation checks
       * the owned changes against a fresh read of the same ARN.
       *
       * @see ../../../../src/core/resource/resourceLifecycle.ts (remove and isRetired)
       */
      const destroy = Effect.fn("RdsDbProxyTargetGroup.destroy")(function* (
        removal: ResourceRemoval,
      ) {
        const saved = yield* declaration(removal.node);

        const pending = yield* Option.fromUndefinedOr(
          removal.pendingUpdate,
        ).pipe(Option.map(declaration), Effect.transposeOption);

        return yield* prepare(
          Struct.pick(saved, ["DBProxyName", "TargetGroupName"]),
          Arr.prepend(Option.toArray(pending), saved),
        ).pipe(
          Effect.flatMap((retired) =>
            lifecycle.remove(
              ({ observed }) => configure(retired, observed),
              retired.matches,
            )(removal),
          ),
          Effect.catchIf(missing, (cause) =>
            lifecycle.remove(() => Effect.fail(cause))(removal),
          ),
        );
      });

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
    RdsDbProxyTargetGroupPolicy,
    RdsDbProxyTargetGroupPolicy.make,
  );
}
