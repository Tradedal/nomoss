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
  new globalThis.RegExp("^[a-zA-Z0-9\\.\\-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^subnet-[0-9a-z]*$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^sg-[0-9a-zA-Z]*$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[\\.\\-_/#A-Za-z0-9]+", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^(arn:aws[a-zA-Z-]*:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:capacity-provider:[a-zA-Z0-9-_]+)|[a-zA-Z0-9-_]+$",
    "u",
  ),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("^(arn:(aws[a-zA-Z-]*)?:[a-z0-9-.]+:.*)|()$", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws[a-zA-Z-]*:lambda:(eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}:\\d{12}:capacity-provider:[a-zA-Z0-9-_]+$",
    "u",
  ),
);

const CapacityProviderScalingMode = Schema.Literals([
  "Auto",
  "Manual",
]).annotate({
  description: "The scaling mode for the capacity provider.",
  identifier: "CapacityProviderScalingMode",
});

const CapacityProviderPredefinedMetricType = Schema.Literal(
  "LambdaCapacityProviderAverageCPUUtilization",
).annotate({
  description: "The predefined metric for target tracking.",
  identifier: "CapacityProviderPredefinedMetricType",
});

const TargetTrackingScalingPolicy = Schema.Struct({
  PredefinedMetricType: CapacityProviderPredefinedMetricType,
  TargetValue: Schema.Number.annotate({
    description:
      "The target value for the metric that the scaling policy attempts to maintain through scaling actions.",
  }).check(Schema.isFinite(), Schema.isGreaterThanOrEqualTo(0)),
}).annotate({
  description:
    "A scaling policy for the capacity provider that automatically adjusts capacity to maintain a target value for a specific metric.",
  identifier: "TargetTrackingScalingPolicy",
});

const CapacityProviderScalingConfig = Schema.Struct({
  MaxVCpuCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of vCPUs that the capacity provider can provision across all compute instances.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(2),
      Schema.isLessThanOrEqualTo(15000),
    ),
  ),
  ScalingMode: Schema.optionalKey(CapacityProviderScalingMode),
  ScalingPolicies: Schema.optionalKey(
    Schema.Array(TargetTrackingScalingPolicy)
      .annotate({
        description:
          "A list of target tracking scaling policies for the capacity provider.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(10)),
  ),
}).annotate({
  description:
    "Configuration that defines how the capacity provider scales compute instances based on demand and policies.",
  identifier: "CapacityProviderScalingConfig",
});

const Architecture = Schema.Literals(["x86_64", "arm64"]).annotate({
  description:
    "Specifications for the types of EC2 instances that the capacity provider can use.",
  identifier: "Architecture",
});

const InstanceRequirements = Schema.Struct({
  Architectures: Schema.optionalKey(
    Schema.Array(Architecture)
      .annotate({
        description:
          "A list of supported CPU architectures for compute instances. Valid values include ``x86_64`` and ``arm64``.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(1)),
  ),
  AllowedInstanceTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(30),
        resourcePattern_1,
      ),
    )
      .annotate({
        description:
          "A list of EC2 instance types that the capacity provider is allowed to use. If not specified, all compatible instance types are allowed.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(400)),
  ),
  ExcludedInstanceTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(30),
        resourcePattern_1,
      ),
    )
      .annotate({
        description:
          "A list of EC2 instance types that the capacity provider should not use, even if they meet other requirements.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(400)),
  ),
}).annotate({
  description:
    "Specifications that define the characteristics and constraints for compute instances used by the capacity provider.",
  identifier: "InstanceRequirements",
});

const CapacityProviderPermissionsConfig = Schema.Struct({
  CapacityProviderOperatorRoleArn: Schema.String.annotate({
    description:
      "The ARN of the IAM role that the capacity provider uses to manage compute instances and other AWS resources.",
  }).check(Schema.isMaxCodePoints(10000), resourcePattern_2),
}).annotate({
  description:
    "Configuration that specifies the permissions required for the capacity provider to manage compute resources.",
  identifier: "CapacityProviderPermissionsConfig",
});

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
    "A key-value pair that provides metadata for the capacity provider.",
  identifier: "Tag",
});

const CapacityProviderVpcConfig = Schema.Struct({
  SubnetIds: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_3),
  )
    .annotate({
      description:
        "A list of subnet IDs where the capacity provider launches compute instances.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(16)),
  SecurityGroupIds: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(1024), resourcePattern_4),
  )
    .annotate({
      description:
        "A list of security group IDs that control network access for compute instances managed by the capacity provider.",
    })
    .check(Schema.isMinLength(0), Schema.isMaxLength(5)),
}).annotate({
  description:
    "VPC configuration that specifies the network settings for compute instances managed by the capacity provider.",
  identifier: "CapacityProviderVpcConfig",
});

const PropagateTagsMode = Schema.Literals(["None", "Explicit"]).annotate({
  description: "The mode for tag propagation.",
  identifier: "PropagateTagsMode",
});

