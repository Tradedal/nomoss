import { assert, it } from "@effect/vitest";
import { OrganizationHierarchy } from "@nomoss/aws-provider";
import { adoptOrganizationsResource } from "@nomoss/aws-provider/adoption";
import { makeOrganizationsClient } from "@nomoss/aws-sdk/organizations";
import { AwsAccountId } from "@nomoss/aws-sdk-core/model";
import { Effect, Layer } from "effect";
import { AWSAccount } from "../../../../providers/aws/generated/resources/organizations/account.js";
import { AWSPolicy } from "../../../../providers/aws/generated/resources/organizations/policy.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { awsResourceTestLayer } from "../../../support/awsResourceTestLayer.js";

it.effect(
  "A move into a nested OU inherits its direct policy and reconciliation detects an external detachment",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const aws = yield* makeOrganizationsClient;
      const hierarchy = yield* OrganizationHierarchy;
      const root = "r-abcd";
      const nested = "ou-abcd-22222222";
      const account = AwsAccountId.make("111122223333");
      const declare = (parent: string) =>
        stacks.Stack(
          "hierarchy",
          Effect.gen(function* () {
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
              organizationId: "o-1234567890",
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
                TargetIds: [nested],
              },
            });
            return () => ({ account: member.AccountId, policy: policy.Id });
          }),
        );
      const initial = yield* declare(root);

      const first = yield* stacks.apply(initial);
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
      const moved = yield* declare(nested);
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
