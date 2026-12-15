import { assert, it } from "@effect/vitest";
import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { makeRDSClient } from "@nomoss/aws-sdk/rds";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Array as Arr, Effect, Match } from "effect";
import { AWSSubnet } from "../../../../providers/aws/generated/resources/ec2/subnet.js";
import { AWSVPC } from "../../../../providers/aws/generated/resources/ec2/vpc.js";
import { AWSDBSubnetGroup } from "../../../../providers/aws/generated/resources/rds/dbsubnetgroup.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const databaseNetwork = Effect.fnUntraced(function* (
  firstZone: string,
  secondZone: string,
  replacement: boolean,
) {
  const vpc = yield* AWSVPC({
    logicalId: "Network",
    props: { CidrBlock: "10.76.0.0/16" },
  });
  const first = yield* AWSSubnet({
    logicalId: "FirstZone",
    props: {
      VpcId: vpc,
      AvailabilityZone: firstZone,
      CidrBlock: "10.76.1.0/24",
    },
  });
  const existing = yield* AWSSubnet({
    logicalId: "SecondZone",
    props: {
      VpcId: vpc,
      AvailabilityZone: secondZone,
      CidrBlock: "10.76.2.0/24",
    },
  });
  const successor = yield* AWSSubnet({
    logicalId: "ReplacementSubnet",
    props: {
      VpcId: vpc,
      AvailabilityZone: secondZone,
      CidrBlock: "10.76.3.0/24",
    },
  });
  const second = Match.value(replacement).pipe(
    Match.when(true, () => successor),
    Match.orElse(() => existing),
  );
  const group = yield* AWSDBSubnetGroup({
    logicalId: "Database",
    props: {
      DBSubnetGroupDescription: "Private subnets for the inventory database",
      SubnetIds: [first, second],
    },
  });

  return () => ({
    name: group.DBSubnetGroupName,
    subnetIds: [first.SubnetId, second.SubnetId],
  });
});

/**
 * A new private subnet can take over availability in one zone without
 * changing the subnet group name used by the database declaration.
 *
 * @see ../../../../refs/aws-api-models/models/rds/service/2014-10-31/rds-2014-10-31.json (ModifyDBSubnetGroup)
 */
it.live(
  "An RDS subnet group keeps its name when the stack changes its private subnets",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("rds-subnets");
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
      const apply = (replacement: boolean) =>
        stacks
          .Stack(name, databaseNetwork(first, second, replacement))
          .pipe(Effect.flatMap(stacks.apply));

      const { outputs: initial } = yield* apply(false);
      const read = rds.describeDBSubnetGroups({
        DBSubnetGroupName: initial.name,
      });
      const readSubnets = () =>
        read.pipe(
          Effect.map(({ DBSubnetGroups }) =>
            Arr.map(
              DBSubnetGroups?.[0]?.Subnets ?? [],
              ({ SubnetIdentifier }) => SubnetIdentifier,
            ),
          ),
        );
      assert.sameMembers(yield* readSubnets(), initial.subnetIds);

      const { outputs: updated } = yield* apply(true);
      assert.strictEqual(updated.name, initial.name);
      assert.notInclude(updated.subnetIds, initial.subnetIds[1]);
      assert.sameMembers(yield* readSubnets(), updated.subnetIds);

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );
      yield* stacks.destroy(empty);
      const removed = yield* read.pipe(Effect.flip);
      assert.isTrue(
        AwsServiceError.hasCode(
          "DBSubnetGroupNotFound",
          "DBSubnetGroupNotFoundFault",
        )(removed),
      );
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  300_000,
);
