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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^[A-Za-z0-9()\\[\\]./'@_\\-][A-Za-z0-9 ()\\[\\]./'@_\\-]{1,126}[A-Za-z0-9()\\[\\]./'@_\\-]$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".{1,}", "u"));

const ComponentParameter = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the component parameter to set.",
  }),
  Value: Schema.Array(Schema.String).annotate({
    description: "Sets the value for the named component parameter.",
  }),
}).annotate({
  description:
    "Contains a key/value pair that sets the named component parameter.",
  identifier: "ComponentParameter",
});

const ResourceInputItems = Schema.Array(ComponentParameter).annotate({
  description:
    "A group of parameter settings that are used to configure the component for a specific recipe.",
});

const ComponentConfiguration = Schema.Struct({
  ComponentArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("imagebuilder"),
            resource: Schema.Literal("component"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Arn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The Amazon Resource Name (ARN) of the component.",
      }),
    ]),
  ),
  Parameters: Schema.optionalKey(ResourceInputItems),
}).annotate({
  description: "Configuration details of the component.",
  identifier: "ComponentConfiguration",
});

const EbsInstanceBlockDeviceSpecification = Schema.Struct({
  Encrypted: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Use to configure device encryption.",
    }),
  ),
  DeleteOnTermination: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Use to configure delete on termination of the associated device.",
    }),
  ),
  Iops: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Use to configure device IOPS.",
    }).check(Schema.isInt()),
  ),
  KmsKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Use to configure the KMS key to use when encrypting the device.",
    }),
  ),
  SnapshotId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The snapshot that defines the device contents.",
    }),
  ),
  Throughput: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "For GP3 volumes only - The throughput in MiB/s that the volume supports.",
    }).check(Schema.isInt()),
  ),
  VolumeSize: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Use to override the device's volume size.",
    }).check(Schema.isInt()),
  ),
  VolumeType: Schema.optionalKey(
    Schema.Literals([
      "standard",
      "io1",
      "io2",
      "gp2",
      "gp3",
      "sc1",
      "st1",
    ]).annotate({ description: "Use to override the device's volume type." }),
  ),
}).annotate({
  description: "Amazon EBS-specific block device mapping specifications. ",
  identifier: "EbsInstanceBlockDeviceSpecification",
});

const InstanceBlockDeviceMapping = Schema.Struct({
  DeviceName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The device to which these mappings apply.",
    }),
  ),
  VirtualName: Schema.optionalKey(
    Schema.String.annotate({
      description: "Use to manage instance ephemeral devices.",
    }),
  ),
  NoDevice: Schema.optionalKey(
    Schema.String.annotate({
      description: "Use to remove a mapping from the parent image.",
    }),
  ),
  Ebs: Schema.optionalKey(EbsInstanceBlockDeviceSpecification),
}).annotate({
  description:
    "Defines block device mappings for the instance used to configure your image. ",
  identifier: "InstanceBlockDeviceMapping",
});

const ResourceInputItems_1 = Schema.Array(InstanceBlockDeviceMapping).annotate({
  description:
    "The block device mappings to apply when creating images from this recipe.",
});

const SystemsManagerAgent = Schema.Struct({
  UninstallAfterBuild: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Controls whether the SSM agent is removed from your final build image, prior to creating the new AMI. If this is set to true, then the agent is removed from the final image. If it's set to false, then the agent is left in, so that it is included in the new AMI. The default value is false.",
    }),
  ),
}).annotate({
  description: "Contains settings for the SSM agent on your build instance.",
  identifier: "SystemsManagerAgent",
});

const AdditionalInstanceConfiguration = Schema.Struct({
  SystemsManagerAgent: Schema.optionalKey(SystemsManagerAgent),
  UserDataOverride: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Use this property to provide commands or a command script to run when you launch your build instance.",
    }),
  ),
}).annotate({
  description:
    "Specify additional settings and launch scripts for your build instances.",
  identifier: "AdditionalInstanceConfiguration",
});

const ResourceInputItems_2 = Schema.Array(
  Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(128),
    resourcePattern_1,
  ),
)
  .annotate({
    description:
      "The AMI watermark names to attach to the output AMI from this recipe. AMI watermarks are lineage markers that automatically propagate to derivative AMIs when the source AMI is copied or distributed.",
  })
  .check(Schema.isMinLength(1), Schema.isMaxLength(5));

const LatestVersion = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The latest version ARN of the created image recipe.",
    }),
  ),
  Major: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The latest version ARN of the created image recipe, with the same major version.",
    }),
  ),
  Minor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The latest version ARN of the created image recipe, with the same minor version.",
    }),
  ),
  Patch: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The latest version ARN of the created image recipe, with the same patch version.",
    }),
  ),
}).annotate({
  description: "The latest version references of the image recipe.",
  identifier: "LatestVersion",
});

