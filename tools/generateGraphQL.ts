import { NodeRuntime, NodeServices } from "@effect/platform-node";
import { Console, Effect, Layer } from "effect";
import { Argument, Command, Flag } from "effect/cli";
import pkg from "../package.json" with { type: "json" };
import { typeScriptModulePublisherLayer } from "./codegen/typeScriptModulePublisher.js";
import { generateGraphQL } from "./graphql/generate.js";

Command.make(
  "generate:graphql",
  {
    schema: Argument.File("schema", { mustExist: true }),
    depth: Flag.Int("depth").pipe(
      Flag.filter(
        (value) => value > 0,
        () => "Depth must be positive.",
      ),
      Flag.withDefault(3),
    ),
  },
  (input) => generateGraphQL(input).pipe(Effect.flatMap(Console.log)),
).pipe(
  Command.run({ version: pkg.version }),
  Effect.provide(
    typeScriptModulePublisherLayer.pipe(Layer.provideMerge(NodeServices.layer)),
  ),
  NodeRuntime.runMain,
);
