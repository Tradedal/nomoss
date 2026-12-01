import { NodeServices } from "@effect/platform-node";
import { assert, it } from "@effect/vitest";
import { makeLambdaClient } from "@nomoss/aws/lambda";
import { AwsServiceError } from "@nomoss/aws/model";
import { Effect, Exit, Layer, Option, Schema } from "effect";
import { SecureRandom } from "effect/crypto";
import { KeyValueStore } from "effect/persistence";
import { AWSRole } from "../../../../providers/aws/generated/resources/iam/role.js";
import {
  AWSFunction,
  type AWSFunctionProps,
} from "../../../../providers/aws/generated/resources/lambda/function.js";
import { awsNativeStackLayer } from "../../../../providers/aws/runtime.js";
import { NomossTracingLive } from "../../../../src/core/runtime/tracing.js";
import {
  ResourceStackOperations,
  resourceStackOperationsLayer,
} from "../../../../src/core/stack/resourceStackOperations.js";
import { StateSecretServiceDefaultLayer } from "../../../../src/core/state/stateSecretService.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import { awsIntegrationConfigLayer } from "../../../support/awsResourceIntegrationFixture.js";

const integrationLayer = resourceStackOperationsLayer.pipe(
  Layer.provideMerge(awsNativeStackLayer),
  Layer.provide([
    awsIntegrationConfigLayer,
    KeyValueStore.layerMemory,
    StateSecretServiceDefaultLayer,
  ]),
  Layer.provideMerge([NodeServices.layer, SecureRandom.layerWebCrypto]),
  Layer.merge(NomossTracingLive),
);

const publishReport = (revision: "initial" | "revised") => `
exports.handler = async ({ report }) => ({
  report,
  edition: process.env.EDITION ?? "default",
  revision: "${revision}"
});
`;

const reportReply = Schema.fromJsonString(
  Schema.Struct({
    report: Schema.String,
    edition: Schema.String,
    revision: Schema.String,
  }),
);

it.live(
  "A reports stack changes its Lambda code and edition, then restores the default edition",
  () =>
    Effect.gen(function* () {
      const stacks = yield* ResourceStackOperations;
      const state = yield* ResourceStateStore;
      const lambda = yield* makeLambdaClient;
      const random = yield* SecureRandom.SecureRandom;
      const stackName = `nomoss-lambda-${yield* random.uuidV4()}`;
      const empty = yield* stacks.Stack(
        stackName,
        Effect.succeed(() => undefined),
      );
      yield* Effect.addFinalizer((exit) =>
        stacks
          .destroy(empty)
          .pipe(
            Effect.when(Effect.succeed(Exit.isFailure(exit))),
            Effect.orDie,
            Effect.asVoid,
          ),
      );

      const declare = (
        ZipFile: string,
        settings: Pick<AWSFunctionProps, "Environment">,
      ) =>
        stacks.Stack(
          stackName,
          Effect.gen(function* () {
            const role = yield* AWSRole({
              logicalId: "ReportExecution",
              props: {
                RoleName: `${stackName}-exec`,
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
            });
            const fn = yield* AWSFunction({
              logicalId: "ReportFunction",
              props: {
                FunctionName: stackName,
                Runtime: "nodejs24.x",
                Handler: "index.handler",
                Role: role,
                Code: { ZipFile },
                ...settings,
              },
            });

            return () => ({ Arn: fn.Arn, FunctionName: fn.FunctionName });
          }),
        );
      const invoke = Effect.fnUntraced(function* (FunctionName: string) {
        const result = yield* lambda.invoke({
          FunctionName,
          Payload: new TextEncoder().encode('{"report":"inventory"}'),
        });
        assert.strictEqual(result.StatusCode, 200);
        assert.isUndefined(result.FunctionError);
        const bytes = yield* Effect.fromOption(
          Option.fromUndefinedOr(result.Payload),
        );

        return yield* Schema.decodeEffect(reportReply)(
          new TextDecoder().decode(bytes),
        );
      });

      const draft = yield* declare(publishReport("initial"), {
        Environment: { Variables: { EDITION: "draft" } },
      });
      const created = yield* stacks.apply(draft);
      assert.deepStrictEqual(yield* invoke(created.outputs.Arn), {
        report: "inventory",
        edition: "draft",
        revision: "initial",
      });

      const published = yield* declare(publishReport("revised"), {
        Environment: { Variables: { EDITION: "published" } },
      });
      const updated = yield* stacks.apply(published);
      assert.deepStrictEqual(updated.outputs, created.outputs);
      assert.deepStrictEqual(yield* invoke(created.outputs.Arn), {
        report: "inventory",
        edition: "published",
        revision: "revised",
      });

      const defaults = yield* declare(publishReport("revised"), {});
      const restored = yield* stacks.apply(defaults);
      assert.deepStrictEqual(restored.outputs, created.outputs);
      assert.deepStrictEqual(yield* invoke(created.outputs.Arn), {
        report: "inventory",
        edition: "default",
        revision: "revised",
      });

      yield* stacks.destroy(empty);
      const missing = yield* lambda
        .getFunctionConfiguration({ FunctionName: created.outputs.Arn })
        .pipe(Effect.flip);
      assert.isTrue(
        AwsServiceError.hasCode("ResourceNotFoundException")(missing),
      );
      assert.isEmpty(
        state.ownedResources(yield* state.readSavedStates(stackName)),
      );
    }).pipe(
      Effect.scoped,
      Effect.withSpan("LambdaFunctionIntegration.changeReport"),
      Effect.provide(integrationLayer),
    ),
  300_000,
);
