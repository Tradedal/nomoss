import { makeRDSClient } from "@nomoss/aws-sdk/rds";
import * as Api from "@nomoss/aws-sdk/rds/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  String as Str,
  Stream,
} from "effect";
import { ResourceModel, type ResourceNode } from "nomoss/core/resource/model";
import {
  ResourceLifecycle,
  type ResourceUpdate,
} from "nomoss/core/resource/resourceLifecycle";
import { AWSDBClusterParameterGroupRequestSchema } from "../../generated/resources/rds/dbclusterparametergroup.js";
import { AWSDBParameterGroupRequestSchema } from "../../generated/resources/rds/dbparametergroup.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import { rdsResourceTags, rdsTags } from "./resourceTags.js";

const nameSchema = Schema.NonEmptyString.pipe(
  Schema.brand("AwsRdsParameterGroupName"),
);
const missing = AwsServiceError.hasCode(
  "DBParameterGroupNotFound",
  "DBParameterGroupNotFoundFault",
);
const database = Schema.Struct({ DBParameterGroupName: nameSchema });
const cluster = Schema.Struct({ DBClusterParameterGroupName: nameSchema });
const attributes = {
  arn: Schema.optionalKey(AwsArn),
  parameters: Schema.optionalKey(Schema.Array(Schema.toType(Api.Parameter))),
  tags: Schema.optionalKey(Schema.toType(rdsTags)),
};
const observation = Schema.Union([
  database.pipe(Schema.fieldsAssign(attributes)),
  cluster.pipe(Schema.fieldsAssign(attributes)),
]);
const groupName = (group: typeof database.Type | typeof cluster.Type) =>
  Match.value(group).pipe(
    Match.when(Schema.is(database), (db) => db.DBParameterGroupName),
    Match.orElse((db) => db.DBClusterParameterGroupName),
  );
const encodeJson = Schema.encodeEffect(Schema.fromJsonString(Schema.Json));

class UnknownRdsParameter extends Data.TaggedError("UnknownRdsParameter")<{
  readonly parameter: string;
}> {}

const groupSettings = Api.CreateDBParameterGroupMessage.mapFields(
  ({ DBParameterGroupName: _, ...fields }) => ({
    ...fields,
    Tags: Schema.toType(fields.Tags),
  }),
).pipe(Schema.encodeKeys({ DBParameterGroupFamily: "Family" }));

const instanceOperations = Effect.fnUntraced(function* () {
  const rds = yield* makeRDSClient;
  const model = yield* ResourceModel;

  return {
    identity: database,
    outputs: (name: typeof nameSchema.Type) => ({ DBParameterGroupName: name }),
    props: (node: ResourceNode) =>
      model.decodeProps(node, AWSDBParameterGroupRequestSchema).pipe(
        Effect.map(({ DBParameterGroupName, ...props }) => ({
          ...props,
          name: DBParameterGroupName,
        })),
      ),
    describe: (DBParameterGroupName: string) =>
      rds.describeDBParameterGroups({ DBParameterGroupName }).pipe(
        Effect.map(({ DBParameterGroups }) =>
          Arr.head(DBParameterGroups ?? []).pipe(
            Option.map((group) => ({
              name: group.DBParameterGroupName,
              arn: group.DBParameterGroupArn,
            })),
          ),
        ),
      ),
    pages: (DBParameterGroupName: string) =>
      rds.describeDBParametersPages({ DBParameterGroupName }),
    modify: (
      DBParameterGroupName: string,
      Parameters: ReadonlyArray<Api.Parameter>,
    ) =>
      rds
        .modifyDBParameterGroup({ DBParameterGroupName, Parameters })
        .pipe(Effect.asVoid),
    reset: (
      DBParameterGroupName: string,
      Parameters: ReadonlyArray<Api.Parameter>,
    ) =>
      rds
        .resetDBParameterGroup({ DBParameterGroupName, Parameters })
        .pipe(Effect.asVoid),
    remove: (DBParameterGroupName: string) =>
      rds.deleteDBParameterGroup({ DBParameterGroupName }),
    create: (name: string, settings: typeof groupSettings.Type) =>
      rds
        .createDBParameterGroup({ ...settings, DBParameterGroupName: name })
        .pipe(
          Effect.flatMap(({ DBParameterGroup }) =>
            Schema.decodeUnknownEffect(database)(DBParameterGroup),
          ),
        ),
  };
});

