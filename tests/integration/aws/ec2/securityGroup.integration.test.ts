import { assert, it } from "@effect/vitest";
import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Match } from "effect";
import { AWSSecurityGroup } from "../../../../providers/aws/generated/resources/ec2/securitygroup.js";
import { AWSSecurityGroupIngress } from "../../../../providers/aws/generated/resources/ec2/securitygroupingress.js";
import { AWSVPC } from "../../../../providers/aws/generated/resources/ec2/vpc.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const privateAccess = Effect.fnUntraced(function* (allowReports: boolean) {
  const network = yield* AWSVPC({
    logicalId: "Network",
    props: { CidrBlock: "10.81.0.0/16" },
  });

  const https = { IpProtocol: "tcp", FromPort: 443, ToPort: 443 };
  const SecurityGroupIngress = Match.value(allowReports).pipe(
    Match.when(true, () => [{ ...https, CidrIp: "10.81.1.0/24" }]),
    Match.orElse(() => []),
  );

  const group = yield* AWSSecurityGroup({
    logicalId: "PrivateApi",
    props: {
      VpcId: network,
      GroupDescription: "Private API clients",
      SecurityGroupIngress,
      SecurityGroupEgress: [{ ...https, CidrIp: "10.81.3.0/24" }],
    },
  });

  const inventory = yield* AWSSecurityGroupIngress({
    logicalId: "Inventory",
    props: { GroupId: group, ...https, CidrIp: "10.81.2.0/24" },
  });

  return () => ({ group: group.Id, inventory: inventory.Id });
});

it.live(
  "Removing an inline HTTPS client keeps the separate client and restricted outbound access",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("private-api");
      const ec2 = yield* makeEC2Client;

      const apply = (reports: boolean) =>
        stacks
          .Stack(name, privateAccess(reports))
          .pipe(Effect.flatMap(stacks.apply));

      const { outputs: initial } = yield* apply(true);
      const GroupId = yield* Effect.fromNullishOr(initial.group);

      const read = ec2.describeSecurityGroupRules({
        Filters: [{ Name: "group-id", Values: [GroupId] }],
      });
      const { SecurityGroupRules: before } = yield* read;

      assert.sameMembers(before?.map((rule) => rule.CidrIpv4) ?? [], [
        "10.81.1.0/24",
        "10.81.2.0/24",
        "10.81.3.0/24",
      ]);

      const { outputs: revised } = yield* apply(false);

      const { SecurityGroupRules: after } = yield* read;

      assert.deepStrictEqual(revised, initial);
      assert.lengthOf(after ?? [], 2);
      assert.deepInclude(
        after?.find((rule) => !rule.IsEgress),
        {
          SecurityGroupRuleId: initial.inventory,
          CidrIpv4: "10.81.2.0/24",
          IpProtocol: "tcp",
          FromPort: 443,
          ToPort: 443,
        },
      );

      assert.deepInclude(
        after?.find((rule) => rule.IsEgress),
        {
          CidrIpv4: "10.81.3.0/24",
          IpProtocol: "tcp",
          FromPort: 443,
          ToPort: 443,
        },
      );

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* stacks.destroy(empty);
      const absent = yield* ec2
        .describeSecurityGroups({ GroupIds: [GroupId] })
        .pipe(Effect.flip);

      assert.isTrue(AwsServiceError.hasCode("InvalidGroup.NotFound")(absent));
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  300_000,
);
