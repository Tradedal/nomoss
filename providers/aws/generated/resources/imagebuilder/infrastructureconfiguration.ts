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
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".{1,}", "u"));

const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description: "The instance types of the infrastructure configuration.",
});

const ResourceInputItems_1 = Schema.Array(Schema.String).annotate({
  description: "The security group IDs of the infrastructure configuration.",
});

const S3Logs = Schema.Struct({
  S3BucketName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("s3"),
            resource: Schema.Literal("bucket"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["BucketName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "S3BucketName" }),
    ]),
  ),
  S3KeyPrefix: Schema.optionalKey(
    Schema.String.annotate({ description: "S3KeyPrefix" }),
  ),
}).annotate({
  description: "The S3 path in which to store the logs.",
  identifier: "S3Logs",
});

const Logging = Schema.Struct({ S3Logs: Schema.optionalKey(S3Logs) }).annotate({
  description: "The logging configuration of the infrastructure configuration.",
  identifier: "Logging",
});

const InstanceMetadataOptions = Schema.Struct({
  HttpPutResponseHopLimit: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Limit the number of hops that an instance metadata request can traverse to reach its destination.",
    }).check(Schema.isInt()),
  ),
  HttpTokens: Schema.optionalKey(
    Schema.Literals(["required", "optional"]).annotate({
      description:
        "Indicates whether a signed token header is required for instance metadata retrieval requests. The values affect the response as follows: ",
    }),
  ),
}).annotate({
  description:
    "The instance metadata option settings for the infrastructure configuration.",
  identifier: "InstanceMetadataOptions",
});

const Placement = Schema.Struct({
  AvailabilityZone: Schema.optionalKey(
    Schema.String.annotate({ description: "AvailabilityZone" }),
  ),
  Tenancy: Schema.optionalKey(
    Schema.Literals(["default", "dedicated", "host"]).annotate({
      description: "Tenancy",
    }),
  ),
  HostId: Schema.optionalKey(Schema.String.annotate({ description: "HostId" })),
  HostResourceGroupArn: Schema.optionalKey(
    Schema.String.annotate({ description: "HostResourceGroupArn" }),
  ),
}).annotate({ description: "The placement options", identifier: "Placement" });

const S3Logs_1 = Schema.Struct({
  S3BucketName: Schema.optionalKey(
    Schema.String.annotate({ description: "S3BucketName" }),
  ),
  S3KeyPrefix: Schema.optionalKey(
    Schema.String.annotate({ description: "S3KeyPrefix" }),
  ),
}).annotate({
  description: "The S3 path in which to store the logs.",
  identifier: "S3Logs_1",
});

const Logging_1 = Schema.Struct({
  S3Logs: Schema.optionalKey(S3Logs_1),
}).annotate({
  description: "The logging configuration of the infrastructure configuration.",
  identifier: "Logging_1",
});

export type AWSInfrastructureConfigurationProps =
  typeof AWSInfrastructureConfigurationPropsSchema.Type;

export const AWSInfrastructureConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "imagebuilder",
    resource: "infrastructureconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSInfrastructureConfigurationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The name of the infrastructure configuration.",
    }),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the infrastructure configuration.",
      }),
    ),
    InstanceTypes: Schema.optionalKey(ResourceInputItems),
    SecurityGroupIds: Schema.optionalKey(ResourceInputItems_1),
    Logging: Schema.optionalKey(Logging),
    SubnetId: Schema.optionalKey(
      Schema.String.annotate({
        description: "The subnet ID of the infrastructure configuration.",
      }),
    ),
    KeyPair: Schema.optionalKey(
      Schema.String.annotate({
        description: "The EC2 key pair of the infrastructure configuration..",
      }),
    ),
    TerminateInstanceOnFailure: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "The terminate instance on failure configuration of the infrastructure configuration.",
      }),
    ),
    InstanceProfileName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("iam"),
            resource: Schema.Literal("instanceprofile"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["InstanceProfileName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The instance profile of the infrastructure configuration.",
      }),
    ]),
    InstanceMetadataOptions: Schema.optionalKey(InstanceMetadataOptions),
    SnsTopicArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("sns"),
              resource: Schema.Literal("topic"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["TopicArn"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The SNS Topic Amazon Resource Name (ARN) of the infrastructure configuration.",
        }),
      ]),
    ),
    ResourceTags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description:
          "The tags attached to the resource created by Image Builder.",
      }),
    ),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_1),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({ description: "The tags associated with the component." }),
    ),
    Placement: Schema.optionalKey(Placement),
  }),
  AWSInfrastructureConfigurationResourceSchema,
);

export type AWSInfrastructureConfigurationOutputs =
  typeof AWSInfrastructureConfigurationOutputsSchema.Type;

export const AWSInfrastructureConfigurationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the infrastructure configuration.",
    }),
  ),
});

export type AWSInfrastructureConfigurationRequest =
  typeof AWSInfrastructureConfigurationRequestSchema.Type;

export const AWSInfrastructureConfigurationRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the infrastructure configuration.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the infrastructure configuration.",
    }),
  ),
  InstanceTypes: Schema.optionalKey(ResourceInputItems),
  SecurityGroupIds: Schema.optionalKey(ResourceInputItems_1),
  Logging: Schema.optionalKey(Logging_1),
  SubnetId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The subnet ID of the infrastructure configuration.",
    }),
  ),
  KeyPair: Schema.optionalKey(
    Schema.String.annotate({
      description: "The EC2 key pair of the infrastructure configuration..",
    }),
  ),
  TerminateInstanceOnFailure: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "The terminate instance on failure configuration of the infrastructure configuration.",
    }),
  ),
  InstanceProfileName: Schema.String.annotate({
    description: "The instance profile of the infrastructure configuration.",
  }),
  InstanceMetadataOptions: Schema.optionalKey(InstanceMetadataOptions),
  SnsTopicArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The SNS Topic Amazon Resource Name (ARN) of the infrastructure configuration.",
    }),
  ),
  ResourceTags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description:
        "The tags attached to the resource created by Image Builder.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "The tags associated with the component." }),
  ),
  Placement: Schema.optionalKey(Placement),
});

/**
 * The AWSInfrastructureConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSInfrastructureConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("imagebuilder"),
  resource: Schema.tag("infrastructureconfiguration"),
});

/**
 * The AWSInfrastructureConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSInfrastructureConfigurationResource<
  Props = AWSInfrastructureConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSInfrastructureConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(
        AWSInfrastructureConfigurationOutputsSchema.fields.Arn,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends
      keyof typeof AWSInfrastructureConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSInfrastructureConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSInfrastructureConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSInfrastructureConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSInfrastructureConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSInfrastructureConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSInfrastructureConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSInfrastructureConfigurationResource(fields);
}

/**
 * The AWSInfrastructureConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSInfrastructureConfiguration = Effect.fn(
  "AWSInfrastructureConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSInfrastructureConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSInfrastructureConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSInfrastructureConfigurationResourceTypeSchema,
    {
      propsSchema: AWSInfrastructureConfigurationPropsSchema,
      requestSchema: AWSInfrastructureConfigurationRequestSchema,
      outputsSchema: AWSInfrastructureConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSInfrastructureConfigurationResource =
    createAWSInfrastructureConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
