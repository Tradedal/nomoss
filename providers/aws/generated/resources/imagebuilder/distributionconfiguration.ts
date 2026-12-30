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
  description: "The ID of accounts to which you want to distribute an image.",
});

const LaunchPermissionConfiguration = Schema.Struct({
  UserIds: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The AWS account ID.",
    }),
  ),
  UserGroups: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "The name of the group.",
    }),
  ),
  OrganizationArns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The ARN for an Amazon Web Services Organization that you want to share your AMI with.",
    }),
  ),
  OrganizationalUnitArns: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "The ARN for an Organizations organizational unit (OU) that you want to share your AMI with.",
    }),
  ),
}).annotate({
  description:
    "Launch permissions can be used to configure which AWS accounts can use the AMI to launch instances.",
  identifier: "LaunchPermissionConfiguration",
});

const AmiDistributionConfiguration = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the AMI distribution configuration.",
    }),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The KMS key identifier used to encrypt the distributed image.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the AMI distribution configuration.",
    }),
  ),
  AmiTags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.Union([
        Schema.String,
        ResourceOutputSchema(Schema.String).annotate({
          expected: "ResourceOutput",
        }),
      ]),
    ).annotate({
      description: "The tags to apply to AMIs distributed to this Region.",
    }),
  ),
  TargetAccountIds: Schema.optionalKey(ResourceInputItems),
  LaunchPermissionConfiguration: Schema.optionalKey(
    LaunchPermissionConfiguration,
  ),
}).annotate({
  description:
    "The specific AMI settings (for example, launch permissions, AMI tags).",
  identifier: "AmiDistributionConfiguration",
});

const TargetContainerRepository = Schema.Struct({
  Service: Schema.optionalKey(
    Schema.Literal("ECR").annotate({
      description: "The service of target container repository.",
    }),
  ),
  RepositoryName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The repository name of target container repository.",
    }),
  ),
}).annotate({
  description: "The destination repository for the container image.",
  identifier: "TargetContainerRepository",
});

const ContainerDistributionConfiguration = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The description of the container distribution configuration.",
    }),
  ),
  ContainerTags: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Tags that are attached to the container distribution configuration.",
    }),
  ),
  TargetRepository: Schema.optionalKey(TargetContainerRepository),
}).annotate({
  description:
    "Container distribution settings for encryption, licensing, and sharing in a specific Region.",
  identifier: "ContainerDistributionConfiguration",
});

const LicenseConfigurationArn = Schema.String.annotate({
  description:
    "The Amazon Resource Name (ARN) of the License Manager configuration.",
  identifier: "LicenseConfigurationArn",
});

const ResourceInputItems_1 = Schema.Array(LicenseConfigurationArn).annotate({
  description:
    "The License Manager Configuration to associate with the AMI in the specified Region.",
});

const LaunchTemplateConfiguration = Schema.Struct({
  LaunchTemplateId: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("launchtemplate"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["LaunchTemplateId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "Identifies the EC2 launch template to use.",
      }),
    ]),
  ),
  AccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The account ID that this configuration applies to.",
    }),
  ),
  SetDefaultVersion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set the specified EC2 launch template as the default launch template for the specified account.",
    }),
  ),
}).annotate({
  description:
    "launchTemplateConfiguration settings that apply to image distribution.",
  identifier: "LaunchTemplateConfiguration",
});

const FastLaunchLaunchTemplateSpecification = Schema.Struct({
  LaunchTemplateId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the launch template to use for faster launching for a Windows AMI.",
    }),
  ),
  LaunchTemplateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the launch template to use for faster launching for a Windows AMI.",
    }),
  ),
  LaunchTemplateVersion: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version of the launch template to use for faster launching for a Windows AMI.",
    }),
  ),
}).annotate({
  description:
    "The launch template that the fast-launch enabled Windows AMI uses when it launches Windows instances to create pre-provisioned snapshots.",
  identifier: "FastLaunchLaunchTemplateSpecification",
});

const FastLaunchSnapshotConfiguration = Schema.Struct({
  TargetResourceCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of pre-provisioned snapshots to keep on hand for a fast-launch enabled Windows AMI.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description:
    "Configuration settings for managing the number of snapshots that are created from pre-provisioned instances for the Windows AMI when faster launching is enabled.",
  identifier: "FastLaunchSnapshotConfiguration",
});

const FastLaunchConfiguration = Schema.Struct({
  AccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The owner account ID for the fast-launch enabled Windows AMI.",
    }),
  ),
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "A Boolean that represents the current state of faster launching for the Windows AMI. Set to true to start using Windows faster launching, or false to stop using it.",
    }),
  ),
  LaunchTemplate: Schema.optionalKey(FastLaunchLaunchTemplateSpecification),
  MaxParallelLaunches: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of parallel instances that are launched for creating resources.",
    }).check(Schema.isInt()),
  ),
  SnapshotConfiguration: Schema.optionalKey(FastLaunchSnapshotConfiguration),
}).annotate({
  description:
    "The Windows faster-launching configuration to use for AMI distribution.",
  identifier: "FastLaunchConfiguration",
});

const ResourceInputItems_2 = Schema.Array(FastLaunchConfiguration).annotate({
  description:
    "The Windows faster-launching configurations to use for AMI distribution.",
});

const SsmParameterConfiguration = Schema.Struct({
  AmiAccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The account ID for the AMI to update the parameter with.",
    }),
  ),
  ParameterName: Schema.String.annotate({
    description: "The name of the SSM parameter.",
  }),
  DataType: Schema.optionalKey(
    Schema.Literals(["text", "aws:ec2:image"]).annotate({
      description: "The data type of the SSM parameter.",
    }),
  ),
}).annotate({
  description: "The SSM parameter configuration for AMI distribution.",
  identifier: "SsmParameterConfiguration",
});

