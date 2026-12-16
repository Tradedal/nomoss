import { assert, it } from "@effect/vitest";
import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import { Effect } from "effect";
import { AWSVpcOrigin } from "../../../../providers/aws/generated/resources/cloudfront/vpcorigin.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import {
  advanceAwsFixtureClock,
  awsResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

const privateOrigin = (HTTPSPort: number) =>
  AWSVpcOrigin({
    logicalId: "PrivateOrigin",
    props: {
      VpcOriginEndpointConfig: {
        Name: "private-site",
        Arn: "arn:aws:elasticloadbalancing:us-east-1:123456789012:loadbalancer/app/private-site/f21f78e4",
        HTTPSPort,
        OriginProtocolPolicy: "https-only",
      },
    },
  }).pipe(
    Effect.map((origin) => () => ({ id: origin.Id, status: origin.Status })),
  );

it.effect(
  "Applying a new CloudFront VPC origin port waits for deployment at the original origin ID",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const cloudFront = yield* makeCloudFrontClient;
      const name = "private-origin-update";
      const initial = yield* stacks.Stack(name, privateOrigin(443));
      const { outputs } = yield* stacks.apply(initial);
      const read = cloudFront.getVpcOrigin({ Id: outputs.id });

      assert.strictEqual(
        (yield* read).VpcOrigin?.VpcOriginEndpointConfig.HTTPSPort,
        443,
      );

      const revised = yield* stacks.Stack(name, privateOrigin(8443));
      const updated = yield* stacks.apply(revised);

      assert.deepEqual(updated.outputs, { id: outputs.id, status: "Deployed" });
      assert.strictEqual(
        (yield* read).VpcOrigin?.VpcOriginEndpointConfig.HTTPSPort,
        8443,
      );
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsResourceTestLayer),
    ),
);