const clusterOperations = Effect.fnUntraced(function* () {
  const rds = yield* makeRDSClient;
  const model = yield* ResourceModel;

  return {
    identity: cluster,
    outputs: (name: typeof nameSchema.Type) => ({
      DBClusterParameterGroupName: name,
    }),
    props: (node: ResourceNode) =>
      model.decodeProps(node, AWSDBClusterParameterGroupRequestSchema).pipe(
        Effect.map(({ DBClusterParameterGroupName, ...props }) => ({
          ...props,
          name: DBClusterParameterGroupName,
        })),
      ),
    describe: (DBClusterParameterGroupName: string) =>
      rds
        .describeDBClusterParameterGroups({ DBClusterParameterGroupName })
        .pipe(
          Effect.map(({ DBClusterParameterGroups }) =>
            Arr.head(DBClusterParameterGroups ?? []).pipe(
              Option.map((group) => ({
                name: group.DBClusterParameterGroupName,
                arn: group.DBClusterParameterGroupArn,
              })),
            ),
          ),
        ),
    pages: (DBClusterParameterGroupName: string) =>
      rds.describeDBClusterParametersPages({ DBClusterParameterGroupName }),
    modify: (
      DBClusterParameterGroupName: string,
      Parameters: ReadonlyArray<Api.Parameter>,
    ) =>
      rds
        .modifyDBClusterParameterGroup({
          DBClusterParameterGroupName,
          Parameters,
        })
        .pipe(Effect.asVoid),
    reset: (
      DBClusterParameterGroupName: string,
      Parameters: ReadonlyArray<Api.Parameter>,
    ) =>
      rds
        .resetDBClusterParameterGroup({
          DBClusterParameterGroupName,
          Parameters,
        })
        .pipe(Effect.asVoid),
    remove: (DBClusterParameterGroupName: string) =>
      rds.deleteDBClusterParameterGroup({ DBClusterParameterGroupName }),
    create: (name: string, settings: typeof groupSettings.Type) =>
      rds
        .createDBClusterParameterGroup({
          ...settings,
          DBClusterParameterGroupName: name,
        })
        .pipe(
          Effect.flatMap(({ DBClusterParameterGroup }) =>
            Schema.decodeUnknownEffect(cluster)(DBClusterParameterGroup),
          ),
        ),
  };
});

