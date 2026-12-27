import { assert, it } from "@effect/vitest";
import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { makeRDSClient } from "@nomoss/aws-sdk/rds";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect } from "effect";
import { AWSSubnet } from "../../../../providers/aws/generated/resources/ec2/subnet.js";
import { AWSVPC } from "../../../../providers/aws/generated/resources/ec2/vpc.js";
import { AWSRole } from "../../../../providers/aws/generated/resources/iam/role.js";
import { AWSDBProxy } from "../../../../providers/aws/generated/resources/rds/dbproxy.js";
import { AWSDBProxyEndpoint } from "../../../../providers/aws/generated/resources/rds/dbproxyendpoint.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const privateProxy = Effect.fnUntraced(function* (
  name: string,
  firstZone: string,
  secondZone: string,
  IdleClientTimeout: number,
) {
  const network = yield* AWSVPC({
    logicalId: "Network",
    props: { CidrBlock: "10.84.0.0/16" },
  });

  const first = yield* AWSSubnet({
    logicalId: "FirstZone",
    props: {
      VpcId: network,
      AvailabilityZone: firstZone,
      CidrBlock: "10.84.1.0/24",
    },
  });

  const second = yield* AWSSubnet({
    logicalId: "SecondZone",
    props: {
      VpcId: network,
      AvailabilityZone: secondZone,
      CidrBlock: "10.84.2.0/24",
    },
  });

  const role = yield* AWSRole({
    logicalId: "ProxyRole",
    props: {
      AssumeRolePolicyDocument: {
        Version: "2012-10-17",
        Statement: [
          {
            Effect: "Allow",
            Principal: { Service: "rds.amazonaws.com" },
            Action: "sts:AssumeRole",
          },
        ],
      },
    },
  });

  const proxy = yield* AWSDBProxy({
    logicalId: "Proxy",
    props: {
      DBProxyName: name,
      RoleArn: role,
      DefaultAuthScheme: "IAM_AUTH",
      RequireTLS: true,
      EngineFamily: "POSTGRESQL",
      VpcSubnetIds: [first, second],
      IdleClientTimeout,
    },
  });

  const address = yield* AWSDBProxyEndpoint({
    logicalId: "Clients",
    props: {
      DBProxyName: proxy,
      DBProxyEndpointName: `${name}-clients`,
      VpcSubnetIds: [first, second],
      Tags: [{ Key: "IdleSeconds", Value: String(IdleClientTimeout) }],
    },
  });

  return () => ({
    proxy: proxy.DBProxyArn,
    address: address.Endpoint,
    arn: address.DBProxyEndpointArn,
  });
});

it.live(
  "Changing the RDS proxy timeout updates the client address tag without interrupting its identity",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("proxy");
      const ec2 = yield* makeEC2Client;
      const rds = yield* makeRDSClient;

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

      const apply = (seconds: number) =>
        stacks
          .Stack(name, privateProxy(name, first, second, seconds))
          .pipe(Effect.flatMap(stacks.apply));

      const { outputs: original } = yield* apply(900);
      const ResourceName = yield* Effect.fromNullishOr(original.arn);

      const proxy = rds.describeDBProxies({ DBProxyName: name });
      const address = rds.describeDBProxyEndpoints({
        DBProxyEndpointName: `${name}-clients`,
      });

      assert.strictEqual((yield* proxy).DBProxies?.[0]?.IdleClientTimeout, 900);

      const { outputs: revised } = yield* apply(600);

      const { TagList } = yield* rds.listTagsForResource({ ResourceName });

      assert.deepStrictEqual(revised, original);

      assert.deepInclude((yield* proxy).DBProxies?.[0], {
        DBProxyArn: original.proxy,
        IdleClientTimeout: 600,
        RequireTLS: true,
      });

      assert.deepInclude((yield* address).DBProxyEndpoints?.[0], {
        DBProxyName: name,
        Endpoint: original.address,
        DBProxyEndpointArn: ResourceName,
        Status: "available",
      });

      assert.deepInclude(TagList ?? [], { Key: "IdleSeconds", Value: "600" });

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* stacks.destroy(empty);

      assert.isTrue(
        AwsServiceError.hasCode("DBProxyEndpointNotFoundFault")(
          yield* address.pipe(Effect.flip),
        ),
      );

      assert.isTrue(
        AwsServiceError.hasCode("DBProxyNotFoundFault")(
          yield* proxy.pipe(Effect.flip),
        ),
      );
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  { tags: ["long"], timeout: 2_400_000 },
);
