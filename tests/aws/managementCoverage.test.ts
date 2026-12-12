import { assert, it } from "@effect/vitest";
import { AWSDeployment } from "@nomoss/aws-provider/resources/amplify/deployment";
import { AWSJob } from "@nomoss/aws-provider/resources/amplify/job";
import {
  AWSRepository,
  type AWSRepositoryProps,
} from "@nomoss/aws-provider/resources/ecr/repository";
import { AWSGroupPolicy } from "@nomoss/aws-provider/resources/iam/grouppolicy";
import { AWSRolePolicy } from "@nomoss/aws-provider/resources/iam/rolepolicy";
import { AWSUserPolicy } from "@nomoss/aws-provider/resources/iam/userpolicy";
import { makeAmplifyClient } from "@nomoss/aws-sdk/amplify";
import { makeECRClient } from "@nomoss/aws-sdk/ecr";
import { makeIAMClient } from "@nomoss/aws-sdk/iam";
import { Effect, Schema, Struct } from "effect";
import { ResourceStackOperations } from "../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../src/core/state/stateStore.js";
import {
  AwsResponseFixture,
  awsResourceTestLayer,
} from "../support/awsResourceTestLayer.js";

/**
 * The Amplify recovery test distinguishes the submitted source ID from the
 * job that the stack owns. Retrying after a denied read must finish the
 * original execution. Teardown must leave that execution absent in Amplify.
 *
 * @see ../../docs/application/resource-operations.md (Read a saved resource and Remove a resource)
 */
it.effect(
  "A retry completes the original Amplify job and removes it when the declaration disappears",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const fixture = yield* AwsResponseFixture;
      const amplify = yield* makeAmplifyClient;
      const stack = "site-build";
      const branch = { AppId: "dsite", BranchName: "main" };
      const build = stacks.Stack(
        stack,
        AWSJob({
          logicalId: "Build",
          props: Struct.assign(branch, {
            JobType: "RETRY",
            SourceJobId: "42",
          }),
        }).pipe(
          Effect.map((job) => () => ({ JobId: job.JobId, Status: job.Status })),
        ),
      );

      yield* fixture.rejectNextJobRead;
      yield* stacks.apply(yield* build).pipe(Effect.flip);
      const [submitted] = state.ownedResources(
        yield* state.readSavedStates(stack),
      );

      const completed = yield* stacks.apply(yield* build);
      assert.notStrictEqual(completed.outputs.JobId, "42");
      assert.nestedPropertyVal(
        submitted,
        "outputs.JobId",
        completed.outputs.JobId,
      );
      assert.strictEqual(completed.outputs.Status, "SUCCEED");

      const publish = yield* stacks.Stack(
        stack,
        AWSDeployment({
          logicalId: "Publish",
          props: Struct.assign(branch, { UploadJobId: "37" }),
        }).pipe(Effect.map((deployment) => () => deployment.JobId)),
      );
      const published = yield* stacks.apply(publish);
      assert.notStrictEqual(published.outputs, "37");

      const lookup = (jobId: string) =>
        amplify.getJob({ appId: "dsite", branchName: "main", jobId });
      assert.propertyVal(
        yield* lookup(completed.outputs.JobId).pipe(Effect.flip),
        "code",
        "NotFoundException",
      );
      assert.strictEqual(
        (yield* lookup(published.outputs)).job.summary.jobId,
        published.outputs,
      );

      yield* stacks.destroy(publish);
      assert.propertyVal(
        yield* lookup(published.outputs).pipe(Effect.flip),
        "code",
        "NotFoundException",
      );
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

      const declare = (PolicyDocument: typeof read, includeGroup: boolean) =>
        stacks.Stack(
          "reports",
          Effect.gen(function* () {
            yield* AWSRolePolicy({
              logicalId: "Writer",
              props: {
                RoleName: "Worker",
                PolicyName,
                PolicyDocument,
              },
            });
            yield* AWSUserPolicy({
              logicalId: "Reader",
              props: { UserName: "Worker", PolicyName, PolicyDocument: read },
            });

            yield* AWSGroupPolicy({
              logicalId: "Analysts",
              props: { GroupName: "Worker", PolicyName, PolicyDocument: read },
            }).pipe(Effect.when(Effect.succeed(includeGroup)));

            return () => undefined;
          }),
        );

      yield* stacks.apply(yield* declare(read, true));

      const group = yield* iam.getGroupPolicy({
        GroupName: "Worker",
        PolicyName,
      });
      assert.deepStrictEqual(yield* readPolicy(group.PolicyDocument), read);

      const updated = yield* declare(write, false);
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
        AWSRolePolicy({
          logicalId: "Grant",
          props: {
            RoleName,
            PolicyName,
            PolicyDocument: policy("s3:GetObject"),
          },
        }).pipe(Effect.map(() => () => undefined)),
      );

      yield* stacks.apply(stack);
      yield* iam.putRolePolicy({
        RoleName,
        PolicyName,
        PolicyDocument: yield* Schema.encodeEffect(
          Schema.fromJsonString(Schema.JsonObject),
        )(external),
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

      const declare = (props: AWSRepositoryProps) =>
        stacks.Stack(
          "images",
          AWSRepository({ logicalId: "Worker", props }).pipe(
            Effect.map((repository) => () => repository.RepositoryUri),
          ),
        );

      const read = ecr.describeRepositories({
        repositoryNames: [RepositoryName],
      });
      const original = yield* stacks.apply(yield* declare({ RepositoryName }));

      yield* stacks.apply(
        yield* declare({ RepositoryName, ImageTagMutability: "IMMUTABLE" }),
      );

      const locked = (yield* read).repositories?.[0];
      assert.strictEqual(locked?.imageTagMutability, "IMMUTABLE");
      assert.strictEqual(locked?.repositoryUri, original.outputs);

      const stack = yield* declare({ RepositoryName });
      yield* stacks.apply(stack);

      const restored = (yield* read).repositories?.[0];
      assert.strictEqual(restored?.imageTagMutability, "MUTABLE");
      assert.strictEqual(restored?.repositoryUri, original.outputs);

      yield* stacks.destroy(stack);

      const absent = yield* read.pipe(Effect.flip);
      assert.propertyVal(absent, "code", "RepositoryNotFoundException");
    }).pipe(Effect.provide(awsResourceTestLayer)),
);
