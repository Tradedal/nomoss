import {
  Array as Arr,
  Context,
  Effect,
  type JsonSchema,
  Layer,
  Option,
  Record,
  type Schema,
  SchemaRepresentation,
  String as Str,
} from "effect";
import type { ResourceOutputCatalog } from "../../../codegen/resourceSchemas.js";
import { SchemaCompilation } from "../../../codegen/schemaCompilation.js";
import {
  SchemaEmitter,
  schemaEmitterLayer,
} from "../../../codegen/schemaEmitter.js";
import type {
  StripeOpenApiDocument,
  StripeOpenApiInvocation,
  StripeOpenApiSource,
} from "../../model.js";

const stripeReferencePolicy: SchemaRepresentation.ReferencePolicy = ({
  identifier,
}) =>
  Option.fromUndefinedOr(identifier).pipe(
    Option.map((name) => `Stripe${name}`),
    Option.getOrUndefined,
  );

const stripeModelModule = (
  source: typeof StripeOpenApiSource.Type,
  name: string,
) =>
  Arr.findFirst(Record.toEntries(source.modelModules), ([, prefixes]) =>
    Arr.some(prefixes, (prefix) =>
      Str.startsWith(`stripe${prefix}`)(Str.toLowerCase(name)),
    ),
  ).pipe(
    Option.map(([module]) => module),
    Option.getOrElse(() => source.defaultModelModule),
    (family) => `models/${family}.ts`,
  );

const operationNames = (operation: StripeOpenApiInvocation) =>
  Arr.map(
    ["Input", "Output", "Error"],
    (suffix) => `${operation.name}${suffix}`,
  );

const resourceName = (resource: ResourceOutputCatalog) => {
  const [provider, , name] = Str.split(resource.typeName, "::");

  return `${provider}${name}`;
};

/**
 * Operations and resource outputs that use the same Stripe model can import
 * it from one module. The source manifest selects that module even when the
 * caller compiles only one operation.
 */
