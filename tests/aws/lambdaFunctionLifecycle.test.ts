import { assert, it } from "@effect/vitest";
import { makeLambdaClient } from "@nomoss/aws/lambda";
import { Effect } from "effect";
import {
  AWSFunction,
  type AWSFunctionProps,
} from "../../providers/aws/generated/resources/lambda/function.js";
import { ResourceStackOperations } from "../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../src/core/state/stateStore.js";
import {
  AwsResponseFixture,
  awsLambdaResourceTestLayer,
} from "../support/awsResourceTestLayer.js";

it.effect(
  "The function keeps its ARN when the stack changes its code and clears an environment variable. The stack removes its own tag and keeps the tag added outside the stack.",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const lambda = yield* makeLambdaClient;
      const stackName = "report-editions";

      const declare = (
        source: string,
        settings: Pick<AWSFunctionProps, "Environment" | "Tags">,
      ) =>
        stacks.Stack(
          stackName,
          Effect.gen(function* () {
            const fn = yield* AWSFunction({
              logicalId: "Report",
              props: {
                FunctionName: stackName,
                Role: "arn:aws:iam::123456789012:role/report-editions",
                Runtime: "nodejs24.x",
                Handler: "index.handler",
                Code: { ZipFile: source },
                ...settings,
              },
            });

            return () => fn.Arn;
          }),
        );

      const initial = yield* declare('exports.handler = async () => "draft";', {
        Environment: { Variables: { EDITION: "draft" } },
        Tags: [{ Key: "stage", Value: "draft" }],
      });

      const { outputs: Arn } = yield* stacks.apply(initial);

      const before = yield* lambda.getFunctionConfiguration({
        FunctionName: Arn,
      });

      yield* lambda.tagResource({
        Resource: Arn,
        Tags: { inventory: "reports" },
      });

      const revised = yield* declare(
        'exports.handler = async () => "published";',
        {},
      );

      const applied = yield* stacks.apply(revised);

      const updated = yield* lambda.getFunctionConfiguration({
        FunctionName: Arn,
      });

      const { Tags } = yield* lambda.listTags({ Resource: Arn });

      const saved = state.ownedResources(
        yield* state.readSavedStates(stackName),
      );

      assert.strictEqual(applied.outputs, Arn);

      assert.isString(updated.CodeSha256);
      assert.notStrictEqual(updated.CodeSha256, before.CodeSha256);

      assert.deepEqual(updated.Environment?.Variables, {});

      assert.deepEqual(Tags, { inventory: "reports" });

      assert.lengthOf(saved, 1);
      assert.deepInclude(saved[0]?.outputs, { Arn });
    }).pipe(Effect.provide(awsLambdaResourceTestLayer)),
);

/**
 * A stack can finish changing tag ownership after AWS accepts a withdrawal
 * and rejects the new tag. The retry must preserve unrelated tags.
 *
 * @see ../../docs/application/resource-operations.md (Update a resource)
 */
it.effect(
  "Retrying a Lambda tag update adds the new tag and preserves unrelated tags after a partial failure",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const lambda = yield* makeLambdaClient;
      const aws = yield* AwsResponseFixture;
      const stackName = "report-tag-retry";

      const declare = (key: string) =>
        stacks.Stack(
          stackName,
          AWSFunction({
            logicalId: "Report",
            props: {
              FunctionName: stackName,
              Role: "arn:aws:iam::123456789012:role/report-editions",
              Runtime: "nodejs24.x",
              Handler: "index.handler",
              Code: { ZipFile: 'exports.handler = async () => "report";' },
              Tags: [{ Key: key }],
            },
          }).pipe(Effect.map((fn) => () => fn.Arn)),
        );

      const initial = yield* declare("draft");
      const { outputs: arn } = yield* stacks.apply(initial);
      yield* lambda.tagResource({
        Resource: arn,
        Tags: { inventory: "reports" },
      });

      const revised = yield* declare("published");
      yield* aws.rejectNextLambdaTagWrite(arn);
      const rejected = yield* stacks.apply(revised).pipe(Effect.flip);

      const afterFailure = yield* lambda.listTags({ Resource: arn });

      assert.nestedPropertyVal(
        rejected,
        "cause.code",
        "ResourceConflictException",
      );
      assert.deepEqual(afterFailure.Tags, { inventory: "reports" });

      const retried = yield* stacks.apply(revised);
      const afterRetry = yield* lambda.listTags({ Resource: arn });

      assert.strictEqual(retried.outputs, arn);
      assert.deepEqual(afterRetry.Tags, {
        inventory: "reports",
        published: "",
      });
    }).pipe(Effect.provide(awsLambdaResourceTestLayer)),
);
