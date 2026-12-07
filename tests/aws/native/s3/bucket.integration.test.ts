import { NodeServices } from "@effect/platform-node";
import { assert, it } from "@effect/vitest";
import { makeS3Client } from "@nomoss/aws/s3";
import { makeS3ControlClient } from "@nomoss/aws/s3-control";
import {
  Context,
  Data,
  Effect,
  Exit,
  Layer,
  Match,
  Schedule,
  Schema,
  Stream,
} from "effect";
import { SecureRandom } from "effect/crypto";
import { HttpClient, HttpClientResponse } from "effect/http";
import { KeyValueStore } from "effect/persistence";
import { AWSRole } from "../../../../providers/aws/generated/resources/iam/role.js";
import {
  AWSBucket,
  AWSBucketOutputsSchema,
  type AWSBucketProps,
} from "../../../../providers/aws/generated/resources/s3/bucket.js";
import {
  AwsEnvironment,
  awsNativeStackLayer,
} from "../../../../providers/aws/runtime.js";
import { ResourceModel } from "../../../../src/core/resource/model.js";
import { NomossTracingLive } from "../../../../src/core/runtime/tracing.js";
import {
  ResourceStackOperations,
  resourceStackOperationsLayer,
} from "../../../../src/core/stack/resourceStackOperations.js";
import { StateSecretServiceDefaultLayer } from "../../../../src/core/state/stateSecretService.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import { awsIntegrationConfigLayer } from "../../../support/awsResourceIntegrationFixture.js";

const bucketIntegrationLayer = (
  configuration: typeof awsIntegrationConfigLayer,
) =>
  resourceStackOperationsLayer.pipe(
    Layer.provideMerge(awsNativeStackLayer),
    Layer.provide([
      configuration,
      KeyValueStore.layerMemory,
      StateSecretServiceDefaultLayer,
    ]),
    Layer.provideMerge([NodeServices.layer, SecureRandom.layerWebCrypto]),
    Layer.merge(NomossTracingLive),
  );
const integrationLayer = bucketIntegrationLayer(awsIntegrationConfigLayer);

const DenyBucketRead = Context.Reference("test/S3/DenyBucketRead", {
  defaultValue: () => false,
});

const configurableReadLayer = Layer.effect(HttpClient.HttpClient)(
  Effect.map(
    HttpClient.HttpClient,
    HttpClient.transform((response, request) =>
      DenyBucketRead.pipe(
        Effect.flatMap((denied) =>
          Match.value({ denied, method: request.method }).pipe(
            Match.when({ denied: true, method: "HEAD" }, () =>
              Effect.succeed(
                HttpClientResponse.fromWeb(
                  request,
                  new Response(null, { status: 403 }),
                ),
              ),
            ),
            Match.orElse(() => response),
          ),
        ),
      ),
    ),
  ),
).pipe(Layer.provideMerge(awsIntegrationConfigLayer));

const missing = Schema.is(
  Schema.TaggedStruct("AwsServiceError", { statusCode: Schema.Literal(404) }),
);

class BucketStillPresent extends Data.TaggedError("BucketStillPresent")<{
  readonly bucket: string;
}> {}

const reportStack = Effect.fnUntraced(function* (scenario: string) {
  const stacks = yield* ResourceStackOperations;
  const random = yield* SecureRandom.SecureRandom;
  const stackName = `nomoss-${scenario}-${yield* random.uuidV4()}`;
  const empty = yield* stacks.Stack(
    stackName,
    Effect.succeed(() => undefined),
  );

  yield* Effect.addFinalizer((exit) =>
    stacks
      .destroy(empty)
      .pipe(
        Effect.when(Effect.succeed(Exit.isFailure(exit))),
        Effect.orDie,
        Effect.asVoid,
      ),
  );

  const declare = (props: AWSBucketProps) =>
    stacks.Stack(
      stackName,
      AWSBucket({
        logicalId: "ReportStorage",
        props: { ...props, BucketName: stackName },
      }).pipe(
        Effect.map((bucket) => () => ({
          BucketName: bucket.BucketName,
          Arn: bucket.Arn,
        })),
      ),
    );

  return { stackName, stacks, empty, declare };
});