export class StripeSchemaCompiler extends Context.Service<StripeSchemaCompiler>()(
  "nomoss/tools/stripe/generator/schemas/stripeSchemaCompiler",
  {
    make: Effect.gen(function* () {
      const compilation = yield* SchemaCompilation;
      const emitter = yield* SchemaEmitter;

      const operationRoots = (operation: StripeOpenApiInvocation) =>
        [operation.input, operation.output, operation.error] as const;

      const importSchemas = Effect.fn("StripeSchemaCompiler.importSchemas")(
        function* (
          document: typeof StripeOpenApiDocument.Type,
          roots: readonly [JsonSchema.JsonSchema, ...JsonSchema.JsonSchema[]],
        ) {
          const normalized = yield* compilation.normalizeSchemas(
            document.openapi,
            roots,
            document.components.schemas,
          );

          return yield* compilation.importSchemas(normalized, {
            patterns: "apply",
          });
        },
      );

      /**
       * Lower all roots together so Effect assigns one reference to a model
       * shared by several operations or resource outputs.
       *
       * @see ../../../../refs/effect/packages/effect/src/SchemaRepresentation.ts (toRepresentations)
       */
      const emitSchemas = Effect.fn("StripeSchemaCompiler.emitSchemas")(
        function* (
          source: typeof StripeOpenApiSource.Type,
          schemas: readonly [Schema.Constraint, ...Schema.Constraint[]],
          names: ReadonlyArray<string>,
          roots?: Readonly<
            Record<
              string,
              { readonly module: string; readonly typeName?: string }
            >
          >,
        ) {
          const { representations, references } = yield* Effect.try(() =>
            SchemaRepresentation.toRepresentations(
              Arr.map(schemas, (schema) => schema.ast),
              { referencePolicy: stripeReferencePolicy },
            ),
          );

          return yield* emitter.emitSchemaModule(
            {
              stripe: {
                roots: Record.fromEntries(Arr.zip(names, representations)),
                references,
              },
            },
            {},
            [],
            {
              referenceModule: (name) => stripeModelModule(source, name),
              roots,
            },
          );
        },
      );

      /**
       * Put one operation's contracts in schemas.ts so a review directory
       * can import them independently of the published client module.
       */
      const inspectOperationSchemas = Effect.fn(
        "StripeSchemaCompiler.inspectOperationSchemas",
      )(function* (
        source: typeof StripeOpenApiSource.Type,
        document: typeof StripeOpenApiDocument.Type,
        operation: StripeOpenApiInvocation,
      ) {
        const schemas = yield* importSchemas(
          document,
          operationRoots(operation),
        );
        return yield* emitSchemas(source, schemas, operationNames(operation));
      });

      /**
       * Use the returned module paths and owners to link the public operation
       * contracts and the schemas used by resource declarations. For native
       * Effect resources, place their catalog entries last in resources and
       * pass their output schemas in the same order through effectSchemas.
       *
       * The method needs at least one operation or provider resource output.
       * It fails with NoSuchElementError when neither exists, even if the
       * caller supplies native Effect schemas.
       */
      const compileSchemas = Effect.fn("StripeSchemaCompiler.compileSchemas")(
        function* (
          source: typeof StripeOpenApiSource.Type,
          document: typeof StripeOpenApiDocument.Type,
          operations: ReadonlyArray<StripeOpenApiInvocation>,
          resources: ReadonlyArray<ResourceOutputCatalog>,
          effectSchemas: ReadonlyArray<Schema.Top> = [],
        ) {
          const operationSchemas = Arr.flatMap(operations, operationRoots);

          const resourceSchemas = Arr.map(
            Arr.filter(
              resources,
              (resource) => resource.source.format !== "Effect",
            ),
            (resource) => ({
              type: "object",
              properties: Record.map(
                resource.outputs,
                (output) => output.schema,
              ),
              required: Record.keys(
                Record.filter(resource.outputs, (output) => output.required),
              ),
              additionalProperties: false,
            }),
          );

          const responseSchemas = Arr.flatMap(resources, (resource) =>
            Option.fromUndefinedOr(resource.responseSchema).pipe(
              Option.map((schema) => ({ $ref: schema })),
              Option.toArray,
            ),
          );
          const roots = yield* Effect.succeed(
            Arr.flatten([operationSchemas, resourceSchemas, responseSchemas]),
          ).pipe(Effect.filterOrFail(Arr.isArrayNonEmpty));

          const imported = yield* importSchemas(document, roots);

          // Native Effect outputs occupy the final resource slots. Keep the
          // provider response models after them so the emitter can name roots
          // by position. See ../../../../refs/effect/packages/effect/src/Array.ts
          // (splitAt and flatten).
          const outputCount = operationSchemas.length + resourceSchemas.length;
          const [importedOperationsAndOutputs, importedResponses] = Arr.splitAt(
            imported,
            outputCount,
          );
          const schemas = yield* Effect.succeed(
            Arr.flatten([
              importedOperationsAndOutputs,
              effectSchemas,
              importedResponses,
            ]),
          ).pipe(Effect.filterOrFail(Arr.isArrayNonEmpty));

          const outputTypes = Arr.map(
            resources,
            (resource) => `${resourceName(resource)}Outputs`,
          );
          const responseTypes = Arr.flatMap(resources, (resource) =>
            Option.fromUndefinedOr(resource.responseSchema).pipe(
              Option.map(() => `${resourceName(resource)}Response`),
              Option.toArray,
            ),
          );
          const outputs = Arr.map(
            Arr.appendAll(outputTypes, responseTypes),
            (typeName) =>
              [
                `${typeName}Schema`,
                { module: "resourceOutputs.ts", typeName },
              ] as const,
          );
          const contracts = Arr.flatMap(operations, (operation) =>
            Arr.map(
              operationNames(operation),
              (name) => [name, { module: `${operation.client}.ts` }] as const,
            ),
          );
          const locations = Arr.appendAll(contracts, outputs);

          return yield* emitSchemas(
            source,
            schemas,
            Arr.map(locations, ([name]) => name),
            Record.fromEntries(locations),
          );
        },
      );

      return { compileSchemas, inspectOperationSchemas };
    }),
  },
) {}

export const stripeSchemaCompilerLayer = Layer.effect(
  StripeSchemaCompiler,
  StripeSchemaCompiler.make,
).pipe(Layer.provide(schemaEmitterLayer));