const PropagateTagsConfig = Schema.Struct({
  Mode: Schema.optionalKey(PropagateTagsMode),
  ExplicitTags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A list of tags to explicitly propagate to managed resources. Maximum of 40 tags.",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(40), Schema.isUnique()),
  ),
}).annotate({
  description:
    "Configuration that defines how tags are propagated to managed resources.",
  identifier: "PropagateTagsConfig",
});

const CapacityProviderLoggingConfig = Schema.Struct({
  LogGroup: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(512),
      resourcePattern_5,
    ),
  ),
  SystemLogLevel: Schema.optionalKey(
    Schema.Literals(["DEBUG", "INFO", "WARN"]).annotate({ description: "" }),
  ),
}).annotate({ description: "", identifier: "CapacityProviderLoggingConfig" });

const CapacityProviderTelemetryConfig = Schema.Struct({
  LoggingConfig: Schema.optionalKey(CapacityProviderLoggingConfig),
}).annotate({ description: "", identifier: "CapacityProviderTelemetryConfig" });

const ResourceInputProperties = Schema.Struct({
  CapacityProviderName: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(140),
      resourcePattern_6,
    ),
  ),
  CapacityProviderScalingConfig: Schema.optionalKey(
    CapacityProviderScalingConfig,
  ),
  InstanceRequirements: Schema.optionalKey(InstanceRequirements),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of the KMS key used to encrypt the capacity provider's resources.",
    }).check(Schema.isMaxCodePoints(10000), resourcePattern_7),
  ),
  PermissionsConfig: CapacityProviderPermissionsConfig,
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "A key-value pair that provides metadata for the capacity provider.",
      })
      .check(Schema.isUnique()),
  ),
  VpcConfig: CapacityProviderVpcConfig,
  PropagateTags: Schema.optionalKey(PropagateTagsConfig),
  TelemetryConfig: Schema.optionalKey(CapacityProviderTelemetryConfig),
});

const CapacityProviderState = Schema.Literals([
  "Pending",
  "Active",
  "Failed",
  "Deleting",
]).annotate({
  description:
    "The current state of the capacity provider. Indicates whether the provider is being created, is active and ready for use, has failed, or is being deleted.",
  identifier: "CapacityProviderState",
});

export type AWSCapacityProviderProps =
  typeof AWSCapacityProviderPropsSchema.Type;

export const AWSCapacityProviderResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "lambda",
    resource: "capacityprovider",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["CapacityProviderName"],
        ["VpcConfig"],
        ["InstanceRequirements"],
        ["PermissionsConfig"],
        ["KmsKeyArn"],
      ],
    },
    stableOutputsOnUpdate: ["Arn", "CapacityProviderName"],
    primaryIdentifier: ["/properties/CapacityProviderName"],
  });

export const AWSCapacityProviderPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSCapacityProviderResourceSchema,
);

export type AWSCapacityProviderOutputs =
  typeof AWSCapacityProviderOutputsSchema.Type;

export const AWSCapacityProviderOutputsSchema = Schema.Struct({
  State: Schema.optionalKey(CapacityProviderState),
  Arn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(140),
      resourcePattern_8,
    ),
  ),
  CapacityProviderName: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(140),
      resourcePattern_6,
    ),
  ),
});

export type AWSCapacityProviderRequest =
  typeof AWSCapacityProviderRequestSchema.Type;

export const AWSCapacityProviderRequestSchema = ResourceInputProperties;

/**
 * The AWSCapacityProviderResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCapacityProviderResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("lambda"),
  resource: Schema.tag("capacityprovider"),
});

/**
 * The AWSCapacityProviderResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCapacityProviderResource<
  Props = AWSCapacityProviderProps,
> extends ResourceDeclaration<
  typeof AWSCapacityProviderResourceTypeSchema.Type,
  Props
> {
  /**
   * The State getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get State() {
    return this.readOutput(
      "State",
      Schema.requiredKey(AWSCapacityProviderOutputsSchema.fields.State),
    );
  }
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSCapacityProviderOutputsSchema.fields.Arn),
    );
  }
  /**
   * The CapacityProviderName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CapacityProviderName() {
    return this.readOutput(
      "CapacityProviderName",
      Schema.requiredKey(
        AWSCapacityProviderOutputsSchema.fields.CapacityProviderName,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCapacityProviderOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSCapacityProviderOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCapacityProviderDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCapacityProviderDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCapacityProviderResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCapacityProviderResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCapacityProviderResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCapacityProviderResource(fields);
}

/**
 * The AWSCapacityProvider function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCapacityProvider = Effect.fn("AWSCapacityProvider")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSCapacityProviderProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSCapacityProviderPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSCapacityProviderResourceTypeSchema,
      {
        propsSchema: AWSCapacityProviderPropsSchema,
        requestSchema: AWSCapacityProviderRequestSchema,
        outputsSchema: AWSCapacityProviderOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSCapacityProviderResource =
      createAWSCapacityProviderDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
