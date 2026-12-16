import { makeRDSClient } from "@nomoss/aws-sdk/rds";
import {
  CreateDBInstanceMessage,
  CreateDBInstanceReadReplicaMessage,
  DBInstance,
  type Endpoint,
  ModifyDBInstanceMessage,
  RestoreDBInstanceFromDBSnapshotMessage,
  RestoreDBInstanceToPointInTimeMessage,
} from "@nomoss/aws-sdk/rds/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Context,
  Effect,
  Layer,
  Match,
  Option,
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
  AWSDBInstanceOutputsSchema,
  type AWSDBInstanceRequest,
  AWSDBInstanceRequestSchema,
} from "../../generated/resources/rds/dbinstance.js";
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
  DBInstanceIdentifier: CreateDBInstanceMessage.fields.DBInstanceIdentifier,
  DbiResourceId: Schema.requiredKey(DBInstance.fields.DbiResourceId),
  DBInstanceArn: AwsArn.pipe(Schema.brand("AwsRdsInstanceArn")),
});

const observation = AWSDBInstanceOutputsSchema.pipe(
  Schema.fieldsAssign({
    ...identity.fields,
    TagList: Schema.optionalKey(databaseTags),
    DBClusterIdentifier: DBInstance.fields.DBClusterIdentifier,
    ReadReplicaSourceDBInstanceIdentifier:
      DBInstance.fields.ReadReplicaSourceDBInstanceIdentifier,
    ReadReplicaSourceDBClusterIdentifier:
      DBInstance.fields.ReadReplicaSourceDBClusterIdentifier,
    DeleteAutomatedBackups:
      AWSDBInstanceRequestSchema.fields.DeleteAutomatedBackups,
  }),
);

const visible = Struct.keys(AWSDBInstanceOutputsSchema.fields);
const missing = AwsServiceError.hasCode(
  "DBInstanceNotFoundFault",
  "DBInstanceNotFound",
);

const address = (connection: Endpoint | undefined) =>
  Option.fromUndefinedOr(connection).pipe(
    Option.map((value) => defined({ ...value, Port: value.Port?.toString() })),
    Option.getOrUndefined,
  );

const observe = (instance: DBInstance, props: AWSDBInstanceRequest) =>
  Schema.decodeUnknownEffect(observation)(
    defined({
      ...instance,
      Endpoint: address(instance.Endpoint),
      ListenerEndpoint: address(instance.ListenerEndpoint),
      DeleteAutomatedBackups: props.DeleteAutomatedBackups,
    }),
  );

const numericInputs = AWSDBInstanceRequestSchema.pipe(
  Schema.fieldsAssign({
    Port: Schema.optionalKey(Schema.NumberFromString),
    AllocatedStorage: Schema.optionalKey(Schema.NumberFromString),
  }),
);

const settings = Effect.fnUntraced(function* (props: AWSDBInstanceRequest) {
  const {
    MasterUserSecret,
    DBInstanceIdentifier,
    DeleteAutomatedBackups,
    Tags,
    EnableCloudwatchLogsExports,
    ApplyImmediately,
    ...properties
  } = yield* Schema.decodeEffect(numericInputs)(props);

  const configuration = Struct.renameKeys(properties, {
    CustomIAMInstanceProfile: "CustomIamInstanceProfile",
    VPCSecurityGroups: "VpcSecurityGroupIds",
  });

  return defined({
    ...configuration,
    MasterUserSecretKmsKeyId: MasterUserSecret?.KmsKeyId,
  });
});

/**
 * RDS requires a final snapshot name for a standalone database. Members of a
 * cluster and read replicas must be removed without an instance snapshot.
 * The immutable instance ID distinguishes a new database under a reused name.
 *
 * @see ../../../../refs/aws-api-models/models/rds/service/2014-10-31/rds-2014-10-31.json (DeleteDBInstance and RestoreDBInstanceToPointInTime)
 * @see ../../../../refs/effect/packages/effect/src/Schema.ts (NumberFromString and toType)
 */
