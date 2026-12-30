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

export type AWSThreatIntelSetProps = typeof AWSThreatIntelSetPropsSchema.Type;

export const AWSThreatIntelSetResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "guardduty",
    resource: "threatintelset",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Format"], ["DetectorId"]],
    },
    primaryIdentifier: ["/properties/Id", "/properties/DetectorId"],
  });

export const AWSThreatIntelSetPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSThreatIntelSetResourceSchema,
);

export type AWSThreatIntelSetOutputs =
  typeof AWSThreatIntelSetOutputsSchema.Type;

export const AWSThreatIntelSetOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
  DetectorId: Schema.optionalKey(
    Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(32)),
  ),
});

export type AWSThreatIntelSetRequest =
  typeof AWSThreatIntelSetRequestSchema.Type;

export const AWSThreatIntelSetRequestSchema = ResourceInputProperties;

/**
 * The AWSThreatIntelSetResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSThreatIntelSetResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("guardduty"),
  resource: Schema.tag("threatintelset"),
});

/**
 * The AWSThreatIntelSetResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSThreatIntelSetResource<
  Props = AWSThreatIntelSetProps,
> extends ResourceDeclaration<
  typeof AWSThreatIntelSetResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSThreatIntelSetOutputsSchema.fields.Id),
    );
  }
  /**
   * The DetectorId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DetectorId() {
    return this.readOutput(
      "DetectorId",
      Schema.requiredKey(AWSThreatIntelSetOutputsSchema.fields.DetectorId),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSThreatIntelSetOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSThreatIntelSetOutputsSchema.fields, name);
  }
}

/**
 * The createAWSThreatIntelSetDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSThreatIntelSetDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSThreatIntelSetResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSThreatIntelSetResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSThreatIntelSetResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSThreatIntelSetResource(fields);
}

/**
 * The AWSThreatIntelSet function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSThreatIntelSet = Effect.fn("AWSThreatIntelSet")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSThreatIntelSetProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSThreatIntelSetPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSThreatIntelSetResourceTypeSchema,
      {
        propsSchema: AWSThreatIntelSetPropsSchema,
        requestSchema: AWSThreatIntelSetRequestSchema,
        outputsSchema: AWSThreatIntelSetOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSThreatIntelSetResource =
      createAWSThreatIntelSetDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
