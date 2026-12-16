import { assert, it } from "@effect/vitest";
import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect } from "effect";
import { AWSDistribution } from "../../../../providers/aws/generated/resources/cloudfront/distribution.js";
import { AWSMonitoringSubscription } from "../../../../providers/aws/generated/resources/cloudfront/monitoringsubscription.js";
import { AWSRealtimeLogConfig } from "../../../../providers/aws/generated/resources/cloudfront/realtimelogconfig.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import {
  advanceAwsFixtureClock,
  awsResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

const monitoredSite = Effect.fnUntraced(function* (
  samplingRate: number,
  extraMetrics: boolean,
) {
  const logs = yield* AWSRealtimeLogConfig({
    logicalId: "RequestLogs",
    props: {
      Name: "site-requests",
      Fields: ["timestamp", "sc-status"],
      SamplingRate: samplingRate,
      EndPoints: [
        {
          StreamType: "Kinesis",
          KinesisStreamConfig: {
            RoleArn: "arn:aws:iam::123456789012:role/site-logs",
            StreamArn:
              "arn:aws:kinesis:us-east-1:123456789012:stream/site-requests",
          },
        },
      ],
    },
  });
  const distribution = yield* AWSDistribution({
    logicalId: "Site",
    props: {
      DistributionConfig: {
        Comment: "Site with real-time access logs",
        Enabled: true,
        Origins: [
          {
            Id: "site-origin",
            DomainName: "example.com",
            CustomOriginConfig: { OriginProtocolPolicy: "https-only" },
          },
        ],
        DefaultCacheBehavior: {
          TargetOriginId: "site-origin",
          ViewerProtocolPolicy: "redirect-to-https",
          ForwardedValues: { QueryString: false, Cookies: { Forward: "none" } },
          MinTTL: 0,
          RealtimeLogConfigArn: logs,
        },
        ViewerCertificate: { CloudFrontDefaultCertificate: true },
      },
    },
  });

  yield* AWSMonitoringSubscription({
    logicalId: "AdditionalMetrics",
    props: {
      DistributionId: distribution,
      MonitoringSubscription: {
        RealtimeMetricsSubscriptionConfig: {
          RealtimeMetricsSubscriptionStatus: "Enabled",
        },
      },
    },
  }).pipe(Effect.when(Effect.succeed(extraMetrics)));

  return () => ({ logs: logs.Arn, distribution: distribution.Id });
});

/**
 * REVIEW_Q: Use the native CloudFront distribution suite with a real Kinesis
 * stream and CloudFront delivery role. Include the viewer request path in the
 * log fields. At full sampling, fetch a unique path and find that path in a
 * stream record. Apply the reduced rate and metrics removal, then read the
 * original log ARN and distribution ID and check the subscription is absent.
 */
it.effect(
  "Updating CloudFront real-time log sampling and removing additional metrics preserves the distribution ID and log ARN",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const cloudFront = yield* makeCloudFrontClient;
      const name = "site-telemetry";

      const initial = yield* stacks.Stack(name, monitoredSite(100, true));
      const { outputs } = yield* stacks.apply(initial);
      const logs = cloudFront.getRealtimeLogConfig({ ARN: outputs.logs });
      const monitoring = cloudFront.getMonitoringSubscription({
        DistributionId: outputs.distribution,
      });
      const distribution = cloudFront.getDistribution({
        Id: outputs.distribution,
      });

      assert.strictEqual((yield* logs).RealtimeLogConfig?.SamplingRate, 100);
      assert.strictEqual(
        (yield* monitoring).MonitoringSubscription
          ?.RealtimeMetricsSubscriptionConfig
          ?.RealtimeMetricsSubscriptionStatus,
        "Enabled",
      );

      const normal = yield* stacks.Stack(name, monitoredSite(10, false));
      const updated = yield* stacks.apply(normal);

      assert.deepEqual(updated.outputs, outputs);
      assert.strictEqual((yield* logs).RealtimeLogConfig?.SamplingRate, 10);
      assert.strictEqual(
        (yield* distribution).Distribution?.DistributionConfig
          .DefaultCacheBehavior?.RealtimeLogConfigArn,
        outputs.logs,
      );
      assert.isTrue(
        AwsServiceError.hasCode("NoSuchMonitoringSubscription")(
          yield* Effect.flip(monitoring),
        ),
      );
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsResourceTestLayer),
    ),
);