export class RdsDbInstancePolicy extends Context.Service<RdsDbInstancePolicy>()(
  "@nomoss/aws-provider/management/rds/dbInstance/RdsDbInstancePolicy",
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

          lookup: ({ DBInstanceIdentifier }, node) =>
            Effect.gen(function* () {
              const props = yield* model.decodeProps(
                node,
                AWSDBInstanceRequestSchema,
              );

              const { DBInstances } = yield* sdk.describeDBInstances({
                DBInstanceIdentifier,
              });

              return yield* Option.fromUndefinedOr(DBInstances?.[0]).pipe(
                Option.map((instance) => observe(instance, props)),
                Effect.transposeOption,
              );
            }).pipe(Effect.catchIf(missing, () => Effect.succeedNone)),

          projectOutputs: (found) => Struct.pick(found, visible),

          ownership: {
            matches: (saved, live) =>
              saved.DbiResourceId === live.DbiResourceId,
            onMismatch: ({ DbiResourceId }) =>
              new ResourceIdentityMismatch({
                property: "DbiResourceId",
                expected: DbiResourceId,
                actual: null,
              }),
          },
        },
        "60 minutes",
      );

      return lifecycle.direct({
        checkpoint: identity,

        prepare: (node, update) =>
          Effect.gen(function* () {
            const props = yield* model.decodeProps(
              node,
              AWSDBInstanceRequestSchema,
            );

            const prior = yield* update.pipe(
              Option.map(({ current }) =>
                model.decodeProps(current, AWSDBInstanceRequestSchema),
              ),
              Effect.transposeOption,
            );

            const tags = yield* prepareTags(
              props.Tags,
              Option.getOrUndefined(prior)?.Tags,
            );

            const DBInstanceIdentifier = yield* resolveAwsResourceName(
              generate,
              node,
              props.DBInstanceIdentifier,
            ).pipe(Effect.map(Str.toLowerCase));

            const configuration = yield* settings(props);

            const changes = yield* prior.pipe(
              Option.map((previous) =>
                settings(previous).pipe(
                  Effect.flatMap((old) =>
                    databaseChanges(
                      configuration,
                      old,
                      props.EnableCloudwatchLogsExports,
                      previous.EnableCloudwatchLogsExports,
                    ),
                  ),
                ),
              ),
              Effect.transposeOption,
            );

            const modification = yield* changes.pipe(
              Option.filter((fields) => !Record.isEmptyRecord(fields)),
              Option.map((fields) =>
                Schema.decodeUnknownEffect(
                  Schema.toType(ModifyDBInstanceMessage),
                )(
                  Struct.assign(
                    Struct.renameKeys(fields, { Port: "DBPortNumber" }),
                    {
                      DBInstanceIdentifier,
                      ApplyImmediately: props.ApplyImmediately ?? true,
                    },
                  ),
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
              DBInstanceIdentifier,
            };
          }),

        create: ({ props, configuration, DBInstanceIdentifier }) => {
          const request = {
            ...configuration,
            DBInstanceIdentifier,
            ...Struct.pick(props, ["Tags", "EnableCloudwatchLogsExports"]),
          };

          return Match.value(props).pipe(
            Match.whenOr(
              { DBSnapshotIdentifier: Match.defined },
              { DBClusterSnapshotIdentifier: Match.defined },
              () =>
                Schema.decodeUnknownEffect(
                  Schema.toType(RestoreDBInstanceFromDBSnapshotMessage),
                )(request, { onExcessProperty: "error" }).pipe(
                  Effect.flatMap(sdk.restoreDBInstanceFromDBSnapshot),
                ),
            ),
            Match.whenOr(
              { RestoreTime: Match.defined },
              { UseLatestRestorableTime: true },
              { SourceDbiResourceId: Match.defined },
              { SourceDBInstanceAutomatedBackupsArn: Match.defined },
              () =>
                Schema.decodeUnknownEffect(
                  Schema.toType(RestoreDBInstanceToPointInTimeMessage),
                )(
                  Struct.renameKeys(request, {
                    DBInstanceIdentifier: "TargetDBInstanceIdentifier",
                  }),
                  { onExcessProperty: "error" },
                ).pipe(Effect.flatMap(sdk.restoreDBInstanceToPointInTime)),
            ),
            Match.whenOr(
              { SourceDBInstanceIdentifier: Match.defined },
              { SourceDBClusterIdentifier: Match.defined },
              () =>
                Schema.decodeUnknownEffect(
                  Schema.toType(CreateDBInstanceReadReplicaMessage),
                )(request, { onExcessProperty: "error" }).pipe(
                  Effect.flatMap(sdk.createDBInstanceReadReplica),
                ),
            ),
            Match.orElse(() =>
              Schema.decodeUnknownEffect(
                Schema.toType(CreateDBInstanceMessage),
              )(request, { onExcessProperty: "error" }).pipe(
                Effect.flatMap(sdk.createDBInstance),
              ),
            ),
            Effect.flatMap(({ DBInstance }) =>
              Effect.fromNullishOr(DBInstance),
            ),
            Effect.flatMap((instance) => observe(instance, props)),
          );
        },

        update: Effect.fnUntraced(function* ({ modification, tags }, found) {
          yield* modification.pipe(
            Option.map(sdk.modifyDBInstance),
            Effect.transposeOption,
          );

          yield* tags.apply(found.DBInstanceArn, found.TagList ?? []);
        }),

        matches: ({ tags }, found) =>
          found.DBInstanceStatus === "available" &&
          tags.matches(found.TagList ?? []),

        destroy: ({ DBInstanceIdentifier, DbiResourceId }, found) => {
          const replica =
            found.ReadReplicaSourceDBInstanceIdentifier !== undefined ||
            found.ReadReplicaSourceDBClusterIdentifier !== undefined;

          const snapshot = Match.value(
            replica || found.DBClusterIdentifier !== undefined,
          ).pipe(
            Match.when(true, () => ({ SkipFinalSnapshot: true })),
            Match.orElse(() => ({
              FinalDBSnapshotIdentifier: `final-${DbiResourceId}`,
            })),
          );

          return sdk
            .deleteDBInstance({
              DBInstanceIdentifier,
              ...snapshot,
              ...Struct.pick(found, ["DeleteAutomatedBackups"]),
            })
            .pipe(
              Effect.when(
                Effect.succeed(found.DBInstanceStatus !== "deleting"),
              ),
              Effect.catchIf(missing, () => Effect.void),
            );
        },
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    RdsDbInstancePolicy,
    RdsDbInstancePolicy.make,
  );
}
