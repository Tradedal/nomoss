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

const Tier = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.String.annotate({
      description: "The type of this environment tier.",
    }),
  ),
  Version: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The version of this environment tier. When you don't set a value to it, Elastic Beanstalk uses the latest compatible worker tier version.",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of this environment tier.",
    }),
  ),
}).annotate({ identifier: "Tier" });

const OptionSetting = Schema.Struct({
  ResourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A unique resource name for the option setting. Use it for a time–based scaling configuration option.",
    }),
  ),
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description: "The current value for the configuration option.",
    }),
  ),
  Namespace: Schema.String.annotate({
    description:
      "A unique namespace that identifies the option's associated AWS resource.",
  }),
  OptionName: Schema.String.annotate({
    description: "The name of the configuration option.",
  }),
}).annotate({ identifier: "OptionSetting" });

const ResourceInputItems = Schema.Array(OptionSetting).annotate({
  description:
    "Key-value pairs defining configuration options for this environment, such as the instance type.",
});

const Tag = Schema.Struct({
  Value: Schema.String.annotate({ description: "The value for the tag." }),
  Key: Schema.String.annotate({ description: "The key name of the tag." }),
}).annotate({ identifier: "Tag" });

const ResourceInputItems_1 = Schema.Array(Tag).annotate({
  description: "Specifies the tags applied to resources in the environment.",
});

export type AWSEnvironmentProps = typeof AWSEnvironmentPropsSchema.Type;

export const AWSEnvironmentResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "elasticbeanstalk",
    resource: "environment",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["CNAMEPrefix"],
        ["EnvironmentName"],
        ["ApplicationName"],
        ["SolutionStackName"],
        ["Tier", "Name"],
        ["Tier", "Type"],
      ],
    },
    primaryIdentifier: ["/properties/EnvironmentName"],
  },
);

export const AWSEnvironmentPropsSchema = annotateResourceSchema(
  Schema.Struct({
    PlatformArn: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of the custom platform to use with the environment.",
      }),
    ),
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
          "The name of the application that is associated with this environment.",
      }),
    ]),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "Your description for this environment.",
      }),
    ),
    EnvironmentName: Schema.optionalKey(
      Schema.String.annotate({
        description: "A unique name for the environment.",
      }),
    ),
    OperationsRole: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The Amazon Resource Name (ARN) of an existing IAM role to be used as the environment's operations role.",
      }),
    ),
    Tier: Schema.optionalKey(Tier),
    VersionLabel: Schema.optionalKey(
      Schema.String.annotate({
        description: "The name of the application version to deploy.",
      }),
    ),
    OptionSettings: Schema.optionalKey(ResourceInputItems),
    TemplateName: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("elasticbeanstalk"),
              resource: Schema.Literal("configurationtemplate"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["TemplateName"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "The name of the Elastic Beanstalk configuration template to use with the environment.",
        }),
      ]),
    ),
    SolutionStackName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of an Elastic Beanstalk solution stack (platform version) to use with the environment.",
      }),
    ),
    CNAMEPrefix: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "If specified, the environment attempts to use this value as the prefix for the CNAME in your Elastic Beanstalk environment URL. If not specified, the CNAME is generated automatically by appending a random alphanumeric string to the environment name.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_1),
  }),
  AWSEnvironmentResourceSchema,
);

export type AWSEnvironmentOutputs = typeof AWSEnvironmentOutputsSchema.Type;

export const AWSEnvironmentOutputsSchema = Schema.Struct({
  EndpointURL: Schema.optionalKey(Schema.String),
  EnvironmentName: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique name for the environment.",
    }),
  ),
});

export type AWSEnvironmentRequest = typeof AWSEnvironmentRequestSchema.Type;

export const AWSEnvironmentRequestSchema = Schema.Struct({
  PlatformArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the custom platform to use with the environment.",
    }),
  ),
  ApplicationName: Schema.String.annotate({
    description:
      "The name of the application that is associated with this environment.",
  }),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "Your description for this environment.",
    }),
  ),
  EnvironmentName: Schema.optionalKey(
    Schema.String.annotate({
      description: "A unique name for the environment.",
    }),
  ),
  OperationsRole: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of an existing IAM role to be used as the environment's operations role.",
    }),
  ),
  Tier: Schema.optionalKey(Tier),
  VersionLabel: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the application version to deploy.",
    }),
  ),
  OptionSettings: Schema.optionalKey(ResourceInputItems),
  TemplateName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the Elastic Beanstalk configuration template to use with the environment.",
    }),
  ),
  SolutionStackName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of an Elastic Beanstalk solution stack (platform version) to use with the environment.",
    }),
  ),
  CNAMEPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "If specified, the environment attempts to use this value as the prefix for the CNAME in your Elastic Beanstalk environment URL. If not specified, the CNAME is generated automatically by appending a random alphanumeric string to the environment name.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_1),
});

/**
 * The AWSEnvironmentResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSEnvironmentResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("elasticbeanstalk"),
  resource: Schema.tag("environment"),
});

/**
 * The AWSEnvironmentResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSEnvironmentResource<
  Props = AWSEnvironmentProps,
> extends ResourceDeclaration<
  typeof AWSEnvironmentResourceTypeSchema.Type,
  Props
> {
  /**
   * The EndpointURL getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EndpointURL() {
    return this.readOutput(
      "EndpointURL",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.EndpointURL),
    );
  }
  /**
   * The EnvironmentName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnvironmentName() {
    return this.readOutput(
      "EnvironmentName",
      Schema.requiredKey(AWSEnvironmentOutputsSchema.fields.EnvironmentName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSEnvironmentOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSEnvironmentOutputsSchema.fields, name);
  }
}

/**
 * The createAWSEnvironmentDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSEnvironmentDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSEnvironmentResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSEnvironmentResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSEnvironmentResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSEnvironmentResource(fields);
}

/**
 * The AWSEnvironment function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSEnvironment = Effect.fn("AWSEnvironment")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSEnvironmentProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSEnvironmentPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSEnvironmentResourceTypeSchema,
    {
      propsSchema: AWSEnvironmentPropsSchema,
      requestSchema: AWSEnvironmentRequestSchema,
      outputsSchema: AWSEnvironmentOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSEnvironmentResource = createAWSEnvironmentDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
