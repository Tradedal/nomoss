import { assert, it } from "@effect/vitest";
import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { makeElasticLoadBalancingV2Client } from "@nomoss/aws-sdk/elastic-load-balancing-v2";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Option } from "effect";
import { AWSSubnet } from "../../../../providers/aws/generated/resources/ec2/subnet.js";
import { AWSVPC } from "../../../../providers/aws/generated/resources/ec2/vpc.js";
import { AWSLoadBalancer } from "../../../../providers/aws/generated/resources/elasticloadbalancingv2/loadbalancer.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const privateSubnets = Effect.fnUntraced(function* (
  firstZone: string,
  secondZone: string,
) {
  const vpc = yield* AWSVPC({
    logicalId: "Network",
    props: { CidrBlock: "10.75.0.0/16" },
  });
  const first = yield* AWSSubnet({
    logicalId: "FirstZone",
    props: {
      VpcId: vpc,
      AvailabilityZone: firstZone,
      CidrBlock: "10.75.1.0/24",
    },
  });
  const second = yield* AWSSubnet({
    logicalId: "SecondZone",
    props: {
      VpcId: vpc,
      AvailabilityZone: secondZone,
      CidrBlock: "10.75.2.0/24",
    },
  });

  return () => [first.SubnetId, second.SubnetId];
});

/**
 * An application can raise the time allowed for quiet connections without
 * changing the load balancer address that clients use. An omitted attribute
 * leaves its AWS value in place, so the stack requires a replacement value.
 *
 * @see ../../../../refs/aws-cdk/packages/aws-cdk-lib/aws-elasticloadbalancingv2/README.md (Application Load Balancer attributes)
 */
it.live.runIf(process.env.NOMOSS_LONG_INTEGRATION === "1")(
  "An internal load balancer keeps its address when the stack changes its idle timeout and rejects its omission",
  () =>
    Effect.gen(function* () {
      const network = yield* openAwsIntegrationStack("lb-network");
      const ec2 = yield* makeEC2Client;
      const elb = yield* makeElasticLoadBalancingV2Client;
      const { AvailabilityZones } = yield* ec2.describeAvailabilityZones({
        Filters: [
          { Name: "zone-type", Values: ["availability-zone"] },
          { Name: "state", Values: ["available"] },
        ],
      });
      const first = yield* Effect.fromNullishOr(
        AvailabilityZones?.[0]?.ZoneName,
      );
      const second = yield* Effect.fromNullishOr(
        AvailabilityZones?.[1]?.ZoneName,
      );
      const { outputs: Subnets } = yield* network.stacks.apply(
        yield* network.stacks.Stack(
          network.name,
          privateSubnets(first, second),
        ),
      );

      const { name, stacks } = yield* openAwsIntegrationStack("reporting-lb");
      const idleTimeout = "idle_timeout.timeout_seconds";
      const apply = (Value?: string) =>
        stacks
          .Stack(
            name,
            AWSLoadBalancer({
              logicalId: "Reports",
              props: {
                Scheme: "internal",
                Subnets,
                LoadBalancerAttributes: Option.toArray(
                  Option.fromUndefinedOr(Value),
                ).map((Value) => ({ Key: idleTimeout, Value })),
              },
            }).pipe(
              Effect.map((balancer) => () => ({
                Arn: balancer.LoadBalancerArn,
                DNSName: balancer.DNSName,
              })),
            ),
          )
          .pipe(Effect.flatMap(stacks.apply));

      const { outputs: initial } = yield* apply("75");
      const readTimeout = () =>
        elb
          .describeLoadBalancerAttributes({ LoadBalancerArn: initial.Arn })
          .pipe(
            Effect.map(
              ({ Attributes }) =>
                Attributes?.find(({ Key }) => Key === idleTimeout)?.Value,
            ),
          );
      assert.strictEqual(yield* readTimeout(), "75");

      const { outputs: updated } = yield* apply("120");
      assert.deepStrictEqual(updated, initial);
      assert.strictEqual(yield* readTimeout(), "120");

      const rejected = yield* apply().pipe(Effect.flip);
      assert.include(String(rejected), idleTimeout);
      assert.strictEqual(yield* readTimeout(), "120");

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );
      yield* stacks.destroy(empty);
      const missing = yield* elb
        .describeLoadBalancers({ LoadBalancerArns: [initial.Arn] })
        .pipe(Effect.flip);
      assert.isTrue(
        AwsServiceError.hasCode(
          "LoadBalancerNotFound",
          "LoadBalancerNotFoundException",
        )(missing),
      );
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  { tags: ["long"], timeout: 300_000 },
);
