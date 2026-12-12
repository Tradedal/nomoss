import { NodeCrypto, NodeRuntime, NodeServices } from "@effect/platform-node";
import { Console, Effect, Layer, Option, Schema } from "effect";
import { Command, Flag } from "effect/cli";
import pkg from "../package.json" with { type: "json" };
import { NomossTracingLive } from "../src/core/runtime/tracing.js";
import { typeScriptModulePublisherLayer } from "./codegen/typeScriptModulePublisher.js";
import { stripeClientGeneratorLayer } from "./stripe/generator/generatorLayer.js";
import { StripeClientGenerator } from "./stripe/generator/stripeClientGenerator.js";

const generatedDirectories = {
  sdk: "src/providers/stripe/client/generated",
  provider: "src/providers/stripe/generated",
};

Command.make(
  "compileStripeClient",
  {
    operation: Flag.String("operation").pipe(Flag.optional),
    reference: Flag.String("reference").pipe(
      Flag.withDefault("refs/stripe-openapi"),
    ),
  },
  ({ operation, reference }) =>
    StripeClientGenerator.use((generator) =>
      Option.match(operation, {
        onNone: () =>
          generator
            .generate(reference, generatedDirectories)
            .pipe(Effect.asVoid),
        onSome: (operation) =>
          generator
            .inspectOperation(
              reference,
              operation,
              ".nomoss/stripe-schema-emission",
            )
            .pipe(
              Effect.flatMap((result) =>
                Schema.encodeEffect(Schema.fromJsonString(Schema.Json))(result),
              ),
              Effect.flatMap(Console.log),
            ),
      }),
    ),
).pipe(
  Command.run({ version: pkg.version }),
  Effect.withSpan("StripeClientGeneration.run"),
  Effect.tapCause(Effect.logError),
  Effect.provide(
    Layer.merge(
      NomossTracingLive,
      stripeClientGeneratorLayer.pipe(
        Layer.provide(typeScriptModulePublisherLayer),
        Layer.provide(NodeCrypto.layerDigest),
      ),
    ).pipe(Layer.provideMerge(NodeServices.layer)),
  ),
  NodeRuntime.runMain,
);
