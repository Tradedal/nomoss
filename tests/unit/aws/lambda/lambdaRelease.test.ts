import { assert, it } from "@effect/vitest";
import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import { Effect, Option } from "effect";
import { AWSAlias } from "../../../../providers/aws/generated/resources/lambda/alias.js";
import { AWSFunction } from "../../../../providers/aws/generated/resources/lambda/function.js";
import { AWSVersion } from "../../../../providers/aws/generated/resources/lambda/version.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  advanceAwsFixtureClock,
  awsLambdaResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

const release = Effect.fnUntraced(function* (
  edition: "first" | "second",
  live: "first" | "second",
) {
  const fn = yield* AWSFunction({
    logicalId: "Reports",
    props: {
      FunctionName: "reports",
      Role: "arn:aws:iam::123456789012:role/report-editions",
      Runtime: "nodejs24.x",
      Handler: "index.handler",
      Code: { ZipFile: `exports.handler = async () => "${edition}";` },
    },
  });

  const first = yield* AWSVersion({
    logicalId: "FirstEdition",
    props: { FunctionName: fn },
  });
  const second = yield* AWSVersion({
    logicalId: "SecondEdition",
    props: { FunctionName: fn },
  }).pipe(Effect.when(Effect.succeed(edition === "second")));
  const FunctionVersion = Option.filter(second, () => live === "second").pipe(
    Option.getOrElse(() => first),
  );
  const alias = yield* AWSAlias({
    logicalId: "Live",
    props: { FunctionName: fn, Name: "live", FunctionVersion },
  });

  return () => ({
    functionArn: fn.Arn,
    liveVersion: FunctionVersion.Version,
    aliasArn: alias.AliasArn,
  });
});

/**
 * REVIEW_Q: Extend the native Lambda function suite's invocation workflow. Apply the
 * original release, publish new code, and roll the alias back through the
 * stack. Invoke the same alias ARN after each apply and assert first, second,
 * and first payloads and executed versions. Verify teardown removes the alias.
 */
it.effect(
  "Reapplying the original Lambda version reference moves the existing alias back",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const lambda = yield* makeLambdaClient;
      const name = "reports-release";
      const initial = yield* stacks.Stack(name, release("first", "first"));
      const { outputs: first } = yield* stacks.apply(initial);
      const readAlias = lambda.getAlias({
        FunctionName: first.functionArn,
        Name: "live",
      });

      const update = yield* stacks.Stack(name, release("second", "second"));
      const { outputs: second } = yield* stacks.apply(update);
      const promoted = yield* readAlias;

      assert.notStrictEqual(second.liveVersion, first.liveVersion);
      assert.strictEqual(promoted.FunctionVersion, second.liveVersion);

      const restore = yield* stacks.Stack(name, release("second", "first"));
      yield* stacks.apply(restore);
      const restored = yield* readAlias;
      const owned = state.ownedResources(yield* state.readSavedStates(name));

      assert.strictEqual(restored.FunctionVersion, first.liveVersion);
      assert.strictEqual(restored.AliasArn, first.aliasArn);
      assert.deepInclude(
        owned.find(({ key }) => key.logicalId === "Live")?.outputs,
        { AliasArn: first.aliasArn },
      );
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsLambdaResourceTestLayer),
    ),
);
