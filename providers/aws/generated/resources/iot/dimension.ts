// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9:_-]+", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({ description: "The tag's key." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
  ),
  Value: Schema.String.annotate({ description: "The tag's value." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for the dimension.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
  Type: Schema.Literal("TOPIC_FILTER").annotate({
    description: "Specifies the type of the dimension.",
  }),
  StringValues: Schema.Array(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  )
    .annotate({
      description: "Specifies the value or list of values for the dimension.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(5), Schema.isUnique()),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "Metadata that can be used to manage the dimension.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSDimensionProps = typeof AWSDimensionPropsSchema.Type;

export const AWSDimensionResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iot",
  resource: "dimension",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["Type"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSDimensionPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDimensionResourceSchema,
);

export type AWSDimensionOutputs = typeof AWSDimensionOutputsSchema.Type;

export const AWSDimensionOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN (Amazon resource name) of the created dimension.",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique identifier for the dimension.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_1,
    ),
  ),
});

export type AWSDimensionRequest = typeof AWSDimensionRequestSchema.Type;

export const AWSDimensionRequestSchema = ResourceInputProperties;

/**
 * The AWSDimensionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDimensionResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("dimension"),
});

/**
 * The AWSDimensionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDimensionResource<
  Props = AWSDimensionProps,
> extends ResourceDeclaration<
  typeof AWSDimensionResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDimensionOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSDimensionOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDimensionOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSDimensionOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDimensionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDimensionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSDimensionResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDimensionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDimensionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDimensionResource(fields);
}

/**
 * The AWSDimension function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDimension = Effect.fn("AWSDimension")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDimensionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDimensionPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDimensionResourceTypeSchema,
    {
      propsSchema: AWSDimensionPropsSchema,
      requestSchema: AWSDimensionRequestSchema,
      outputsSchema: AWSDimensionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDimensionResource = createAWSDimensionDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
