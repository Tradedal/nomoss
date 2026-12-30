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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9_.,@/:#-]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9:_-]+", "u"),
);

const AttributePayload = Schema.Struct({
  Attributes: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ),
  ),
}).annotate({ identifier: "AttributePayload" });

const AttributePayload_1 = Schema.Struct({
  Attributes: Schema.optionalKey(
    Schema.Record(Schema.String.check(resourcePattern_1), Schema.String),
  ),
}).annotate({ identifier: "AttributePayload_1" });

export type AWSThingProps = typeof AWSThingPropsSchema.Type;

export const AWSThingResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "iot",
  resource: "thing",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["ThingName"]],
  },
  primaryIdentifier: ["/properties/ThingName"],
});

export const AWSThingPropsSchema = annotateResourceSchema(
  Schema.Struct({
    AttributePayload: Schema.optionalKey(AttributePayload),
    ThingName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(128),
        resourcePattern_2,
      ),
    ),
  }),
  AWSThingResourceSchema,
);

export type AWSThingOutputs = typeof AWSThingOutputsSchema.Type;

export const AWSThingOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Arn: Schema.optionalKey(Schema.String),
  ThingName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
});

export type AWSThingRequest = typeof AWSThingRequestSchema.Type;

export const AWSThingRequestSchema = Schema.Struct({
  AttributePayload: Schema.optionalKey(AttributePayload_1),
  ThingName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
      resourcePattern_2,
    ),
  ),
});

/**
 * The AWSThingResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSThingResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("thing"),
});

/**
 * The AWSThingResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSThingResource<
  Props = AWSThingProps,
> extends ResourceDeclaration<typeof AWSThingResourceTypeSchema.Type, Props> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSThingOutputsSchema.fields.Id),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSThingOutputsSchema.fields.Arn),
    );
  }
  /**
   * The ThingName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ThingName() {
    return this.readOutput(
      "ThingName",
      Schema.requiredKey(AWSThingOutputsSchema.fields.ThingName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSThingOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSThingOutputsSchema.fields, name);
  }
}

/**
 * The createAWSThingDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSThingDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSThingResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSThingResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSThingResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSThingResource(fields);
}

/**
 * The AWSThing function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSThing = Effect.fn("AWSThing")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSThingProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSThingPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSThingResourceTypeSchema, {
    propsSchema: AWSThingPropsSchema,
    requestSchema: AWSThingRequestSchema,
    outputsSchema: AWSThingOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSThingResource = createAWSThingDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
