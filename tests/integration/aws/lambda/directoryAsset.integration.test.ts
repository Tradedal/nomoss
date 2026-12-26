import { assert, it } from "@effect/vitest";
import { makeLambdaClient } from "@nomoss/aws-sdk/lambda";
import { AwsProfile } from "@nomoss/aws-sdk-core/config";
import {
  Array as Arr,
  Config,
  Effect,
  FileSystem,
  Layer,
  Option,
  Path,
} from "effect";
import { TestConsole } from "effect/testing";
import {
  AWSRole,
  AWSRoleOutputsSchema,
  AWSRoleResourceSchema,
} from "../../../../providers/aws/generated/resources/iam/role.js";
import { AWSFunction } from "../../../../providers/aws/generated/resources/lambda/function.js";
import { awsStackLayer } from "../../../../providers/aws/runtime.js";
import { Asset } from "../../../../src/core/asset.js";
import { StateSecretServiceDefaultLayer } from "../../../../src/core/state/stateSecretService.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const workerResources = Effect.fnUntraced(function* (
  roleStack: string,
  functionName: string,
  directory: string,
) {
  const store = yield* ResourceStateStore;
  const read = yield* store.loadOutputs(roleStack);
  const arn = yield* read(
    "Execution",
    AWSRoleResourceSchema,
    AWSRoleOutputsSchema,
    "Arn",
  );

  const fn = yield* AWSFunction({
    logicalId: "Worker",
    props: {
      FunctionName: functionName,
      Runtime: "nodejs24.x",
      Handler: "index.handler",
      Role: arn,
      Code: Asset.fromPath(directory),
    },
  });

  return () => fn.Arn;
});

it.live(
  "A dependent Lambda stack deploys a changed directory and both stacks then report no changes",
  () =>
    Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const path = yield* Path.Path;
      const lambda = yield* makeLambdaClient;
      const profile = yield* Config.NonEmptyString(
        "NOMOSS_AWS_INTEGRATION_PROFILE",
      );

      const execution = yield* openAwsIntegrationStack("execution");
      const worker = yield* openAwsIntegrationStack("worker");
      const { account, region, partition } = worker.aws;
      const target = { account, region, partition };
      const directory = yield* fs.makeTempDirectoryScoped({
        directory: ".nomoss",
      });
      const handler = path.join(directory, "index.js");

      const executionStack = {
        name: execution.name,
        target,
        resources: AWSRole({
          logicalId: "Execution",
          props: {
            RoleName: execution.name,
            AssumeRolePolicyDocument: {
              Version: "2012-10-17",
              Statement: [
                {
                  Effect: "Allow",
                  Principal: { Service: "lambda.amazonaws.com" },
                  Action: "sts:AssumeRole",
                },
              ],
            },
          },
        }).pipe(Effect.map((role) => () => role.Arn)),
      };

      const workerStack = {
        name: worker.name,
        target,
        bootstrap: "assets" as const,
        resources: workerResources(execution.name, worker.name, directory),
      };

      const graph = (operation: "deploy" | "diff") =>
        awsStackLayer(workerStack, operation).pipe(
          Layer.provide(awsStackLayer(executionStack, operation)),
          Layer.build,
          Effect.provideService(AwsProfile, Option.some(profile)),
          Effect.scoped,
        );

      const invoke = () =>
        lambda
          .invoke({
            FunctionName: worker.name,
            Payload: new TextEncoder().encode("{}"),
          })
          .pipe(Effect.map(({ Payload }) => new TextDecoder().decode(Payload)));

      yield* fs.writeFileString(
        handler,
        'exports.handler = async () => "initial";',
      );
      yield* graph("deploy");
      assert.strictEqual(yield* invoke(), '"initial"');

      yield* fs.writeFileString(
        handler,
        'exports.handler = async () => "revised";',
      );
      yield* graph("deploy");
      assert.strictEqual(yield* invoke(), '"revised"');

      const beforeDiff = (yield* TestConsole.logLines).length;
      yield* graph("diff");
      const diff = Arr.drop(yield* TestConsole.logLines, beforeDiff).join("\n");

      assert.include(diff, "aws:iam:role/Execution  unchanged");
      assert.include(diff, "aws:lambda:function/Worker  unchanged");
    }).pipe(
      Effect.scoped,
      Effect.provide([
        awsIntegrationStackLayer,
        StateSecretServiceDefaultLayer,
      ]),
      Effect.provide(TestConsole.layer),
    ),
  180_000,
);
