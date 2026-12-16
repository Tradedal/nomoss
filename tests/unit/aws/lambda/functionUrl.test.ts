import { assert, it } from "@effect/vitest";
import {
  AWSUrl,
  type AWSUrlProps,
} from "@nomoss/aws-provider/resources/lambda/url";
import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import { Effect } from "effect";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import { awsResourceTestLayer } from "../../../support/awsResourceTestLayer.js";

/**
 * The alias lifecycle test covers a stack that restricts a published URL
 * to IAM and later withdraws it. A regression would leave stale CORS or
 * streaming settings, change the published address, or leave the URL active.
 *
 * REVIEW_Q: Use the native Lambda function suite with a real alias and
 * scoped URL grants. Apply anonymous streaming with CORS, then IAM with
 * buffered responses. Send unsigned and signed requests to the same URL
 * and read its configuration. Withdraw the URL and check AWS and state
 * for its removal.
 */
it.effect(
  "Changing a Lambda alias URL to IAM preserves its address, clears CORS, and resets invocation to buffered before removal",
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

/**
 * REVIEW_Q: Use the native Lambda function suite to apply a function URL, recreate it
 * with the generated client, and confirm destroy reports an identity mismatch.
 * Read the replacement URL and inspect the retained ownership. Clean up the
 * external replacement separately before destroying the function.
 */
it.effect(
  "Destroying a stack preserves a Lambda function URL recreated outside the stack",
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
