// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const XMLClassifier = Schema.Struct({
  RowTag: Schema.String,
  Classification: Schema.String,
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "XMLClassifier" });

const CsvClassifier = Schema.Struct({
  ContainsCustomDatatype: Schema.optionalKey(Schema.Array(Schema.String)),
  QuoteSymbol: Schema.optionalKey(Schema.String),
  ContainsHeader: Schema.optionalKey(Schema.String),
  Delimiter: Schema.optionalKey(Schema.String),
  Header: Schema.optionalKey(Schema.Array(Schema.String)),
  AllowSingleColumn: Schema.optionalKey(Schema.Boolean),
  CustomDatatypeConfigured: Schema.optionalKey(Schema.Boolean),
  DisableValueTrimming: Schema.optionalKey(Schema.Boolean),
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "CsvClassifier" });

const GrokClassifier = Schema.Struct({
  CustomPatterns: Schema.optionalKey(Schema.String),
  GrokPattern: Schema.String,
  Classification: Schema.String,
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GrokClassifier" });

const JsonClassifier = Schema.Struct({
  JsonPath: Schema.String,
  Name: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "JsonClassifier" });

const ResourceInputProperties = Schema.Struct({
  XMLClassifier: Schema.optionalKey(XMLClassifier),
  CsvClassifier: Schema.optionalKey(CsvClassifier),
  GrokClassifier: Schema.optionalKey(GrokClassifier),
  JsonClassifier: Schema.optionalKey(JsonClassifier),
});

export type AWSClassifierProps = typeof AWSClassifierPropsSchema.Type;

export const AWSClassifierResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "glue",
  resource: "classifier",
  operation: "create",
  stateSecretOutputKeys: [],
  primaryIdentifier: ["/properties/Id"],
});

export const AWSClassifierPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSClassifierResourceSchema,
);

export type AWSClassifierOutputs = typeof AWSClassifierOutputsSchema.Type;

export const AWSClassifierOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSClassifierRequest = typeof AWSClassifierRequestSchema.Type;

export const AWSClassifierRequestSchema = ResourceInputProperties;

/**
 * The AWSClassifierResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSClassifierResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("classifier"),
});

/**
 * The AWSClassifierResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSClassifierResource<
  Props = AWSClassifierProps,
> extends ResourceDeclaration<
  typeof AWSClassifierResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSClassifierOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSClassifierOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSClassifierOutputsSchema.fields, name);
  }
}

/**
 * The createAWSClassifierDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSClassifierDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSClassifierResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSClassifierResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSClassifierResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSClassifierResource(fields);
}

/**
 * The AWSClassifier function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSClassifier = Effect.fn("AWSClassifier")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSClassifierProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSClassifierPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSClassifierResourceTypeSchema,
    {
      propsSchema: AWSClassifierPropsSchema,
      requestSchema: AWSClassifierRequestSchema,
      outputsSchema: AWSClassifierOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSClassifierResource = createAWSClassifierDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
