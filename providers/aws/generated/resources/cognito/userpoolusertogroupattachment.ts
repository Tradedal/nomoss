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

export type AWSUserPoolUserToGroupAttachmentProps =
  typeof AWSUserPoolUserToGroupAttachmentPropsSchema.Type;

export const AWSUserPoolUserToGroupAttachmentResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "cognito",
    resource: "userpoolusertogroupattachment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["UserPoolId"], ["GroupName"], ["Username"]],
    },
    primaryIdentifier: [
      "/properties/UserPoolId",
      "/properties/GroupName",
      "/properties/Username",
    ],
  });

export const AWSUserPoolUserToGroupAttachmentPropsSchema =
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
      Username: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("cognito"),
              resource: Schema.Literal("userpooluser"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Username"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
      GroupName: Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("cognito"),
              resource: Schema.Literal("userpoolgroup"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["GroupName"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String,
      ]),
    }),
    AWSUserPoolUserToGroupAttachmentResourceSchema,
  );

export type AWSUserPoolUserToGroupAttachmentOutputs =
  typeof AWSUserPoolUserToGroupAttachmentOutputsSchema.Type;

export const AWSUserPoolUserToGroupAttachmentOutputsSchema = Schema.Struct({
  UserPoolId: Schema.String,
  GroupName: Schema.String,
  Username: Schema.String,
});

export type AWSUserPoolUserToGroupAttachmentRequest =
  typeof AWSUserPoolUserToGroupAttachmentRequestSchema.Type;

export const AWSUserPoolUserToGroupAttachmentRequestSchema = Schema.Struct({
  UserPoolId: Schema.String,
  Username: Schema.String,
  GroupName: Schema.String,
});

/**
 * The AWSUserPoolUserToGroupAttachmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSUserPoolUserToGroupAttachmentResourceTypeSchema = Schema.Struct(
  {
    provider: Schema.tag("aws"),
    service: Schema.tag("cognito"),
    resource: Schema.tag("userpoolusertogroupattachment"),
  },
);

/**
 * The AWSUserPoolUserToGroupAttachmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSUserPoolUserToGroupAttachmentResource<
  Props = AWSUserPoolUserToGroupAttachmentProps,
> extends ResourceDeclaration<
  typeof AWSUserPoolUserToGroupAttachmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The UserPoolId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserPoolId() {
    return this.readOutput(
      "UserPoolId",
      AWSUserPoolUserToGroupAttachmentOutputsSchema.fields.UserPoolId,
    );
  }
  /**
   * The GroupName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get GroupName() {
    return this.readOutput(
      "GroupName",
      AWSUserPoolUserToGroupAttachmentOutputsSchema.fields.GroupName,
    );
  }
  /**
   * The Username getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Username() {
    return this.readOutput(
      "Username",
      AWSUserPoolUserToGroupAttachmentOutputsSchema.fields.Username,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSUserPoolUserToGroupAttachmentOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSUserPoolUserToGroupAttachmentOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSUserPoolUserToGroupAttachmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSUserPoolUserToGroupAttachmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSUserPoolUserToGroupAttachmentResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSUserPoolUserToGroupAttachmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSUserPoolUserToGroupAttachmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSUserPoolUserToGroupAttachmentResource(fields);
}

/**
 * The AWSUserPoolUserToGroupAttachment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSUserPoolUserToGroupAttachment = Effect.fn(
  "AWSUserPoolUserToGroupAttachment",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSUserPoolUserToGroupAttachmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSUserPoolUserToGroupAttachmentPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSUserPoolUserToGroupAttachmentResourceTypeSchema,
    {
      propsSchema: AWSUserPoolUserToGroupAttachmentPropsSchema,
      requestSchema: AWSUserPoolUserToGroupAttachmentRequestSchema,
      outputsSchema: AWSUserPoolUserToGroupAttachmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSUserPoolUserToGroupAttachmentResource =
    createAWSUserPoolUserToGroupAttachmentDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
