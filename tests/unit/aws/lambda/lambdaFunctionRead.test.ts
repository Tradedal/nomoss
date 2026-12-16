import { assert, it } from "@effect/vitest";
import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect } from "effect";
import {
  AWSFunction,
  AWSFunctionResourceSchema,
} from "../../../../providers/aws/generated/resources/lambda/function.js";
import { ResourceNodeSchema } from "../../../../src/core/resource/model.js";
import { ResourceStackOperations } from "../../../../src/core/stack/resourceStackOperations.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  AwsResponseFixture,
  awsLambdaResourceTestLayer,
} from "../../../support/awsResourceTestLayer.js";

const stackName = "reports";
const arn = "arn:aws:lambda:us-east-1:123456789012:function:reports";
const props = {
  FunctionName: "reports",
  Role: "arn:aws:iam::123456789012:role/reports",
  Code: { ZipFile: "exports.handler = async () => ({});" },
  Runtime: "nodejs24.x",
  Handler: "index.handler",
};
const saved = ResourceNodeSchema.make({
  key: { logicalId: "Reports" },
  schema: AWSFunctionResourceSchema,
  props,
  outputs: { Arn: arn, FunctionName: "reports" },
});

it.effect(
  "Reconciliation keeps the saved Lambda identity until AWS confirms the function is gone",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const aws = yield* AwsResponseFixture;

      yield* state.saveResources(stackName, [saved]);
      const prepared = yield* stacks.Stack(
        stackName,
        AWSFunction({ logicalId: "Reports", props }).pipe(
          Effect.map(() => () => undefined),
        ),
      );

      const otherArn =
        "arn:aws:lambda:us-east-1:123456789012:function:other-reports";
      const mismatches = [
        {
          configuration: { FunctionArn: otherArn, FunctionName: "reports" },
          property: "Arn",
        },
        {
          configuration: { FunctionArn: arn, FunctionName: "other-reports" },
          property: "FunctionName",
        },
      ];

      yield* Effect.forEach(
        mismatches,
        Effect.fnUntraced(function* ({ configuration, property }) {
          yield* aws.setLambdaConfiguration(arn, configuration);

          const failure = yield* stacks.reconcile(prepared).pipe(Effect.flip);

          assert.nestedInclude(failure, {
            "cause._tag": "ResourceIdentityMismatch",
            "cause.property": property,
          });

          assert.deepEqual(
            state.ownedResources(yield* state.readSavedStates(stackName)),
            [saved],
          );
        }),
        { discard: true },
      );

      yield* aws.setLambdaConfiguration(arn, null);

      const reconciled = yield* stacks.reconcile(prepared);

      assert.deepEqual(reconciled.missing, [saved]);

      assert.isEmpty(
        state.ownedResources(yield* state.readSavedStates(stackName)),
      );
    }).pipe(Effect.provide(awsLambdaResourceTestLayer)),
);

it.effect(
  "Destroy retains the saved function after an identity mismatch and removes it after AWS returns the matching identity",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const aws = yield* AwsResponseFixture;
      const lambda = yield* makeLambdaClient;

      yield* state.saveResources(stackName, [saved]);
      const empty = yield* stacks.Stack(
        stackName,
        Effect.succeed(() => undefined),
      );

      yield* aws.setLambdaConfiguration(arn, {
        FunctionArn:
          "arn:aws:lambda:us-east-1:123456789012:function:other-reports",
        FunctionName: "reports",
      });

      const failure = yield* stacks.destroy(empty).pipe(Effect.flip);

      assert.nestedInclude(failure, {
        "cause._tag": "ResourceIdentityMismatch",
        "cause.property": "Arn",
      });

      assert.deepEqual(
        state.ownedResources(yield* state.readSavedStates(stackName)),
        [saved],
      );

      yield* lambda.getFunctionConfiguration({ FunctionName: arn });

      yield* aws.setLambdaConfiguration(arn, {
        FunctionArn: arn,
        FunctionName: "reports",
      });

      const result = yield* stacks.destroy(empty);

      const missing = yield* lambda
        .getFunctionConfiguration({ FunctionName: arn })
        .pipe(Effect.flip);

      assert.isTrue(result.destroyed);

      assert.isTrue(
        AwsServiceError.hasCode("ResourceNotFoundException")(missing),
      );

      assert.isEmpty(
        state.ownedResources(yield* state.readSavedStates(stackName)),
      );
    }).pipe(Effect.provide(awsLambdaResourceTestLayer)),
);
