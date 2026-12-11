import { NodeCrypto, NodeRuntime, NodeServices } from "@effect/platform-node";
import { Effect, FileSystem, Layer } from "effect";
import { Project } from "ts-morph";
import { typeScriptModulePublisherLayer } from "./codegen/typeScriptModulePublisher.js";
import {
  stripeClientGeneratorLayer,
  stripeGenerationServicesLayer,
} from "./stripe/generator/generatorLayer.js";
import { StripeCatalogEmitter } from "./stripe/generator/modules/stripeCatalogEmitter.js";
import { StripeModuleEmitter } from "./stripe/generator/modules/stripeModuleEmitter.js";
import { StripeResourceBindingsEmitter } from "./stripe/generator/resources/stripeResourceBindingsEmitter.js";
import { StripeClientGenerator } from "./stripe/generator/stripeClientGenerator.js";

Effect.gen(function* () {
  const fs = yield* FileSystem.FileSystem;
  const generator = yield* StripeClientGenerator;
  const catalogEmitter = yield* StripeCatalogEmitter;
  const emitter = yield* StripeResourceBindingsEmitter;
  const modules = yield* StripeModuleEmitter;

  const { resources, operations, discoveredResources, unresolved } =
    yield* generator.prepare("refs/stripe-openapi");

  const project = new Project({ useInMemoryFileSystem: true });
  const commands = yield* emitter.emitResourceCommandLayer(
    project,
    resources,
    operations,
  );

  const catalog = yield* catalogEmitter.emitResourceCatalogModule(
    project,
    discoveredResources,
    resources,
    unresolved,
  );

  yield* modules.resolveImports([commands, catalog], {});

  const directory = ".nomoss/stripe-command-feedback";
  yield* fs.makeDirectory(directory, { recursive: true });

  yield* Effect.forEach([commands, catalog], (module) =>
    fs.writeFileString(
      `${directory}/${module.getBaseName()}`,
      module.getFullText(),
    ),
  );

  yield* Effect.logInfo("Stripe resource catalog and commands ready", {
    directory,
  });
}).pipe(
  Effect.provide(
    Layer.merge(stripeClientGeneratorLayer, stripeGenerationServicesLayer).pipe(
      Layer.provideMerge(typeScriptModulePublisherLayer),
      Layer.provideMerge([NodeServices.layer, NodeCrypto.layerDigest]),
    ),
  ),
  NodeRuntime.runMain,
);
