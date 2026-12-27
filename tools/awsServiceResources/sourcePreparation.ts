import {
  Array as Arr,
  Context,
  Effect,
  FileSystem,
  JsonPointer,
  JsonSchema,
  Layer,
  Match,
  Option,
  Record,
  Schema,
  Struct,
} from "effect";
import {
  CloudFormationRelationshipsSchema,
  RegistryResourceSchema,
} from "../awsResources/awsResourceDefinition.js";
import {
  AwsResourceMetadataImporter,
  awsResourceMetadataImporterLayer,
} from "../awsResources/awsResourceMetadata.js";
import { ResourceCatalogs } from "../codegen/resourceCatalogs.js";
import { ResourceSourceInvalid } from "../codegen/resourceErrors.js";
import type { ResourceSource } from "../codegen/resourceSchemas.js";
import {
  SourceCorrections,
  sourceCorrectionsLayer,
} from "../codegen/sourceCorrections.js";
import {
  SpecificationSources,
  specificationSourcesLayer,
} from "../codegen/specificationSources.js";
import {
  AwsResourceDeclarationsManifest,
  type AwsSdkResourceType,
  AwsServiceResourceManifest,
  type AwsServiceResourcePreparation,
} from "./model.js";
import { sdkResources } from "./sources/sdkResources.js";

/**
 * Callers of the AwsServiceResourceSources service receive verified documents
 * together with resource classifications and imported relationships. A checksum
 * or schema failure prevents generation from proceeding with those inputs.
 */
