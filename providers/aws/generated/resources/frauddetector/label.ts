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
  new globalThis.RegExp("^[0-9a-z_-]+$", "u"),
);

const Tag = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  Name: Schema.String.annotate({ description: "The name of the label." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags associated with this label." })
      .check(Schema.isMaxLength(200)),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "The label description." }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(128),
    ),
  ),
});

export type AWSLabelProps = typeof AWSLabelPropsSchema.Type;

export const AWSLabelResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "frauddetector",
  resource: "label",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSLabelPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSLabelResourceSchema,
);

export type AWSLabelOutputs = typeof AWSLabelOutputsSchema.Type;

export const AWSLabelOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The label ARN." }),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the label was created.",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the label was last updated.",
    }),
  ),
});

export type AWSLabelRequest = typeof AWSLabelRequestSchema.Type;

export const AWSLabelRequestSchema = ResourceInputProperties;

/**
 * The AWSLabelResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSLabelResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("frauddetector"),
  resource: Schema.tag("label"),
});

/**
 * The AWSLabelResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSLabelResource<
  Props = AWSLabelProps,
> extends ResourceDeclaration<typeof AWSLabelResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSLabelOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSLabelOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(AWSLabelOutputsSchema.fields.LastUpdatedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSLabelOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSLabelOutputsSchema.fields, name);
  }
}

/**
 * The createAWSLabelDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSLabelDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSLabelResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSLabelResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSLabelResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSLabelResource(fields);
}

/**
 * The AWSLabel function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSLabel = Effect.fn("AWSLabel")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSLabelProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSLabelPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSLabelResourceTypeSchema, {
    propsSchema: AWSLabelPropsSchema,
    requestSchema: AWSLabelRequestSchema,
    outputsSchema: AWSLabelOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSLabelResource = createAWSLabelDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
