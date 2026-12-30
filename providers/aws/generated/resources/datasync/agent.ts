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
  new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:/-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9\\s+=._:@/-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[A-Z0-9]{5}(-[A-Z0-9]{5}){4}", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:security-group\\/.*$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):ec2:[a-z\\-0-9]*:[0-9]{12}:subnet\\/.*$",
    "u",
  ),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("^vpce-[0-9a-f]{17}$", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-eusc|aws-iso|aws-iso-b):datasync:[a-z\\-0-9]+:[0-9]{12}:agent\\/agent-[0-9a-z]{17}$",
    "u",
  ),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key for an AWS resource tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  Value: Schema.String.annotate({
    description: "The value for an AWS resource tag.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
}).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  AgentName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name configured for the agent. Text reference used to identify the agent in the console.",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_2),
  ),
  ActivationKey: Schema.optionalKey(
    Schema.String.annotate({
      description: "Activation key of the Agent.",
    }).check(Schema.isMaxCodePoints(29), resourcePattern_3),
  ),
  SecurityGroupArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_4),
    ).annotate({
      description:
        "The ARNs of the security group used to protect your data transfer task subnets.",
    }),
  ),
  SubnetArns: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(128), resourcePattern_5),
    ).annotate({
      description:
        "The ARNs of the subnets in which DataSync will create elastic network interfaces for each data transfer task.",
    }),
  ),
  VpcEndpointId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the VPC endpoint that the agent has access to.",
    }).check(resourcePattern_6),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "An array of key-value pairs to apply to this resource.",
      })
      .check(Schema.isMaxLength(50), Schema.isUnique()),
  ),
});

export type AWSAgentProps = typeof AWSAgentPropsSchema.Type;

export const AWSAgentResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "datasync",
  resource: "agent",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["ActivationKey"],
      ["SecurityGroupArns"],
      ["SubnetArns"],
      ["VpcEndpointId"],
    ],
  },
  primaryIdentifier: ["/properties/AgentArn"],
});

export const AWSAgentPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSAgentResourceSchema,
);

export type AWSAgentOutputs = typeof AWSAgentOutputsSchema.Type;

export const AWSAgentOutputsSchema = Schema.Struct({
  AgentArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The DataSync Agent ARN." }).check(
      Schema.isMaxCodePoints(128),
      resourcePattern_7,
    ),
  ),
  EndpointType: Schema.optionalKey(
    Schema.Literals(["FIPS", "PUBLIC", "PRIVATE_LINK"]).annotate({
      description: "The service endpoints that the agent will connect to.",
    }),
  ),
});

export type AWSAgentRequest = typeof AWSAgentRequestSchema.Type;

export const AWSAgentRequestSchema = ResourceInputProperties;

/**
 * The AWSAgentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAgentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("datasync"),
  resource: Schema.tag("agent"),
});

/**
 * The AWSAgentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAgentResource<
  Props = AWSAgentProps,
> extends ResourceDeclaration<typeof AWSAgentResourceTypeSchema.Type, Props> {
  /**
   * The AgentArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get AgentArn() {
    return this.readOutput(
      "AgentArn",
      Schema.requiredKey(AWSAgentOutputsSchema.fields.AgentArn),
    );
  }
  /**
   * The EndpointType getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointType() {
    return this.readOutput(
      "EndpointType",
      Schema.requiredKey(AWSAgentOutputsSchema.fields.EndpointType),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAgentOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSAgentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAgentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAgentDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSAgentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAgentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAgentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAgentResource(fields);
}

/**
 * The AWSAgent function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAgent = Effect.fn("AWSAgent")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSAgentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSAgentPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSAgentResourceTypeSchema, {
    propsSchema: AWSAgentPropsSchema,
    requestSchema: AWSAgentRequestSchema,
    outputsSchema: AWSAgentOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSAgentResource = createAWSAgentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
