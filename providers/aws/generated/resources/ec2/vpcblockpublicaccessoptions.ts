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
  InternetGatewayBlockMode: Schema.Literals([
    "block-bidirectional",
    "block-ingress",
  ]).annotate({
    description:
      "The desired Block Public Access mode for Internet Gateways in your account. We do not allow to create in a off mode as this is the default value",
  }),
});

export type AWSVPCBlockPublicAccessOptionsProps =
  typeof AWSVPCBlockPublicAccessOptionsPropsSchema.Type;

export const AWSVPCBlockPublicAccessOptionsResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "vpcblockpublicaccessoptions",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/AccountId"],
  });

export const AWSVPCBlockPublicAccessOptionsPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSVPCBlockPublicAccessOptionsResourceSchema,
);

export type AWSVPCBlockPublicAccessOptionsOutputs =
  typeof AWSVPCBlockPublicAccessOptionsOutputsSchema.Type;

export const AWSVPCBlockPublicAccessOptionsOutputsSchema = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The identifier for the specified AWS account.",
    }),
  ),
  ExclusionsAllowed: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Determines if exclusions are allowed. If you have enabled VPC BPA at the Organization level, exclusions may be not-allowed. Otherwise, they are allowed.",
    }),
  ),
});

export type AWSVPCBlockPublicAccessOptionsRequest =
  typeof AWSVPCBlockPublicAccessOptionsRequestSchema.Type;

export const AWSVPCBlockPublicAccessOptionsRequestSchema =
  ResourceInputProperties;

/**
 * The AWSVPCBlockPublicAccessOptionsResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVPCBlockPublicAccessOptionsResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("vpcblockpublicaccessoptions"),
});

/**
 * The AWSVPCBlockPublicAccessOptionsResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVPCBlockPublicAccessOptionsResource<
  Props = AWSVPCBlockPublicAccessOptionsProps,
> extends ResourceDeclaration<
  typeof AWSVPCBlockPublicAccessOptionsResourceTypeSchema.Type,
  Props
> {
  /**
   * The AccountId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AccountId() {
    return this.readOutput(
      "AccountId",
      Schema.requiredKey(
        AWSVPCBlockPublicAccessOptionsOutputsSchema.fields.AccountId,
      ),
    );
  }
  /**
   * The ExclusionsAllowed getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ExclusionsAllowed() {
    return this.readOutput(
      "ExclusionsAllowed",
      Schema.requiredKey(
        AWSVPCBlockPublicAccessOptionsOutputsSchema.fields.ExclusionsAllowed,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSVPCBlockPublicAccessOptionsOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSVPCBlockPublicAccessOptionsOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSVPCBlockPublicAccessOptionsDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVPCBlockPublicAccessOptionsDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSVPCBlockPublicAccessOptionsResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVPCBlockPublicAccessOptionsResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVPCBlockPublicAccessOptionsResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVPCBlockPublicAccessOptionsResource(fields);
}

/**
 * The AWSVPCBlockPublicAccessOptions function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVPCBlockPublicAccessOptions = Effect.fn(
  "AWSVPCBlockPublicAccessOptions",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVPCBlockPublicAccessOptionsProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSVPCBlockPublicAccessOptionsPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVPCBlockPublicAccessOptionsResourceTypeSchema,
    {
      propsSchema: AWSVPCBlockPublicAccessOptionsPropsSchema,
      requestSchema: AWSVPCBlockPublicAccessOptionsRequestSchema,
      outputsSchema: AWSVPCBlockPublicAccessOptionsOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVPCBlockPublicAccessOptionsResource =
    createAWSVPCBlockPublicAccessOptionsDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
