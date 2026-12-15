import { assert, it } from "@effect/vitest";
import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Option } from "effect";
import { AWSCloudFrontOriginAccessIdentity } from "../../../../providers/aws/generated/resources/cloudfront/cloudfrontoriginaccessidentity.js";
import { AWSContinuousDeploymentPolicy } from "../../../../providers/aws/generated/resources/cloudfront/continuousdeploymentpolicy.js";
import { AWSFunction } from "../../../../providers/aws/generated/resources/cloudfront/function.js";
import { AWSKeyValueStore } from "../../../../providers/aws/generated/resources/cloudfront/keyvaluestore.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  advanceAwsFixtureClock,
  awsResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

const edgeFeatures = Effect.fnUntraced(function* (comment?: string) {
  const store = yield* AWSKeyValueStore({
    logicalId: "EdgeFlags",
    props: Option.fromUndefinedOr(comment).pipe(
      Option.match({
        onNone: () => ({ Name: "edge-flags" }),
        onSome: (Comment) => ({ Name: "edge-flags", Comment }),
      }),
    ),
  });
  const viewer = yield* AWSFunction({
    logicalId: "Viewer",
    props: {
      Name: "edge-flags-viewer",
      AutoPublish: true,
      FunctionCode:
        'import cf from "cloudfront"; const flags = cf.kvs(); async function handler(event) { event.request.headers["x-layout"] = { value: await flags.get("layout") }; return event.request; }',
      FunctionConfig: {
        Comment: "Select the active layout",
        Runtime: "cloudfront-js-2.0",
        KeyValueStoreAssociations: [{ KeyValueStoreARN: store }],
      },
    },
  });

  return () => ({ store: store.Arn, viewer: viewer.FunctionARN });
});

/**
 * REVIEW_Q: Use the native CloudFront distribution suite to apply and clear
 * the key value store comment. Read the original and empty comments at the
 * same ARN and check the LIVE association. Seed a real key with the data
 * client and fetch an uncached viewer response that uses its value.
 */
it.effect(
  "Clearing a CloudFront key value store comment preserves its ARN and LIVE function association",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const cloudFront = yield* makeCloudFrontClient;
      const name = "edge-features";
      const initial = yield* stacks.Stack(
        name,
        edgeFeatures("Feature flags for the preview"),
      );
      const { outputs } = yield* stacks.apply(initial);
      const describeStore = cloudFront.describeKeyValueStore({
        Name: "edge-flags",
      });
      const describeViewer = cloudFront.describeFunction({
        Name: "edge-flags-viewer",
        Stage: "LIVE",
      });

      assert.strictEqual(
        (yield* describeStore).KeyValueStore?.Comment,
        "Feature flags for the preview",
      );

      const revised = yield* stacks.Stack(name, edgeFeatures());
      const updated = yield* stacks.apply(revised);

      assert.deepEqual(updated.outputs, outputs);
      assert.strictEqual((yield* describeStore).KeyValueStore?.Comment, "");
      assert.deepEqual(
        (yield* describeViewer).FunctionSummary?.FunctionConfig
          .KeyValueStoreAssociations?.Items,
        [{ KeyValueStoreARN: outputs.store }],
      );

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );
      yield* stacks.destroy(empty);

      assert.isTrue(
        AwsServiceError.hasCode("EntityNotFound")(
          yield* Effect.flip(describeStore),
        ),
      );
      assert.isEmpty(yield* state.readSavedStates(name));
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsResourceTestLayer),
    ),
);

const stagingTraffic = (weight: number) =>
  AWSContinuousDeploymentPolicy({
    logicalId: "Canary",
    props: {
      ContinuousDeploymentPolicyConfig: {
        Enabled: true,
        StagingDistributionDnsNames: ["preview.cloudfront.net"],
        TrafficConfig: {
          Type: "SingleWeight",
          SingleWeightConfig: { Weight: weight },
        },
      },
    },
  }).pipe(Effect.map((policy) => () => policy.Id));

/**
 * REVIEW_Q: Use the native CloudFront distribution suite with a real staging copy from
 * CopyDistribution. Apply the weight change and read both weights at the same
 * policy ID. Confirm the primary association and detach it before teardown.
 */
it.effect(
  "Updating CloudFront staging traffic weight preserves the continuous deployment policy ID",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const cloudFront = yield* makeCloudFrontClient;
      const name = "edge-rollout";
      const initial = yield* stacks.Stack(name, stagingTraffic(0.01));
      const { outputs: Id } = yield* stacks.apply(initial);
      const read = cloudFront.getContinuousDeploymentPolicy({ Id });

      assert.strictEqual(
        (yield* read).ContinuousDeploymentPolicy
          ?.ContinuousDeploymentPolicyConfig.TrafficConfig?.SingleWeightConfig
          ?.Weight,
        0.01,
      );

      const revised = yield* stacks.Stack(name, stagingTraffic(0.1));
      const updated = yield* stacks.apply(revised);

      assert.strictEqual(updated.outputs, Id);
      assert.strictEqual(
        (yield* read).ContinuousDeploymentPolicy
          ?.ContinuousDeploymentPolicyConfig.TrafficConfig?.SingleWeightConfig
          ?.Weight,
        0.1,
      );

      yield* stacks.destroy(revised);

      assert.isTrue(
        AwsServiceError.hasCode("NoSuchContinuousDeploymentPolicy")(
          yield* Effect.flip(read),
        ),
      );
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsResourceTestLayer),
    ),
);

const originIdentity = (Comment: string) =>
  AWSCloudFrontOriginAccessIdentity({
    logicalId: "PrivateOrigin",
    props: { CloudFrontOriginAccessIdentityConfig: { Comment } },
  }).pipe(
    Effect.map((identity) => () => ({
      id: identity.Id,
      principal: identity.S3CanonicalUserId,
    })),
  );

/**
 * REVIEW_Q: Use the native CloudFront distribution suite's private S3
 * workflow with an origin access identity and a canonical-user bucket grant.
 * Read the comment and principal before and after applying the change to the
 * same ID. Verify CloudFront serves fresh content while S3 denies direct access.
 */
it.effect(
  "Updating a CloudFront origin access identity comment preserves its ID and S3 canonical user ID",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const cloudFront = yield* makeCloudFrontClient;
      const name = "private-origin";
      const initial = yield* stacks.Stack(
        name,
        originIdentity("Private downloads"),
      );
      const { outputs } = yield* stacks.apply(initial);
      const read = cloudFront.getCloudFrontOriginAccessIdentity({
        Id: outputs.id,
      });

      const revised = yield* stacks.Stack(
        name,
        originIdentity("Private documents"),
      );
      const updated = yield* stacks.apply(revised);

      assert.deepEqual(updated.outputs, outputs);
      assert.strictEqual(
        (yield* read).CloudFrontOriginAccessIdentity
          ?.CloudFrontOriginAccessIdentityConfig?.Comment,
        "Private documents",
      );

      yield* stacks.destroy(revised);

      assert.isTrue(
        AwsServiceError.hasCode("NoSuchCloudFrontOriginAccessIdentity")(
          yield* Effect.flip(read),
        ),
      );
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsResourceTestLayer),
    ),
);