it.live(
  "A reports stack publishes the AWS metadata journal ARN without its encryption settings",
  () =>
    Effect.gen(function* () {
      const { stackName, stacks, empty, declare } =
        yield* reportStack("metadata");
      const state = yield* ResourceStateStore;
      const model = yield* ResourceModel;
      const s3 = yield* makeS3Client;
      const baseline = yield* declare({});
      const {
        outputs: { BucketName: Bucket },
      } = yield* stacks.apply(baseline);

      yield* Effect.addFinalizer(() =>
        s3.deleteBucketMetadataConfiguration({ Bucket }).pipe(
          Effect.catchIf(missing, () => Effect.void),
          Effect.orDie,
        ),
      );
      const configured = yield* declare({
        MetadataConfiguration: {
          JournalTableConfiguration: {
            RecordExpiration: { Expiration: "DISABLED" },
            EncryptionConfiguration: { SseAlgorithm: "AES256" },
          },
        },
      });
      yield* stacks.apply(configured);

      const owned = state.ownedResources(
        yield* state.readSavedStates(stackName),
      );
      const [bucket] = owned;
      assert.isDefined(bucket);
      const saved = yield* model.decodeOutputs(bucket, AWSBucketOutputsSchema);
      const journal = saved.MetadataConfiguration?.JournalTableConfiguration;
      assert.isDefined(journal);
      assert.isString(journal.TableArn);
      assert.isNotEmpty(journal.TableName);
      assert.notNestedProperty(
        bucket.outputs,
        "MetadataConfiguration.JournalTableConfiguration.EncryptionConfiguration",
      );

      yield* stacks.apply(baseline);
      yield* stacks.destroy(empty);
    }).pipe(
      Effect.scoped,
      Effect.withSpan("S3BucketIntegration.publishMetadata"),
      Effect.provide(integrationLayer),
    ),
  180_000,
);

it.live(
  "A reports stack retains owner control, enables versioning, withdraws browser access, and deletes the bucket",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const s3 = yield* makeS3Client;
      const random = yield* SecureRandom.SecureRandom;
      const stackName = `nomoss-bucket-${yield* random.uuidV4()}`;
      const empty = yield* stacks.Stack(
        stackName,
        Effect.succeed(() => undefined),
      );

      yield* Effect.addFinalizer((exit) =>
        stacks
          .destroy(empty)
          .pipe(
            Effect.when(Effect.succeed(Exit.isFailure(exit))),
            Effect.orDie,
            Effect.asVoid,
          ),
      );

      const declare = (props: AWSBucketProps) =>
        stacks.Stack(
          stackName,
          AWSBucket({
            logicalId: "ReportStorage",
            props: { ...props, BucketName: stackName },
          }).pipe(
            Effect.map((bucket) => () => ({
              BucketName: bucket.BucketName,
              Arn: bucket.Arn,
            })),
          ),
        );
      const initial = yield* declare({});
      const created = yield* stacks.apply(initial);
      const target = { Bucket: created.outputs.BucketName };

      assert.strictEqual(target.Bucket, stackName);
      yield* s3.headBucket(target);

      const acl = yield* s3.getBucketAcl(target);
      assert.isString(acl.Owner?.ID);
      assert.isTrue(
        acl.Grants?.some(
          ({ Grantee, Permission }) =>
            Permission === "FULL_CONTROL" &&
            Grantee?.Type === "CanonicalUser" &&
            Grantee.ID === acl.Owner?.ID,
        ),
      );

      const updated = yield* declare({
        VersioningConfiguration: { Status: "Enabled" },
        CorsConfiguration: {
          CorsRules: [
            {
              AllowedMethods: ["GET"],
              AllowedOrigins: ["https://reports.example.com"],
            },
          ],
        },
      });
      const applied = yield* stacks.apply(updated);
      const cors = yield* s3.getBucketCors(target);

      assert.deepStrictEqual(applied.outputs, created.outputs);
      assert.strictEqual(
        (yield* s3.getBucketVersioning(target)).Status,
        "Enabled",
      );
      assert.deepStrictEqual(
        cors.CORSRules?.map(({ AllowedOrigins }) => AllowedOrigins),
        [["https://reports.example.com"]],
      );

      const withoutCors = yield* declare({
        VersioningConfiguration: { Status: "Enabled" },
      });
      yield* stacks.apply(withoutCors);

      assert.isTrue(missing(yield* s3.getBucketCors(target).pipe(Effect.flip)));
      assert.strictEqual(
        (yield* s3.getBucketVersioning(target)).Status,
        "Enabled",
      );
      assert.isEmpty((yield* stacks.reconcile(withoutCors)).missing);

      yield* stacks.destroy(empty);

      yield* s3.headBucket(target).pipe(
        Effect.flatMap(() =>
          Effect.fail(new BucketStillPresent({ bucket: target.Bucket })),
        ),
        Effect.catchIf(missing, () => Effect.void),
        Effect.retry({
          schedule: Schedule.spaced("5 seconds"),
          times: 6,
          while: (failure) => failure instanceof BucketStillPresent,
        }),
      );
      assert.isEmpty(
        state.ownedResources(yield* state.readSavedStates(stackName)),
      );
    }).pipe(
      Effect.scoped,
      Effect.withSpan("S3BucketIntegration.updateAndDestroy"),
      Effect.provide(integrationLayer),
    ),
  180_000,
);

