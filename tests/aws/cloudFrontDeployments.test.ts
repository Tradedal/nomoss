import { assert, it } from "@effect/vitest";
import { makeCloudFrontClient } from "@nomoss/aws-sdk/cloudfront";
import { Boolean as Bool, Effect } from "effect";
import { AWSAnycastIpList } from "../../providers/aws/generated/resources/cloudfront/anycastiplist.js";
import { AWSTrustStore } from "../../providers/aws/generated/resources/cloudfront/truststore.js";
import { AWSVpcOrigin } from "../../providers/aws/generated/resources/cloudfront/vpcorigin.js";
import { ResourceStackOperations } from "../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../src/core/state/stateStore.js";
import {
  advanceAwsFixtureClock,
  awsResourceTestLayer,
} from "../support/awsResourceTestLayer.js";

const privateSite = Effect.fnUntraced(function* (revised: boolean) {
  const revision = Bool.match(revised, {
    onFalse: () => ({
      port: 443,
      ipAddresses: "ipv4" as const,
      certificates: "1",
    }),
    onTrue: () => ({
      port: 8443,
      ipAddresses: "dualstack" as const,
      certificates: "2",
    }),
  });
  const origin = yield* AWSVpcOrigin({
    logicalId: "PrivateOrigin",
    props: {
      VpcOriginEndpointConfig: {
        Name: "private-site",
        Arn: "arn:aws:elasticloadbalancing:us-east-1:123456789012:loadbalancer/app/private-site/f21f78e4",
        HTTPSPort: revision.port,
        OriginProtocolPolicy: "https-only",
      },
    },
  });
  const ingress = yield* AWSAnycastIpList({
    logicalId: "PartnerAllowlist",
    props: {
      Name: "private-site",
      IpCount: 21,
      IpAddressType: revision.ipAddresses,
    },
  });
  const certificates = yield* AWSTrustStore({
    logicalId: "PartnerCertificates",
    props: {
      Name: "private-site",
      CaCertificatesBundleSource: {
        CaCertificatesBundleS3Location: {
          Bucket: "private-site-certificates",
          Key: "partners.pem",
          Region: "us-east-1",
          Version: revision.certificates,
        },
      },
    },
  });

  return () => ({
    origin: origin.Id,
    ingress: ingress.Id,
    certificates: certificates.Id,
    addresses: ingress.AnycastIpList.AnycastIps,
    authorities: certificates.NumberOfCaCertificates,
  });
});

it.effect(
  "A private site can deploy revised origin, ingress, and certificate settings at the same IDs",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const cloudFront = yield* makeCloudFrontClient;
      const name = "private-partner-site";
      const initial = yield* stacks.Stack(name, privateSite(false));
      const { outputs } = yield* stacks.apply(initial);

      assert.deepEqual(outputs.addresses, ["192.0.2.20"]);
      assert.strictEqual(outputs.authorities, 1);

      const revised = yield* stacks.Stack(name, privateSite(true));
      const updated = yield* stacks.apply(revised);
      const { VpcOrigin } = yield* cloudFront.getVpcOrigin({
        Id: updated.outputs.origin,
      });

      assert.strictEqual(updated.outputs.origin, outputs.origin);
      assert.strictEqual(updated.outputs.ingress, outputs.ingress);
      assert.strictEqual(updated.outputs.certificates, outputs.certificates);
      assert.strictEqual(VpcOrigin?.VpcOriginEndpointConfig.HTTPSPort, 8443);
      assert.deepEqual(updated.outputs.addresses, [
        "192.0.2.20",
        "2001:db8::20",
      ]);
      assert.strictEqual(updated.outputs.authorities, 2);

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );
      yield* stacks.destroy(empty);

      assert.isEmpty(yield* state.readSavedStates(name));
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsResourceTestLayer),
    ),
);
