import { Effect, Match, Option, Ref } from "effect";

/**
 * The makeAwsEfsResponseFixture function lets a stack observe a new
 * replication configuration for the same region after the first deployment.
 * EFS chooses the destination ID when the request supplies only a region.
 *
 * @see ../../refs/aws-api-models/models/efs/service/2015-02-01/efs-2015-02-01.json (DestinationToCreate, ReplicationConfigurationDescription)
 * @see ../../refs/effect/packages/effect/src/Ref.ts (get, modify)
 */
export const makeAwsEfsResponseFixture = Effect.fnUntraced(function* (
  account: string,
  region: string,
) {
  const root = "/2015-02-01/file-systems";
  const id = "fs-0123456789abcdef0";
  const file = `${root}/${id}`;
  const arn = `arn:aws:elasticfilesystem:${region}:${account}:file-system/${id}`;
  const description = {
    OwnerId: account,
    CreationToken: "reports",
    CreationTime: 1700000000,
    FileSystemId: id,
    FileSystemArn: arn,
    LifeCycleState: "available",
    NumberOfMountTargets: 0,
    SizeInBytes: { Value: 0 },
    PerformanceMode: "generalPurpose",
    ThroughputMode: "bursting",
    Encrypted: true,
    Tags: [],
  };

  const configuration = (FileSystemId: string, CreationTime: number) => ({
    SourceFileSystemId: id,
    SourceFileSystemRegion: region,
    SourceFileSystemArn: arn,
    OriginalSourceFileSystemArn: arn,
    CreationTime,
    Destinations: [{ Status: "ENABLED", Region: "us-west-2", FileSystemId }],
  });

  const original = configuration("fs-11111111111111111", 1700000001);
  const replacement = configuration("fs-22222222222222222", 1700000100);
  const replication = yield* Ref.make(Option.none<typeof original>());

  const describe = Effect.fnUntraced(function* () {
    const current = yield* Ref.get(replication);

    return Response.json({ Replications: Option.toArray(current) });
  });

  const request = (method: string, url: URL) =>
    Match.value(`${method} ${url.pathname}${url.search}`).pipe(
      Match.when(`POST ${root}`, () =>
        Effect.succeed(Response.json(description, { status: 201 })),
      ),
      Match.when(`GET ${root}?FileSystemId=${id}`, () =>
        Effect.succeed(Response.json({ FileSystems: [description] })),
      ),
      Match.when(`GET ${file}/lifecycle-configuration`, () =>
        Effect.succeed(Response.json({ LifecyclePolicies: [] })),
      ),
      Match.when(`GET ${file}/backup-policy`, () =>
        Effect.succeed(Response.json({ BackupPolicy: { Status: "DISABLED" } })),
      ),
      Match.when(`GET ${file}/policy`, () =>
        Effect.succeed(
          Response.json(
            { ErrorCode: "PolicyNotFound" },
            {
              headers: { "x-amzn-errortype": "PolicyNotFound" },
              status: 404,
            },
          ),
        ),
      ),
      Match.when(`POST ${file}/replication-configuration`, () =>
        Ref.modify(replication, () => [
          Response.json(original),
          Option.some(original),
        ]),
      ),
      Match.when(
        `GET ${root}/replication-configurations?FileSystemId=${id}`,
        describe,
      ),
      Match.when(`DELETE ${file}/replication-configuration`, () =>
        Ref.modify(replication, () => [
          new Response(null, { status: 204 }),
          Option.none(),
        ]),
      ),
      Match.orElse((operation) =>
        Effect.die(new Error(`Unexpected EFS request: ${operation}`)),
      ),
    );

  return {
    request,
    replaceReplication: Ref.modify(replication, () => [
      replacement,
      Option.some(replacement),
    ]),
  };
});
