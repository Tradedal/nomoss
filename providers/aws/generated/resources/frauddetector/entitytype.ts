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
  Name: Schema.String.annotate({
    description: "The name of the entity type.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({ description: "Tags associated with this entity type." })
      .check(Schema.isMaxLength(200)),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The entity type description.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
});

export type AWSEntityTypeProps = typeof AWSEntityTypePropsSchema.Type;

export const AWSEntityTypeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "frauddetector",
  resource: "entitytype",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Arn"],
});

export const AWSEntityTypePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSEntityTypeResourceSchema,
);

export type AWSEntityTypeOutputs = typeof AWSEntityTypeOutputsSchema.Type;

export const AWSEntityTypeOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "The entity type ARN." }),
  ),
  CreatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the entity type was created.",
    }),
  ),
  LastUpdatedTime: Schema.optionalKey(
    Schema.String.annotate({
      description: "The timestamp when the entity type was last updated.",
    }),
  ),
});

export type AWSEntityTypeRequest = typeof AWSEntityTypeRequestSchema.Type;

export const AWSEntityTypeRequestSchema = ResourceInputProperties;

/**
 * The AWSEntityTypeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEntityTypeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("frauddetector"),
  resource: Schema.tag("entitytype"),
});

/**
 * The AWSEntityTypeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEntityTypeResource<
  Props = AWSEntityTypeProps,
> extends ResourceDeclaration<
  typeof AWSEntityTypeResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSEntityTypeOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CreatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedTime() {
    return this.readOutput(
      "CreatedTime",
      Schema.requiredKey(AWSEntityTypeOutputsSchema.fields.CreatedTime),
    );
  }
  /**
   * The LastUpdatedTime getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedTime() {
    return this.readOutput(
      "LastUpdatedTime",
      Schema.requiredKey(AWSEntityTypeOutputsSchema.fields.LastUpdatedTime),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEntityTypeOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEntityTypeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEntityTypeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEntityTypeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEntityTypeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEntityTypeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEntityTypeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEntityTypeResource(fields);
}

/**
 * The AWSEntityType function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEntityType = Effect.fn("AWSEntityType")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEntityTypeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEntityTypePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEntityTypeResourceTypeSchema,
    {
      propsSchema: AWSEntityTypePropsSchema,
      requestSchema: AWSEntityTypeRequestSchema,
      outputsSchema: AWSEntityTypeOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEntityTypeResource = createAWSEntityTypeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
