import { makeEFSClient } from "@nomoss/aws-sdk/efs";
import {
  type Destination,
  DestinationToCreate,
  ReplicationConfigurationDescription,
} from "@nomoss/aws-sdk/efs/schemas";
import { AwsArnFromString, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import {
  Array as Arr,
  Data,
  Effect,
  Equal,
  Option,
  Schema,
  Struct,
} from "effect";
import { ResourceStabilization } from "nomoss/core/resource/resourceStabilization";
import type { AWSFileSystemRequest } from "../../generated/resources/efs/filesystem.js";

class EfsReplicationConflict extends Data.TaggedError(
  "EfsReplicationConflict",
)<{
  readonly message: string;
}> {}

const missing = AwsServiceError.hasCode("ReplicationNotFound");

/**
 * The replicaIdentity schema links the declared destination to the file
 * system EFS actually selected. A region can contain many file systems,
 * and a later replication can even reuse the same destination ID.
 *
 * @see ../../../../refs/aws-api-models/models/efs/service/2015-02-01/efs-2015-02-01.json (ReplicationConfigurationDescription.CreationTime, Destination.FileSystemId)
 */
export const replicaIdentity = Schema.Struct({
  FileSystemId: Schema.requiredKey(
    DestinationToCreate.fields.FileSystemId,
  ).pipe(Schema.brand("AwsEfsReplicaId")),
  CreationTime: ReplicationConfigurationDescription.fields.CreationTime,
  requested: Schema.toType(DestinationToCreate),
});

const destinationOf = (props: AWSFileSystemRequest | undefined) =>
  props?.ReplicationConfiguration?.Destinations?.[0];

// The EFS read returns a bare destination ID, including when the
// application identified a destination in another account by ARN.
// See refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-efs-filesystem.json (propertyTransform).
const identifies = (expected: DestinationToCreate, actual: Destination) => {
  const { FileSystemId, Region, RoleArn } = expected;
  const target = Option.fromUndefinedOr(FileSystemId).pipe(
    Option.flatMap(Schema.decodeUnknownOption(AwsArnFromString)),
  );

  const match = Option.match(target, {
    onSome: (arn) =>
      arn.resource === `file-system/${actual.FileSystemId}` &&
      arn.region === actual.Region &&
      arn.account === actual.OwnerId,
    onNone: () =>
      FileSystemId === undefined || FileSystemId === actual.FileSystemId,
  });

  return (
    match &&
    (Region === undefined || actual.Region === Region) &&
    (RoleArn === undefined || actual.RoleArn === RoleArn)
  );
};

/**
 * The efsReplication Effect manages the source file system's single
 * replication configuration. EFS keeps the destination's data after the
 * source stops replication. A file system that receives data from another
 * source cannot authorize changes to that source.
 *
 * @see ../../../../refs/aws-api-models/models/efs/service/2015-02-01/efs-2015-02-01.json (DescribeReplicationConfigurations, DestinationToCreate, DeleteReplicationConfiguration)
 */
export const efsReplication = Effect.gen(function* () {
  const client = yield* makeEFSClient;
  const stabilization = yield* ResourceStabilization;

  const read = (FileSystemId: string) =>
    client.describeReplicationConfigurations({ FileSystemId }).pipe(
      Effect.catchIf(missing, () => Effect.succeed({ Replications: [] })),
      Effect.map(({ Replications }) =>
        Arr.findFirst(
          Replications ?? [],
          (entry) => entry.SourceFileSystemId === FileSystemId,
        ).pipe(
          Option.flatMap(({ Destinations, CreationTime }) =>
            Arr.head(Destinations).pipe(
              Option.map((destination) => ({ destination, CreationTime })),
            ),
          ),
        ),
      ),
    );

  const observe = Effect.fnUntraced(function* (
    FileSystemId: string,
    props: AWSFileSystemRequest,
    saved: typeof replicaIdentity.Type | undefined,
  ) {
    const current = yield* read(FileSystemId);
    const requested = destinationOf(props);

    const replica = yield* current.pipe(
      Option.filter(
        ({ destination }) =>
          requested !== undefined && identifies(requested, destination),
      ),
      Option.map(({ destination, CreationTime }) =>
        Schema.decodeUnknownEffect(replicaIdentity)({
          FileSystemId: destination.FileSystemId,
          CreationTime,
          requested,
        }),
      ),
      Effect.transposeOption,
      Effect.map(Option.getOrUndefined),
    );

    const replaced =
      saved !== undefined &&
      Equal.equals(saved.requested, requested) &&
      Option.exists(
        current,
        ({ destination, CreationTime }) =>
          saved.FileSystemId !== destination.FileSystemId ||
          saved.CreationTime !== CreationTime,
      );

    yield* Effect.fail(
      new EfsReplicationConflict({
        message:
          "Another replication configuration replaced the one saved by the stack.",
      }),
    ).pipe(Effect.when(Effect.succeed(replaced)));

    const destination = Option.getOrUndefined(current)?.destination;

    return { destination, replica };
  });

  const remove = Effect.fnUntraced(function* (
    SourceFileSystemId: string,
    observed: Destination,
    previous: DestinationToCreate | undefined,
  ) {
    yield* Effect.fail(
      new EfsReplicationConflict({
        message:
          "The current EFS replication destination differs from the stack's saved destination.",
      }),
    ).pipe(
      Effect.when(
        Effect.succeed(
          previous === undefined || !identifies(previous, observed),
        ),
      ),
    );

    yield* client.deleteReplicationConfiguration({ SourceFileSystemId }).pipe(
      Effect.catchIf(missing, () => Effect.void),
      Effect.when(Effect.succeed(observed.Status !== "DELETING")),
    );

    yield* read(SourceFileSystemId).pipe(
      stabilization.waitForAbsence("10 minutes"),
    );
  });

  const prepare = Effect.fnUntraced(function* (
    props: AWSFileSystemRequest,
    previous: AWSFileSystemRequest | undefined,
  ) {
    const prior = destinationOf(previous);
    const next = yield* Option.fromUndefinedOr(
      props.ReplicationConfiguration,
    ).pipe(
      Option.map(({ Destinations }) =>
        Schema.decodeUnknownEffect(DestinationToCreate)(Destinations?.[0], {
          onExcessProperty: "error",
        }),
      ),
      Effect.transposeOption,
      Effect.map(Option.getOrUndefined),
    );

    const managed = prior !== undefined || next !== undefined;

    // EFS does not return the requested key or zone. A retry of a change
    // to those fields alone cannot tell the old destination from the new one.
    // See refs/aws-cdk-service-spec/sources/CloudFormationSchema/us-east-1/aws-efs-filesystem.json (writeOnlyProperties).
    const visible = (destination: DestinationToCreate) =>
      Struct.omit(destination, ["KmsKeyId", "AvailabilityZoneName"]);

    const ambiguous =
      prior !== undefined &&
      next !== undefined &&
      Equal.equals(visible(prior), visible(next)) &&
      !Equal.equals(prior, next);

    yield* Effect.fail(
      new EfsReplicationConflict({
        message:
          "Withdraw replication before changing only the destination's key or Availability Zone.",
      }),
    ).pipe(Effect.when(Effect.succeed(ambiguous)));

    const matches = (seen: Destination | undefined) =>
      !managed ||
      (next === undefined && seen === undefined) ||
      (next !== undefined &&
        seen?.Status === "ENABLED" &&
        identifies(next, seen));

    const apply = Effect.fnUntraced(function* (
      SourceFileSystemId: string,
      seen: Destination | undefined,
    ) {
      const retained =
        seen !== undefined &&
        next !== undefined &&
        seen.Status !== "DELETING" &&
        identifies(next, seen);

      yield* Option.fromUndefinedOr(seen).pipe(
        Option.filter(() => managed && !retained),
        Option.map((current) => remove(SourceFileSystemId, current, prior)),
        Effect.transposeOption,
      );

      yield* Option.fromUndefinedOr(next).pipe(
        Option.filter(() => !retained),
        Option.map((target) =>
          client.createReplicationConfiguration({
            SourceFileSystemId,
            Destinations: [target],
          }),
        ),
        Effect.transposeOption,
      );
    });

    return { matches, apply };
  });

  return { observe, prepare, remove };
});