it.live(
  "A regional reports bucket retains ownership when a denied read blocks teardown or a report blocks replacement",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const model = yield* ResourceModel;
      const s3 = yield* makeS3Client;
      const environment = yield* AwsEnvironment;
      const { account, region } = yield* environment.resolve();
      const random = yield* SecureRandom.SecureRandom;
      const stackName = `nomoss-bucket-replace-${yield* random.uuidV4()}`;
      const empty = yield* stacks.Stack(
        stackName,
        Effect.succeed(() => undefined),
      );

      yield* Effect.addFinalizer((exit) =>
        stacks
          .destroy(empty)
          .pipe(
            Effect.when(Effect.succeed(Exit.isFailure(exit))),
            Effect.orDie,
            Effect.asVoid,
          ),
      );

      const declare = (BucketNamePrefix: string) =>
        stacks.Stack(
          stackName,
          AWSBucket({
            logicalId: "ReportStorage",
            props: { BucketNamePrefix, BucketNamespace: "account-regional" },
          }).pipe(
            Effect.map((bucket) => () => ({ BucketName: bucket.BucketName })),
          ),
        );
      const ownedBucketNames = () =>
        state.readSavedStates(stackName).pipe(
          Effect.flatMap((saved) =>
            Effect.forEach(state.ownedResources(saved), (node) =>
              model.decodeOutputs(node, AWSBucketOutputsSchema),
            ),
          ),
          Effect.map((owned) => owned.map(({ BucketName }) => BucketName)),
        );
      const original = yield* declare("nomoss-reports-");
      const {
        outputs: { BucketName },
      } = yield* stacks.apply(original);
      const suffix = `-${account}-${region}-an`;
      const target = { Bucket: BucketName, Key: "inventory.csv" };
      const report = "sku,count\nSKU-001,3\n";

      assert.isTrue(BucketName.endsWith(suffix));
      assert.deepStrictEqual(yield* ownedBucketNames(), [BucketName]);

      const denied = yield* stacks
        .destroy(empty)
        .pipe(Effect.provideService(DenyBucketRead, true), Effect.flip);

      assert.nestedPropertyVal(denied, "cause.statusCode", 403);
      assert.deepStrictEqual(yield* ownedBucketNames(), [BucketName]);
      yield* s3.headBucket({ Bucket: BucketName });

      yield* Effect.acquireRelease(
        s3.putObject({ ...target, Body: new TextEncoder().encode(report) }),
        () =>
          s3.deleteObject(target).pipe(
            Effect.catchIf(missing, () => Effect.void),
            Effect.orDie,
          ),
      );
      const replacement = yield* declare("nomoss-warehouse-");
      const rejected = yield* stacks.apply(replacement).pipe(Effect.flip);

      assert.nestedPropertyVal(rejected, "cause.code", "BucketNotEmpty");
      assert.include(yield* ownedBucketNames(), BucketName);
      const { Body } = yield* s3.getObject(target);
      assert.strictEqual(
        (yield* Body.pipe(Stream.decodeText(), Stream.runCollect)).join(""),
        report,
      );

      yield* s3.deleteObject(target);
      const {
        outputs: { BucketName: successor },
      } = yield* stacks.apply(replacement);

      assert.notStrictEqual(successor, BucketName);
      assert.isTrue(successor.endsWith(suffix));
      assert.deepStrictEqual(yield* ownedBucketNames(), [successor]);
      assert.isTrue(
        missing(yield* s3.headBucket({ Bucket: BucketName }).pipe(Effect.flip)),
      );

      yield* stacks.destroy(empty);

      assert.isEmpty(yield* ownedBucketNames());
      assert.isTrue(
        missing(yield* s3.headBucket({ Bucket: successor }).pipe(Effect.flip)),
      );
    }).pipe(
      Effect.scoped,
      Effect.withSpan("S3BucketIntegration.replaceRegionalBucket"),
      Effect.provide(bucketIntegrationLayer(configurableReadLayer)),
    ),
  180_000,
);