const ComponentConfiguration_1 = Schema.Struct({
  ComponentArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the component.",
    }),
  ),
  Parameters: Schema.optionalKey(ResourceInputItems),
}).annotate({
  description: "Configuration details of the component.",
  identifier: "ComponentConfiguration_1",
});

export type AWSImageRecipeProps = typeof AWSImageRecipePropsSchema.Type;

export const AWSImageRecipeResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "imagebuilder",
    resource: "imagerecipe",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Name"],
        ["Version"],
        ["Components"],
        ["ParentImage"],
        ["Description"],
        ["BlockDeviceMappings"],
        ["WorkingDirectory"],
        ["AdditionalInstanceConfiguration"],
        ["AmiTags"],
        ["AmiWatermarks"],
      ],
    },
    primaryIdentifier: ["/properties/Arn"],
  },
);

export const AWSImageRecipePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The name of the image recipe.",
    }),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the image recipe.",
      }),
    ),
    Version: Schema.String.annotate({
      description: "The version of the image recipe.",
    }),
    Components: Schema.optionalKey(
      Schema.Array(ComponentConfiguration).annotate({
        description: "The components of the image recipe.",
      }),
    ),
    BlockDeviceMappings: Schema.optionalKey(ResourceInputItems_1),
    ParentImage: Schema.String.annotate({
      description: "The parent image of the image recipe.",
    }),
    WorkingDirectory: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The working directory to be used during build and test workflows.",
      }),
    ),
    AdditionalInstanceConfiguration: Schema.optionalKey(
      AdditionalInstanceConfiguration,
    ),
    AmiTags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_2),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({
        description:
          "The tags to apply to the AMI created by this image recipe.",
      }),
    ),
    AmiWatermarks: Schema.optionalKey(ResourceInputItems_2),
    Tags: Schema.optionalKey(
      Schema.Record(
        Schema.String.check(resourcePattern_2),
        Schema.Union([
          Schema.String,
          ResourceOutputSchema(Schema.String).annotate({
            expected: "ResourceOutput",
          }),
        ]),
      ).annotate({ description: "The tags of the image recipe." }),
    ),
  }),
  AWSImageRecipeResourceSchema,
);

export type AWSImageRecipeOutputs = typeof AWSImageRecipeOutputsSchema.Type;

export const AWSImageRecipeOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The Amazon Resource Name (ARN) of the image recipe.",
    }),
  ),
  LatestVersion: Schema.optionalKey(LatestVersion),
});

export type AWSImageRecipeRequest = typeof AWSImageRecipeRequestSchema.Type;

export const AWSImageRecipeRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the image recipe.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the image recipe.",
    }),
  ),
  Version: Schema.String.annotate({
    description: "The version of the image recipe.",
  }),
  Components: Schema.optionalKey(
    Schema.Array(ComponentConfiguration_1).annotate({
      description: "The components of the image recipe.",
    }),
  ),
  BlockDeviceMappings: Schema.optionalKey(ResourceInputItems_1),
  ParentImage: Schema.String.annotate({
    description: "The parent image of the image recipe.",
  }),
  WorkingDirectory: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The working directory to be used during build and test workflows.",
    }),
  ),
  AdditionalInstanceConfiguration: Schema.optionalKey(
    AdditionalInstanceConfiguration,
  ),
  AmiTags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_2),
      Schema.String,
    ).annotate({
      description: "The tags to apply to the AMI created by this image recipe.",
    }),
  ),
  AmiWatermarks: Schema.optionalKey(ResourceInputItems_2),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_2),
      Schema.String,
    ).annotate({ description: "The tags of the image recipe." }),
  ),
});

/**
 * The AWSImageRecipeResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSImageRecipeResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("imagebuilder"),
  resource: Schema.tag("imagerecipe"),
});

/**
 * The AWSImageRecipeResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSImageRecipeResource<
  Props = AWSImageRecipeProps,
> extends ResourceDeclaration<
  typeof AWSImageRecipeResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSImageRecipeOutputsSchema.fields.Arn),
    );
  }
  /**
   * The LatestVersion getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LatestVersion() {
    return this.readOutput(
      "LatestVersion",
      Schema.requiredKey(AWSImageRecipeOutputsSchema.fields.LatestVersion),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSImageRecipeOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSImageRecipeOutputsSchema.fields, name);
  }
}

/**
 * The createAWSImageRecipeDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSImageRecipeDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSImageRecipeResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSImageRecipeResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSImageRecipeResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSImageRecipeResource(fields);
}

/**
 * The AWSImageRecipe function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSImageRecipe = Effect.fn("AWSImageRecipe")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSImageRecipeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSImageRecipePropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSImageRecipeResourceTypeSchema,
    {
      propsSchema: AWSImageRecipePropsSchema,
      requestSchema: AWSImageRecipeRequestSchema,
      outputsSchema: AWSImageRecipeOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSImageRecipeResource = createAWSImageRecipeDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
