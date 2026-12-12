import { assert, it } from "@effect/vitest";
import { makeApiGatewayV2Client } from "@nomoss/aws/apigatewayv2";
import { makeECRClient } from "@nomoss/aws/ecr";
import { makeIAMClient } from "@nomoss/aws/iam";
import {
  AWSModel,
  type AWSModelProps,
} from "@nomoss/aws/resources/apigatewayv2/model";
import { AWSRepository } from "@nomoss/aws/resources/ecr/repository";
import { AWSGroupPolicy } from "@nomoss/aws/resources/iam/grouppolicy";
import { AWSRolePolicy } from "@nomoss/aws/resources/iam/rolepolicy";
import { AWSUserPolicy } from "@nomoss/aws/resources/iam/userpolicy";
import { Effect, Schema } from "effect";
import { ResourceStackOperations } from "../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../src/core/state/stateStore.js";
import {
  AwsResponseFixture,
  awsResourceTestLayer,
} from "../support/awsResourceTestLayer.js";

/**
 * The WebSocket stack must resume an accepted model creation when the first
 * read fails. The saved ID still addresses the model after a schema update
 * and after the application removes the declaration.
 *
 * @see ../../docs/application/resource-operations.md (Create a resource)
 */
it.effect(
  "A retry recovers the WebSocket model, changes its schema in place and removes it by saved ID",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const aws = yield* AwsResponseFixture;
      const gateway = yield* makeApiGatewayV2Client;
      const state = yield* ResourceStateStore;
      const ApiId = "chat";
      const stack = "messages";

      const declare = (props: AWSModelProps) =>
        stacks.Stack(
          stack,
          Effect.gen(function* () {
            const model = yield* AWSModel({ logicalId: "Message", props });

            return () => model.ModelId;
          }),
        );

      const draft = {
        ApiId,
        Name: "Message",
        Schema: { type: "object" },
        Description: "Draft",
      };

      yield* aws.rejectNextModelRead;
      yield* stacks.apply(yield* declare(draft)).pipe(Effect.flip);

      const [pending] = state.ownedResources(
        yield* state.readSavedStates(stack),
      );
      const { outputs: ModelId } = yield* stacks.apply(yield* declare(draft));

      assert.deepStrictEqual(pending.outputs, { ApiId, ModelId });

      const original = yield* gateway.getModel({ ApiId, ModelId });
      assert.strictEqual(original.description, "Draft");

      const revised = yield* declare({
        ApiId,
        Name: "Message",
        Schema: { type: "object", required: ["text"] },
      });
      const applied = yield* stacks.apply(revised);

      assert.strictEqual(applied.outputs, ModelId);

      const updated = yield* gateway.getModel({ ApiId, ModelId });
      assert.deepStrictEqual(
        yield* Schema.decodeUnknownEffect(
          Schema.fromJsonString(Schema.JsonObject),
        )(updated.schema),
        { type: "object", required: ["text"] },
      );
      assert.strictEqual(updated.description, "");

      yield* stacks.apply(
        yield* stacks.Stack(
          stack,
          Effect.succeed(() => undefined),
        ),
      );

      const absent = yield* gateway
        .getModel({ ApiId, ModelId })
        .pipe(Effect.flip);
      assert.propertyVal(absent, "code", "NotFoundException");
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

const policy = (Action: string) => ({
  Version: "2012-10-17",
  Statement: [{ Effect: "Allow", Action, Resource: "arn:aws:s3:::reports/*" }],
});

const readPolicy = Schema.decodeEffect(
  Schema.StringFromUriComponent.pipe(
    Schema.decodeTo(Schema.fromJsonString(Schema.JsonObject)),
  ),
);

/**
 * The reports stack grants access to three principals. Reusing a policy name
 * must still let the stack change one grant and revoke another independently.
 *
 * @see ../../docs/application/resource-operations.md (Remove a resource)
 */
it.effect(
  "Removing a group grant and changing a role grant preserves the user's same-named policy",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const iam = yield* makeIAMClient;
      const PolicyName = "Reports";
      const read = policy("s3:GetObject");
      const write = policy("s3:PutObject");

      const declare = (updated: boolean) =>
        stacks.Stack(
          "reports",
          Effect.gen(function* () {
            yield* AWSRolePolicy({
              logicalId: "Writer",
              props: {
                RoleName: "Worker",
                PolicyName,
                PolicyDocument: updated ? write : read,
              },
            });
            yield* AWSUserPolicy({
              logicalId: "Reader",
              props: { UserName: "Worker", PolicyName, PolicyDocument: read },
            });

            yield* AWSGroupPolicy({
              logicalId: "Analysts",
              props: { GroupName: "Worker", PolicyName, PolicyDocument: read },
            }).pipe(Effect.when(Effect.succeed(!updated)));

            return () => undefined;
          }),
        );

      yield* stacks.apply(yield* declare(false));

      const group = yield* iam.getGroupPolicy({
        GroupName: "Worker",
        PolicyName,
      });
      assert.deepStrictEqual(yield* readPolicy(group.PolicyDocument), read);

      const updated = yield* declare(true);
      yield* stacks.apply(updated);

      const role = yield* iam.getRolePolicy({ RoleName: "Worker", PolicyName });
      const user = yield* iam.getUserPolicy({ UserName: "Worker", PolicyName });
      const revoked = yield* iam
        .getGroupPolicy({ GroupName: "Worker", PolicyName })
        .pipe(Effect.flip);

      assert.deepStrictEqual(yield* readPolicy(role.PolicyDocument), write);
      assert.deepStrictEqual(yield* readPolicy(user.PolicyDocument), read);
      assert.propertyVal(revoked, "code", "NoSuchEntity");

      yield* stacks.destroy(updated);

      const absent = yield* iam
        .getRolePolicy({ RoleName: "Worker", PolicyName })
        .pipe(Effect.flip);
      assert.propertyVal(absent, "code", "NoSuchEntity");
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

it.effect(
  "Teardown preserves a role policy changed outside the stack and keeps its ownership record",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const iam = yield* makeIAMClient;
      const state = yield* ResourceStateStore;
      const RoleName = "Reports";
      const PolicyName = "Access";
      const external = policy("s3:DeleteObject");

      const stack = yield* stacks.Stack(
        "ownership",
        Effect.gen(function* () {
          yield* AWSRolePolicy({
            logicalId: "Grant",
            props: {
              RoleName,
              PolicyName,
              PolicyDocument: policy("s3:GetObject"),
            },
          });

          return () => undefined;
        }),
      );

      yield* stacks.apply(stack);
      yield* iam.putRolePolicy({
        RoleName,
        PolicyName,
        PolicyDocument: JSON.stringify(external),
      });
      yield* stacks.destroy(stack).pipe(Effect.flip);

      const remaining = yield* iam.getRolePolicy({ RoleName, PolicyName });
      assert.deepStrictEqual(
        yield* readPolicy(remaining.PolicyDocument),
        external,
      );
      assert.lengthOf(yield* state.loadResources("ownership"), 1);
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

it.effect(
  "A stack locks image tags, restores mutable tags at the same ECR URI and removes the repository",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const ecr = yield* makeECRClient;
      const RepositoryName = "team/worker";

      const declare = (locked: boolean) =>
        stacks.Stack(
          "images",
          Effect.gen(function* () {
            const repository = yield* AWSRepository({
              logicalId: "Worker",
              props: locked
                ? { RepositoryName, ImageTagMutability: "IMMUTABLE" }
                : { RepositoryName },
            });

            return () => repository.RepositoryUri;
          }),
        );

      const read = ecr.describeRepositories({
        repositoryNames: [RepositoryName],
      });
      const original = yield* stacks.apply(yield* declare(false));

      yield* stacks.apply(yield* declare(true));

      const locked = (yield* read).repositories?.[0];
      assert.strictEqual(locked?.imageTagMutability, "IMMUTABLE");
      assert.strictEqual(locked?.repositoryUri, original.outputs);

      const stack = yield* declare(false);
      yield* stacks.apply(stack);

      const restored = (yield* read).repositories?.[0];
      assert.strictEqual(restored?.imageTagMutability, "MUTABLE");
      assert.strictEqual(restored?.repositoryUri, original.outputs);

      yield* stacks.destroy(stack);

      const absent = yield* read.pipe(Effect.flip);
      assert.propertyVal(absent, "code", "RepositoryNotFoundException");
    }).pipe(Effect.provide(awsResourceTestLayer)),
);
