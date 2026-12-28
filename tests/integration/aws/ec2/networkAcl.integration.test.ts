import { assert, it } from "@effect/vitest";
import { makeEC2Client } from "@nomoss/aws-sdk/ec2";
import { Effect, Option } from "effect";
import { AWSNetworkAcl } from "../../../../providers/aws/generated/resources/ec2/networkacl.js";
import { AWSNetworkAclEntry } from "../../../../providers/aws/generated/resources/ec2/networkaclentry.js";
import { AWSSubnet } from "../../../../providers/aws/generated/resources/ec2/subnet.js";
import { AWSSubnetNetworkAclAssociation } from "../../../../providers/aws/generated/resources/ec2/subnetnetworkaclassociation.js";
import { AWSVPC } from "../../../../providers/aws/generated/resources/ec2/vpc.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const access = Effect.fnUntraced(function* (
  mode: "web" | "diagnostics" | "isolate" | "default",
) {
  const network = yield* AWSVPC({
    logicalId: "Network",
    props: { CidrBlock: "10.86.0.0/16" },
  });

  const subnet = yield* AWSSubnet({
    logicalId: "Private",
    props: { VpcId: network, CidrBlock: "10.86.1.0/24" },
  });

  const web = yield* AWSNetworkAcl({
    logicalId: "Web",
    props: { VpcId: network, Tags: [{ Key: "Access", Value: mode }] },
  });
  const isolated = yield* AWSNetworkAcl({
    logicalId: "Isolated",
    props: { VpcId: network },
  });

  const rules = {
    web: { RuleNumber: 100, Protocol: 6, PortRange: { From: 443, To: 443 } },
    diagnostics: { RuleNumber: 100, Protocol: 1, Icmp: { Type: 8, Code: 0 } },
    isolate: { RuleNumber: 150, Protocol: 1, Icmp: { Type: 8, Code: 0 } },
    default: undefined,
  };
  const inbound = yield* Option.fromUndefinedOr(rules[mode]).pipe(
    Option.map((rule) =>
      AWSNetworkAclEntry({
        logicalId: "Inbound",
        props: {
          NetworkAclId: web,
          RuleAction: "allow",
          CidrBlock: "10.86.2.10/24",
          ...rule,
        },
      }),
    ),
    Effect.transposeOption,
  );

  const outbound = yield* AWSNetworkAclEntry({
    logicalId: "ReturnTraffic",
    props: {
      NetworkAclId: web,
      RuleNumber: 100,
      RuleAction: "allow",
      Egress: true,
      Protocol: 6,
      CidrBlock: "10.86.2.0/24",
      PortRange: { From: 1024, To: 65535 },
    },
  });

  const assignments = {
    web,
    diagnostics: web,
    isolate: isolated,
    default: undefined,
  };
  const association = yield* Option.fromUndefinedOr(assignments[mode]).pipe(
    Option.map((NetworkAclId) =>
      AWSSubnetNetworkAclAssociation({
        logicalId: "Access",
        props: { NetworkAclId, SubnetId: subnet },
      }),
    ),
    Effect.transposeOption,
  );

  return () => ({
    vpc: network.VpcId,
    fallback: network.DefaultNetworkAcl,
    subnet: subnet.SubnetId,
    web: web.Id,
    isolated: isolated.Id,
    inbound: Option.getOrUndefined(inbound)?.Id,
    outbound: outbound.Id,
    association: Option.getOrUndefined(association)?.AssociationId,
  });
});

it.live(
  "Changing inbound access keeps the outbound rule with the same number and removing a subnet assignment restores the default ACL",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("subnet-access");
      const ec2 = yield* makeEC2Client;
      const state = yield* ResourceStateStore;
      const apply = (mode: Parameters<typeof access>[0]) =>
        stacks.Stack(name, access(mode)).pipe(Effect.flatMap(stacks.apply));

      const { outputs: original } = yield* apply("web");
      const web = yield* Effect.fromNullishOr(original.web);
      const subnet = yield* Effect.fromNullishOr(original.subnet);
      const vpc = yield* Effect.fromNullishOr(original.vpc);
      const read = Effect.fnUntraced(function* () {
        const { NetworkAcls } = yield* ec2.describeNetworkAcls({
          NetworkAclIds: [web],
        });

        return yield* Effect.fromNullishOr(NetworkAcls?.[0]);
      });

      const assignment = Effect.fnUntraced(function* () {
        const { NetworkAcls } = yield* ec2.describeNetworkAcls({
          Filters: [{ Name: "vpc-id", Values: [vpc] }],
        });

        return NetworkAcls?.find((acl) =>
          acl.Associations?.some((link) => link.SubnetId === subnet),
        )?.NetworkAclId;
      });

      const before = yield* read();

      assert.strictEqual(yield* assignment(), web);
      assert.deepInclude(
        before.Entries?.find((rule) => !rule.Egress && rule.RuleNumber === 100),
        {
          Protocol: "6",
          CidrBlock: "10.86.2.0/24",
          PortRange: { From: 443, To: 443 },
        },
      );

      const external = { Key: "Department", Value: "Finance" };

      yield* ec2.createTags({ Resources: [web], Tags: [external] });

      const { outputs: revised } = yield* apply("diagnostics");
      const updated = yield* read();

      assert.deepStrictEqual(revised, original);
      assert.deepInclude(updated.Tags ?? [], external);
      assert.deepInclude(updated.Tags ?? [], {
        Key: "Access",
        Value: "diagnostics",
      });
      assert.deepInclude(
        updated.Entries?.find(
          (rule) => !rule.Egress && rule.RuleNumber === 100,
        ),
        {
          Protocol: "1",
          IcmpTypeCode: { Type: 8, Code: 0 },
        },
      );

      const { outputs: moved } = yield* apply("isolate");
      const renumbered = yield* read();

      assert.notStrictEqual(moved.inbound, original.inbound);
      assert.notStrictEqual(moved.association, original.association);
      assert.strictEqual(yield* assignment(), original.isolated);

      const isolated = yield* stacks.Stack(name, access("isolate"));

      yield* stacks.reconcile(isolated);

      const saved = yield* state.loadResources(name);

      assert.deepInclude(
        saved.find(({ key }) => key.logicalId === "Private")?.outputs,
        { NetworkAclAssociationId: moved.association },
      );
      assert.isFalse(
        renumbered.Entries?.some(
          (rule) => !rule.Egress && rule.RuleNumber === 100,
        ),
      );
      assert.isTrue(
        renumbered.Entries?.some(
          (rule) => !rule.Egress && rule.RuleNumber === 150,
        ),
      );

      const { outputs: detached } = yield* apply("default");
      const remaining = yield* read();

      assert.strictEqual(yield* assignment(), original.fallback);
      assert.strictEqual(detached.outbound, original.outbound);
      assert.isFalse(
        remaining.Entries?.some(
          (rule) => !rule.Egress && rule.RuleNumber === 150,
        ),
      );
      assert.deepInclude(
        remaining.Entries?.find(
          (rule) => rule.Egress && rule.RuleNumber === 100,
        ),
        {
          RuleAction: "allow",
          PortRange: { From: 1024, To: 65535 },
        },
      );

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );

      yield* stacks.destroy(empty);

      const { NetworkAcls } = yield* ec2.describeNetworkAcls({
        Filters: [{ Name: "vpc-id", Values: [vpc] }],
      });

      assert.isEmpty(NetworkAcls ?? []);
      assert.isEmpty(yield* state.loadResources(name));
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  300_000,
);
