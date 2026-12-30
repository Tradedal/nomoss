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

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  InternetGatewayExclusionMode: Schema.Literals([
    "allow-bidirectional",
    "allow-egress",
  ]).annotate({
    description:
      "The desired Block Public Access Exclusion Mode for a specific VPC/Subnet.",
  }),
  VpcId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the vpc. Required only if you don't specify SubnetId.",
    }),
  ),
  SubnetId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the subnet. Required only if you don't specify VpcId",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag).annotate({
      description: "An array of key-value pairs to apply to this resource.",
    }),
  ),
});

export type AWSVPCBlockPublicAccessExclusionProps =
  typeof AWSVPCBlockPublicAccessExclusionPropsSchema.Type;

export const AWSVPCBlockPublicAccessExclusionResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "ec2",
    resource: "vpcblockpublicaccessexclusion",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["VpcId"], ["SubnetId"]],
    },
    primaryIdentifier: ["/properties/ExclusionId"],
  });

export const AWSVPCBlockPublicAccessExclusionPropsSchema =
  annotateResourceSchema(
    ResourceInputProperties,
    AWSVPCBlockPublicAccessExclusionResourceSchema,
  );

export type AWSVPCBlockPublicAccessExclusionOutputs =
  typeof AWSVPCBlockPublicAccessExclusionOutputsSchema.Type;

export const AWSVPCBlockPublicAccessExclusionOutputsSchema = Schema.Struct({
  ExclusionId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the exclusion" }),
  ),
});

export type AWSVPCBlockPublicAccessExclusionRequest =
  typeof AWSVPCBlockPublicAccessExclusionRequestSchema.Type;

export const AWSVPCBlockPublicAccessExclusionRequestSchema =
  ResourceInputProperties;

/**
 * The AWSVPCBlockPublicAccessExclusionResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSVPCBlockPublicAccessExclusionResourceTypeSchema = Schema.Struct(
  {
    provider: Schema.tag("aws"),
    service: Schema.tag("ec2"),
    resource: Schema.tag("vpcblockpublicaccessexclusion"),
  },
);

/**
 * The AWSVPCBlockPublicAccessExclusionResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSVPCBlockPublicAccessExclusionResource<
  Props = AWSVPCBlockPublicAccessExclusionProps,
> extends ResourceDeclaration<
  typeof AWSVPCBlockPublicAccessExclusionResourceTypeSchema.Type,
  Props
> {
  /**
   * The ExclusionId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ExclusionId() {
    return this.readOutput(
      "ExclusionId",
      Schema.requiredKey(
        AWSVPCBlockPublicAccessExclusionOutputsSchema.fields.ExclusionId,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSVPCBlockPublicAccessExclusionOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSVPCBlockPublicAccessExclusionOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSVPCBlockPublicAccessExclusionDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSVPCBlockPublicAccessExclusionDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSVPCBlockPublicAccessExclusionResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSVPCBlockPublicAccessExclusionResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSVPCBlockPublicAccessExclusionResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSVPCBlockPublicAccessExclusionResource(fields);
}

/**
 * The AWSVPCBlockPublicAccessExclusion function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSVPCBlockPublicAccessExclusion = Effect.fn(
  "AWSVPCBlockPublicAccessExclusion",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSVPCBlockPublicAccessExclusionProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSVPCBlockPublicAccessExclusionPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSVPCBlockPublicAccessExclusionResourceTypeSchema,
    {
      propsSchema: AWSVPCBlockPublicAccessExclusionPropsSchema,
      requestSchema: AWSVPCBlockPublicAccessExclusionRequestSchema,
      outputsSchema: AWSVPCBlockPublicAccessExclusionOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSVPCBlockPublicAccessExclusionResource =
    createAWSVPCBlockPublicAccessExclusionDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