it.live(
  "A reports stack retains an external cost tag when it enables ABAC and later withdraws its own tag",
  () =>
    Effect.gen(function* () {
      const { stacks, empty, declare } = yield* reportStack("bucket-abac");
      const s3 = yield* makeS3Client;
      const control = yield* makeS3ControlClient;
      const environment = yield* AwsEnvironment;
      const { account: AccountId } = yield* environment.resolve();
      const initialTag = { Key: "Reports", Value: "daily" };
      const initial = yield* declare({ Tags: [initialTag] });
      const {
        outputs: { BucketName: Bucket, Arn: ResourceArn },
      } = yield* stacks.apply(initial);
      const target = { Bucket };

      assert.deepStrictEqual((yield* s3.getBucketTagging(target)).TagSet, [
        initialTag,
      ]);

      const costTag = { Key: "CostCenter", Value: "finance" };
      yield* s3.putBucketTagging({
        ...target,
        Tagging: { TagSet: [initialTag, costTag] },
      });
      const revisedTag = { Key: "Reports", Value: "weekly" };
      const withAbac = yield* declare({
        AbacStatus: "Enabled",
        Tags: [revisedTag],
      });

      yield* stacks.apply(withAbac);

      assert.strictEqual(
        (yield* s3.getBucketAbac(target)).AbacStatus?.Status,
        "Enabled",
      );
      const { Tags } = yield* control.listTagsForResource({
        AccountId,
        ResourceArn,
      });
      assert.isDefined(Tags);
      assert.sameDeepMembers(Array.from(Tags), [revisedTag, costTag]);

      const withoutAbac = yield* declare({});
      yield* stacks.apply(withoutAbac);

      assert.strictEqual(
        (yield* s3.getBucketAbac(target)).AbacStatus?.Status,
        "Disabled",
      );
      assert.deepStrictEqual((yield* s3.getBucketTagging(target)).TagSet, [
        costTag,
      ]);

      yield* stacks.destroy(empty);
    }).pipe(
      Effect.scoped,
      Effect.withSpan("S3BucketIntegration.reconcileTags"),
      Effect.provide(integrationLayer),
    ),
  180_000,
);

