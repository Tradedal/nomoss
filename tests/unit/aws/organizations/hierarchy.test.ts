import { assert, it } from "@effect/vitest";
import { OrganizationHierarchy } from "@nomoss/aws-provider";
import { adoptOrganizationsResource } from "@nomoss/aws-provider/adoption";
import { makeOrganizationsClient } from "@nomoss/aws-sdk/organizations";
import { AwsAccountId } from "@nomoss/aws-sdk-core/model";
import { Effect, Layer, Match } from "effect";
import { AWSAccount } from "../../../../providers/aws/generated/resources/organizations/account.js";
import { AWSOrganization } from "../../../../providers/aws/generated/resources/organizations/organization.js";
import { AWSOrganizationalUnit } from "../../../../providers/aws/generated/resources/organizations/organizationalunit.js";
import { AWSPolicy } from "../../../../providers/aws/generated/resources/organizations/policy.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { awsResourceTestLayer } from "../../../support/awsResourceTestLayer.js";

it.effect(
  "Adoption preserves the hierarchy until a move changes inherited policy and reconciliation detects an external detachment",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const aws = yield* makeOrganizationsClient;
      const hierarchy = yield* OrganizationHierarchy;

      const root = "r-abcd";
      const nested = "ou-abcd-22222222";
      const account = AwsAccountId.make("111122223333");
      const organizationId = "o-1234567890";

      const declare = (destination: "root" | "nested") =>
        stacks.Stack(
          "hierarchy",
          Effect.gen(function* () {
            const organization = yield* AWSOrganization({
              logicalId: "Organization",
              retainOnDelete: true,
              props: {},
            });

            yield* adoptOrganizationsResource(organization, {
              organizationId,
              id: organizationId,
            });

            const engineering = yield* AWSOrganizationalUnit({
              logicalId: "Engineering",
              retainOnDelete: true,
              props: { Name: "Engineering", ParentId: organization },
            });

            yield* adoptOrganizationsResource(engineering, {
              organizationId,
              id: "ou-abcd-11111111",
            });

            const reports = yield* AWSOrganizationalUnit({
              logicalId: "Reports",
              retainOnDelete: true,
              props: { Name: "Reports", ParentId: engineering },
            });

            yield* adoptOrganizationsResource(reports, {
              organizationId,
              id: nested,
            });

            const parent = Match.value(destination).pipe(
              Match.when("root", () => organization),
              Match.when("nested", () => reports),
              Match.exhaustive,
            );

            const member = yield* AWSAccount({
              logicalId: "Member",
              retainOnDelete: true,
              props: {
                AccountName: "Reports",
                Email: "reports@example.com",
                ParentIds: [parent],
              },
            });

            yield* adoptOrganizationsResource(member, {
              organizationId,
              id: account,
            });

            const policy = yield* AWSPolicy({
              logicalId: "Restrictions",
              retainOnDelete: true,
              props: {
                Name: "Reporting",
                Type: "SERVICE_CONTROL_POLICY",
                Content: {
                  Version: "2012-10-17",
                  Statement: [
                    { Effect: "Deny", Action: "iam:*", Resource: "*" },
                  ],
                },
                TargetIds: [reports],
              },
            });

            return () => ({
              account: member.AccountId,
              unit: reports.Id,
              policy: policy.Id,
            });
          }),
        );

      const initial = yield* declare("root");

      const first = yield* stacks.apply(initial);

      assert.strictEqual(first.outputs.account, account);
      assert.strictEqual(first.outputs.unit, nested);
      assert.isFalse((yield* stacks.apply(initial)).applied);

      const before = yield* hierarchy.previewMove(account, nested);

      assert.deepEqual(
        before.source.map(({ Id }) => Id),
        [root],
      );
      assert.deepEqual(
        before.destination.map(({ Id }) => Id),
        [root, "ou-abcd-11111111", nested],
      );

      assert.deepEqual(
        before.before.flatMap(({ policies }) => policies),
        [],
      );
      assert.deepEqual(
        before.after.flatMap(({ policies }) => policies.map(({ Id }) => Id)),
        [first.outputs.policy],
      );

      const moved = yield* declare("nested");

      yield* stacks.reconcile(moved);

      assert.strictEqual(yield* hierarchy.currentParent(account), root);

      yield* stacks.apply(moved);
      const after = yield* hierarchy.previewMove(account, nested);

      assert.deepEqual(after.source, before.destination);
      assert.deepEqual(after.before, before.after);

      yield* aws.detachPolicy({
        PolicyId: first.outputs.policy,
        TargetId: nested,
      });

      const drift = yield* stacks.reconcile(moved).pipe(Effect.flip);

      assert.nestedPropertyVal(drift, "cause._tag", "ResourceDrift");

      const release = yield* stacks.Stack(
        "hierarchy",
        Effect.succeed(() => undefined),
      );

      yield* stacks.apply(release);

      assert.strictEqual(
        (yield* aws.describeAccount({ AccountId: account })).Account?.State,
        "ACTIVE",
      );
      assert.strictEqual(yield* hierarchy.currentParent(account), nested);
    }).pipe(
      Effect.provide(
        OrganizationHierarchy.layer.pipe(
          Layer.provideMerge(awsResourceTestLayer),
        ),
      ),
    ),
);
