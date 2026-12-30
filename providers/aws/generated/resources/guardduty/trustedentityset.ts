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

const TagItem = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "TagItem" });

const ResourceInputProperties = Schema.Struct({
  Format: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(300),
  ),
  Activate: Schema.optionalKey(Schema.Boolean),
  DetectorId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(32)),
  ),
  Name: Schema.optionalKey(Schema.String),
  Location: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(300),
  ),
  ExpectedBucketOwner: Schema.optionalKey(Schema.String),
  Tags: Schema.optionalKey(Schema.Array(TagItem)),
});

export type AWSTrustedEntitySetProps =
  typeof AWSTrustedEntitySetPropsSchema.Type;

export const AWSTrustedEntitySetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "guardduty",
    resource: "trustedentityset",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Format"], ["DetectorId"]],
    },
    primaryIdentifier: ["/properties/Id", "/properties/DetectorId"],
  });

export const AWSTrustedEntitySetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSTrustedEntitySetResourceSchema,
);

export type AWSTrustedEntitySetOutputs =
  typeof AWSTrustedEntitySetOutputsSchema.Type;

export const AWSTrustedEntitySetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  Status: Schema.optionalKey(
    Schema.Literals([
      "INACTIVE",
      "ACTIVATING",
      "ACTIVE",
      "DEACTIVATING",
      "ERROR",
      "DELETE_PENDING",
      "DELETED",
    ]),
  ),
  CreatedAt: Schema.optionalKey(Schema.String),
  UpdatedAt: Schema.optionalKey(Schema.String),
  ErrorDetails: Schema.optionalKey(Schema.String),
  DetectorId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(32)),
  ),
});

export type AWSTrustedEntitySetRequest =
  typeof AWSTrustedEntitySetRequestSchema.Type;

export const AWSTrustedEntitySetRequestSchema = ResourceInputProperties;

/**
 * The AWSTrustedEntitySetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTrustedEntitySetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("guardduty"),
  resource: Schema.tag("trustedentityset"),
});

/**
 * The AWSTrustedEntitySetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTrustedEntitySetResource<
  Props = AWSTrustedEntitySetProps,
> extends ResourceDeclaration<
  typeof AWSTrustedEntitySetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSTrustedEntitySetOutputsSchema.fields.Id),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSTrustedEntitySetOutputsSchema.fields.Status),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSTrustedEntitySetOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSTrustedEntitySetOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The ErrorDetails getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ErrorDetails() {
    return this.readOutput(
      "ErrorDetails",
      Schema.requiredKey(AWSTrustedEntitySetOutputsSchema.fields.ErrorDetails),
    );
  }
  /**
   * The DetectorId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DetectorId() {
    return this.readOutput(
      "DetectorId",
      Schema.requiredKey(AWSTrustedEntitySetOutputsSchema.fields.DetectorId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTrustedEntitySetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSTrustedEntitySetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTrustedEntitySetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTrustedEntitySetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSTrustedEntitySetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTrustedEntitySetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTrustedEntitySetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTrustedEntitySetResource(fields);
}

/**
 * The AWSTrustedEntitySet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTrustedEntitySet = Effect.fn("AWSTrustedEntitySet")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSTrustedEntitySetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSTrustedEntitySetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSTrustedEntitySetResourceTypeSchema,
      {
        propsSchema: AWSTrustedEntitySetPropsSchema,
        requestSchema: AWSTrustedEntitySetRequestSchema,
        outputsSchema: AWSTrustedEntitySetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSTrustedEntitySetResource =
      createAWSTrustedEntitySetDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
