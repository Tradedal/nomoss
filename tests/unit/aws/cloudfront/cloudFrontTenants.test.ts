import { assert, it } from "@effect/vitest";
import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect } from "effect";
import { AWSConnectionFunction } from "../../../../providers/aws/generated/resources/cloudfront/connectionfunction.js";
import { AWSConnectionGroup } from "../../../../providers/aws/generated/resources/cloudfront/connectiongroup.js";
import { AWSDistribution } from "../../../../providers/aws/generated/resources/cloudfront/distribution.js";
import { AWSDistributionTenant } from "../../../../providers/aws/generated/resources/cloudfront/distributiontenant.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  advanceAwsFixtureClock,
  awsResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

const functionCode = (version: string) =>
  `function handler(event) { /* ${version} */ return event; }`;
const storefront = Effect.fnUntraced(function* (domain: string, ipv6: boolean) {
  const connection = yield* AWSConnectionFunction({
    logicalId: "StorefrontConnection",
    props: {
      Name: "StorefrontConnection",
      AutoPublish: true,
      ConnectionFunctionConfig: {
        Comment: "Storefront connection handler",
        Runtime: "cloudfront-js-2.0",
      },
      ConnectionFunctionCode: functionCode(domain),
    },
  });
  const group = yield* AWSConnectionGroup({
    logicalId: "StorefrontRouting",
    props: { Name: "storefront", Enabled: true, Ipv6Enabled: ipv6 },
  });
  const distribution = yield* AWSDistribution({
    logicalId: "StorefrontTemplate",
    props: {
      DistributionConfig: {
        ConnectionFunctionAssociation: { Id: connection },
        ConnectionMode: "tenant-only",
        Comment: "Shared storefront distribution",
        Enabled: true,
        Origins: [
          {
            Id: "storefront",
            DomainName: "origin.example.com",
            CustomOriginConfig: { OriginProtocolPolicy: "https-only" },
          },
        ],
        DefaultCacheBehavior: {
          TargetOriginId: "storefront",
          ViewerProtocolPolicy: "redirect-to-https",
          CachePolicyId: "658327ea-f89d-4fab-a63d-7e88639e58f6",
        },
      },
    },
  });
  const tenant = yield* AWSDistributionTenant({
    logicalId: "Storefront",
    props: {
      Name: "storefront",
      DistributionId: distribution,
      ConnectionGroupId: group,
      Domains: [domain],
      Enabled: true,
    },
  });

  return () => ({
    connection: connection.Id,
    group: group.Id,
    distribution: distribution.Id,
    tenant: tenant.Id,
    hostname: group.RoutingEndpoint,
  });
});

/**
 * REVIEW_Q: Use the native CloudFront distribution suite's delegated DNS
 * setup in a SaaS Manager account. After replacing the domain, read the
 * original IDs, routing hostname, IPv6 setting, and revised LIVE function.
 * Confirm CloudFront associates only the new domain with the tenant and that
 * an HTTPS request uses the revised function. Verify ordered removal.
 */
it.effect(
  "Updating a CloudFront tenant domain, LIVE connection function, and IPv6 setting preserves the routing hostname and resource IDs",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const cloudFront = yield* makeCloudFrontClient;
      const name = "managed-storefront";
      const initial = yield* stacks.Stack(
        name,
        storefront("shop.example.com", false),
      );
      const { outputs } = yield* stacks.apply(initial);
      const latestCode = cloudFront.getConnectionFunction({
        Identifier: outputs.connection,
        Stage: "LIVE",
      });
      const tenant = cloudFront.getDistributionTenant({
        Identifier: outputs.tenant,
      });
      const group = cloudFront.getConnectionGroup({
        Identifier: outputs.group,
      });

      assert.strictEqual(
        new TextDecoder().decode((yield* latestCode).ConnectionFunctionCode),
        functionCode("shop.example.com"),
      );

      const revised = yield* stacks.Stack(
        name,
        storefront("store.example.com", true),
      );
      const updated = yield* stacks.apply(revised);
      const { DistributionTenant } = yield* tenant;

      assert.deepEqual(updated.outputs, outputs);
      assert.strictEqual(
        new TextDecoder().decode((yield* latestCode).ConnectionFunctionCode),
        functionCode("store.example.com"),
      );
      assert.deepEqual(
        DistributionTenant?.Domains?.map(({ Domain }) => Domain),
        ["store.example.com"],
      );
      assert.strictEqual(DistributionTenant?.ConnectionGroupId, outputs.group);
      assert.isTrue((yield* group).ConnectionGroup?.Ipv6Enabled);

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );
      yield* stacks.destroy(empty);

      assert.isTrue(
        AwsServiceError.hasCode("EntityNotFound")(yield* Effect.flip(tenant)),
      );
      assert.isTrue(
        AwsServiceError.hasCode("EntityNotFound")(yield* Effect.flip(group)),
      );
      assert.isEmpty(yield* state.readSavedStates(name));
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsResourceTestLayer),
    ),
);