it.live(
  "A reports bucket stops routing logs and notifications, removes its metric, and preserves a separately configured metric",
  () =>
    Effect.gen(function* () {
      const logs = yield* reportStack("logs");
      const reports = yield* reportStack("reports-settings");
      const s3 = yield* makeS3Client;

      const logDeclaration = yield* logs.declare({
        AccessControl: "LogDeliveryWrite",
        OwnershipControls: {
          Rules: [{ ObjectOwnership: "BucketOwnerPreferred" }],
        },
      });

      const {
        outputs: { BucketName: DestinationBucketName },
      } = yield* logs.stacks.apply(logDeclaration);

      const logTarget = { Bucket: DestinationBucketName };
      const acl = yield* s3.getBucketAcl(logTarget);
      const logDelivery = "http://acs.amazonaws.com/groups/s3/LogDelivery";

      assert.strictEqual(
        (yield* s3.getBucketOwnershipControls(logTarget)).OwnershipControls
          ?.Rules[0]?.ObjectOwnership,
        "BucketOwnerPreferred",
      );
      assert.isDefined(acl.Grants);
      assert.sameMembers(
        acl.Grants.filter(({ Grantee }) => Grantee?.URI === logDelivery).map(
          ({ Permission }) => Permission,
        ),
        ["WRITE", "READ_ACP"],
      );

      const LoggingConfiguration = {
        DestinationBucketName,
        LogFilePrefix: "reports/",
      };
      const logged = yield* reports.declare({ LoggingConfiguration });
      const {
        outputs: { BucketName: Bucket },
      } = yield* reports.stacks.apply(logged);
      const target = { Bucket };

      assert.strictEqual(
        (yield* s3.getBucketLogging(target)).LoggingEnabled?.TargetBucket,
        DestinationBucketName,
      );

      const NotificationConfiguration = {
        EventBridgeConfiguration: { EventBridgeEnabled: true },
      };
      const notified = yield* reports.declare({
        LoggingConfiguration,
        NotificationConfiguration,
      });
      yield* reports.stacks.apply(notified);

      assert.isDefined(
        (yield* s3.getBucketNotificationConfiguration(target))
          .EventBridgeConfiguration,
      );

      const measured = yield* reports.declare({
        LoggingConfiguration,
        NotificationConfiguration,
        MetricsConfigurations: [{ Id: "reports", Prefix: "reports/" }],
      });
      yield* reports.stacks.apply(measured);

      assert.strictEqual(
        (yield* s3.getBucketMetricsConfiguration({ ...target, Id: "reports" }))
          .MetricsConfiguration?.Id,
        "reports",
      );

      yield* s3.putBucketMetricsConfiguration({
        ...target,
        Id: "archive",
        MetricsConfiguration: { Id: "archive", Filter: { Prefix: "archive/" } },
      });
      const withoutDelivery = yield* reports.declare({});
      yield* reports.stacks.apply(withoutDelivery);

      assert.isUndefined((yield* s3.getBucketLogging(target)).LoggingEnabled);
      assert.isUndefined(
        (yield* s3.getBucketNotificationConfiguration(target))
          .EventBridgeConfiguration,
      );
      assert.isTrue(
        missing(
          yield* s3
            .getBucketMetricsConfiguration({ ...target, Id: "reports" })
            .pipe(Effect.flip),
        ),
      );
      assert.strictEqual(
        (yield* s3.getBucketMetricsConfiguration({ ...target, Id: "archive" }))
          .MetricsConfiguration?.Id,
        "archive",
      );

      const enforced = yield* logs.declare({
        OwnershipControls: {
          Rules: [{ ObjectOwnership: "BucketOwnerEnforced" }],
        },
      });
      yield* logs.stacks.apply(enforced);

      assert.strictEqual(
        (yield* s3.getBucketOwnershipControls(logTarget)).OwnershipControls
          ?.Rules[0]?.ObjectOwnership,
        "BucketOwnerEnforced",
      );
      const { Grants } = yield* s3.getBucketAcl(logTarget);
      assert.isDefined(Grants);
      assert.isFalse(
        Grants.some(({ Grantee }) => Grantee?.URI === logDelivery),
      );

      yield* reports.stacks.destroy(reports.empty);
      yield* logs.stacks.destroy(logs.empty);
    }).pipe(
      Effect.scoped,
      Effect.withSpan("S3BucketIntegration.withdrawDelivery"),
      Effect.provide(integrationLayer),
    ),
  180_000,
);

it.live(
  "A new report uses default S3 encryption after the stack clears its KMS configuration",
  () =>
    Effect.gen(function* () {
      const { stacks, declare, empty } =
        yield* reportStack("encrypted-reports");
      const s3 = yield* makeS3Client;
      const encrypted = yield* declare({
        BucketEncryption: {
          ServerSideEncryptionConfiguration: [
            { ServerSideEncryptionByDefault: { SSEAlgorithm: "aws:kms" } },
          ],
        },
      });
      const {
        outputs: { BucketName: Bucket },
      } = yield* stacks.apply(encrypted);
      const target = { Bucket, Key: "inventory.csv" };

      const configured = yield* s3.getBucketEncryption({ Bucket });
      assert.strictEqual(
        configured.ServerSideEncryptionConfiguration?.Rules[0]
          ?.ApplyServerSideEncryptionByDefault?.SSEAlgorithm,
        "aws:kms",
      );

      yield* stacks.apply(yield* declare({}));
      const report = new TextEncoder().encode("sku,count\nSKU-001,3\n");
      yield* Effect.acquireRelease(
        s3.putObject({ ...target, Body: report }),
        () =>
          s3.deleteObject(target).pipe(
            Effect.catchIf(missing, () => Effect.void),
            Effect.orDie,
          ),
      );

      assert.strictEqual(
        (yield* s3.headObject(target)).ServerSideEncryption,
        "AES256",
      );

      yield* s3.deleteObject(target);
      yield* stacks.destroy(empty);
    }).pipe(
      Effect.scoped,
      Effect.withSpan("S3BucketIntegration.resetEncryption"),
      Effect.provide(integrationLayer),
    ),
  180_000,
);

