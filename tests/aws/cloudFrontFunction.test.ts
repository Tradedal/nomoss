import { assert, it } from "@effect/vitest";
import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect } from "effect";
import { AWSDistribution } from "../../providers/aws/generated/resources/cloudfront/distribution.js";
import { AWSFunction } from "../../providers/aws/generated/resources/cloudfront/function.js";
import { ResourceStackOperations } from "../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../src/core/state/stateStore.js";
import {
  advanceAwsFixtureClock,
  awsResourceTestLayer,
} from "../support/awsResourceTestLayer.js";

const viewerCode = (version: string) =>
  `function handler(event) { var r = event.request; r.headers["x-site-version"] = { value: "${version}" }; return r; }`;

const site = Effect.fnUntraced(function* (version: string) {
  const viewer = yield* AWSFunction({
    logicalId: "ViewerFunction",
    props: {
      Name: "site-viewer",
      AutoPublish: true,
      FunctionCode: viewerCode(version),
      FunctionConfig: {
        Comment: "Mark viewer requests",
        Runtime: "cloudfront-js-2.0",
      },
    },
  });
  const distribution = yield* AWSDistribution({
    logicalId: "Site",
    props: {
      DistributionConfig: {
        Comment: "Site with a viewer function",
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
          FunctionAssociations: [
            { EventType: "viewer-request", FunctionARN: viewer },
          ],
        },
        ViewerCertificate: { CloudFrontDefaultCertificate: true },
      },
    },
  });

  return () => ({
    functionArn: viewer.FunctionARN,
    distributionId: distribution.Id,
  });
});

it.effect(
  "A site publishes new viewer code while keeping the same distribution and function",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const cloudFront = yield* makeCloudFrontClient;
      const name = "edge-site";
      const deployed = yield* stacks.Stack(name, site("original"));
      const { outputs } = yield* stacks.apply(deployed);
      const readLiveCode = cloudFront.getFunction({
        Name: "site-viewer",
        Stage: "LIVE",
      });
      const readDistribution = cloudFront.getDistribution({
        Id: outputs.distributionId,
      });
      const readAssociation = () =>
        readDistribution.pipe(
          Effect.map(
            ({ Distribution }) =>
              Distribution?.DistributionConfig.DefaultCacheBehavior
                ?.FunctionAssociations?.Items?.[0],
          ),
        );

      assert.strictEqual(
        new TextDecoder().decode((yield* readLiveCode).FunctionCode),
        viewerCode("original"),
      );
      assert.deepEqual(yield* readAssociation(), {
        EventType: "viewer-request",
        FunctionARN: outputs.functionArn,
      });

      const updated = yield* stacks.Stack(name, site("revised"));
      const reapplied = yield* stacks.apply(updated);

      assert.deepEqual(reapplied.outputs, outputs);
      assert.strictEqual(
        new TextDecoder().decode((yield* readLiveCode).FunctionCode),
        viewerCode("revised"),
      );
      assert.deepEqual(yield* readAssociation(), {
        EventType: "viewer-request",
        FunctionARN: outputs.functionArn,
      });

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );
      yield* stacks.destroy(empty);

      assert.isEmpty(yield* state.readSavedStates(name));
      assert.isTrue(
        AwsServiceError.hasCode("NoSuchDistribution")(
          yield* Effect.flip(readDistribution),
        ),
      );
      assert.isTrue(
        AwsServiceError.hasCode("NoSuchFunctionExists")(
          yield* Effect.flip(readLiveCode),
        ),
      );
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsResourceTestLayer),
    ),
);
