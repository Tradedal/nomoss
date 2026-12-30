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

const ConfigurationOptionSetting = Schema.Struct({
  Namespace: Schema.String.annotate({
    description:
      "A unique namespace that identifies the option's associated AWS resource.",
  }),
  OptionName: Schema.String.annotate({
    description: "The name of the configuration option.",
  }),
  ResourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique resource name for the option setting. Use it for a time–based scaling configuration option. ",
    }),
  ),
  Value: Schema.optionalKey(
    Schema.Union([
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
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("ec2"),
            resource: Schema.Literal("securitygroup"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The current value for the configuration option.",
      }),
    ]),
  ),
}).annotate({ identifier: "ConfigurationOptionSetting" });

const SourceConfiguration = Schema.Struct({
  ApplicationName: Schema.String.annotate({
    description:
      "The name of the application associated with the configuration.",
  }),
  TemplateName: Schema.String.annotate({
    description: "The name of the configuration template.",
  }),
}).annotate({ identifier: "SourceConfiguration" });

const ConfigurationOptionSetting_1 = Schema.Struct({
  Namespace: Schema.String.annotate({
    description:
      "A unique namespace that identifies the option's associated AWS resource.",
  }),
  OptionName: Schema.String.annotate({
    description: "The name of the configuration option.",
  }),
  ResourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique resource name for the option setting. Use it for a time–based scaling configuration option. ",
    }),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description: "The current value for the configuration option.",
    }),
  ),
}).annotate({ identifier: "ConfigurationOptionSetting_1" });

export type AWSConfigurationTemplateProps =
  typeof AWSConfigurationTemplatePropsSchema.Type;

export const AWSConfigurationTemplateResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "elasticbeanstalk",
    resource: "configurationtemplate",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["ApplicationName"],
        ["EnvironmentId"],
        ["PlatformArn"],
        ["SolutionStackName"],
        ["SourceConfiguration"],
      ],
    },
    primaryIdentifier: [
      "/properties/ApplicationName",
      "/properties/TemplateName",
    ],
  });

export const AWSConfigurationTemplatePropsSchema = annotateResourceSchema(
  Schema.Struct({
    ApplicationName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("elasticbeanstalk"),
            resource: Schema.Literal("application"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ApplicationName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "The name of the Elastic Beanstalk application to associate with this configuration template. ",
      }),
    ]),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "An optional description for this configuration.",
      }),
    ),
    EnvironmentId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The ID of an environment whose settings you want to use to create the configuration template. You must specify EnvironmentId if you don't specify PlatformArn, SolutionStackName, or SourceConfiguration. ",
      }),
    ),
    OptionSettings: Schema.optionalKey(
      Schema.Array(ConfigurationOptionSetting).annotate({
        description:
          "Option values for the Elastic Beanstalk configuration, such as the instance type. If specified, these values override the values obtained from the solution stack or the source configuration template. For a complete list of Elastic Beanstalk configuration options, see [Option Values](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/command-options.html) in the AWS Elastic Beanstalk Developer Guide. ",
      }),
    ),
    PlatformArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the custom platform. For more information, see [Custom Platforms](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/custom-platforms.html) in the AWS Elastic Beanstalk Developer Guide. ",
      }),
    ),
    SolutionStackName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of an Elastic Beanstalk solution stack (platform version) that this configuration uses. For example, 64bit Amazon Linux 2013.09 running Tomcat 7 Java 7. A solution stack specifies the operating system, runtime, and application server for a configuration template. It also determines the set of configuration options as well as the possible and default values. For more information, see [Supported Platforms](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/concepts.platforms.html) in the AWS Elastic Beanstalk Developer Guide.\n\n You must specify SolutionStackName if you don't specify PlatformArn, EnvironmentId, or SourceConfiguration.\n\n Use the ListAvailableSolutionStacks API to obtain a list of available solution stacks. ",
      }),
    ),
    SourceConfiguration: Schema.optionalKey(SourceConfiguration),
  }),
  AWSConfigurationTemplateResourceSchema,
);

