// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

export type AWSUserPoolUICustomizationAttachmentProps =
  typeof AWSUserPoolUICustomizationAttachmentPropsSchema.Type;

export const AWSUserPoolUICustomizationAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "userpooluicustomizationattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["UserPoolId"], ["ClientId"]],
    },
    primaryIdentifier: ["/properties/UserPoolId", "/properties/ClientId"],
  });

export const AWSUserPoolUICustomizationAttachmentPropsSchema =
  annotateResourceSchema(
    Schema.Struct({
      UserPoolId: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("cognito"),
              resource: Schema.Literal("userpool"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["UserPoolId"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
      ClientId: Schema.String,
      CSS: Schema.optionalKey(Schema.String),
    }),
    AWSUserPoolUICustomizationAttachmentResourceSchema,
  );

export type AWSUserPoolUICustomizationAttachmentOutputs =
  typeof AWSUserPoolUICustomizationAttachmentOutputsSchema.Type;

export const AWSUserPoolUICustomizationAttachmentOutputsSchema = Schema.Struct({
  UserPoolId: Schema.String,
  ClientId: Schema.String,
});

export type AWSUserPoolUICustomizationAttachmentRequest =
  typeof AWSUserPoolUICustomizationAttachmentRequestSchema.Type;

export const AWSUserPoolUICustomizationAttachmentRequestSchema = Schema.Struct({
  UserPoolId: Schema.String,
  ClientId: Schema.String,
  CSS: Schema.optionalKey(Schema.String),
});

/**
 * The AWSUserPoolUICustomizationAttachmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserPoolUICustomizationAttachmentResourceTypeSchema =
  Schema.Struct({
    provider: Schema.tag("aws"),
    service: Schema.tag("cognito"),
    resource: Schema.tag("userpooluicustomizationattachment"),
  });

/**
 * The AWSUserPoolUICustomizationAttachmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserPoolUICustomizationAttachmentResource<
  Props = AWSUserPoolUICustomizationAttachmentProps,
> extends ResourceDeclaration<
  typeof AWSUserPoolUICustomizationAttachmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The UserPoolId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserPoolId() {
    return this.readOutput(
      "UserPoolId",
      AWSUserPoolUICustomizationAttachmentOutputsSchema.fields.UserPoolId,
    );
  }
  /**
   * The ClientId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ClientId() {
    return this.readOutput(
      "ClientId",
      AWSUserPoolUICustomizationAttachmentOutputsSchema.fields.ClientId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSUserPoolUICustomizationAttachmentOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSUserPoolUICustomizationAttachmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSUserPoolUICustomizationAttachmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserPoolUICustomizationAttachmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSUserPoolUICustomizationAttachmentResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolUICustomizationAttachmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserPoolUICustomizationAttachmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserPoolUICustomizationAttachmentResource(fields);
}

/**
 * The AWSUserPoolUICustomizationAttachment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUserPoolUICustomizationAttachment = Effect.fn(
  "AWSUserPoolUICustomizationAttachment",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSUserPoolUICustomizationAttachmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSUserPoolUICustomizationAttachmentPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSUserPoolUICustomizationAttachmentResourceTypeSchema,
    {
      propsSchema: AWSUserPoolUICustomizationAttachmentPropsSchema,
      requestSchema: AWSUserPoolUICustomizationAttachmentRequestSchema,
      outputsSchema: AWSUserPoolUICustomizationAttachmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSUserPoolUICustomizationAttachmentResource =
    createAWSUserPoolUICustomizationAttachmentDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
