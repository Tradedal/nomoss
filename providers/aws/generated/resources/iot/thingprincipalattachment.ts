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

const ResourceInputProperties = Schema.Struct({
  ThingName: Schema.String,
  ThingPrincipalType: Schema.optionalKey(Schema.String),
  Principal: Schema.String,
});

export type AWSThingPrincipalAttachmentProps =
  typeof AWSThingPrincipalAttachmentPropsSchema.Type;

export const AWSThingPrincipalAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iot",
    resource: "thingprincipalattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Principal"], ["ThingName"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSThingPrincipalAttachmentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSThingPrincipalAttachmentResourceSchema,
);

export type AWSThingPrincipalAttachmentOutputs =
  typeof AWSThingPrincipalAttachmentOutputsSchema.Type;

export const AWSThingPrincipalAttachmentOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSThingPrincipalAttachmentRequest =
  typeof AWSThingPrincipalAttachmentRequestSchema.Type;

export const AWSThingPrincipalAttachmentRequestSchema = ResourceInputProperties;

/**
 * The AWSThingPrincipalAttachmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSThingPrincipalAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("thingprincipalattachment"),
});

/**
 * The AWSThingPrincipalAttachmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSThingPrincipalAttachmentResource<
  Props = AWSThingPrincipalAttachmentProps,
> extends ResourceDeclaration<
  typeof AWSThingPrincipalAttachmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSThingPrincipalAttachmentOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSThingPrincipalAttachmentOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSThingPrincipalAttachmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSThingPrincipalAttachmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSThingPrincipalAttachmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSThingPrincipalAttachmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSThingPrincipalAttachmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSThingPrincipalAttachmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSThingPrincipalAttachmentResource(fields);
}

/**
 * The AWSThingPrincipalAttachment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSThingPrincipalAttachment = Effect.fn(
  "AWSThingPrincipalAttachment",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSThingPrincipalAttachmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSThingPrincipalAttachmentPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSThingPrincipalAttachmentResourceTypeSchema,
    {
      propsSchema: AWSThingPrincipalAttachmentPropsSchema,
      requestSchema: AWSThingPrincipalAttachmentRequestSchema,
      outputsSchema: AWSThingPrincipalAttachmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSThingPrincipalAttachmentResource =
    createAWSThingPrincipalAttachmentDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
