// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):mediaconnect:[a-z0-9-]+:[0-9]{12}:flow:[a-zA-Z0-9-]+:[a-zA-Z0-9_-]+$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*):iam::[0-9]{12}:role\\/[a-zA-Z0-9_+=,.@-]+$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String,
  Value: Schema.String,
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  FlowArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN), a unique identifier for any AWS resource, of the flow.",
  }).check(resourcePattern_1),
  Name: Schema.String.annotate({
    description:
      "Immutable and has to be a unique against other VpcInterfaces in this Flow.",
  }),
  RoleArn: Schema.String.annotate({
    description:
      "Role Arn MediaConnect can assume to create ENIs in customer's account.",
  }).check(resourcePattern_2),
  SecurityGroupIds: Schema.Array(Schema.String).annotate({
    description: "Security Group IDs to be used on ENI.",
  }),
  SubnetId: Schema.String.annotate({
    description: "Subnet must be in the AZ of the Flow",
  }),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "Key-value pairs that can be used to tag and organize this VPC network interface.",
      })
      .check(Schema.isUnique()),
  ),
});

export type AWSFlowVpcInterfaceProps =
  typeof AWSFlowVpcInterfacePropsSchema.Type;

export const AWSFlowVpcInterfaceResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "mediaconnect",
    resource: "flowvpcinterface",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["FlowArn"], ["Name"]],
    },
    primaryIdentifier: ["/properties/FlowArn", "/properties/Name"],
  });

export const AWSFlowVpcInterfacePropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSFlowVpcInterfaceResourceSchema,
);

export type AWSFlowVpcInterfaceOutputs =
  typeof AWSFlowVpcInterfaceOutputsSchema.Type;

export const AWSFlowVpcInterfaceOutputsSchema = Schema.Struct({
  NetworkInterfaceIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "IDs of the network interfaces created in customer's account by MediaConnect.",
    }),
  ),
  FlowArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN), a unique identifier for any AWS resource, of the flow.",
  }).check(resourcePattern_1),
  Name: Schema.String.annotate({
    description:
      "Immutable and has to be a unique against other VpcInterfaces in this Flow.",
  }),
});

export type AWSFlowVpcInterfaceRequest =
  typeof AWSFlowVpcInterfaceRequestSchema.Type;

export const AWSFlowVpcInterfaceRequestSchema = ResourceInputProperties;

/**
 * The AWSFlowVpcInterfaceResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSFlowVpcInterfaceResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("mediaconnect"),
  resource: Schema.tag("flowvpcinterface"),
});

/**
 * The AWSFlowVpcInterfaceResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSFlowVpcInterfaceResource<
  Props = AWSFlowVpcInterfaceProps,
> extends ResourceDeclaration<
  typeof AWSFlowVpcInterfaceResourceTypeSchema.Type,
  Props
> {
  /**
   * The NetworkInterfaceIds getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get NetworkInterfaceIds() {
    return this.readOutput(
      "NetworkInterfaceIds",
      Schema.requiredKey(
        AWSFlowVpcInterfaceOutputsSchema.fields.NetworkInterfaceIds,
      ),
    );
  }
  /**
   * The FlowArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get FlowArn() {
    return this.readOutput(
      "FlowArn",
      AWSFlowVpcInterfaceOutputsSchema.fields.FlowArn,
    );
  }
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      AWSFlowVpcInterfaceOutputsSchema.fields.Name,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSFlowVpcInterfaceOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSFlowVpcInterfaceOutputsSchema.fields, name);
  }
}

/**
 * The createAWSFlowVpcInterfaceDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSFlowVpcInterfaceDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSFlowVpcInterfaceResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSFlowVpcInterfaceResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSFlowVpcInterfaceResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSFlowVpcInterfaceResource(fields);
}

/**
 * The AWSFlowVpcInterface function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSFlowVpcInterface = Effect.fn("AWSFlowVpcInterface")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSFlowVpcInterfaceProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSFlowVpcInterfacePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSFlowVpcInterfaceResourceTypeSchema,
      {
        propsSchema: AWSFlowVpcInterfacePropsSchema,
        requestSchema: AWSFlowVpcInterfaceRequestSchema,
        outputsSchema: AWSFlowVpcInterfaceOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSFlowVpcInterfaceResource =
      createAWSFlowVpcInterfaceDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
