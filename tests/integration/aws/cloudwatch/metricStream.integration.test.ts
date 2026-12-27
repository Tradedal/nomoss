import { assert, it } from "@effect/vitest";
import { makeCloudWatchClient } from "@nomoss/aws-sdk/cloudwatch";
import { makeFirehoseClient } from "@nomoss/aws-sdk/firehose";
import { makeIAMClient } from "@nomoss/aws-sdk/iam";
import { makeS3Client } from "@nomoss/aws-sdk/s3";
import { type AwsPartition, AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect } from "effect";
import { AWSMetricStream } from "../../../../providers/aws/generated/resources/cloudwatch/metricstream.js";
import { AWSRole } from "../../../../providers/aws/generated/resources/iam/role.js";
import { AWSDeliveryStream } from "../../../../providers/aws/generated/resources/kinesisfirehose/deliverystream.js";
import { AWSBucket } from "../../../../providers/aws/generated/resources/s3/bucket.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const trust = (Service: string) => ({
  Version: "2012-10-17",
  Statement: [
    { Effect: "Allow", Principal: { Service }, Action: "sts:AssumeRole" },
  ],
});

const metrics = Effect.fnUntraced(function* (
  name: string,
  partition: AwsPartition,
  selection: "Orders" | "Returns",
) {
  const orders = yield* AWSBucket({
    logicalId: "OrderMetrics",
    props: { BucketName: `${name}-orders` },
  });
  const returns = yield* AWSBucket({
    logicalId: "ReturnMetrics",
    props: { BucketName: `${name}-returns` },
  });

  const deliveryRole = yield* AWSRole({
    logicalId: "WriteMetrics",
    props: {
      AssumeRolePolicyDocument: trust("firehose.amazonaws.com"),
      Policies: [
        {
          PolicyName: "DeliverToS3",
          PolicyDocument: {
            Version: "2012-10-17",
            Statement: [
              {
                Effect: "Allow",
                Action: [
                  "s3:GetBucketLocation",
                  "s3:ListBucket",
                  "s3:ListBucketMultipartUploads",
                ],
                Resource: [orders.output("Arn"), returns.output("Arn")],
              },
              {
                Effect: "Allow",
                Action: [
                  "s3:AbortMultipartUpload",
                  "s3:GetObject",
                  "s3:PutObject",
                ],
                Resource: [
                  `arn:${partition}:s3:::${name}-orders/*`,
                  `arn:${partition}:s3:::${name}-returns/*`,
                ],
              },
            ],
          },
        },
      ],
    },
  });

  const buckets = { Orders: orders, Returns: returns };

  const delivery = yield* AWSDeliveryStream({
    logicalId: "Delivery",
    props: {
      DeliveryStreamName: name,
      DeliveryStreamType: "DirectPut",
      ExtendedS3DestinationConfiguration: {
        BucketARN: buckets[selection],
        RoleARN: deliveryRole,
        Prefix: "metrics/",
      },
    },
  });

  const streamRole = yield* AWSRole({
    logicalId: "PublishMetrics",
    props: {
      AssumeRolePolicyDocument: trust(
        "streams.metrics.cloudwatch.amazonaws.com",
      ),
      Policies: [
        {
          PolicyName: "PublishToFirehose",
          PolicyDocument: {
            Version: "2012-10-17",
            Statement: [
              {
                Effect: "Allow",
                Action: ["firehose:PutRecord", "firehose:PutRecordBatch"],
                Resource: delivery.output("Arn"),
              },
            ],
          },
        },
      ],
    },
  });

  const stream = yield* AWSMetricStream({
    logicalId: "Metrics",
    props: {
      Name: name,
      RoleArn: streamRole,
      FirehoseArn: delivery,
      OutputFormat: "json",
      IncludeFilters: [
        { Namespace: `Nomoss/${name}`, MetricNames: [selection] },
      ],
    },
  });

  return () => ({
    metrics: stream.Arn,
    delivery: delivery.Arn,
    orders: orders.Arn,
    returns: returns.Arn,
    bucketNames: [orders.BucketName, returns.BucketName],
    roleNames: [deliveryRole.RoleName, streamRole.RoleName],
  });
});

it.live(
  "switching metrics and S3 buckets keeps both stream identities and updates the Firehose destination in place",
  () =>
    Effect.gen(function* () {
      const { aws, name, stacks } = yield* openAwsIntegrationStack("metrics");
      const cloudwatch = yield* makeCloudWatchClient;
      const firehose = yield* makeFirehoseClient;
      const iam = yield* makeIAMClient;
      const s3 = yield* makeS3Client;
      const state = yield* ResourceStateStore;

      const apply = (selection: "Orders" | "Returns") =>
        stacks
          .Stack(name, metrics(name, aws.partition, selection))
          .pipe(Effect.flatMap(stacks.apply));

      const read = cloudwatch.getMetricStream({ Name: name });
      const describe = firehose.describeDeliveryStream({
        DeliveryStreamName: name,
      });

      const { outputs: original } = yield* apply("Orders");
      const { DeliveryStreamDescription: initial } = yield* describe;

      assert.strictEqual(initial.DeliveryStreamARN, original.delivery);
      assert.strictEqual(
        initial.Destinations[0].ExtendedS3DestinationDescription?.BucketARN,
        original.orders,
      );
      assert.deepStrictEqual((yield* read).IncludeFilters, [
        { Namespace: `Nomoss/${name}`, MetricNames: ["Orders"] },
      ]);

      const { outputs: revised } = yield* apply("Returns");
      const { DeliveryStreamDescription: changed } = yield* describe;

      assert.deepStrictEqual(revised, original);
      assert.notStrictEqual(changed.VersionId, initial.VersionId);
      assert.strictEqual(
        changed.Destinations[0].DestinationId,
        initial.Destinations[0].DestinationId,
      );
      assert.strictEqual(
        changed.Destinations[0].ExtendedS3DestinationDescription?.BucketARN,
        original.returns,
      );
      assert.deepInclude(yield* read, {
        Arn: original.metrics,
        FirehoseArn: original.delivery,
        State: "running",
        IncludeFilters: [
          { Namespace: `Nomoss/${name}`, MetricNames: ["Returns"] },
        ],
      });

      const saved = yield* state.loadResources(name);

      assert.deepInclude(
        saved.find(({ key }) => key.logicalId === "Delivery")?.outputs,
        { Arn: original.delivery, DeliveryStreamName: name },
      );

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* stacks.destroy(empty);

      const missing = AwsServiceError.hasCode("ResourceNotFoundException");

      assert.isTrue(missing(yield* read.pipe(Effect.flip)));
      assert.isTrue(missing(yield* describe.pipe(Effect.flip)));

      yield* Effect.forEach(original.bucketNames, (Bucket) =>
        s3.headBucket({ Bucket }).pipe(
          Effect.flip,
          Effect.map((failure) =>
            assert.propertyVal(failure, "statusCode", 404),
          ),
        ),
      );

      yield* Effect.forEach(original.roleNames, (RoleName) =>
        iam.getRole({ RoleName }).pipe(
          Effect.flip,
          Effect.map((failure) =>
            assert.isTrue(AwsServiceError.hasCode("NoSuchEntity")(failure)),
          ),
        ),
      );

      assert.isEmpty(yield* state.loadResources(name));
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  { tags: ["long"], timeout: 900_000 },
);