const ResourceInputItems_3 = Schema.Array(SsmParameterConfiguration).annotate({
  description: "The SSM parameter configurations to use for AMI distribution.",
});

const Distribution = Schema.Struct({
  Region: Schema.String.annotate({ description: "region" }),
  AmiDistributionConfiguration: Schema.optionalKey(
    AmiDistributionConfiguration,
  ),
  ContainerDistributionConfiguration: Schema.optionalKey(
    ContainerDistributionConfiguration,
  ),
  LicenseConfigurationArns: Schema.optionalKey(ResourceInputItems_1),
  LaunchTemplateConfigurations: Schema.optionalKey(
    Schema.Array(LaunchTemplateConfiguration).annotate({
      description:
        "A group of launchTemplateConfiguration settings that apply to image distribution.",
    }),
  ),
  FastLaunchConfigurations: Schema.optionalKey(ResourceInputItems_2),
  SsmParameterConfigurations: Schema.optionalKey(ResourceInputItems_3),
}).annotate({
  description: "The distributions of the distribution configuration.",
  identifier: "Distribution",
});

const AmiDistributionConfiguration_1 = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the AMI distribution configuration.",
    }),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The KMS key identifier used to encrypt the distributed image.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the AMI distribution configuration.",
    }),
  ),
  AmiTags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({
      description: "The tags to apply to AMIs distributed to this Region.",
    }),
  ),
  TargetAccountIds: Schema.optionalKey(ResourceInputItems),
  LaunchPermissionConfiguration: Schema.optionalKey(
    LaunchPermissionConfiguration,
  ),
}).annotate({
  description:
    "The specific AMI settings (for example, launch permissions, AMI tags).",
  identifier: "AmiDistributionConfiguration_1",
});

const LaunchTemplateConfiguration_1 = Schema.Struct({
  LaunchTemplateId: Schema.optionalKey(
    Schema.String.annotate({
      description: "Identifies the EC2 launch template to use.",
    }),
  ),
  AccountId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The account ID that this configuration applies to.",
    }),
  ),
  SetDefaultVersion: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Set the specified EC2 launch template as the default launch template for the specified account.",
    }),
  ),
}).annotate({
  description:
    "launchTemplateConfiguration settings that apply to image distribution.",
  identifier: "LaunchTemplateConfiguration_1",
});

const Distribution_1 = Schema.Struct({
  Region: Schema.String.annotate({ description: "region" }),
  AmiDistributionConfiguration: Schema.optionalKey(
    AmiDistributionConfiguration_1,
  ),
  ContainerDistributionConfiguration: Schema.optionalKey(
    ContainerDistributionConfiguration,
  ),
  LicenseConfigurationArns: Schema.optionalKey(ResourceInputItems_1),
  LaunchTemplateConfigurations: Schema.optionalKey(
    Schema.Array(LaunchTemplateConfiguration_1).annotate({
      description:
        "A group of launchTemplateConfiguration settings that apply to image distribution.",
    }),
  ),
  FastLaunchConfigurations: Schema.optionalKey(ResourceInputItems_2),
  SsmParameterConfigurations: Schema.optionalKey(ResourceInputItems_3),
}).annotate({
  description: "The distributions of the distribution configuration.",
  identifier: "Distribution_1",
});

export type AWSDistributionConfigurationProps =
  typeof AWSDistributionConfigurationPropsSchema.Type;

export const AWSDistributionConfigurationResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "imagebuilder",
    resource: "distributionconfiguration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["Name"]],
    },
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSDistributionConfigurationPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The name of the distribution configuration.",
    }),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the distribution configuration.",
      }),
    ),
    Distributions: Schema.Array(Distribution).annotate({
      description: "The distributions of the distribution configuration.",
    }),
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
  }),
  AWSDistributionConfigurationResourceSchema,
);

export type AWSDistributionConfigurationOutputs =
  typeof AWSDistributionConfigurationOutputsSchema.Type;

export const AWSDistributionConfigurationOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the distribution configuration.",
    }),
  ),
});

export type AWSDistributionConfigurationRequest =
  typeof AWSDistributionConfigurationRequestSchema.Type;

export const AWSDistributionConfigurationRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the distribution configuration.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the distribution configuration.",
    }),
  ),
  Distributions: Schema.Array(Distribution_1).annotate({
    description: "The distributions of the distribution configuration.",
  }),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      Schema.String,
    ).annotate({ description: "The tags associated with the component." }),
  ),
});

/**
 * The AWSDistributionConfigurationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDistributionConfigurationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("imagebuilder"),
  resource: Schema.tag("distributionconfiguration"),
});

/**
 * The AWSDistributionConfigurationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDistributionConfigurationResource<
  Props = AWSDistributionConfigurationProps,
> extends ResourceDeclaration<
  typeof AWSDistributionConfigurationResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSDistributionConfigurationOutputsSchema.fields.Arn),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSDistributionConfigurationOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSDistributionConfigurationOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSDistributionConfigurationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDistributionConfigurationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSDistributionConfigurationResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDistributionConfigurationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDistributionConfigurationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDistributionConfigurationResource(fields);
}

/**
 * The AWSDistributionConfiguration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDistributionConfiguration = Effect.fn(
  "AWSDistributionConfiguration",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDistributionConfigurationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSDistributionConfigurationPropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDistributionConfigurationResourceTypeSchema,
    {
      propsSchema: AWSDistributionConfigurationPropsSchema,
      requestSchema: AWSDistributionConfigurationRequestSchema,
      outputsSchema: AWSDistributionConfigurationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDistributionConfigurationResource =
    createAWSDistributionConfigurationDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