export type AWSConfigurationTemplateOutputs =
  typeof AWSConfigurationTemplateOutputsSchema.Type;

export const AWSConfigurationTemplateOutputsSchema = Schema.Struct({
  TemplateName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the configuration template",
    }),
  ),
  ApplicationName: Schema.String.annotate({
    description:
      "The name of the Elastic Beanstalk application to associate with this configuration template. ",
  }),
});

export type AWSConfigurationTemplateRequest =
  typeof AWSConfigurationTemplateRequestSchema.Type;

export const AWSConfigurationTemplateRequestSchema = Schema.Struct({
  ApplicationName: Schema.String.annotate({
    description:
      "The name of the Elastic Beanstalk application to associate with this configuration template. ",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "An optional description for this configuration.",
    }),
  ),
  EnvironmentId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of an environment whose settings you want to use to create the configuration template. You must specify EnvironmentId if you don't specify PlatformArn, SolutionStackName, or SourceConfiguration. ",
    }),
  ),
  OptionSettings: Schema.optionalKey(
    Schema.Array(ConfigurationOptionSetting_1).annotate({
      description:
        "Option values for the Elastic Beanstalk configuration, such as the instance type. If specified, these values override the values obtained from the solution stack or the source configuration template. For a complete list of Elastic Beanstalk configuration options, see [Option Values](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/command-options.html) in the AWS Elastic Beanstalk Developer Guide. ",
    }),
  ),
  PlatformArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the custom platform. For more information, see [Custom Platforms](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/custom-platforms.html) in the AWS Elastic Beanstalk Developer Guide. ",
    }),
  ),
  SolutionStackName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of an Elastic Beanstalk solution stack (platform version) that this configuration uses. For example, 64bit Amazon Linux 2013.09 running Tomcat 7 Java 7. A solution stack specifies the operating system, runtime, and application server for a configuration template. It also determines the set of configuration options as well as the possible and default values. For more information, see [Supported Platforms](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/concepts.platforms.html) in the AWS Elastic Beanstalk Developer Guide.\n\n You must specify SolutionStackName if you don't specify PlatformArn, EnvironmentId, or SourceConfiguration.\n\n Use the ListAvailableSolutionStacks API to obtain a list of available solution stacks. ",
    }),
  ),
  SourceConfiguration: Schema.optionalKey(SourceConfiguration),
});

/**
 * The AWSConfigurationTemplateResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfigurationTemplateResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("elasticbeanstalk"),
  resource: Schema.tag("configurationtemplate"),
});

/**
 * The AWSConfigurationTemplateResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfigurationTemplateResource<
  Props = AWSConfigurationTemplateProps,
> extends ResourceDeclaration<
  typeof AWSConfigurationTemplateResourceTypeSchema.Type,
  Props
> {
  /**
   * The TemplateName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TemplateName() {
    return this.readOutput(
      "TemplateName",
      Schema.requiredKey(
        AWSConfigurationTemplateOutputsSchema.fields.TemplateName,
      ),
    );
  }
  /**
   * The ApplicationName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationName() {
    return this.readOutput(
      "ApplicationName",
      AWSConfigurationTemplateOutputsSchema.fields.ApplicationName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSConfigurationTemplateOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSConfigurationTemplateOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSConfigurationTemplateDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfigurationTemplateDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConfigurationTemplateResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfigurationTemplateResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfigurationTemplateResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfigurationTemplateResource(fields);
}

/**
 * The AWSConfigurationTemplate function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfigurationTemplate = Effect.fn("AWSConfigurationTemplate")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSConfigurationTemplateProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSConfigurationTemplatePropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSConfigurationTemplateResourceTypeSchema,
      {
        propsSchema: AWSConfigurationTemplatePropsSchema,
        requestSchema: AWSConfigurationTemplateRequestSchema,
        outputsSchema: AWSConfigurationTemplateOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSConfigurationTemplateResource =
      createAWSConfigurationTemplateDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
