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

export type AWSThreatEntitySetProps = typeof AWSThreatEntitySetPropsSchema.Type;

export const AWSThreatEntitySetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "guardduty",
    resource: "threatentityset",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Format"], ["DetectorId"]],
    },
    primaryIdentifier: ["/properties/Id", "/properties/DetectorId"],
  });

export const AWSThreatEntitySetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSThreatEntitySetResourceSchema,
);

export type AWSThreatEntitySetOutputs =
  typeof AWSThreatEntitySetOutputsSchema.Type;

export const AWSThreatEntitySetOutputsSchema = Schema.Struct({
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

export type AWSThreatEntitySetRequest =
  typeof AWSThreatEntitySetRequestSchema.Type;

export const AWSThreatEntitySetRequestSchema = ResourceInputProperties;

/**
 * The AWSThreatEntitySetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSThreatEntitySetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("guardduty"),
  resource: Schema.tag("threatentityset"),
});

/**
 * The AWSThreatEntitySetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSThreatEntitySetResource<
  Props = AWSThreatEntitySetProps,
> extends ResourceDeclaration<
  typeof AWSThreatEntitySetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSThreatEntitySetOutputsSchema.fields.Id),
    );
  }
  /**
   * The Status getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Status() {
    return this.readOutput(
      "Status",
      Schema.requiredKey(AWSThreatEntitySetOutputsSchema.fields.Status),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSThreatEntitySetOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSThreatEntitySetOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The ErrorDetails getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ErrorDetails() {
    return this.readOutput(
      "ErrorDetails",
      Schema.requiredKey(AWSThreatEntitySetOutputsSchema.fields.ErrorDetails),
    );
  }
  /**
   * The DetectorId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DetectorId() {
    return this.readOutput(
      "DetectorId",
      Schema.requiredKey(AWSThreatEntitySetOutputsSchema.fields.DetectorId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSThreatEntitySetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSThreatEntitySetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSThreatEntitySetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSThreatEntitySetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSThreatEntitySetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSThreatEntitySetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSThreatEntitySetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSThreatEntitySetResource(fields);
}

/**
 * The AWSThreatEntitySet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSThreatEntitySet = Effect.fn("AWSThreatEntitySet")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSThreatEntitySetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSThreatEntitySetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSThreatEntitySetResourceTypeSchema,
      {
        propsSchema: AWSThreatEntitySetPropsSchema,
        requestSchema: AWSThreatEntitySetRequestSchema,
        outputsSchema: AWSThreatEntitySetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSThreatEntitySetResource =
      createAWSThreatEntitySetDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
