import * as Api from "@nomoss/aws-sdk/efs/schemas";
import { AwsArn, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Context,
  Data,
  Effect,
  Layer,
  Match,
  Option,
  Predicate,
  Record,
  Schema,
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
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import { AWSFileSystemRequestSchema } from "../../generated/resources/efs/filesystem.js";
import { policyDocument, policyEqual } from "../iam/policyDocument.js";
import { efsReplication, replicaIdentity } from "./replication.js";
import { efsResources } from "./resource.js";

const identity = Schema.Struct({
  FileSystemId: Api.DeleteFileSystemRequest.fields.FileSystemId.pipe(
    Schema.brand("AwsEfsFileSystemId"),
  ),
  Arn: Schema.optionalKey(AwsArn),
  replica: Schema.optionalKey(replicaIdentity),
});

const observation = identity.pipe(
  Schema.fieldsAssign({
    file: Schema.optionalKey(Schema.toType(Api.FileSystemDescription)),
    backup: Schema.optionalKey(Api.Status),
    lifecycle: Schema.optionalKey(
      Schema.Array(Schema.toType(Api.LifecyclePolicy)),
    ),
    policy: Schema.optionalKey(Schema.JsonObject),
    declaredPolicy: Schema.optionalKey(Schema.JsonObject),
    destination: Schema.optionalKey(Schema.toType(Api.Destination)),
    declaredDestination: Schema.optionalKey(
      Schema.toType(Api.DestinationToCreate),
    ),
  }),
);

const missing = AwsServiceError.hasCode("FileSystemNotFound");
const noPolicy = AwsServiceError.hasCode("PolicyNotFound");
const alreadyExists = AwsServiceError.hasCode("FileSystemAlreadyExists");
const equalPolicy = Option.makeEquivalence(policyEqual);
const samePolicy = (
  expected: Schema.JsonObject | undefined,
  observed: Schema.JsonObject | undefined,
) =>
  equalPolicy(
    Option.fromUndefinedOr(expected),
    Option.fromUndefinedOr(observed),
  );

class EfsPolicyConflict extends Data.TaggedError("EfsPolicyConflict")<{
  readonly message: string;
}> {}

const checkPolicy = (seen: typeof observation.Type) =>
  Effect.fail(
    new EfsPolicyConflict({
      message: "The EFS file system policy changed outside the stack.",
    }),
  ).pipe(
    Effect.when(
      Effect.succeed(
        seen.policy !== undefined &&
          !samePolicy(seen.declaredPolicy, seen.policy),
      ),
    ),
  );

const createSettings = Api.CreateFileSystemRequest.mapFields(
  Struct.omit(["CreationToken"]),
).pipe(Schema.encodeKeys({ Tags: "FileSystemTags" }));

const sameTransitions = (
  expected: readonly Api.LifecyclePolicy[],
  observed: readonly Api.LifecyclePolicy[],
) =>
  expected.length === observed.length &&
  Arr.difference(expected, observed).length === 0;

/**
 * The EfsFileSystemPolicy service waits for EFS to finish creation before
 * it sets storage transitions, NFS permissions or replication. A retry
 * uses the saved file system ID to finish those writes. Mount targets
 * and access points receive their file system ID after confirmation.
 *
 * @see ../../../../refs/aws-api-models/models/efs/service/2015-02-01/efs-2015-02-01.json (CreateFileSystem, DescribeFileSystems, PutLifecycleConfiguration, PutFileSystemPolicy)
 */
export class EfsFileSystemPolicy extends Context.Service<EfsFileSystemPolicy>()(
  "@nomoss/aws-provider/management/efs/fileSystem/EfsFileSystemPolicy",
  {
    make: Effect.gen(function* () {
      const { client, reconcile, attempt } = yield* efsResources;
      const replication = yield* efsReplication;
      const resources = yield* ResourceLifecycle;
      const model = yield* ResourceModel;
      const stabilization = yield* ResourceStabilization;

      const declared = (node: ResourceNode) =>
        model.decodeProps(node, AWSFileSystemRequestSchema);

      const describe = (FileSystemId: string) =>
        client.describeFileSystems({ FileSystemId }).pipe(
          Effect.catchIf(missing, () => Effect.succeed({ FileSystems: [] })),
          Effect.map(({ FileSystems }) => Arr.head(FileSystems ?? [])),
          stabilization.waitFor(
            (found) =>
              !Option.exists(
                found,
                (file) =>
                  file.LifeCycleState === "creating" ||
                  file.LifeCycleState === "updating",
              ),
            "10 minutes",
          ),
        );

      const observe = Effect.fnUntraced(function* (
        file: Api.FileSystemDescription,
        node: ResourceNode,
      ) {
        const key = { FileSystemId: file.FileSystemId };
        const props = yield* declared(node);

        const saved = yield* model.decodeOutputs(node, identity);

        const settings = yield* Effect.gen(function* () {
          const { LifecyclePolicies } =
            yield* client.describeLifecycleConfiguration(key);

          const backup = yield* client.describeBackupPolicy(key).pipe(
            Effect.map(
              ({ BackupPolicy }) => BackupPolicy?.Status ?? "DISABLED",
            ),
            Effect.catchIf(noPolicy, () => Effect.succeed("DISABLED")),
          );

          const policy = yield* client.describeFileSystemPolicy(key).pipe(
            Effect.flatMap(({ Policy }) =>
              Schema.decodeUnknownEffect(policyDocument)(Policy),
            ),
            Effect.catchIf(noPolicy, () => Effect.undefined),
          );

          const { destination, replica } = yield* replication.observe(
            file.FileSystemId,
            props,
            saved.replica,
          );

          return {
            lifecycle: LifecyclePolicies ?? [],
            backup,
            policy,
            destination,
            replica,
          };
        }).pipe(
          Effect.when(Effect.succeed(file.LifeCycleState === "available")),
          Effect.map(Option.getOrUndefined),
        );

        return yield* Schema.decodeUnknownEffect(observation)(
          Record.filter(
            {
              ...key,
              file,
              Arn: file.FileSystemArn,
              declaredPolicy: props.FileSystemPolicy,
              declaredDestination:
                props.ReplicationConfiguration?.Destinations?.[0],
              backup: settings?.backup,
              lifecycle: settings?.lifecycle,
              policy: settings?.policy,
              destination: settings?.destination,
              replica: settings?.replica,
            },
            Predicate.isNotUndefined,
          ),
        );
      });

      const lifecycle = resources.forResource(
        {
          identity,
          lookup: ({ FileSystemId }, node) =>
            describe(FileSystemId).pipe(
              Effect.flatMap((found) =>
                found.pipe(
                  Option.filter((file) => file.LifeCycleState !== "deleted"),
                  Option.map((file) => observe(file, node)),
                  Effect.transposeOption,
                ),
              ),
            ),
          ownership: {
            matches: (saved, seen) =>
              saved.FileSystemId === seen.FileSystemId &&
              (saved.Arn === undefined || saved.Arn === seen.Arn),
            onMismatch: ({ FileSystemId }) =>
              new ResourceIdentityMismatch({
                property: "FileSystemId",
                expected: FileSystemId,
                actual: null,
              }),
          },
          projectOutputs: (seen) =>
            Struct.pick(seen, ["FileSystemId", "Arn", "replica"]),
        },
        "10 minutes",
      );

      const prepare = Effect.fnUntraced(function* (
        node: ResourceNode,
        update: Option.Option<ResourceUpdate>,
      ) {
        const props = yield* declared(node);
        const previous = yield* update.pipe(
          Option.map(({ current }) => declared(current)),
          Effect.transposeOption,
          Effect.map(Option.getOrUndefined),
        );

        const tags = yield* reconcile(
          props.FileSystemTags,
          previous?.FileSystemTags,
        );
        const distribution = yield* replication.prepare(props, previous);

        // The API enables automatic backups by default for One Zone file
        // systems. Withdrawal restores the default for this storage type.
        // See refs/aws-api-models/models/efs/service/2015-02-01/efs-2015-02-01.json (CreateFileSystemRequest.Backup).
        const backup =
          props.BackupPolicy?.Status ??
          Match.value(props.AvailabilityZoneName).pipe(
            Match.when(undefined, () => "DISABLED"),
            Match.orElse(() => "ENABLED"),
          );
        const managesBackup =
          props.BackupPolicy !== undefined ||
          previous?.BackupPolicy !== undefined;
        const matchesBackup = (seen: typeof observation.Type) =>
          !managesBackup || seen.backup === backup;

        const request = yield* Schema.decodeEffect(createSettings)({
          ...props,
          Backup: backup === "ENABLED",
          ThroughputMode: props.ThroughputMode ?? "bursting",
        });

        const throughput = Struct.pick(request, [
          "ThroughputMode",
          "ProvisionedThroughputInMibps",
        ]);
        const matchesThroughput = (seen: typeof observation.Type) =>
          seen.file?.ThroughputMode === throughput.ThroughputMode &&
          (throughput.ThroughputMode !== "provisioned" ||
            seen.file?.ProvisionedThroughputInMibps ===
              throughput.ProvisionedThroughputInMibps);

        const protection =
          props.FileSystemProtection?.ReplicationOverwriteProtection ??
          "ENABLED";
        const managesProtection =
          props.FileSystemProtection !== undefined ||
          previous?.FileSystemProtection !== undefined;
        const matchesProtection = (seen: typeof observation.Type) => {
          const observed =
            seen.file?.FileSystemProtection?.ReplicationOverwriteProtection ??
            "ENABLED";

          return (
            !managesProtection ||
            observed === protection ||
            (observed === "REPLICATING" && protection === "DISABLED")
          );
        };

        const transitions = yield* Schema.decodeEffect(
          Api.PutLifecycleConfigurationRequest.fields.LifecyclePolicies,
        )(props.LifecyclePolicies ?? []);
        const managesTransitions =
          props.LifecyclePolicies !== undefined ||
          previous?.LifecyclePolicies !== undefined;
        const matchesTransitions = (seen: typeof observation.Type) =>
          !managesTransitions ||
          sameTransitions(transitions, seen.lifecycle ?? []);

        const policy = yield* Option.fromUndefinedOr(
          props.FileSystemPolicy,
        ).pipe(
          Option.map(Schema.encodeEffect(policyDocument)),
          Effect.transposeOption,
        );
        const managesPolicy =
          props.FileSystemPolicy !== undefined ||
          previous?.FileSystemPolicy !== undefined;
        const matchesPolicy = (seen: typeof observation.Type) =>
          !managesPolicy || samePolicy(props.FileSystemPolicy, seen.policy);

        const configure = Effect.fnUntraced(function* (
          seen: typeof observation.Type,
        ) {
          const { FileSystemId } = seen;
          const changePolicy = !matchesPolicy(seen);

          yield* checkPolicy(seen).pipe(
            Effect.when(Effect.succeed(changePolicy)),
          );

          yield* client
            .updateFileSystemProtection({
              FileSystemId,
              ReplicationOverwriteProtection: protection,
            })
            .pipe(Effect.when(Effect.succeed(!matchesProtection(seen))));

          yield* client
            .putBackupPolicy({
              FileSystemId,
              BackupPolicy: { Status: backup },
            })
            .pipe(Effect.when(Effect.succeed(!matchesBackup(seen))));

          yield* client
            .putLifecycleConfiguration({
              FileSystemId,
              LifecyclePolicies: transitions,
            })
            .pipe(Effect.when(Effect.succeed(!matchesTransitions(seen))));

          yield* Option.match(policy, {
            onNone: () =>
              client
                .deleteFileSystemPolicy({ FileSystemId })
                .pipe(Effect.catchIf(noPolicy, () => Effect.void)),
            onSome: (Policy) =>
              client.putFileSystemPolicy({
                FileSystemId,
                Policy,
                BypassPolicyLockoutSafetyCheck:
                  props.BypassPolicyLockoutSafetyCheck ?? false,
              }),
          }).pipe(Effect.when(Effect.succeed(changePolicy)));

          yield* tags.apply(FileSystemId, seen.file?.Tags);
          yield* distribution.apply(FileSystemId, seen.destination);

          yield* client
            .updateFileSystem({ FileSystemId, ...throughput })
            .pipe(Effect.when(Effect.succeed(!matchesThroughput(seen))));
        });

        const matches = (seen: typeof observation.Type) =>
          seen.Arn !== undefined &&
          seen.file?.LifeCycleState === "available" &&
          matchesThroughput(seen) &&
          matchesProtection(seen) &&
          matchesBackup(seen) &&
          matchesTransitions(seen) &&
          matchesPolicy(seen) &&
          tags.matches(seen.file.Tags) &&
          distribution.matches(seen.destination);

        return { node, request, configure, matches };
      });

      return lifecycle.direct({
        checkpoint: identity,
        prepare,
        create: Effect.fnUntraced(function* ({ node, request }) {
          const creation = yield* attempt(node, request);

          yield* creation.record;

          return yield* client
            .createFileSystem({ ...request, CreationToken: creation.token })
            .pipe(
              Effect.catchIf(
                (failure): failure is AwsServiceError =>
                  creation.replay && alreadyExists(failure),
                (failure) =>
                  Schema.decodeUnknownEffect(Api.FileSystemAlreadyExists)(
                    failure.details,
                  ),
              ),
              Effect.flatMap(Schema.decodeUnknownEffect(identity)),
            );
        }),
        configureAfterCreate: ({ configure }, seen) => configure(seen),
        update: ({ configure }, seen) => configure(seen),
        matches: ({ matches }, seen) => matches(seen),
        destroy: Effect.fnUntraced(function* ({ FileSystemId }, seen) {
          yield* checkPolicy(seen);

          yield* Option.fromUndefinedOr(seen.destination).pipe(
            Option.map((target) =>
              replication.remove(
                FileSystemId,
                target,
                seen.declaredDestination,
              ),
            ),
            Effect.transposeOption,
          );

          yield* client.deleteFileSystem({ FileSystemId }).pipe(
            Effect.catchIf(missing, () => Effect.void),
            Effect.when(
              Effect.succeed(seen.file?.LifeCycleState !== "deleting"),
            ),
          );
        }),
      });
    }),
  },
) {
  static readonly layer = Layer.effect(
    EfsFileSystemPolicy,
    EfsFileSystemPolicy.make,
  );
}
