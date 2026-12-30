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

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "The tag value." }),
  Key: Schema.String.annotate({ description: "The tag key." }),
}).annotate({
  description:
    "Specifies a tag. For more information, see [Resource tags](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
  identifier: "Tag",
});

const ResourceInputItems = Schema.Array(Tag).annotate({
  description: "The tags for the network ACL.",
});

export type AWSNetworkAclProps = typeof AWSNetworkAclPropsSchema.Type;

export const AWSNetworkAclResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "ec2",
  resource: "networkacl",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["VpcId"]],
  },
  primaryIdentifier: ["/properties/Id"],
});

export const AWSNetworkAclPropsSchema = annotateResourceSchema(
  Schema.Struct({
    VpcId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("vpc"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["VpcId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The ID of the VPC for the network ACL.",
      }),
    ]),
    Tags: Schema.optionalKey(ResourceInputItems),
  }),
  AWSNetworkAclResourceSchema,
);

export type AWSNetworkAclOutputs = typeof AWSNetworkAclOutputsSchema.Type;

export const AWSNetworkAclOutputsSchema = Schema.Struct({
  Id: Schema.optionalKey(Schema.String.annotate({ description: "" })),
});

export type AWSNetworkAclRequest = typeof AWSNetworkAclRequestSchema.Type;

export const AWSNetworkAclRequestSchema = Schema.Struct({
  VpcId: Schema.String.annotate({
    description: "The ID of the VPC for the network ACL.",
  }),
  Tags: Schema.optionalKey(ResourceInputItems),
});

/**
 * The AWSNetworkAclResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNetworkAclResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("ec2"),
  resource: Schema.tag("networkacl"),
});

/**
 * The AWSNetworkAclResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNetworkAclResource<
  Props = AWSNetworkAclProps,
> extends ResourceDeclaration<
  typeof AWSNetworkAclResourceTypeSchema.Type,
  Props
> {
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSNetworkAclOutputsSchema.fields.Id),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSNetworkAclOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSNetworkAclOutputsSchema.fields, name);
  }
}

/**
 * The createAWSNetworkAclDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNetworkAclDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSNetworkAclResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNetworkAclResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNetworkAclResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNetworkAclResource(fields);
}

/**
 * The AWSNetworkAcl function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNetworkAcl = Effect.fn("AWSNetworkAcl")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSNetworkAclProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSNetworkAclPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSNetworkAclResourceTypeSchema,
    {
      propsSchema: AWSNetworkAclPropsSchema,
      requestSchema: AWSNetworkAclRequestSchema,
      outputsSchema: AWSNetworkAclOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSNetworkAclResource = createAWSNetworkAclDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
