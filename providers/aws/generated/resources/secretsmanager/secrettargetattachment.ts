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
  SecretId: Schema.String,
  TargetType: Schema.String,
  TargetId: Schema.String,
});

export type AWSSecretTargetAttachmentProps =
  typeof AWSSecretTargetAttachmentPropsSchema.Type;

export const AWSSecretTargetAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "secretsmanager",
    resource: "secrettargetattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["SecretId"]],
    },
    primaryIdentifier: ["/properties/Id"],
  });

export const AWSSecretTargetAttachmentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSSecretTargetAttachmentResourceSchema,
);

export type AWSSecretTargetAttachmentOutputs =
  typeof AWSSecretTargetAttachmentOutputsSchema.Type;

export const AWSSecretTargetAttachmentOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String),
});

export type AWSSecretTargetAttachmentRequest =
  typeof AWSSecretTargetAttachmentRequestSchema.Type;

export const AWSSecretTargetAttachmentRequestSchema = ResourceInputProperties;

/**
 * The AWSSecretTargetAttachmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSSecretTargetAttachmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("secretsmanager"),
  resource: Schema.tag("secrettargetattachment"),
});

/**
 * The AWSSecretTargetAttachmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSSecretTargetAttachmentResource<
  Props = AWSSecretTargetAttachmentProps,
> extends ResourceDeclaration<
  typeof AWSSecretTargetAttachmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSSecretTargetAttachmentOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSSecretTargetAttachmentOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSSecretTargetAttachmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSSecretTargetAttachmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSSecretTargetAttachmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSSecretTargetAttachmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSSecretTargetAttachmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSSecretTargetAttachmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSSecretTargetAttachmentResource(fields);
}

/**
 * The AWSSecretTargetAttachment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSSecretTargetAttachment = Effect.fn("AWSSecretTargetAttachment")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSSecretTargetAttachmentProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSSecretTargetAttachmentPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSSecretTargetAttachmentResourceTypeSchema,
      {
        propsSchema: AWSSecretTargetAttachmentPropsSchema,
        requestSchema: AWSSecretTargetAttachmentRequestSchema,
        outputsSchema: AWSSecretTargetAttachmentOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSSecretTargetAttachmentResource =
      createAWSSecretTargetAttachmentDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
