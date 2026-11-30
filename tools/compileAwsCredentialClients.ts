import { NodeCrypto, NodeRuntime, NodeServices } from "@effect/platform-node";
import { Effect } from "effect";
import { FetchHttpClient } from "effect/http";
import { AwsCredentialClientGeneration } from "./awsServiceResources/credentialClientGeneration.js";
import { awsCredentialClientGenerationLayer } from "./awsServiceResources/generationLayer.js";

AwsCredentialClientGeneration.use((generation) =>
  generation.generate("tools/awsServiceResources/sources/credentials.json"),
).pipe(
  Effect.tap((published) =>
    Effect.logInfo("Generated AWS credential modules", { published }),
  ),
  Effect.provide(awsCredentialClientGenerationLayer),
  Effect.provide([
    NodeCrypto.layerDigest,
    FetchHttpClient.layer,
    NodeServices.layer,
  ]),
  NodeRuntime.runMain,
);
