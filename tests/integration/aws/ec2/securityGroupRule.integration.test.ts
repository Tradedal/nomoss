import { assert, it } from "@effect/vitest";
import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect } from "effect";
import { AWSSecurityGroupEgress } from "../../../../providers/aws/generated/resources/ec2/securitygroupegress.js";
import { AWSSecurityGroupIngress } from "../../../../providers/aws/generated/resources/ec2/securitygroupingress.js";
import { AWSVPC } from "../../../../providers/aws/generated/resources/ec2/vpc.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const reportingPermissions = Effect.fnUntraced(function* (
  GroupId: string,
  client: { readonly Description?: string } | undefined,
) {
  const outbound = yield* AWSSecurityGroupEgress({
    logicalId: "ReportExporter",
    props: {
      GroupId,
      IpProtocol: "tcp",
      FromPort: 443,
      ToPort: 443,
      CidrIp: "10.80.3.0/24",
    },
  });
  yield* AWSSecurityGroupIngress({
    logicalId: "ReportClient",
    props: {
      GroupId,
      IpProtocol: "tcp",
      FromPort: 8443,
      ToPort: 8443,
      CidrIp: "10.80.2.0/24",
      ...client,
    },
  }).pipe(Effect.when(Effect.succeed(client !== undefined)));

  return () => ({ outbound: outbound.Id });
});

/**
 * The reporting workload can stop accepting inbound connections while
 * keeping the outbound permission it uses to send reports.
 *
 * @see ../../../../refs/aws-api-models/models/ec2/service/2016-11-15/ec2-2016-11-15.json (DescribeSecurityGroupRules and RevokeSecurityGroupIngress)
 */
it.live(
  "Withdrawing a reporting client's ingress rule leaves its export rule in the same security group",
  () =>
    Effect.gen(function* () {
      const network = yield* openAwsIntegrationStack("reporting-network");
      const ec2 = yield* makeEC2Client;
      const { outputs: VpcId } = yield* network.stacks.apply(
        yield* network.stacks.Stack(
          network.name,
          AWSVPC({
            logicalId: "Network",
            props: { CidrBlock: "10.80.0.0/16" },
          }).pipe(Effect.map((vpc) => () => vpc.VpcId)),
        ),
      );
      const group = yield* ec2.createSecurityGroup({
        VpcId,
        GroupName: network.name,
        Description: "Reporting integration",
      });
      const GroupId = yield* Effect.fromNullishOr(group.GroupId);
      yield* Effect.addFinalizer(() =>
        ec2.deleteSecurityGroup({ GroupId }).pipe(Effect.orDie),
      );

      const { name, stacks } =
        yield* openAwsIntegrationStack("reporting-rules");
      const apply = (client: { readonly Description?: string } | undefined) =>
        stacks
          .Stack(name, reportingPermissions(GroupId, client))
          .pipe(Effect.flatMap(stacks.apply));
      const { outputs: initial } = yield* apply({
        Description: "Inventory client",
      });
      const readGroup = () =>
        ec2.describeSecurityGroupRules({
          Filters: [{ Name: "group-id", Values: [GroupId] }],
        });

      const current = yield* readGroup();
      const ingress = current.SecurityGroupRules?.find(
        ({ IsEgress }) => !IsEgress,
      );
      const inboundId = yield* Effect.fromNullishOr(
        ingress?.SecurityGroupRuleId,
      );
      assert.deepInclude(ingress, {
        CidrIpv4: "10.80.2.0/24",
        FromPort: 8443,
        ToPort: 8443,
        Description: "Inventory client",
      });

      yield* apply({});
      const { SecurityGroupRules: revised } =
        yield* ec2.describeSecurityGroupRules({
          SecurityGroupRuleIds: [inboundId],
        });
      const revisedRule = yield* Effect.fromNullishOr(revised?.[0]);
      assert.strictEqual(revisedRule.Description ?? "", "");

      const { outputs: retained } = yield* apply(undefined);
      assert.strictEqual(retained.outbound, initial.outbound);
      const { SecurityGroupRules: remaining } = yield* readGroup();
      assert.notInclude(
        (remaining ?? []).map(({ SecurityGroupRuleId }) => SecurityGroupRuleId),
        inboundId,
      );
      assert.deepInclude(
        remaining?.find(
          ({ SecurityGroupRuleId }) => SecurityGroupRuleId === initial.outbound,
        ),
        {
          CidrIpv4: "10.80.3.0/24",
          FromPort: 443,
          ToPort: 443,
          IsEgress: true,
        },
      );

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );
      yield* stacks.destroy(empty);
      const absent = yield* ec2
        .describeSecurityGroupRules({
          SecurityGroupRuleIds: [initial.outbound],
        })
        .pipe(Effect.flip);
      assert.isTrue(
        AwsServiceError.hasCode("InvalidSecurityGroupRuleId.NotFound")(absent),
      );
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  300_000,
);
