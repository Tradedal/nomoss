import { assert, it } from "@effect/vitest";
import { AWSAssignment } from "@nomoss/aws-provider/resources/sso/assignment";
import { AWSPermissionSet } from "@nomoss/aws-provider/resources/sso/permissionset";
import { Effect } from "effect";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import {
  AwsResponseFixture,
  awsResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

/**
 * A successful policy attachment can leave the assigned account with its old
 * access. A retry must deliver the change to the account using the same grant.
 *
 * @see ../../../../refs/aws-api-models/models/sso-admin/service/2020-07-20/sso-admin-2020-07-20.json (CreateAccountAssignment and ProvisionPermissionSet)
 */
it.effect(
  "A failed rollout preserves the group's access until a retry applies the new policy and teardown revokes it",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const { identityCenter } = yield* AwsResponseFixture;
      const InstanceArn = "arn:aws:sso:::instance/ssoins-0123456789abcdef";
      const original = "arn:aws:iam::aws:policy/ReadOnlyAccess";
      const revised = "arn:aws:iam::aws:policy/job-function/ViewOnlyAccess";
      const declare = (
        policy: string,
        PrincipalId = "12345678-1234-1234-1234-123456789abc",
      ) =>
        stacks.Stack(
          "reports",
          Effect.gen(function* () {
            const permission = yield* AWSPermissionSet({
              logicalId: "Reports",
              props: {
                Name: "Reports",
                InstanceArn,
                ManagedPolicies: [policy],
              },
            });
            yield* AWSAssignment({
              logicalId: "Readers",
              props: {
                InstanceArn,
                TargetId: "123456789012",
                TargetType: "AWS_ACCOUNT",
                PrincipalId,
                PrincipalType: "GROUP",
                PermissionSetArn: permission,
              },
            });
            return () => permission.PermissionSetArn;
          }),
        );

      yield* identityCenter.interruptStatus;
      yield* stacks.apply(yield* declare(original)).pipe(Effect.flip);
      const first = yield* stacks.apply(yield* declare(original));
      assert.deepStrictEqual(yield* identityCenter.access, [original]);

      const other = yield* stacks.Stack(
        "other",
        AWSAssignment({
          logicalId: "OtherReaders",
          props: {
            InstanceArn,
            TargetId: "123456789012",
            TargetType: "AWS_ACCOUNT",
            PrincipalId: "12345678-1234-1234-1234-123456789abc",
            PrincipalType: "GROUP",
            PermissionSetArn: first.outputs,
          },
        }).pipe(Effect.map((assignment) => () => assignment.PrincipalId)),
      );
      const conflict = yield* stacks.apply(other).pipe(Effect.flip);
      assert.include(conflict.message, "already exists");

      const changed = yield* declare(
        original,
        "12345678-1234-1234-1234-123456789def",
      );
      const { plan } = yield* stacks.planPrepared(changed);
      const replacement = yield* Effect.fromNullishOr(
        plan.createOrUpdate.flat().find((action) => action._tag === "Replace"),
      );
      assert.deepStrictEqual(
        replacement.operations.map((action) => action._tag),
        ["Create", "Destroy"],
      );
      assert.deepStrictEqual(yield* identityCenter.access, [original]);

      yield* identityCenter.failNextRollout;
      yield* stacks.apply(yield* declare(revised)).pipe(Effect.flip);
      assert.deepStrictEqual(yield* identityCenter.access, [original]);

      const retry = yield* stacks.apply(yield* declare(revised));
      assert.strictEqual(retry.outputs, first.outputs);
      assert.deepStrictEqual(yield* identityCenter.access, [revised]);

      yield* stacks.apply(
        yield* stacks.Stack(
          "reports",
          Effect.succeed(() => undefined),
        ),
      );
      assert.deepStrictEqual(yield* identityCenter.access, []);
    }).pipe(Effect.provide(awsResourceTestLayer)),
);
