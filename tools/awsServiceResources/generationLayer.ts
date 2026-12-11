import { Layer } from "effect";
import { AwsClientGenerator } from "../awsCloudControl/clientGenerator.js";
import { AwsClientModelReader } from "../awsCloudControl/clientModelReader.js";
import { AwsClientModuleDefinition } from "../awsCloudControl/clientModuleDefinition.js";
import { AwsClientModuleRenderer } from "../awsCloudControl/clientModuleRenderer.js";
import { AwsHttpRequestDefinition } from "../awsCloudControl/httpRequestDefinition.js";
import { AwsOpenApi } from "../awsCloudControl/openApi.js";
import { AwsOperationDefinition } from "../awsCloudControl/operationDefinition.js";
import { AwsRestXmlModelReader } from "../awsCloudControl/restXmlModelReader.js";
import { AwsRestXmlResponseDefinition } from "../awsCloudControl/restXmlResponseDefinition.js";
import { resourceCatalogServicesLayer } from "../codegen/resourceCatalogLayers.js";
import { schemaEmitterLayer } from "../codegen/schemaEmitter.js";
import { sourceCorrectionsLayer } from "../codegen/sourceCorrections.js";
import { specificationSourcesLayer } from "../codegen/specificationSources.js";
import { typeScriptModulePublisherLayer } from "../codegen/typeScriptModulePublisher.js";
import { AwsServiceClientGeneration } from "./clientGeneration.js";
import { AwsCredentialClientGeneration } from "./credentialClientGeneration.js";
import { AwsServiceOperationGeneration } from "./operationGeneration.js";
import { AwsPartitionGeneration } from "./partitionGeneration.js";
import { awsServiceResourceSourcesLayer } from "./sourcePreparation.js";

const clientModelReaderLayer = Layer.effect(
  AwsClientModelReader,
  AwsClientModelReader.make,
).pipe(
  Layer.provide([
    Layer.effect(AwsOpenApi, AwsOpenApi.make),
    Layer.effect(AwsRestXmlModelReader, AwsRestXmlModelReader.make),
    resourceCatalogServicesLayer,
  ]),
);

const clientModuleDefinitionLayer = Layer.effect(
  AwsClientModuleDefinition,
  AwsClientModuleDefinition.make,
).pipe(
  Layer.provide([
    schemaEmitterLayer,
    Layer.mergeAll(
      Layer.effect(AwsHttpRequestDefinition, AwsHttpRequestDefinition.make),
      Layer.effect(
        AwsRestXmlResponseDefinition,
        AwsRestXmlResponseDefinition.make,
      ),
    ).pipe(
      Layer.provideMerge(
        Layer.effect(AwsOperationDefinition, AwsOperationDefinition.make),
      ),
    ),
  ]),
);

const operationConversionLayer = Layer.effect(
  AwsClientGenerator,
  AwsClientGenerator.make,
).pipe(
  Layer.provide([
    clientModelReaderLayer,
    clientModuleDefinitionLayer,
    Layer.effect(AwsClientModuleRenderer, AwsClientModuleRenderer.make),
    resourceCatalogServicesLayer,
  ]),
);

const serviceOperationsLayer = Layer.effect(
  AwsServiceOperationGeneration,
  AwsServiceOperationGeneration.make,
).pipe(
  Layer.provide([operationConversionLayer, typeScriptModulePublisherLayer]),
);

/**
 * Native generation shares source verification, catalogs, schema compilation,
 * and AWS conversion in one graph. The command supplies filesystem, digest,
 * HTTP, and process services so the same operations can run during integration.
 */
export const awsServiceResourceGenerationLayer = Layer.merge(
  awsServiceResourceSourcesLayer.pipe(
    Layer.provide(resourceCatalogServicesLayer),
  ),
  serviceOperationsLayer,
);

/**
 * The awsServiceClientGenerationLayer gives single and batch callers the same
 * Smithy converter. Generation reads the pinned service model and applies the
 * manifest's corrections before publishing any client modules.
 *
 * @see ../../refs/effect/packages/effect/src/Layer.ts (effect and provide)
 */
export const awsServiceClientGenerationLayer = Layer.effect(
  AwsServiceClientGeneration,
  AwsServiceClientGeneration.make,
).pipe(
  Layer.provide([
    serviceOperationsLayer,
    specificationSourcesLayer,
    sourceCorrectionsLayer,
  ]),
);

/**
 * The awsCredentialClientGenerationLayer shares the verified source reader
 * between partition and client generation. The same prepared converter
 * reads each service model after its manifest's corrections apply.
 *
 * @see Effect Layer (effect and provide)
 */
export const awsCredentialClientGenerationLayer = Layer.effect(
  AwsCredentialClientGeneration,
  AwsCredentialClientGeneration.make,
).pipe(
  Layer.provide([
    serviceOperationsLayer,
    sourceCorrectionsLayer,
    Layer.effect(AwsPartitionGeneration, AwsPartitionGeneration.make).pipe(
      Layer.provide(typeScriptModulePublisherLayer),
    ),
  ]),
  Layer.provide(specificationSourcesLayer),
);
