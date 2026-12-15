import { assert, it } from "@effect/vitest";
import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Option } from "effect";
import { AWSAlias } from "../../providers/aws/generated/resources/lambda/alias.js";
import { AWSFunction } from "../../providers/aws/generated/resources/lambda/function.js";
import { AWSVersion } from "../../providers/aws/generated/resources/lambda/version.js";
import { ResourceStackOperations } from "../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../src/core/state/stateStore.js";
import {
  advanceAwsFixtureClock,
  awsLambdaResourceTestLayer,
} from "../support/awsResourceTestLayer.js";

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

it.effect(
  "A reports release and its rollback keep the same invocation address",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const lambda = yield* makeLambdaClient;
      const name = "reports-release";
      const initial = yield* stacks.Stack(name, release("first", "first"));
      const { outputs: first } = yield* stacks.apply(initial);
      const invoke = lambda.invoke({ FunctionName: first.aliasArn });
      const getVersion = (Qualifier: string) =>
        lambda.getFunctionConfiguration({
          FunctionName: first.functionArn,
          Qualifier,
        });
      const firstCode = yield* getVersion(first.liveVersion);

      assert.strictEqual((yield* invoke).ExecutedVersion, first.liveVersion);

      const update = yield* stacks.Stack(name, release("second", "second"));
      const { outputs: second } = yield* stacks.apply(update);
      const deployed = yield* invoke;
      assert.strictEqual(second.aliasArn, first.aliasArn);
      assert.strictEqual(deployed.ExecutedVersion, second.liveVersion);
      const secondCode = yield* getVersion(second.liveVersion);
      assert.notStrictEqual(secondCode.CodeSha256, firstCode.CodeSha256);

      const restore = yield* stacks.Stack(name, release("second", "first"));
      const { outputs: restored } = yield* stacks.apply(restore);
      assert.strictEqual(restored.aliasArn, first.aliasArn);
      assert.strictEqual((yield* invoke).ExecutedVersion, first.liveVersion);
      assert.strictEqual(
        (yield* getVersion(first.liveVersion)).CodeSha256,
        firstCode.CodeSha256,
      );

      const empty = yield* stacks.Stack(
        name,
        Effect.succeed(() => undefined),
      );
      yield* stacks.destroy(empty);
      assert.isTrue(
        AwsServiceError.hasCode("ResourceNotFoundException")(
          yield* Effect.flip(invoke),
        ),
      );
      assert.isEmpty(yield* state.readSavedStates(name));
    }).pipe(
      Effect.raceFirst(advanceAwsFixtureClock),
      Effect.provide(awsLambdaResourceTestLayer),
    ),
);
