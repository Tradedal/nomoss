import { assert, it } from "@effect/vitest";
import { makeCognitoIdentityClient } from "@nomoss/aws-sdk/cognito-identity";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Match, Option } from "effect";
import { AWSIdentityPool } from "../../../../providers/aws/generated/resources/cognito/identitypool.js";
import { AWSIdentityPoolRoleAttachment } from "../../../../providers/aws/generated/resources/cognito/identitypoolroleattachment.js";
import { AWSRole } from "../../../../providers/aws/generated/resources/iam/role.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const workload = Effect.fnUntraced(function* (
  role: "report" | "audit" | undefined,
) {
  const pool = yield* AWSIdentityPool({
    logicalId: "Pool",
    props: { AllowUnauthenticatedIdentities: false },
  });

  const roles = yield* Effect.forEach(["report", "audit"] as const, (name) =>
    AWSRole({
      logicalId: name,
      props: {
        AssumeRolePolicyDocument: {
          Version: "2012-10-17",
          Statement: [
            {
              Effect: "Allow",
              Principal: { Federated: "cognito-identity.amazonaws.com" },
              Action: "sts:AssumeRoleWithWebIdentity",
              Condition: {
                StringEquals: {
                  "cognito-identity.amazonaws.com:aud": pool.output("Id"),
                },
                "ForAnyValue:StringLike": {
                  "cognito-identity.amazonaws.com:amr": "authenticated",
                },
              },
            },
          ],
        },
      },
    }),
  );
  const [report, audit] = roles;

  yield* Option.fromNullishOr(role).pipe(
    Option.map((role) => {
      const authenticated = Match.value(role).pipe(
        Match.when("report", () => report.output("Arn")),
        Match.when("audit", () => audit.output("Arn")),
        Match.exhaustive,
      );

      return AWSIdentityPoolRoleAttachment({
        logicalId: "Assignment",
        props: {
          IdentityPoolId: pool,
          Roles: { authenticated },
        },
      });
    }),
    Effect.transposeOption,
  );

  return () => ({ pool: pool.Id, report: report.Arn, audit: audit.Arn });
});

it.live(
  "Applying a different authenticated role and then removing it keeps the same Cognito identity pool",
  () =>
    Effect.gen(function* () {
      const { name, stacks } = yield* openAwsIntegrationStack("identity-pool");
      const service = yield* makeCognitoIdentityClient;
      const state = yield* ResourceStateStore;

      const apply = (role?: "report" | "audit") =>
        stacks.Stack(name, workload(role)).pipe(Effect.flatMap(stacks.apply));

      const { outputs: original } = yield* apply("report");
      const IdentityPoolId = original.pool;
      const read = () => service.getIdentityPoolRoles({ IdentityPoolId });
      const before = yield* read();

      assert.strictEqual(before.Roles?.authenticated, original.report);

      const { outputs: updated } = yield* apply("audit");
      const after = yield* read();

      assert.deepEqual(updated, original);
      assert.strictEqual(after.Roles?.authenticated, original.audit);

      yield* apply();
      const cleared = yield* read();
      const pool = yield* service.describeIdentityPool({ IdentityPoolId });

      assert.isEmpty(cleared.Roles ?? {});
      assert.strictEqual(pool.IdentityPoolId, IdentityPoolId);

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );
      yield* stacks.destroy(empty);

      const missing = yield* service
        .describeIdentityPool({ IdentityPoolId })
        .pipe(Effect.flip);
      const saved = yield* state.readSavedStates(name);

      assert.isTrue(
        AwsServiceError.hasCode("ResourceNotFoundException")(missing),
      );
      assert.isEmpty(state.ownedResources(saved));
    }).pipe(Effect.scoped, Effect.provide(awsIntegrationStackLayer)),
  180_000,
);
