import { makeRDSClient } from "@nomoss/aws-sdk/rds";
import {
  CreateDBClusterMessage,
  DBCluster,
  ModifyDBClusterMessage,
  RestoreDBClusterFromSnapshotMessage,
  RestoreDBClusterToPointInTimeMessage,
} from "@nomoss/aws-sdk/rds/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Effect,
  flow,
  Layer,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
  String as Str,
  Struct,
} from "effect";
import {
  ResourceIdentityMismatch,
  ResourceModel,
} from "nomoss/core/resource/model";
import { ResourceLifecycle } from "nomoss/core/resource/resourceLifecycle";
import {
  AWSDBClusterOutputsSchema,
  type AWSDBClusterRequest,
  AWSDBClusterRequestSchema,
} from "../../generated/resources/rds/dbcluster.js";
import {
  makeAwsResourceName,
  resolveAwsResourceName,
} from "../resourceName.js";
import {
  databaseChanges,
  databaseTags,
  defined,
  makeDatabaseTags,
} from "./database.js";

const identity = Schema.Struct({
  DBClusterIdentifier: CreateDBClusterMessage.fields.DBClusterIdentifier,
  DBClusterResourceId: Schema.requiredKey(DBCluster.fields.DbClusterResourceId),
  DBClusterArn: AwsArn.pipe(Schema.brand("AwsRdsClusterArn")),
});

const observation = AWSDBClusterOutputsSchema.pipe(
  Schema.fieldsAssign({
    ...identity.fields,
    Status: DBCluster.fields.Status,
    TagList: Schema.optionalKey(databaseTags),
    DeleteAutomatedBackups:
      AWSDBClusterRequestSchema.fields.DeleteAutomatedBackups,
  }),
);

const visible = Struct.keys(AWSDBClusterOutputsSchema.fields);
const missing = AwsServiceError.hasCode(
  "DBClusterNotFoundFault",
  "DBClusterNotFound",
);

const observe = (cluster: DBCluster, props: AWSDBClusterRequest) =>
  Schema.decodeUnknownEffect(observation)(
    defined({
      ...cluster,
      DBClusterResourceId: cluster.DbClusterResourceId,
      DeleteAutomatedBackups: props.DeleteAutomatedBackups,
      Endpoint: Record.filter(
        { Address: cluster.Endpoint, Port: cluster.Port?.toString() },
        Predicate.isNotUndefined,
      ),
      ReadEndpoint: Record.filter(
        { Address: cluster.ReaderEndpoint },
        Predicate.isNotUndefined,
      ),
    }),
  );

const settings = ({
  MasterUserSecret,
  Tags,
  DeleteAutomatedBackups,
  DBClusterIdentifier,
  EnableCloudwatchLogsExports,
  ...props
}: AWSDBClusterRequest) =>
  Struct.renameKeys(
    defined({
      ...props,
      MasterUserSecretKmsKeyId: MasterUserSecret?.KmsKeyId,
    }),
    {
      PerformanceInsightsEnabled: "EnablePerformanceInsights",
      PerformanceInsightsKmsKeyId: "PerformanceInsightsKMSKeyId",
    },
  );

/**
 * RDS assigns a new resource ID when a cluster name is reused. The saved
 * ID protects the replacement and gives each final snapshot a distinct name.
 *
 * @see ../../../../refs/aws-api-models/models/rds/service/2014-10-31/rds-2014-10-31.json (DescribeDBClusters and DeleteDBCluster)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (toType and decodeUnknownEffect)
 */
