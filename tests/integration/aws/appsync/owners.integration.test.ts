import { assert, it } from "@effect/vitest";
import { makeAppSyncClient } from "@nomoss/aws-sdk/appsync";
import { makeCognitoIdentityProviderClient } from "@nomoss/aws-sdk/cognito-identity-provider";
import { AwsServiceError } from "@nomoss/aws-sdk-core/model";
import { Effect, Layer } from "effect";
import { FetchHttpClient } from "effect/http";
import { KeyValueStore } from "effect/persistence";
import { reviewNotes } from "../../../../examples/appsync-notes/review.js";
import { notes } from "../../../../examples/appsync-notes/stack.js";
import { ResourceStateStore } from "../../../../src/core/state/stateStore.js";
import {
  awsIntegrationConfigLayer,
  makeAwsIntegrationStackLayer,
  openAwsIntegrationStack,
} from "../../../support/awsResourceIntegrationFixture.js";

const runtime = Layer.merge(
  makeAwsIntegrationStackLayer(
    awsIntegrationConfigLayer,
    KeyValueStore.layerMemory,
  ),
  FetchHttpClient.layer,
);

it.live(
  "Only the owner can edit a note and granting review lets another author read it",
  () =>
    Effect.gen(function* () {
      const { name, aws, stacks } = yield* openAwsIntegrationStack("owner");
      const state = yield* ResourceStateStore;
      const appSync = yield* makeAppSyncClient;
      const cognito = yield* makeCognitoIdentityProviderClient;
      const stack = yield* stacks.Stack(name, notes(name, aws.region));
      const { outputs } = yield* stacks.apply(stack);
      const result = yield* reviewNotes(outputs);

      assert.strictEqual(result.created, "First draft");
      assert.strictEqual(result.beforeRead, "Unauthorized");
      assert.strictEqual(result.beforeEdit, "Unauthorized");
      assert.strictEqual(result.review?.body, "Ready for review");
      assert.strictEqual(result.afterEdit, "Unauthorized");
      assert.deepStrictEqual(result.original, result.review);

      yield* stacks.destroy(stack);

      assert.isTrue(
        AwsServiceError.hasCode("NotFoundException")(
          yield* appSync
            .getGraphqlApi({ apiId: outputs.apiId })
            .pipe(Effect.flip),
        ),
      );
      assert.isTrue(
        AwsServiceError.hasCode("ResourceNotFoundException")(
          yield* cognito
            .describeUserPool({ UserPoolId: outputs.UserPoolId })
            .pipe(Effect.flip),
        ),
      );
      assert.isEmpty(yield* state.loadResources(name));
    }).pipe(Effect.scoped, Effect.provide(runtime)),
  { tags: ["long"], timeout: 600_000 },
);
