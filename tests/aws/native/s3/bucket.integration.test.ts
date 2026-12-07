import { NodeServices } from "@effect/platform-node";
import { assert, describe, it } from "@effect/vitest";
import { makeS3Client } from "@nomoss/aws/s3";
import type { HeadBucketRequest } from "@nomoss/aws/s3/schemas";
import { makeS3ControlClient } from "@nomoss/aws/s3-control";
import type { ListTagsForResourceRequest } from "@nomoss/aws/s3-control/schemas";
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
import { ResourceOperationInProgress } from "../../../../src/core/stack/resourceStackLifecycle.js";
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

const controlBucketNotVisible = Schema.is(
  Schema.TaggedStruct("AwsServiceError", {
    code: Schema.Literal("NoSuchResource"),
    statusCode: Schema.Literal(404),
  }),
);

/**
 * The readBucketControlTags function allows a confirmed bucket's tags to
 * become visible to S3 Control after an ABAC change. Other read failures
 * still fail the live workflow.
 *
 * @see ../../../../refs/aws-api-models/models/s3-control/service/2018-08-20/s3-control-2018-08-20.json (ListTagsForResource)
 */
const readBucketControlTags = Effect.fn(
  "S3BucketIntegration.readBucketControlTags",
)(function* (target: ListTagsForResourceRequest) {
  const control = yield* makeS3ControlClient;

  return yield* control.listTagsForResource(target).pipe(
    Effect.retry({
      schedule: Schedule.spaced("1 second"),
      times: 10,
      while: controlBucketNotVisible,
    }),
  );
});

class BucketStillPresent extends Data.TaggedError("BucketStillPresent")<{
  readonly bucket: string;
}> {}

/**
 * The waitForBucketDeletion function confirms provider cleanup after the
 * stack reports that it removed a bucket. A stale successful read gives
 * S3 time to expose the deletion; a denied read still fails the case.
 */
const waitForBucketDeletion = Effect.fn(
  "S3BucketIntegration.waitForBucketDeletion",
)(function* (target: HeadBucketRequest) {
  const s3 = yield* makeS3Client;

  yield* s3.headBucket(target).pipe(
    Effect.flatMap(() =>
      Effect.fail(new BucketStillPresent({ bucket: target.Bucket })),
    ),
    Effect.catchIf(missing, () => Effect.void),
    Effect.retry({
      schedule: Schedule.spaced("1 second"),
      times: 10,
      while: (failure) => failure instanceof BucketStillPresent,
    }),
  );
});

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

  const declare = (props: AWSBucketProps) => {
    const bucketProps = Match.value(props.BucketNamespace).pipe(
      Match.when("account-regional", () => props),
      Match.orElse(() => ({ ...props, BucketName: stackName })),
    );

    return stacks.Stack(
      stackName,
      AWSBucket({
        logicalId: "ReportStorage",
        props: bucketProps,
      }).pipe(
        Effect.map((bucket) => () => ({
          BucketName: bucket.BucketName,
          Arn: bucket.Arn,
        })),
      ),
    );
  };

  return { stackName, stacks, empty, declare };
});

const ownedBucketNames = Effect.fnUntraced(function* (stackName: string) {
  const state = yield* ResourceStateStore;
  const model = yield* ResourceModel;

  const saved = yield* state.readSavedStates(stackName);
  const buckets = yield* Effect.forEach(state.ownedResources(saved), (node) =>
    model.decodeOutputs(node, AWSBucketOutputsSchema),
  );

  return buckets.map(({ BucketName }) => BucketName);
});

/**
 * The replicationRole fixture gives S3 a role bound to the source reports
 * and destination archive used by the replication workflow.
 */
const replicationRole = Effect.fn("S3BucketIntegration.replicationRole")(
  function* (sourceArn: string, archiveArn: string) {
    const stacks = yield* ResourceStackOperations;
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
                    Action: ["s3:GetReplicationConfiguration", "s3:ListBucket"],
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

    return { Role, emptyRole };
  },
);

