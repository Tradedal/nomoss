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
import {
  AWSUrl,
  type AWSUrlProps,
} from "@nomoss/aws-provider/resources/lambda/url";
import { makeAmplifyClient } from "@nomoss/aws-sdk/amplify";
import { makeECRClient } from "@nomoss/aws-sdk/ecr";
import { makeIAMClient } from "@nomoss/aws-sdk/iam";
import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import { Effect, Schema, Struct } from "effect";
import { ResourceStackOperations } from "../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../src/core/state/stateStore.js";
import {
  AwsResponseFixture,
  awsResourceTestLayer,
} from "../support/awsResourceTestLayer.js";

/**
 * The alias lifecycle test covers a stack that restricts a published URL
 * to IAM and later withdraws it. A regression would leave stale CORS or
 * streaming settings, change the published address, or leave the URL active.
 */
it.effect(
  "A stack restricts the existing alias URL to IAM, clears CORS and removes the URL after its declaration is withdrawn",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const lambda = yield* makeLambdaClient;
      const state = yield* ResourceStateStore;

      const name = "reports-url";
      const target = {
        TargetFunctionArn:
          "arn:aws:lambda:us-east-1:123456789012:function:reports",
        Qualifier: "preview",
      };

      const declare = (props: AWSUrlProps) =>
        stacks.Stack(
          name,
          Effect.gen(function* () {
            const url = yield* AWSUrl({ logicalId: "ReportUrl", props });

            return () => url.FunctionUrl;
          }),
        );

      const initial = yield* declare({
        ...target,
        AuthType: "NONE",
        Cors: { AllowOrigins: ["https://example.org"] },
        InvokeMode: "RESPONSE_STREAM",
      });

      const original = yield* stacks.apply(initial);

      const key = {
        FunctionName: target.TargetFunctionArn,
        Qualifier: target.Qualifier,
      };
      const before = yield* lambda.getFunctionUrlConfig(key);

      assert.strictEqual(before.AuthType, "NONE");
      assert.strictEqual(before.InvokeMode, "RESPONSE_STREAM");
      assert.deepStrictEqual(before.Cors?.AllowOrigins, [
        "https://example.org",
      ]);
      assert.strictEqual(before.FunctionUrl, original.outputs);

      const restricted = yield* declare({ ...target, AuthType: "AWS_IAM" });
      yield* stacks.apply(restricted);

      const current = yield* lambda.getFunctionUrlConfig(key);

      assert.strictEqual(current.FunctionUrl, original.outputs);
      assert.strictEqual(current.AuthType, "AWS_IAM");
      assert.strictEqual(current.InvokeMode, "BUFFERED");
      assert.isUndefined(current.Cors?.AllowOrigins);

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );
      yield* stacks.apply(empty);

      const absent = yield* lambda.getFunctionUrlConfig(key).pipe(Effect.flip);
      const saved = yield* state.readSavedStates(name);

      assert.propertyVal(absent, "code", "ResourceNotFoundException");
      assert.isEmpty(state.ownedResources(saved));
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

it.effect(
  "Destroy preserves a URL recreated outside the stack on the same function",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const lambda = yield* makeLambdaClient;
      const state = yield* ResourceStateStore;
      const name = "reports-url-ownership";
      const FunctionName =
        "arn:aws:lambda:us-east-1:123456789012:function:reports";

      const stack = yield* stacks.Stack(
        name,
        AWSUrl({
          logicalId: "ReportUrl",
          props: { TargetFunctionArn: FunctionName, AuthType: "AWS_IAM" },
        }).pipe(Effect.map((url) => () => url.FunctionUrl)),
      );

      const original = yield* stacks.apply(stack);
      const owned = state.ownedResources(yield* state.readSavedStates(name));

      yield* lambda.deleteFunctionUrlConfig({ FunctionName });
      const replacement = yield* lambda.createFunctionUrlConfig({
        FunctionName,
        AuthType: "AWS_IAM",
      });

      const failure = yield* stacks.destroy(stack).pipe(Effect.flip);
      const current = yield* lambda.getFunctionUrlConfig({ FunctionName });

      assert.nestedInclude(failure, {
        "cause._tag": "ResourceIdentityMismatch",
        "cause.property": "FunctionUrl",
      });
      assert.notStrictEqual(current.FunctionUrl, original.outputs);
      assert.strictEqual(current.FunctionUrl, replacement.FunctionUrl);
      assert.deepEqual(
        state.ownedResources(yield* state.readSavedStates(name)),
        owned,
      );
    }).pipe(Effect.provide(awsResourceTestLayer)),
);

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
