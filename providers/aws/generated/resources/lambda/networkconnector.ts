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
    "^(arn:aws[a-zA-Z-]*:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:network-connector:[a-zA-Z0-9-_]+(:[1-9]|[1-9][0-9]+)?)|[a-zA-Z0-9_-]{1,64}$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^subnet-[0-9a-z]*$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^sg-[0-9a-zA-Z]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws[a-zA-Z-]*:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:network-connector:[a-zA-Z0-9-_]+(:[1-9]|[1-9][0-9]+)?)$",
    "u",
  ),
);

const Name = Schema.String.annotate({
  description:
    "A unique name for the network connector within your account and Region. Must be 1 to 64 alphanumeric characters, hyphens, or underscores.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(140),
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^(arn:aws[a-zA-Z-]*:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:network-connector:[a-zA-Z0-9-_]+(:[1-9]|[1-9][0-9]+)?)|[a-zA-Z0-9_-]{1,64}$",
    identifier: "Name",
  }),
);

const VpcEgressConfiguration = Schema.Struct({
  SubnetIds: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_2),
  )
    .annotate({
      description:
        "The IDs of the VPC subnets where Lambda provisions elastic network interfaces (ENIs). Specify 1 to 16 subnets. All subnets must be in the same VPC.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(16)),
  SecurityGroupIds: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_3),
    )
      .annotate({
        description:
          "The IDs of the VPC security groups to attach to the ENIs. Specify 0 to 5 security groups. All security groups must be in the same VPC as the subnets.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(5)),
  ),
  NetworkProtocol: Schema.optionalKey(
    Schema.Literals(["IPv4", "DualStack"]).annotate({
      description:
        "The network protocol for the connector. Specify IPv4 for IPv4-only networking, or DualStack for both IPv4 and IPv6.",
    }),
  ),
  AssociatedComputeResourceTypes: Schema.Array(
    Schema.Literals(["MicroVm", "WebFunction"]),
  )
    .annotate({
      description:
        "The Lambda compute resource type that uses this connector. Specify one of MicroVm or WebFunction.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(1)),
}).annotate({
  description:
    "The VPC egress configuration for the network connector. Specifies the subnets, security groups, and network protocol for routing outbound traffic through your VPC.",
  identifier: "VpcEgressConfiguration",
});

const Config = Schema.Struct({
  VpcEgressConfiguration: VpcEgressConfiguration,
}).annotate({
  description:
    "The network configuration for the connector. Specify a VpcEgressConfiguration to enable outbound traffic routing through your VPC.",
  identifier: "Config",
});

const RoleArn = Schema.String.annotate({
  description:
    "The ARN of the IAM role that Lambda assumes to manage elastic network interfaces in your VPC. This role must have permissions for ec2:CreateNetworkInterface and related describe operations.",
}).check(
  Schema.isMaxCodePoints(10000),
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    identifier: "RoleArn",
  }),
);

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description: "The key name of the tag.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.optionalKey(
    Schema.String.annotate({ description: "The value for the tag." }).check(
      Schema.isMaxCodePoints(256),
    ),
  ),
}).annotate({
  description:
    "A key-value pair that provides metadata for the network connector.",
  identifier: "Tag",
});

const ResourceInputProperties = Schema.Struct({
  Name: Schema.optionalKey(Name),
  Configuration: Config,
  OperatorRole: Schema.optionalKey(RoleArn),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of tags to apply to the network connector. Use tags to categorize network connectors for cost allocation, access control, or operational management.",
      })
      .check(Schema.isUnique()),
  ),
});

const Arn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the network connector.",
}).check(
  Schema.isMinLength(1),
  Schema.isMaxCodePoints(140),
  resourcePattern_5.annotate({
    expected:
      "a string matching the RegExp ^(arn:aws[a-zA-Z-]*:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:network-connector:[a-zA-Z0-9-_]+(:[1-9]|[1-9][0-9]+)?)$",
    identifier: "Arn",
  }),
);

const State = Schema.Literals([
  "PENDING",
  "ACTIVE",
  "INACTIVE",
  "FAILED",
  "DELETING",
  "DELETE_FAILED",
]).annotate({
  description: "The current state of the network connector.",
  identifier: "State",
});

export type AWSNetworkConnectorProps =
  typeof AWSNetworkConnectorPropsSchema.Type;

export const AWSNetworkConnectorResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lambda",
    resource: "networkconnector",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSNetworkConnectorPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSNetworkConnectorResourceSchema,
);

export type AWSNetworkConnectorOutputs =
  typeof AWSNetworkConnectorOutputsSchema.Type;

export const AWSNetworkConnectorOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Arn),
  State: Schema.optionalKey(State),
});

export type AWSNetworkConnectorRequest =
  typeof AWSNetworkConnectorRequestSchema.Type;

export const AWSNetworkConnectorRequestSchema = ResourceInputProperties;

/**
 * The AWSNetworkConnectorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSNetworkConnectorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lambda"),
  resource: Schema.tag("networkconnector"),
});

/**
 * The AWSNetworkConnectorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSNetworkConnectorResource<
  Props = AWSNetworkConnectorProps,
> extends ResourceDeclaration<
  typeof AWSNetworkConnectorResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSNetworkConnectorOutputsSchema.fields.Arn),
    );
  }
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSNetworkConnectorOutputsSchema.fields.State),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSNetworkConnectorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSNetworkConnectorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSNetworkConnectorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSNetworkConnectorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSNetworkConnectorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSNetworkConnectorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSNetworkConnectorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSNetworkConnectorResource(fields);
}

/**
 * The AWSNetworkConnector function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSNetworkConnector = Effect.fn("AWSNetworkConnector")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSNetworkConnectorProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSNetworkConnectorPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSNetworkConnectorResourceTypeSchema,
      {
        propsSchema: AWSNetworkConnectorPropsSchema,
        requestSchema: AWSNetworkConnectorRequestSchema,
        outputsSchema: AWSNetworkConnectorOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSNetworkConnectorResource =
      createAWSNetworkConnectorDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