it.live(
  "A locked reports bucket stays versioned when an update requests suspension",
  () =>
    Effect.gen(function* () {
      const { stacks, declare, empty } = yield* reportStack("locked-reports");
      const s3 = yield* makeS3Client;
      const locked = yield* declare({ ObjectLockEnabled: true });
      const {
        outputs: { BucketName: Bucket },
      } = yield* stacks.apply(locked);
      const target = { Bucket };

      const suspension = yield* declare({
        ObjectLockEnabled: true,
        VersioningConfiguration: { Status: "Suspended" },
      });
      const rejected = yield* stacks.apply(suspension).pipe(Effect.flip);

      assert.nestedPropertyVal(
        rejected,
        "cause._tag",
        "InvalidBucketConfiguration",
      );
      assert.strictEqual(
        (yield* s3.getObjectLockConfiguration(target)).ObjectLockConfiguration
          ?.ObjectLockEnabled,
        "Enabled",
      );
      assert.strictEqual(
        (yield* s3.getBucketVersioning(target)).Status,
        "Enabled",
      );

      yield* stacks.destroy(empty);
    }).pipe(
      Effect.scoped,
      Effect.withSpan("S3BucketIntegration.preserveObjectLock"),
      Effect.provide(integrationLayer),
    ),
  180_000,
);