describe("Stack apply for bucket settings", () => {
  it.live(
    "saves journal identifiers without encryption settings after metadata is enabled",
    () =>
      Effect.gen(function* () {
        const { stackName, stacks, empty, declare } =
          yield* reportStack("metadata");
        const state = yield* ResourceStateStore;
        const model = yield* ResourceModel;
        const s3 = yield* makeS3Client;

        const baseline = yield* declare({});
        const configured = yield* declare({
          MetadataConfiguration: {
            JournalTableConfiguration: {
              RecordExpiration: { Expiration: "DISABLED" },
              EncryptionConfiguration: { SseAlgorithm: "AES256" },
            },
          },
        });

        const created = yield* stacks.apply(baseline);

        const target = { Bucket: created.outputs.BucketName };

        yield* Effect.addFinalizer(() =>
          s3.deleteBucketMetadataConfiguration(target).pipe(
            Effect.catchIf(missing, () => Effect.void),
            Effect.orDie,
          ),
        );

        yield* stacks.apply(configured);

        const saved = yield* state.readSavedStates(stackName);
        const [bucket] = state.ownedResources(saved);

        assert.isDefined(bucket);

        const outputs = yield* model.decodeOutputs(
          bucket,
          AWSBucketOutputsSchema,
        );
        const journal =
          outputs.MetadataConfiguration?.JournalTableConfiguration;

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
    "withdraws CORS while preserving the bucket and its versioning",
    () =>
      Effect.gen(function* () {
        const { stackName, stacks, empty, declare } =
          yield* reportStack("bucket");
        const state = yield* ResourceStateStore;
        const s3 = yield* makeS3Client;

        const initial = yield* declare({});

        const created = yield* stacks.apply(initial);

        const target = { Bucket: created.outputs.BucketName };
        const acl = yield* s3.getBucketAcl(target);
        const owner = acl.Owner?.ID;
        const fullControl = acl.Grants?.some(
          ({ Grantee, Permission }) =>
            Permission === "FULL_CONTROL" &&
            Grantee?.Type === "CanonicalUser" &&
            Grantee.ID === owner,
        );

        assert.strictEqual(target.Bucket, stackName);
        assert.isString(owner);
        assert.isTrue(fullControl);

        const VersioningConfiguration = { Status: "Enabled" } as const;
        const withCors = yield* declare({
          VersioningConfiguration,
          CorsConfiguration: {
            CorsRules: [
              {
                AllowedMethods: ["GET"],
                AllowedOrigins: ["https://reports.example.com"],
              },
            ],
          },
        });

        const applied = yield* stacks.apply(withCors);

        const versioningAfterApply = yield* s3.getBucketVersioning(target);
        const corsAfterApply = yield* s3.getBucketCors(target);

        assert.deepStrictEqual(applied.outputs, created.outputs);
        assert.strictEqual(versioningAfterApply.Status, "Enabled");
        assert.deepStrictEqual(
          corsAfterApply.CORSRules?.map(({ AllowedOrigins }) => AllowedOrigins),
          [["https://reports.example.com"]],
        );

        const withoutCors = yield* declare({ VersioningConfiguration });

        yield* stacks.apply(withoutCors);

        const corsAfterWithdrawal = yield* s3
          .getBucketCors(target)
          .pipe(Effect.flip);
        const versioningAfterWithdrawal = yield* s3.getBucketVersioning(target);
        const reconciliation = yield* stacks.reconcile(withoutCors);

        assert.isTrue(missing(corsAfterWithdrawal));
        assert.strictEqual(versioningAfterWithdrawal.Status, "Enabled");
        assert.isEmpty(reconciliation.missing);

        yield* stacks.destroy(empty);

        yield* waitForBucketDeletion(target);
        const savedAfterDestroy = yield* state.readSavedStates(stackName);

        assert.isEmpty(state.ownedResources(savedAfterDestroy));
      }).pipe(
        Effect.scoped,
        Effect.withSpan("S3BucketIntegration.updateAndDestroy"),
        Effect.provide(integrationLayer),
      ),
    180_000,
  );

  it.live(
    "clears withdrawn delivery settings while preserving an external metric",
    () =>
      Effect.gen(function* () {
        const logs = yield* reportStack("logs");
        const reports = yield* reportStack("reports-settings");
        const s3 = yield* makeS3Client;
        const logDelivery = "http://acs.amazonaws.com/groups/s3/LogDelivery";

        const logDeclaration = yield* logs.declare({
          AccessControl: "LogDeliveryWrite",
          OwnershipControls: {
            Rules: [{ ObjectOwnership: "BucketOwnerPreferred" }],
          },
        });

        const logBucket = yield* logs.stacks.apply(logDeclaration);

        const logTarget = { Bucket: logBucket.outputs.BucketName };
        const logAcl = yield* s3.getBucketAcl(logTarget);
        const logOwnership = yield* s3.getBucketOwnershipControls(logTarget);
        const logGrants = logAcl.Grants?.filter(
          ({ Grantee }) => Grantee?.URI === logDelivery,
        );

        assert.strictEqual(
          logOwnership.OwnershipControls?.Rules[0]?.ObjectOwnership,
          "BucketOwnerPreferred",
        );
        assert.sameMembers(
          logGrants?.map(({ Permission }) => Permission) ?? [],
          ["WRITE", "READ_ACP"],
        );

        const reportsMetricId = "reports";
        const withDelivery = yield* reports.declare({
          LoggingConfiguration: {
            DestinationBucketName: logTarget.Bucket,
            LogFilePrefix: "reports/",
          },
          NotificationConfiguration: {
            EventBridgeConfiguration: { EventBridgeEnabled: true },
          },
          MetricsConfigurations: [{ Id: reportsMetricId, Prefix: "reports/" }],
        });

        const reportBucket = yield* reports.stacks.apply(withDelivery);

        const target = { Bucket: reportBucket.outputs.BucketName };
        const reportsMetric = { ...target, Id: reportsMetricId };
        const initialSettings = yield* Effect.all({
          delivery: s3.getBucketLogging(target),
          notifications: s3.getBucketNotificationConfiguration(target),
          metric: s3.getBucketMetricsConfiguration(reportsMetric),
        });

        assert.strictEqual(
          initialSettings.delivery.LoggingEnabled?.TargetBucket,
          logTarget.Bucket,
        );
        assert.isDefined(
          initialSettings.notifications.EventBridgeConfiguration,
        );
        assert.strictEqual(
          initialSettings.metric.MetricsConfiguration?.Id,
          reportsMetricId,
        );

        const archiveMetric = { ...target, Id: "archive" };

        yield* s3.putBucketMetricsConfiguration({
          ...archiveMetric,
          MetricsConfiguration: {
            Id: archiveMetric.Id,
            Filter: { Prefix: "archive/" },
          },
        });

        const withoutDelivery = yield* reports.declare({});

        yield* reports.stacks.apply(withoutDelivery);

        const deliveryAfterWithdrawal = yield* s3.getBucketLogging(target);
        const notificationsAfterWithdrawal =
          yield* s3.getBucketNotificationConfiguration(target);
        const removedMetric = yield* s3
          .getBucketMetricsConfiguration(reportsMetric)
          .pipe(Effect.flip);
        const retainedMetric =
          yield* s3.getBucketMetricsConfiguration(archiveMetric);

        assert.isUndefined(deliveryAfterWithdrawal.LoggingEnabled);
        assert.isUndefined(
          notificationsAfterWithdrawal.EventBridgeConfiguration,
        );
        assert.isTrue(missing(removedMetric));
        assert.strictEqual(
          retainedMetric.MetricsConfiguration?.Id,
          archiveMetric.Id,
        );

        const enforced = yield* logs.declare({
          OwnershipControls: {
            Rules: [{ ObjectOwnership: "BucketOwnerEnforced" }],
          },
        });

        yield* logs.stacks.apply(enforced);

        const ownershipAfterWithdrawal =
          yield* s3.getBucketOwnershipControls(logTarget);
        const aclAfterWithdrawal = yield* s3.getBucketAcl(logTarget);
        const logGrantRemains = aclAfterWithdrawal.Grants?.some(
          ({ Grantee }) => Grantee?.URI === logDelivery,
        );

        assert.strictEqual(
          ownershipAfterWithdrawal.OwnershipControls?.Rules[0]?.ObjectOwnership,
          "BucketOwnerEnforced",
        );
        assert.isFalse(logGrantRemains);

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
    "restores default encryption for new reports after KMS is withdrawn",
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

        const created = yield* stacks.apply(encrypted);

        const bucket = { Bucket: created.outputs.BucketName };
        const configured = yield* s3.getBucketEncryption(bucket);
        const defaultRule =
          configured.ServerSideEncryptionConfiguration?.Rules[0];

        assert.strictEqual(
          defaultRule?.ApplyServerSideEncryptionByDefault?.SSEAlgorithm,
          "aws:kms",
        );

        const withoutKms = yield* declare({});

        yield* stacks.apply(withoutKms);

        const target = { ...bucket, Key: "inventory.csv" };
        const report = new TextEncoder().encode("sku,count\nSKU-001,3\n");

        yield* Effect.acquireRelease(
          s3.putObject({ ...target, Body: report }),
          () =>
            s3.deleteObject(target).pipe(
              Effect.catchIf(missing, () => Effect.void),
              Effect.orDie,
            ),
        );

        const uploaded = yield* s3.headObject(target);

        assert.strictEqual(uploaded.ServerSideEncryption, "AES256");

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
    "keeps Object Lock and versioning after a request to suspend versioning",
    () =>
      Effect.gen(function* () {
        const { stacks, declare, empty } = yield* reportStack("locked-reports");
        const s3 = yield* makeS3Client;

        const locked = yield* declare({ ObjectLockEnabled: true });

        const created = yield* stacks.apply(locked);

        const target = { Bucket: created.outputs.BucketName };
        const suspension = yield* declare({
          ObjectLockEnabled: true,
          VersioningConfiguration: { Status: "Suspended" },
        });

        const rejected = yield* stacks.apply(suspension).pipe(Effect.flip);

        const lockAfterRejection = yield* s3.getObjectLockConfiguration(target);
        const versioningAfterRejection = yield* s3.getBucketVersioning(target);

        assert.nestedPropertyVal(
          rejected,
          "cause.cause._tag",
          "InvalidBucketConfiguration",
        );
        assert.strictEqual(
          lockAfterRejection.ObjectLockConfiguration?.ObjectLockEnabled,
          "Enabled",
        );
        assert.strictEqual(versioningAfterRejection.Status, "Enabled");

        yield* stacks.destroy(empty);
      }).pipe(
        Effect.scoped,
        Effect.withSpan("S3BucketIntegration.preserveObjectLock"),
        Effect.provide(integrationLayer),
      ),
    180_000,
  );

  it.live(
    "accepts a corrected declaration after rejecting ORC and Parquet analytics exports",
    () =>
      Effect.gen(function* () {
        const { stacks, declare, empty } =
          yield* reportStack("report-analytics");
        const s3 = yield* makeS3Client;

        const base = yield* declare({});

        const created = yield* stacks.apply(base);

        const { BucketName: Bucket, Arn: BucketArn } = created.outputs;
        const target = { Bucket, Id: "report-storage" };

        yield* Effect.forEach(["ORC", "Parquet"] as const, (Format) =>
          Effect.gen(function* () {
            const exportAnalytics = yield* declare({
              AnalyticsConfigurations: [
                {
                  Id: target.Id,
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
              "ResourceUpdateRejected",
            );
            assert.nestedPropertyVal(
              rejected,
              "cause.cause._tag",
              "InvalidBucketConfiguration",
            );
            assert.nestedPropertyVal(
              rejected,
              "cause.cause.message",
              "S3 storage class analysis can export only CSV. Use S3 Inventory for ORC or Parquet.",
            );
          }),
        );

        const rejectedConfiguration = yield* s3
          .getBucketAnalyticsConfiguration(target)
          .pipe(Effect.flip);

        assert.isTrue(missing(rejectedConfiguration));

        const corrected = yield* declare({
          AnalyticsConfigurations: [
            { Id: target.Id, Prefix: "reports/", StorageClassAnalysis: {} },
          ],
        });

        const applied = yield* stacks.apply(corrected);

        const { AnalyticsConfiguration } =
          yield* s3.getBucketAnalyticsConfiguration(target);

        assert.strictEqual(applied.outputs.BucketName, Bucket);
        assert.deepStrictEqual(AnalyticsConfiguration?.Filter, {
          Prefix: "reports/",
        });
        assert.isUndefined(
          AnalyticsConfiguration?.StorageClassAnalysis.DataExport,
        );

        yield* stacks.destroy(empty);

        yield* waitForBucketDeletion({ Bucket });
      }).pipe(
        Effect.scoped,
        Effect.withSpan("S3BucketIntegration.rejectAnalyticsFormat"),
        Effect.provide(integrationLayer),
      ),
    180_000,
  );
});

describe("Stack recovery for S3 changes", () => {
  it.live(
    "retains account-regional ownership when destroy cannot read the bucket",
    () =>
      Effect.gen(function* () {
        const { stackName, stacks, empty, declare } =
          yield* reportStack("regional-removal");
        const environment = yield* AwsEnvironment;
        const s3 = yield* makeS3Client;

        const { account, region } = yield* environment.resolve();
        const declaration = yield* declare({
          BucketNamePrefix: "nomoss-reports-",
          BucketNamespace: "account-regional",
        });

        const created = yield* stacks.apply(declaration);

        const target = {
          Bucket: created.outputs.BucketName,
          ExpectedBucketOwner: account,
        };
        const initialOwnership = yield* ownedBucketNames(stackName);

        assert.isTrue(target.Bucket.endsWith(`-${account}-${region}-an`));
        assert.deepStrictEqual(initialOwnership, [target.Bucket]);

        const denied = yield* stacks
          .destroy(empty)
          .pipe(Effect.provideService(DenyBucketRead, true), Effect.flip);

        const ownershipAfterDenial = yield* ownedBucketNames(stackName);
        yield* s3.headBucket(target).pipe(
          Effect.retry({
            schedule: Schedule.spaced("1 second"),
            times: 10,
            while: missing,
          }),
        );

        assert.nestedPropertyVal(denied, "cause.statusCode", 403);
        assert.deepStrictEqual(ownershipAfterDenial, [target.Bucket]);

        const blockedApply = yield* stacks.apply(declaration).pipe(Effect.flip);

        assert.instanceOf(blockedApply, ResourceOperationInProgress);

        yield* stacks.destroy(empty);

        yield* waitForBucketDeletion(target);
        const remaining = yield* ownedBucketNames(stackName);

        assert.isEmpty(remaining);
      }).pipe(
        Effect.scoped,
        Effect.withSpan("S3BucketIntegration.retryDeniedRemoval"),
        Effect.provide(bucketIntegrationLayer(configurableReadLayer)),
      ),
    180_000,
  );

  it.live(
    "resumes account-regional replacement after the blocking report is removed",
    () =>
      Effect.gen(function* () {
        const { stackName, stacks, empty, declare } = yield* reportStack(
          "regional-replacement",
        );
        const environment = yield* AwsEnvironment;
        const s3 = yield* makeS3Client;

        const { account, region } = yield* environment.resolve();
        const original = yield* declare({
          BucketNamePrefix: "nomoss-inventory-",
          BucketNamespace: "account-regional",
        });

        const created = yield* stacks.apply(original);

        const source = {
          Bucket: created.outputs.BucketName,
          ExpectedBucketOwner: account,
        };
        const reportTarget = { ...source, Key: "inventory.csv" };
        const report = "sku,count\nSKU-001,3\n";

        yield* Effect.acquireRelease(
          s3.putObject({
            ...reportTarget,
            Body: new TextEncoder().encode(report),
          }),
          () =>
            s3.deleteObject(reportTarget).pipe(
              Effect.catchIf(missing, () => Effect.void),
              Effect.orDie,
            ),
        );

        const replacement = yield* declare({
          BucketNamePrefix: "nomoss-warehouse-",
          BucketNamespace: "account-regional",
        });

        const rejected = yield* stacks.apply(replacement).pipe(Effect.flip);

        const ownershipAfterRejection = yield* ownedBucketNames(stackName);
        const { Body } = yield* s3.getObject(reportTarget);
        const retainedReport = yield* Body.pipe(
          Stream.decodeText(),
          Stream.runCollect,
        );

        assert.nestedPropertyVal(rejected, "cause.code", "BucketNotEmpty");
        assert.include(ownershipAfterRejection, source.Bucket);
        assert.strictEqual(retainedReport.join(""), report);

        yield* s3.deleteObject(reportTarget);

        const replaced = yield* stacks.apply(replacement);

        const successor = {
          Bucket: replaced.outputs.BucketName,
          ExpectedBucketOwner: account,
        };
        const ownershipAfterReplacement = yield* ownedBucketNames(stackName);

        assert.notStrictEqual(successor.Bucket, source.Bucket);
        assert.isTrue(successor.Bucket.endsWith(`-${account}-${region}-an`));
        assert.deepStrictEqual(ownershipAfterReplacement, [successor.Bucket]);

        yield* waitForBucketDeletion(source);

        yield* stacks.destroy(empty);

        yield* waitForBucketDeletion(successor);
        const remaining = yield* ownedBucketNames(stackName);

        assert.isEmpty(remaining);
      }).pipe(
        Effect.scoped,
        Effect.withSpan("S3BucketIntegration.replaceRegionalBucket"),
        Effect.provide(integrationLayer),
      ),
    180_000,
  );

  it.live(
    "completes replication on the same bucket after both buckets are versioned",
    () =>
      Effect.gen(function* () {
        const stacks = yield* ResourceStackOperations;
        const s3 = yield* makeS3Client;
        const archive = yield* reportStack("archive-replica");
        const reports = yield* reportStack("report-replication");

        const archiveDeclaration = yield* archive.declare({});
        const reportsDeclaration = yield* reports.declare({});

        const archiveBucket = yield* stacks.apply(archiveDeclaration);
        const sourceBucket = yield* stacks.apply(reportsDeclaration);

        const { Arn: archiveArn } = archiveBucket.outputs;
        const { BucketName: Bucket, Arn: sourceArn } = sourceBucket.outputs;
        const target = { Bucket };
        const { Role, emptyRole } = yield* replicationRole(
          sourceArn,
          archiveArn,
        );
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

        const unversioned = yield* reports.declare({
          ReplicationConfiguration,
        });

        const missingSourceVersioning = yield* stacks
          .apply(unversioned)
          .pipe(Effect.flip);

        const sourceBeforeVersioning = yield* s3.getBucketVersioning(target);

        assert.nestedPropertyVal(
          missingSourceVersioning,
          "cause._tag",
          "ResourceUpdateRejected",
        );
        assert.nestedPropertyVal(
          missingSourceVersioning,
          "cause.cause.code",
          "InvalidRequest",
        );
        assert.isUndefined(sourceBeforeVersioning.Status);

        const replicated = yield* reports.declare({
          ReplicationConfiguration,
          VersioningConfiguration,
        });

        const missingArchiveVersioning = yield* stacks
          .apply(replicated)
          .pipe(Effect.flip);

        const sourceAfterRejection = yield* s3.getBucketVersioning(target);
        const ownedAfterRejection = yield* ownedBucketNames(reports.stackName);

        assert.nestedPropertyVal(
          missingArchiveVersioning,
          "cause.code",
          "InvalidRequest",
        );
        assert.strictEqual(sourceAfterRejection.Status, "Enabled");
        assert.deepStrictEqual(ownedAfterRejection, [Bucket]);

        const changedRequest = yield* stacks
          .apply(unversioned)
          .pipe(Effect.flip);

        assert.instanceOf(changedRequest, ResourceOperationInProgress);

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
        const replication = current.ReplicationConfiguration;

        assert.strictEqual(applied.outputs.BucketName, Bucket);
        assert.strictEqual(replication?.Role, Role);
        assert.strictEqual(
          replication?.Rules[0]?.Destination.Bucket,
          archiveArn,
        );

        yield* stacks.destroy(reports.empty);
        yield* stacks.destroy(archive.empty);
        yield* stacks.destroy(emptyRole);

        yield* waitForBucketDeletion(target);
        yield* waitForBucketDeletion({
          Bucket: archiveBucket.outputs.BucketName,
        });

        const remainingReports = yield* ownedBucketNames(reports.stackName);
        const remainingArchive = yield* ownedBucketNames(archive.stackName);

        assert.isEmpty(remainingReports);
        assert.isEmpty(remainingArchive);
      }).pipe(
        Effect.scoped,
        Effect.withSpan("S3BucketIntegration.enableReplication"),
        Effect.provide(integrationLayer),
      ),
    180_000,
  );
});

describe("Stack apply for bucket tags", () => {
  it.live(
    "preserves an external cost tag when ABAC is enabled and later withdrawn",
    () =>
      Effect.gen(function* () {
        const { stacks, empty, declare } = yield* reportStack("bucket-abac");
        const s3 = yield* makeS3Client;
        const environment = yield* AwsEnvironment;

        const { account: AccountId } = yield* environment.resolve();
        const daily = { Key: "Reports", Value: "daily" };
        const initial = yield* declare({ Tags: [daily] });

        const created = yield* stacks.apply(initial);

        const { BucketName: Bucket, Arn: ResourceArn } = created.outputs;
        const target = { Bucket };
        const initialTagging = yield* s3.getBucketTagging(target);

        assert.deepStrictEqual(initialTagging.TagSet, [daily]);

        const costTag = { Key: "CostCenter", Value: "finance" };

        yield* s3.putBucketTagging({
          ...target,
          Tagging: { TagSet: [daily, costTag] },
        });

        const weekly = { Key: "Reports", Value: "weekly" };
        const withAbac = yield* declare({
          AbacStatus: "Enabled",
          Tags: [weekly],
        });

        yield* stacks.apply(withAbac);

        const enabledAbac = yield* s3.getBucketAbac(target);
        const enabledTagging = yield* readBucketControlTags({
          AccountId,
          ResourceArn,
        });
        const enabledTags = [...(enabledTagging.Tags ?? [])];

        assert.strictEqual(enabledAbac.AbacStatus?.Status, "Enabled");
        assert.sameDeepMembers(enabledTags, [weekly, costTag]);

        const withoutAbac = yield* declare({});

        yield* stacks.apply(withoutAbac);

        const disabledAbac = yield* s3.getBucketAbac(target);
        const remainingTagging = yield* s3.getBucketTagging(target);

        assert.strictEqual(disabledAbac.AbacStatus?.Status, "Disabled");
        assert.deepStrictEqual(remainingTagging.TagSet, [costTag]);

        yield* stacks.destroy(empty);
      }).pipe(
        Effect.scoped,
        Effect.withSpan("S3BucketIntegration.reconcileTags"),
        Effect.provide(integrationLayer),
      ),
    180_000,
  );

  it.live(
    "keeps ABAC disabled when a tag is invalid for S3 Control",
    () =>
      Effect.gen(function* () {
        const { stacks, declare, empty } = yield* reportStack("invalid-abac");
        const s3 = yield* makeS3Client;

        const daily = { Key: "Reports", Value: "daily" };
        const base = yield* declare({ Tags: [daily] });

        const created = yield* stacks.apply(base);

        const target = { Bucket: created.outputs.BucketName };
        const invalidEnable = yield* declare({
          AbacStatus: "Enabled",
          Tags: [{ Key: "Reports", Value: "daily!" }],
        });

        const rejected = yield* stacks.apply(invalidEnable).pipe(Effect.flip);

        const abacAfterRejection = yield* s3.getBucketAbac(target);
        const taggingAfterRejection = yield* s3.getBucketTagging(target);

        assert.nestedPropertyVal(
          rejected,
          "cause._tag",
          "ResourceUpdateRejected",
        );
        assert.strictEqual(abacAfterRejection.AbacStatus?.Status, "Disabled");
        assert.deepStrictEqual(taggingAfterRejection.TagSet, [daily]);

        yield* stacks.destroy(empty);
      }).pipe(
        Effect.scoped,
        Effect.withSpan("S3BucketIntegration.rejectAbacEnablement"),
        Effect.provide(integrationLayer),
      ),
    180_000,
  );

  it.live(
    "accepts a corrected tag after rejecting an update to an ABAC-enabled bucket",
    () =>
      Effect.gen(function* () {
        const { stacks, declare, empty } =
          yield* reportStack("bucket-tag-retry");
        const s3 = yield* makeS3Client;
        const environment = yield* AwsEnvironment;

        const { account: AccountId } = yield* environment.resolve();
        const daily = { Key: "Reports", Value: "daily" };
        const base = yield* declare({ Tags: [daily] });

        const created = yield* stacks.apply(base);

        const { BucketName: Bucket, Arn: ResourceArn } = created.outputs;
        const target = { Bucket };

        yield* s3.putBucketAbac({
          ...target,
          AbacStatus: { Status: "Enabled" },
          ChecksumAlgorithm: "SHA256",
        });

        yield* s3.getBucketAbac(target).pipe(
          Effect.repeat({
            until: ({ AbacStatus }) => AbacStatus?.Status === "Enabled",
            schedule: Schedule.spaced("1 second"),
          }),
          Effect.timeout("20 seconds"),
        );

        const VersioningConfiguration = { Status: "Enabled" } as const;
        const invalidUpdate = yield* declare({
          Tags: [{ Key: "Reports", Value: "daily!" }],
          VersioningConfiguration,
        });

        const rejected = yield* stacks.apply(invalidUpdate).pipe(Effect.flip);

        const versioningAfterRejection = yield* s3.getBucketVersioning(target);
        const taggingAfterRejection = yield* readBucketControlTags({
          AccountId,
          ResourceArn,
        });

        assert.nestedPropertyVal(
          rejected,
          "cause._tag",
          "ResourceUpdateRejected",
        );
        assert.isUndefined(versioningAfterRejection.Status);
        assert.deepStrictEqual(taggingAfterRejection.Tags, [daily]);

        const weekly = { Key: "Reports", Value: "weekly" };
        const corrected = yield* declare({
          Tags: [weekly],
          VersioningConfiguration,
        });

        const applied = yield* stacks.apply(corrected);

        const versioningAfterApply = yield* s3.getBucketVersioning(target);
        const taggingAfterApply = yield* readBucketControlTags({
          AccountId,
          ResourceArn,
        });

        assert.strictEqual(applied.outputs.BucketName, Bucket);
        assert.strictEqual(versioningAfterApply.Status, "Enabled");
        assert.deepStrictEqual(taggingAfterApply.Tags, [weekly]);

        yield* stacks.destroy(empty);

        yield* waitForBucketDeletion(target);
      }).pipe(
        Effect.scoped,
        Effect.withSpan("S3BucketIntegration.retryInvalidAbacTags"),
        Effect.provide(integrationLayer),
      ),
    180_000,
  );
});