export class AwsServiceResourceSources extends Context.Service<AwsServiceResourceSources>()(
  "nomoss/tools/awsServiceResources/sourcePreparation/AwsServiceResourceSources",
  {
    make: Effect.gen(function* () {
      const fs = yield* FileSystem.FileSystem;
      const sources = yield* SpecificationSources;
      const corrections = yield* SourceCorrections;
      const catalogs = yield* ResourceCatalogs;
      const metadataImporter = yield* AwsResourceMetadataImporter;

      /**
       * The prepare service method returns both verified documents and the
       * resource catalog used to compile declaration and output schemas.
       * Manifest paths are relative to the repository root. A checksum or
       * resource-schema failure stops preparation before contract generation.
       */
      const prepare = Effect.fn("AwsServiceResourceSources.prepare")(function* (
        manifestPath: string,
      ) {
        // The manifest selects both the resource and operation definitions.
        // Read each through checksum verification before conversion can use it.
        const source = yield* fs
          .readFileString(manifestPath)
          .pipe(
            Effect.flatMap(
              Schema.decodeEffect(
                Schema.fromJsonString(AwsServiceResourceManifest),
              ),
            ),
          );

        const smithy = yield* sources
          .readJson(".", source.smithy)
          .pipe(
            Effect.flatMap((document) =>
              corrections.applyCorrections(
                document,
                source.smithy.corrections ?? [],
              ),
            ),
          );

        const cloudFormation = yield* sources.readJson(
          ".",
          source.cloudFormation,
        );

        const definition = yield* Schema.decodeUnknownEffect(
          RegistryResourceSchema,
        )(cloudFormation);

        // The metadata importer retains relationships embedded in a Registry
        // definition when an operation manifest omits an external relationship
        // file. See docs/design/generation-architecture.md, "Provider
        // contracts and resource metadata".
        const relationshipsDocument = yield* Option.match(
          Option.fromUndefinedOr(source.relationships),
          {
            onNone: () => Effect.succeed({}),
            onSome: (source) => sources.readJson(".", source),
          },
        );

        const relationships = yield* Schema.decodeUnknownEffect(
          CloudFormationRelationshipsSchema,
        )(relationshipsDocument);

        const metadata = yield* metadataImporter.prepare({
          region: source.cloudFormation.region,
          documents: [cloudFormation],
          relationships,
          reportDirectory: yield* fs.makeTempDirectory({
            prefix: "nomoss-resource-metadata-",
          }),
        });

        // The output catalog uses the verified Registry definition so imported
        // property types cannot weaken identity or output validation. See
        // docs/design/generation-architecture.md, "Provider contracts and
        // resource metadata".
        const catalogSource: ResourceSource = {
          provider: "AWS",
          service: source.smithy.serviceId,
          name: source.cloudFormation.specification,
          format: "CloudFormation",
        };

        const outputCatalog = yield* catalogs.buildCatalog(
          catalogSource,
          definition,
        );

        const prepared: AwsServiceResourcePreparation = {
          source,
          smithy,
          cloudFormation,
          definition,
          outputCatalog,
          metadata,
        };

        return prepared;
      });

      const propertyPath = (key: string) =>
        `/properties/${JsonPointer.escapeToken(key)}`;

      /**
       * The prepareSdkResource operation gives the AWS metadata importer
       * a definition for a resource absent from the Registry. Stack inputs
       * use the modeled member types because only the HTTP response decoder
       * treats a null member as absent. A schema that Draft 7 cannot express
       * fails preparation with the resource type in the diagnostic.
       *
       * @see ../../refs/effect/packages/effect/src/Schema.ts (fieldsAssign, toCodecIso and toEncoded)
       * @see ../../refs/effect/packages/effect/src/JsonSchema.ts (toDocumentDraft07)
       * @see ../../refs/effect/packages/effect/src/Effect.ts (try)
       */
      const prepareSdkResource = Effect.fn(
        "AwsServiceResourceSources.prepareSdkResource",
      )(function* (typeName: AwsSdkResourceType) {
        const resource = sdkResources[typeName];
        const input: Schema.Struct.Fields = resource.input.fields;
        const outputs: Schema.Struct.Fields = resource.outputs;
        const { schema, definitions } = yield* Effect.try({
          try: () =>
            Schema.Struct(input).pipe(
              Schema.fieldsAssign(outputs),
              Schema.toCodecIso,
              Schema.toEncoded,
              (properties) =>
                Schema.toJsonSchemaDocument(properties, {
                  onExcessProperty: "error",
                }),
              JsonSchema.toDocumentDraft07,
            ),
          catch: (cause) =>
            new ResourceSourceInvalid({
              typeName,
              message: `Cannot convert the SDK schema for ${typeName}: ${String(cause)}`,
            }),
        });

        const createOnly = Match.value(resource.createOnly).pipe(
          Match.when("all", () => Record.keys(input)),
          Match.orElse((keys) => keys),
        );

        const document: Schema.JsonObject = yield* Schema.decodeUnknownEffect(
          Schema.JsonObject,
        )(
          Struct.assign(resource.registry, {
            typeName,
            description: `Native SDK declaration for ${typeName}`,
            definitions,
            properties: schema.properties,
            required: schema.required,
            additionalProperties: schema.additionalProperties,
            createOnlyProperties: Arr.map(createOnly, propertyPath),
            readOnlyProperties: Arr.map(
              Record.keys<string, Schema.Constraint>(outputs),
              propertyPath,
            ),
          }),
        );

        return document;
      });

      /**
       * The prepareDeclarations service method lets a stack refer to a
       * Registry resource from a declaration derived from the SDK. Both
       * definitions must participate in the same import for the compiler
       * to resolve the referenced output.
       *
       * @see ../../refs/effect/packages/effect/src/Match.ts (when)
       */
      const prepareDeclarations = Effect.fn(
        "AwsServiceResourceSources.prepareDeclarations",
      )(function* (manifestPath: string) {
        // The declaration manifest selects a region and a complete resource
        // set. Verify its documents before importing relationships among them.
        const source = yield* fs
          .readFileString(manifestPath)
          .pipe(
            Effect.flatMap(
              Schema.decodeEffect(
                Schema.fromJsonString(AwsResourceDeclarationsManifest),
              ),
            ),
          );

        const documents = yield* Effect.forEach(source.resources, (resource) =>
          Match.value(resource).pipe(
            Match.when({ sdk: Match.defined }, ({ sdk }) =>
              prepareSdkResource(sdk),
            ),
            Match.orElse((file) =>
              sources.readJson(".", file).pipe(
                Effect.flatMap((document) =>
                  corrections.applyCorrections(
                    document,
                    file.corrections ?? [],
                  ),
                ),
                Effect.map((document) =>
                  Option.match(
                    Option.fromUndefinedOr(file.replacementStrategy),
                    {
                      onNone: () => document,
                      onSome: (replacementStrategy) => ({
                        replacementStrategy,
                        ...document,
                      }),
                    },
                  ),
                ),
              ),
            ),
          ),
        );

        const relationshipsDocument = yield* sources.readJson(
          ".",
          source.relationships,
        );

        const upstreamRelationships = yield* Schema.decodeUnknownEffect(
          CloudFormationRelationshipsSchema,
        )(relationshipsDocument);

        // The declaration manifest replaces targets for its named properties.
        // The metadata importer retains the other upstream relationships. See
        // tools/awsServiceResources/README.md, "Resolve resource relationships".
        const relationships = Record.union(
          upstreamRelationships,
          source.relationshipOverrides ?? {},
          (upstream, override) => ({
            relationships: Struct.assign(
              upstream.relationships,
              override.relationships,
            ),
          }),
        );

        const metadata = yield* metadataImporter.prepare({
          region: source.region,
          documents,
          relationships,
          reportDirectory: yield* fs.makeTempDirectory({
            prefix: "nomoss-resource-metadata-",
          }),
        });

        // Metadata import preserves input order. Associate each catalog with
        // its pinned source and original definition; relationships are shared
        // across the selection so declarations can refer to one another.
        const resources = yield* Effect.forEach(
          metadata.resources,
          Effect.fnUntraced(function* (resource, index) {
            const definition = resource.definition;
            const selected = source.resources[index];

            const catalogSource = Match.value(selected).pipe(
              Match.when(
                { sdk: Match.defined },
                ({ sdk }): ResourceSource => ({
                  provider: "AWS",
                  service: definition.typeName,
                  name: sdk,
                  format: "Effect",
                }),
              ),
              Match.orElse(
                ({ specification }): ResourceSource => ({
                  provider: "AWS",
                  service: "CloudFormation",
                  name: specification,
                  format: "CloudFormation",
                }),
              ),
            );

            // The outputPaths list retains each property's first position when
            // an identifier is also a read-only output. Amplify branch reads
            // also need two writable properties, AppId and BranchName.
            // See ../../refs/aws-api-models/models/amplify/service/2017-07-25/amplify-2017-07-25.json (GetBranchRequest).
            // See ../../refs/effect/packages/effect/src/Array.ts (flatten and dedupe).
            const outputPaths = Arr.dedupe(
              Arr.flatten([
                definition.readOnlyProperties,
                definition.primaryIdentifier,
                Arr.map(selected.savedProperties ?? [], propertyPath),
              ]),
            );

            const stableOutputs = selected.stableOutputsOnUpdate ?? [];

            const secretInputs = yield* Effect.forEach(
              selected.stateSecretInputKeys ?? [],
              Effect.fnUntraced(function* (key: string) {
                const paths = Arr.flatMap(
                  definition.writeOnlyProperties,
                  (path) =>
                    Option.fromUndefinedOr(
                      JsonPointer.parseUriFragment(`#${path}`),
                    ).pipe(
                      Option.filter(
                        ([root, field]) =>
                          root === "properties" && field === key,
                      ),
                      Option.map(Arr.drop(1)),
                      Option.toArray,
                    ),
                );

                yield* Effect.fail(
                  new ResourceSourceInvalid({
                    typeName: definition.typeName,
                    message: `Secret input "${key}" must name a write-only property or its parent.`,
                  }),
                ).pipe(Effect.when(Effect.succeed(paths.length === 0)));

                return Arr.map(paths, (path) =>
                  Match.value(Arr.contains(path, "*")).pipe(
                    Match.when(true, () => path),
                    Match.orElse(() => key),
                  ),
                );
              }),
            );

            const stateSecretInputKeys = Arr.dedupe(Arr.flatten(secretInputs));

            yield* Effect.forEach(
              stableOutputs,
              (key) =>
                Effect.fail(
                  new ResourceSourceInvalid({
                    typeName: definition.typeName,
                    message: `Stable output "${key}" must be a generated output`,
                  }),
                ).pipe(
                  Effect.when(
                    Effect.succeed(
                      !Arr.contains(outputPaths, propertyPath(key)),
                    ),
                  ),
                ),
              { discard: true },
            );

            const outputCatalog = yield* catalogs.buildCatalog(
              catalogSource,
              definition,
              outputPaths,
              selected.projectNestedProperties,
            );

            return {
              definition,
              outputCatalog,
              metadata,
              assetProperties: selected.assetProperties ?? [],
              management: selected.management,
              stateSecretOutputKeys: selected.stateSecretOutputKeys ?? [],
              stateSecretInputKeys: Arr.match(stateSecretInputKeys, {
                onEmpty: () => undefined,
                onNonEmpty: (keys) => keys,
              }),
              stableOutputsOnUpdate: selected.stableOutputsOnUpdate,
              relationshipValuePrefixes:
                selected.relationshipValuePrefixes ?? {},
            };
          }),
        );

        return { source, resources, metadata };
      });

      return { prepare, prepareDeclarations };
    }),
  },
) {}

export const awsServiceResourceSourcesLayer = Layer.effect(
  AwsServiceResourceSources,
  AwsServiceResourceSources.make,
).pipe(
  Layer.provide([
    specificationSourcesLayer,
    awsResourceMetadataImporterLayer,
    sourceCorrectionsLayer,
  ]),
);