it.live(
  "A reports bucket keeps its identity after rejected replication updates and can retry when both buckets are versioned",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const model = yield* ResourceModel;
      const s3 = yield* makeS3Client;
      const random = yield* SecureRandom.SecureRandom;
      const roleName = `nomoss-replication-role-${yield* random.uuidV4()}`;
      const emptyRole = yield* stacks.Stack(
        roleName,
        Effect.succeed(() => undefined),
      );

      yield* Effect.addFinalizer((exit) =>
        stacks
          .destroy(emptyRole)
          .pipe(
            Effect.when(Effect.succeed(Exit.isFailure(exit))),
            Effect.orDie,
            Effect.asVoid,
          ),
      );

      const archive = yield* reportStack("archive-replica");
      const reports = yield* reportStack("report-replication");
      const {
        outputs: { Arn: archiveArn },
      } = yield* stacks.apply(yield* archive.declare({}));
      const {
        outputs: { BucketName: Bucket, Arn: sourceArn },
      } = yield* stacks.apply(yield* reports.declare({}));
      const target = { Bucket };
      const roleDeclaration = yield* stacks.Stack(
        roleName,
        AWSRole({
          logicalId: "ReportReplicationRole",
          props: {
            RoleName: roleName,
            AssumeRolePolicyDocument: {
              Version: "2012-10-17",
              Statement: [
                {
                  Effect: "Allow",
                  Principal: { Service: "s3.amazonaws.com" },
                  Action: "sts:AssumeRole",
                },
              ],
            },
            Policies: [
              {
                PolicyName: "ReplicateReports",
                PolicyDocument: {
                  Version: "2012-10-17",
                  Statement: [
                    {
                      Effect: "Allow",
                      Action: [
                        "s3:GetReplicationConfiguration",
                        "s3:ListBucket",
                      ],
                      Resource: sourceArn,
                    },
                    {
                      Effect: "Allow",
                      Action: [
                        "s3:GetObjectVersionForReplication",
                        "s3:GetObjectVersionAcl",
                        "s3:GetObjectVersionTagging",
                      ],
                      Resource: `${sourceArn}/reports/*`,
                    },
                    {
                      Effect: "Allow",
                      Action: [
                        "s3:ReplicateObject",
                        "s3:ReplicateDelete",
                        "s3:ReplicateTags",
                      ],
                      Resource: `${archiveArn}/reports/*`,
                    },
                  ],
                },
              },
            ],
          },
        }).pipe(Effect.map((role) => () => ({ Arn: role.Arn }))),
      );
      const {
        outputs: { Arn: Role },
      } = yield* stacks.apply(roleDeclaration);

      const VersioningConfiguration = { Status: "Enabled" } as const;
      const ReplicationConfiguration = {
        Role,
        Rules: [
          {
            Id: "reports",
            Destination: { Bucket: archiveArn },
            Status: "Enabled",
            Prefix: "reports/",
          },
        ],
      } satisfies AWSBucketProps["ReplicationConfiguration"];
      const unversioned = yield* reports.declare({ ReplicationConfiguration });
      const missingSourceVersioning = yield* stacks
        .apply(unversioned)
        .pipe(Effect.flip);

      assert.nestedPropertyVal(
        missingSourceVersioning,
        "cause.code",
        "InvalidRequest",
      );

      const replicated = yield* reports.declare({
        ReplicationConfiguration,
        VersioningConfiguration,
      });
      const missingArchiveVersioning = yield* stacks
        .apply(replicated)
        .pipe(Effect.flip);

      assert.nestedPropertyVal(
        missingArchiveVersioning,
        "cause.code",
        "InvalidRequest",
      );
      const owned = state.ownedResources(
        yield* state.readSavedStates(reports.stackName),
      );
      const savedOutputs = yield* Effect.forEach(owned, (node) =>
        model.decodeOutputs(node, AWSBucketOutputsSchema),
      );
      assert.deepStrictEqual(
        savedOutputs.map(({ BucketName }) => BucketName),
        [Bucket],
      );

      const versionedArchive = yield* archive.declare({
        VersioningConfiguration,
      });
      yield* stacks.apply(versionedArchive);
      const applied = yield* stacks.apply(replicated);
      const current = yield* s3.getBucketReplication(target).pipe(
        Effect.retry({
          schedule: Schedule.spaced("1 second"),
          times: 10,
          while: missing,
        }),
      );

      assert.strictEqual(applied.outputs.BucketName, Bucket);
      assert.strictEqual(current.ReplicationConfiguration?.Role, Role);
      assert.strictEqual(
        current.ReplicationConfiguration?.Rules[0]?.Destination.Bucket,
        archiveArn,
      );

      yield* stacks.destroy(reports.empty);
      yield* stacks.destroy(archive.empty);
      yield* stacks.destroy(emptyRole);
    }).pipe(
      Effect.scoped,
      Effect.withSpan("S3BucketIntegration.enableReplication"),
      Effect.provide(integrationLayer),
    ),
  180_000,
);

it.live(
  "A reports bucket rejects ORC and Parquet analytics exports before adding a configuration",
  () =>
    Effect.gen(function* () {
      const { stacks, declare, empty } = yield* reportStack("report-analytics");
      const s3 = yield* makeS3Client;
      const base = yield* declare({});
      const {
        outputs: { BucketName: Bucket, Arn: BucketArn },
      } = yield* stacks.apply(base);
      const Id = "report-storage";

      yield* Effect.forEach(["ORC", "Parquet"] as const, (Format) =>
        Effect.gen(function* () {
          const exportAnalytics = yield* declare({
            AnalyticsConfigurations: [
              {
                Id,
                Prefix: "reports/",
                StorageClassAnalysis: {
                  DataExport: {
                    OutputSchemaVersion: "V_1",
                    Destination: { BucketArn, Format },
                  },
                },
              },
            ],
          });
          const rejected = yield* stacks
            .apply(exportAnalytics)
            .pipe(Effect.flip);

          assert.nestedPropertyVal(
            rejected,
            "cause._tag",
            "InvalidBucketConfiguration",
          );
          assert.nestedPropertyVal(
            rejected,
            "cause.message",
            "S3 storage class analysis can export only CSV. Use S3 Inventory for ORC or Parquet.",
          );
        }),
      );

      const analytics = yield* s3
        .getBucketAnalyticsConfiguration({ Bucket, Id })
        .pipe(Effect.flip);

      assert.isTrue(missing(analytics));
      yield* s3.headBucket({ Bucket });

      yield* stacks.destroy(empty);
    }).pipe(
      Effect.scoped,
      Effect.withSpan("S3BucketIntegration.rejectAnalyticsFormat"),
      Effect.provide(integrationLayer),
    ),
  180_000,
);
