import { Layer } from "effect";
import { operationCatalogsLayer } from "../../codegen/operationCatalogs.js";
import { resourceCatalogServicesLayer } from "../../codegen/resourceCatalogLayers.js";
import { resourceDeclarationsLayer } from "../../codegen/resourceDeclarations.js";
import { schemaCompilationLayer } from "../../codegen/schemaCompilation.js";
import { stripeCatalogEmitterLayer } from "./modules/stripeCatalogEmitter.js";
import { stripeClientEmitterLayer } from "./modules/stripeClientEmitter.js";
import { stripeModuleEmitterLayer } from "./modules/stripeModuleEmitter.js";
import { stripeModulePublisherLayer } from "./modules/stripeModulePublisher.js";
import { stripeResourceBindingsEmitterLayer } from "./resources/stripeResourceBindingsEmitter.js";
import { stripeResourceClientEmitterLayer } from "./resources/stripeResourceClientEmitter.js";
import { StripeResourceDeclarationCompiler } from "./resources/stripeResourceDeclarationCompiler.js";
import { stripeResourceDeclarationsLayer } from "./resources/stripeResourceDeclarations.js";
import { stripeResourceInputsLayer } from "./resources/stripeResourceInputs.js";
import { stripeAnnotationsLayer } from "./schemas/stripeAnnotations.js";
import { stripeSchemaCompilerLayer } from "./schemas/stripeSchemaCompiler.js";
import { stripeSchemaEmitterLayer } from "./schemas/stripeSchemaEmitter.js";
import { stripeOperationBindingsLayer } from "./source/stripeOperationBindings.js";
import { stripeSourceLoaderLayer } from "./source/stripeSourceLoader.js";
import { StripeClientGenerator } from "./stripeClientGenerator.js";

const resourceEmissionLayer = stripeResourceBindingsEmitterLayer.pipe(
  Layer.provideMerge(
    Layer.mergeAll(
      stripeResourceDeclarationsLayer,
      resourceDeclarationsLayer,
      stripeResourceClientEmitterLayer,
      stripeAnnotationsLayer,
    ),
  ),
);

/**
 * The stripeModuleEmissionLayer Layer lets callers render modules and leaves
 * files unpublished. The schemas and resource clients share their emitter
 * services. The caller must supply Path, the catalog services, and schema
 * compilation in the same graph.
 */
export const stripeModuleEmissionLayer = stripeModuleEmitterLayer.pipe(
  Layer.provideMerge(
    Layer.mergeAll(
      resourceEmissionLayer,
      stripeResourceInputsLayer.pipe(
        Layer.provideMerge(
          Layer.mergeAll(stripeSchemaEmitterLayer, stripeAnnotationsLayer),
        ),
      ),
      stripeClientEmitterLayer,
      stripeCatalogEmitterLayer,
    ),
  ),
);

/**
 * Generator executables share source loading, schema compilation, and emission
 * services. The input-only executable can compile declarations without invoking
 * operation-client generation. Executables supply filesystem and digest services.
 */
export const stripeGenerationServicesLayer = Layer.mergeAll(
  stripeModuleEmissionLayer,
  stripeSourceLoaderLayer,
  stripeOperationBindingsLayer,
  stripeSchemaCompilerLayer,
  stripeModulePublisherLayer,
).pipe(
  Layer.provideMerge(
    Layer.mergeAll(
      operationCatalogsLayer,
      resourceCatalogServicesLayer,
      schemaCompilationLayer,
    ),
  ),
);

/**
 * The stripeClientGeneratorLayer Layer gives source preparation and emission
 * the same catalog and schema compilation services. The executable must
 * provide the filesystem, path, digest, and TypeScriptModulePublisher services
 * in that graph so publication uses the processes and filesystem it configured.
 */
export const stripeClientGeneratorLayer = Layer.effect(
  StripeClientGenerator,
  StripeClientGenerator.make,
).pipe(Layer.provide(stripeGenerationServicesLayer));

/**
 * The stripeResourceDeclarationCompilationLayer Layer gives the declaration
 * compiler the same emitters used by full client generation. The executable
 * supplies filesystem and path services to read published bindings, and a
 * digest service required by the shared generation services.
 */
export const stripeResourceDeclarationCompilationLayer = Layer.effect(
  StripeResourceDeclarationCompiler,
  StripeResourceDeclarationCompiler.make,
).pipe(Layer.provide(stripeGenerationServicesLayer));