const parameterGroup = Effect.fnUntraced(function* (
  definition: typeof instanceOperations | typeof clusterOperations,
) {
  const operations = yield* definition();
  const identity: Schema.Schema<typeof operations.identity.Type> =
    operations.identity;
  const resources = yield* ResourceLifecycle;
  const generate = yield* makeAwsResourceName;
  const tags = yield* rdsResourceTags;

  const observe = Effect.fnUntraced(function* (group: {
    name: string | undefined;
    arn: string | undefined;
  }) {
    const name = yield* Schema.decodeUnknownEffect(nameSchema)(group.name);
    const arn = yield* Schema.decodeUnknownEffect(AwsArn)(group.arn);

    const currentTags = yield* tags.read(arn);

    const parameters = yield* operations.pages(name).pipe(
      Stream.flatMap(({ Parameters }) => Stream.fromIterable(Parameters ?? [])),
      Stream.runCollect,
    );

    const outputs = operations.outputs(name);

    return yield* Schema.decodeEffect(observation)({
      ...outputs,
      arn,
      parameters,
      tags: currentTags,
    });
  });

  const lifecycle = resources.forResource(
    {
      identity,
      lookup: (identity) =>
        operations.describe(groupName(identity)).pipe(
          Effect.catchIf(missing, () => Effect.succeedNone),
          Effect.flatMap((group) =>
            group.pipe(Option.map(observe), Effect.transposeOption),
          ),
        ),
      projectOutputs: (group) => operations.outputs(groupName(group)),
    },
    "10 minutes",
  );

  const prepare = Effect.fnUntraced(function* (
    node: ResourceNode,
    update: Option.Option<ResourceUpdate>,
  ) {
    const props = yield* operations.props(node);

    const supplied = yield* resolveAwsResourceName(generate, node, props.name);
    const name = yield* Schema.decodeEffect(nameSchema)(
      Str.toLowerCase(supplied),
    );

    const prior = yield* update.pipe(
      Option.map(({ current }) => operations.props(current)),
      Effect.transposeOption,
    );
    const previous = Option.getOrUndefined(prior);

    const change = yield* tags.reconcile(props.Tags, previous?.Tags);

    const desired = yield* Effect.forEach(
      Record.toEntries(props.Parameters ?? {}),
      Effect.fnUntraced(function* ([ParameterName, value]) {
        const ParameterValue = yield* Match.value(value).pipe(
          Match.when(Match.string, (text) => Effect.succeed(text)),
          Match.orElse(encodeJson),
        );

        return { ParameterName, ParameterValue };
      }),
    );

    const removed = Record.keys(previous?.Parameters ?? {}).filter(
      (key) => !Record.has(props.Parameters ?? {}, key),
    );

    const settings = yield* Schema.decodeEffect(groupSettings)(props);

    return { desired, removed, change, name, settings };
  });

  const pending = (
    { desired, removed }: Effect.Success<ReturnType<typeof prepare>>,
    { parameters }: typeof observation.Type,
  ) => {
    const find = (name: string) =>
      parameters?.find((parameter) => parameter.ParameterName === name);

    const writes = desired.filter(
      ({ ParameterName, ParameterValue }) =>
        find(ParameterName)?.ParameterValue !== ParameterValue,
    );

    const resets = removed
      .filter((name) => find(name)?.Source === "user")
      .map((ParameterName) => ({ ParameterName }));

    return { find, writes, resets };
  };

  /**
   * The configure operation sends at most 20 changes per call. Dynamic
   * parameters on SQL Server require immediate application. Static changes
   * take effect when the database restarts.
   *
   * @see ../../../../refs/aws-api-models/models/rds/service/2014-10-31/rds-2014-10-31.json (ModifyDBParameterGroupMessage.Parameters and ResetDBParameterGroupMessage.Parameters)
   * @see ../../../../refs/effect/packages/effect/src/Array.ts (chunksOf)
   */
  const configure = Effect.fnUntraced(function* (
    desired: Effect.Success<ReturnType<typeof prepare>>,
    observed: typeof observation.Type,
  ) {
    const name = groupName(observed);
    const arn = yield* Effect.fromNullishOr(observed.arn);

    const { find, writes, resets } = pending(desired, observed);

    const withMethod = Effect.fnUntraced(function* (parameter: {
      ParameterName: string;
      ParameterValue?: string;
    }) {
      const current = yield* Effect.fromOption(
        Option.fromUndefinedOr(find(parameter.ParameterName)),
        () => new UnknownRdsParameter({ parameter: parameter.ParameterName }),
      );

      const ApplyMethod = Match.value(current.ApplyType).pipe(
        Match.when("dynamic", () => Api.ApplyMethod.make("immediate")),
        Match.orElse(() => Api.ApplyMethod.make("pending-reboot")),
      );

      return { ...parameter, ApplyMethod };
    });

    const modifications = yield* Effect.forEach(writes, withMethod);
    const withdrawals = yield* Effect.forEach(resets, withMethod);

    yield* Effect.forEach(
      Arr.chunksOf(modifications, 20),
      (batch) => operations.modify(name, batch),
      { discard: true },
    );

    yield* Effect.forEach(
      Arr.chunksOf(withdrawals, 20),
      (batch) => operations.reset(name, batch),
      { discard: true },
    );

    yield* desired.change.apply(arn, observed.tags);
  });

  return lifecycle.direct({
    checkpoint: identity,
    prepare,
    create: ({ name, settings }) => operations.create(name, settings),
    configureAfterCreate: configure,
    update: configure,
    matches: (desired, observed) => {
      const { writes, resets } = pending(desired, observed);

      return (
        writes.length === 0 &&
        resets.length === 0 &&
        desired.change.matches(observed.tags ?? [])
      );
    },
    destroy: (identity) =>
      operations
        .remove(groupName(identity))
        .pipe(Effect.catchIf(missing, () => Effect.void)),
  });
});

/**
 * The RdsDbParameterGroupPolicy service keeps the instance parameter
 * group name when a stack changes settings. It resets a removed override
 * only while RDS reports a user value for that parameter.
 *
 * @see ../../../../refs/aws-api-models/models/rds/service/2014-10-31/rds-2014-10-31.json (DescribeDBParameters and ResetDBParameterGroup)
 */
export class RdsDbParameterGroupPolicy extends Context.Service<RdsDbParameterGroupPolicy>()(
  "@nomoss/aws-provider/management/rds/parameterGroup/RdsDbParameterGroupPolicy",
  { make: parameterGroup(instanceOperations) },
) {
  static readonly layer = Layer.effect(
    RdsDbParameterGroupPolicy,
    RdsDbParameterGroupPolicy.make,
  );
}

/**
 * The RdsDbClusterParameterGroupPolicy service keeps the cluster parameter
 * group name when a stack changes settings. It resets a removed override
 * only while RDS reports a user value for that parameter.
 *
 * @see ../../../../refs/aws-api-models/models/rds/service/2014-10-31/rds-2014-10-31.json (DescribeDBClusterParameters and ResetDBClusterParameterGroup)
 */
export class RdsDbClusterParameterGroupPolicy extends Context.Service<RdsDbClusterParameterGroupPolicy>()(
  "@nomoss/aws-provider/management/rds/parameterGroup/RdsDbClusterParameterGroupPolicy",
  { make: parameterGroup(clusterOperations) },
) {
  static readonly layer = Layer.effect(
    RdsDbClusterParameterGroupPolicy,
    RdsDbClusterParameterGroupPolicy.make,
  );
}