export class RdsDbClusterPolicy extends Context.Service<RdsDbClusterPolicy>()(
  "@nomoss/aws-provider/management/rds/dbCluster/RdsDbClusterPolicy",
  {
    make: Effect.gen(function* () {
      const sdk = yield* makeRDSClient;
      const model = yield* ResourceModel;
      const resources = yield* ResourceLifecycle;
      const generate = yield* makeAwsResourceName;
      const prepareTags = yield* makeDatabaseTags();

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ DBClusterIdentifier }, node) =>
            Effect.gen(function* () {
              const props = yield* model.decodeProps(
                node,
                AWSDBClusterRequestSchema,
              );

              const { DBClusters } = yield* sdk.describeDBClusters({
                DBClusterIdentifier,
              });

              return yield* Option.fromUndefinedOr(DBClusters?.[0]).pipe(
                Option.map((cluster) => observe(cluster, props)),
                Effect.transposeOption,
              );
            }).pipe(Effect.catchIf(missing, () => Effect.succeedNone)),

          projectOutputs: (found) => Struct.pick(found, visible),

          ownership: {
            matches: (saved, live) =>
              saved.DBClusterResourceId === live.DBClusterResourceId,
            onMismatch: ({ DBClusterResourceId }) =>
              new ResourceIdentityMismatch({
                property: "DBClusterResourceId",
                expected: DBClusterResourceId,
                actual: null,
              }),
          },
        },
        "60 minutes",
      );

      const create = flow(
        Schema.decodeUnknownEffect(Schema.toType(CreateDBClusterMessage), {
          onExcessProperty: "error",
        }),
        Effect.flatMap(sdk.createDBCluster),
      );

      const restoreSnapshot = flow(
        Schema.decodeUnknownEffect(
          Schema.toType(RestoreDBClusterFromSnapshotMessage),
          { onExcessProperty: "error" },
        ),
        Effect.flatMap(sdk.restoreDBClusterFromSnapshot),
      );

      const restoreTime = flow(
        Schema.decodeUnknownEffect(
          Schema.toType(RestoreDBClusterToPointInTimeMessage),
          { onExcessProperty: "error" },
        ),
        Effect.flatMap(sdk.restoreDBClusterToPointInTime),
      );

      return lifecycle.direct({
        checkpoint: identity,

        prepare: (node, update) =>
          Effect.gen(function* () {
            const props = yield* model.decodeProps(
              node,
              AWSDBClusterRequestSchema,
            );

            const prior = yield* update.pipe(
              Option.map(({ current }) =>
                model.decodeProps(current, AWSDBClusterRequestSchema),
              ),
              Effect.transposeOption,
            );

            const tags = yield* prepareTags(
              props.Tags,
              Option.getOrUndefined(prior)?.Tags,
            );

            const DBClusterIdentifier = yield* resolveAwsResourceName(
              generate,
              node,
              props.DBClusterIdentifier,
            ).pipe(Effect.map(Str.toLowerCase));

            const configuration = settings(props);

            const changes = yield* prior.pipe(
              Option.map((previous) =>
                databaseChanges(
                  configuration,
                  settings(previous),
                  props.EnableCloudwatchLogsExports,
                  previous.EnableCloudwatchLogsExports,
                ),
              ),
              Effect.transposeOption,
            );

            const modification = yield* changes.pipe(
              Option.filter((fields) => !Record.isEmptyRecord(fields)),
              Option.map((fields) =>
                Schema.decodeUnknownEffect(
                  Schema.toType(ModifyDBClusterMessage),
                )(
                  {
                    ...fields,
                    DBClusterIdentifier,
                    ApplyImmediately: true,
                  },
                  { onExcessProperty: "error" },
                ),
              ),
              Effect.transposeOption,
            );

            return {
              props,
              tags,
              modification,
              configuration,
              DBClusterIdentifier,
            };
          }),

        create: ({ props, configuration, DBClusterIdentifier }) => {
          const request = {
            ...configuration,
            DBClusterIdentifier,
            ...Struct.pick(props, ["Tags", "EnableCloudwatchLogsExports"]),
          };

          const submit = Match.value(props).pipe(
            Match.when(
              { SnapshotIdentifier: Match.defined },
              () => restoreSnapshot,
            ),
            Match.whenOr(
              { SourceDBClusterIdentifier: Match.defined },
              { SourceDbClusterResourceId: Match.defined },
              () => restoreTime,
            ),
            Match.orElse(() => create),
          );

          return submit(request).pipe(
            Effect.flatMap(({ DBCluster }) => Effect.fromNullishOr(DBCluster)),
            Effect.flatMap((cluster) => observe(cluster, props)),
          );
        },

        update: Effect.fnUntraced(function* ({ modification, tags }, found) {
          yield* modification.pipe(
            Option.map(sdk.modifyDBCluster),
            Effect.transposeOption,
          );

          yield* tags.apply(found.DBClusterArn, found.TagList ?? []);
        }),

        matches: ({ tags }, found) =>
          found.Status === "available" && tags.matches(found.TagList ?? []),

        destroy: ({ DBClusterIdentifier, DBClusterResourceId }, found) =>
          sdk
            .deleteDBCluster(
              Struct.assign(Struct.pick(found, ["DeleteAutomatedBackups"]), {
                DBClusterIdentifier,
                FinalDBSnapshotIdentifier: `final-${DBClusterResourceId}`,
              }),
            )
            .pipe(
              Effect.when(Effect.succeed(found.Status !== "deleting")),
              Effect.catchIf(missing, () => Effect.void),
            ),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    RdsDbClusterPolicy,
    RdsDbClusterPolicy.make,
  );
}
