import { NodeCrypto, NodeRuntime, NodeServices } from "@effect/platform-node";
import { Effect, Option } from "effect";
import { Argument, Command, Flag } from "effect/cli";
import { FetchHttpClient } from "effect/http";
import pkg from "../package.json" with { type: "json" };
import { NomossTracingLive } from "../src/core/runtime/tracing.js";
import { AwsServiceClientGeneration } from "./awsServiceResources/clientGeneration.js";
import { awsServiceClientGenerationLayer } from "./awsServiceResources/generationLayer.js";

/**
 * The compileAwsServiceResources command generates the AWS client selected by its manifest.
 * Run `yarn exec tsx tools/compileAwsServiceResources.ts <manifest>` from the project root.
 * The package registry assigns the directory used by both single and batch runs.
 */
Command.make(
  "compileAwsServiceResources",
  {
    manifest: Argument.File("manifest", { mustExist: true }),
    operation: Flag.String("operation").pipe(
      Flag.withDescription(
        "Emit one Smithy operation in a separate directory for inspection.",
      ),
      Flag.optional,
    ),
    manifestOperations: Flag.Boolean("manifest-operations").pipe(
      Flag.withDescription(
        "Publish the operation list declared in the manifest.",
      ),
      Flag.withDefault(false),
    ),
  },
  ({ manifest, operation, manifestOperations }) =>
    AwsServiceClientGeneration.use((generation) =>
      generation
        .generate(manifest, {
          operation: Option.getOrUndefined(operation),
          manifestOperations,
        })
        .pipe(
          Effect.tap((published) =>
            Effect.logInfo("Generated native AWS operation contracts", {
              published,
            }),
          ),
        ),
    ),
).pipe(
  Command.withSubcommands([
    Command.make(
      "batch",
      {
        manifests: Argument.File("manifest", { mustExist: true }).pipe(
          Argument.atLeast(1),
        ),
      },
      ({ manifests }) =>
        AwsServiceClientGeneration.use((generation) =>
          generation.generateBatch(manifests).pipe(
            Effect.tap((published) =>
              Effect.logInfo("Generated native AWS operation contracts", {
                published,
              }),
            ),
          ),
        ),
    ),
  ]),
  Command.run({ version: pkg.version }),
  Effect.provide([awsServiceClientGenerationLayer, NomossTracingLive]),
  Effect.provide([NodeCrypto.layerDigest, FetchHttpClient.layer]),
  Effect.provide(NodeServices.layer),
  NodeRuntime.runMain,
);
