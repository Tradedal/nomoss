import { NodeRuntime, NodeServices } from "@effect/platform-node";
import { awsNativeStackLayerLive } from "@nomoss/aws-provider";
import { Console, Effect, Layer } from "effect";
import { SecureRandom } from "effect/crypto";
import { FetchHttpClient } from "effect/http";
import {
  localState,
  ResourceStackOperations,
  resourceStackOperationsLayer,
} from "nomoss/core";
import { reviewNotes } from "./review.js";
import { notesStack } from "./stack.js";

// Layer.provideMerge keeps the AWS clients available after deployment so
// the authors can sign in to the pool that the stack just created.
// See ../../refs/effect/packages/effect/src/Layer.ts (provideMerge).
const runtime = resourceStackOperationsLayer.pipe(
  Layer.provideMerge(awsNativeStackLayerLive),
  Layer.provide(localState()),
  Layer.provideMerge([
    NodeServices.layer,
    SecureRandom.layerWebCrypto,
    FetchHttpClient.layer,
  ]),
);

Effect.gen(function* () {
  const stacks = yield* ResourceStackOperations;
  const stack = yield* stacks.Stack(notesStack.name, notesStack.resources);
  const { outputs } = yield* stacks.apply(stack);

  const result = yield* reviewNotes(outputs);
  yield* Console.log(result);
}).pipe(Effect.provide(runtime), NodeRuntime.runMain);
