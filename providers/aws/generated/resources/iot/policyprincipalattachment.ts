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
  PolicyName: Schema.String,
  Principal: Schema.String,
});

export type AWSPolicyPrincipalAttachmentProps =
  typeof AWSPolicyPrincipalAttachmentPropsSchema.Type;

export const AWSPolicyPrincipalAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "iot",
    resource: "policyprincipalattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["PolicyName"], ["Principal"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSPolicyPrincipalAttachmentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSPolicyPrincipalAttachmentResourceSchema,
);

export type AWSPolicyPrincipalAttachmentOutputs =
  typeof AWSPolicyPrincipalAttachmentOutputsSchema.Type;

export const AWSPolicyPrincipalAttachmentOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSPolicyPrincipalAttachmentRequest =
  typeof AWSPolicyPrincipalAttachmentRequestSchema.Type;

export const AWSPolicyPrincipalAttachmentRequestSchema =
  ResourceInputProperties;

/**
 * The AWSPolicyPrincipalAttachmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSPolicyPrincipalAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("iot"),
  resource: Schema.tag("policyprincipalattachment"),
});

/**
 * The AWSPolicyPrincipalAttachmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSPolicyPrincipalAttachmentResource<
  Props = AWSPolicyPrincipalAttachmentProps,
> extends ResourceDeclaration<
  typeof AWSPolicyPrincipalAttachmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSPolicyPrincipalAttachmentOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSPolicyPrincipalAttachmentOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSPolicyPrincipalAttachmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSPolicyPrincipalAttachmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSPolicyPrincipalAttachmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSPolicyPrincipalAttachmentResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPolicyPrincipalAttachmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSPolicyPrincipalAttachmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSPolicyPrincipalAttachmentResource(fields);
}

/**
 * The AWSPolicyPrincipalAttachment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSPolicyPrincipalAttachment = Effect.fn(
  "AWSPolicyPrincipalAttachment",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSPolicyPrincipalAttachmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSPolicyPrincipalAttachmentPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSPolicyPrincipalAttachmentResourceTypeSchema,
    {
      propsSchema: AWSPolicyPrincipalAttachmentPropsSchema,
      requestSchema: AWSPolicyPrincipalAttachmentRequestSchema,
      outputsSchema: AWSPolicyPrincipalAttachmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSPolicyPrincipalAttachmentResource =
    createAWSPolicyPrincipalAttachmentDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
