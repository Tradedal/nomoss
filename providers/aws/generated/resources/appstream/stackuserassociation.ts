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
  AuthenticationType: Schema.String.annotate({
    description:
      "The authentication type for the user who is associated with the stack. You must specify USERPOOL.",
  }),
  SendEmailNotification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether a welcome email is sent to a user after the user is created in the user pool.",
    }),
  ),
  StackName: Schema.String.annotate({
    description: "The name of the stack that is associated with the user.",
  }),
  UserName: Schema.String.annotate({
    description: "The name of the user who is associated with the stack.",
  }),
});

export type AWSStackUserAssociationProps =
  typeof AWSStackUserAssociationPropsSchema.Type;

export const AWSStackUserAssociationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appstream",
    resource: "stackuserassociation",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["StackName"],
        ["AuthenticationType"],
        ["SendEmailNotification"],
        ["UserName"],
      ],
    },
    primaryIdentifier: [
      "/properties/StackName",
      "/properties/UserName",
      "/properties/AuthenticationType",
    ],
  });

export const AWSStackUserAssociationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSStackUserAssociationResourceSchema,
);

export type AWSStackUserAssociationOutputs =
  typeof AWSStackUserAssociationOutputsSchema.Type;

export const AWSStackUserAssociationOutputsSchema = Schema.Struct({
  StackName: Schema.String.annotate({
    description: "The name of the stack that is associated with the user.",
  }),
  UserName: Schema.String.annotate({
    description: "The name of the user who is associated with the stack.",
  }),
  AuthenticationType: Schema.String.annotate({
    description:
      "The authentication type for the user who is associated with the stack. You must specify USERPOOL.",
  }),
});

export type AWSStackUserAssociationRequest =
  typeof AWSStackUserAssociationRequestSchema.Type;

export const AWSStackUserAssociationRequestSchema = ResourceInputProperties;

/**
 * The AWSStackUserAssociationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSStackUserAssociationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appstream"),
  resource: Schema.tag("stackuserassociation"),
});

/**
 * The AWSStackUserAssociationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSStackUserAssociationResource<
  Props = AWSStackUserAssociationProps,
> extends ResourceDeclaration<
  typeof AWSStackUserAssociationResourceTypeSchema.Type,
  Props
> {
  /**
   * The StackName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get StackName() {
    return this.readOutput(
      "StackName",
      AWSStackUserAssociationOutputsSchema.fields.StackName,
    );
  }
  /**
   * The UserName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UserName() {
    return this.readOutput(
      "UserName",
      AWSStackUserAssociationOutputsSchema.fields.UserName,
    );
  }
  /**
   * The AuthenticationType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AuthenticationType() {
    return this.readOutput(
      "AuthenticationType",
      AWSStackUserAssociationOutputsSchema.fields.AuthenticationType,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSStackUserAssociationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSStackUserAssociationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSStackUserAssociationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSStackUserAssociationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSStackUserAssociationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSStackUserAssociationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSStackUserAssociationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSStackUserAssociationResource(fields);
}

/**
 * The AWSStackUserAssociation function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSStackUserAssociation = Effect.fn("AWSStackUserAssociation")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSStackUserAssociationProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSStackUserAssociationPropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSStackUserAssociationResourceTypeSchema,
      {
        propsSchema: AWSStackUserAssociationPropsSchema,
        requestSchema: AWSStackUserAssociationRequestSchema,
        outputsSchema: AWSStackUserAssociationOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSStackUserAssociationResource =
      createAWSStackUserAssociationDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
