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
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z\\.]+", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^((arn):(aws|aws-cn|aws-iso|aws-iso-[a-z]{1}|aws-us-gov|aws-eusc):(iam)::\\d{12}:role[/].*)$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("[a-z0-9]{4,7}", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "arn:(aws[a-zA-Z-]*)?:[a-z]+:((eusc-)?[a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:[a-zA-Z0-9-_/:.]+",
    "u",
  ),
);

const Validators = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "AWS AppConfig supports validators of type JSON_SCHEMA and LAMBDA.",
    }),
  ),
  Content: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("function"),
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
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("alias"),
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
        description:
          "Either the JSON Schema content or the Amazon Resource Name (ARN) of an Lambda function.",
      }).check(Schema.isMaxCodePoints(32768)),
    ]),
  ),
}).annotate({
  description: "A list of methods for validating the configuration.",
  identifier: "Validators",
});

const ResourceInputAlternatives = Schema.Literals([
  "ACCOUNT_DEFAULT",
  "APPLY",
  "BYPASS",
]).annotate({
  description:
    "On resource deletion this controls whether the Deletion Protection check should be applied, bypassed, or (the default) whether the behavior should be controlled by the account-level Deletion Protection setting. See https://docs.aws.amazon.com/appconfig/latest/userguide/deletion-protection.html",
});

const Tags = Schema.Struct({
  Value: Schema.optionalKey(
    Schema.String.annotate({
      description: "The tag value can be up to 256 characters.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  Key: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key-value string map. The tag key can be up to 128 characters and must not start with aws:.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  ),
}).annotate({
  description:
    "Metadata to assign to the configuration profile. Tags help organize and categorize your AWS AppConfig resources. Each tag consists of a key and an optional value, both of which you define.",
  identifier: "Tags",
});

const ResourceInputItems = Schema.Array(Tags).annotate({
  description:
    "Metadata to assign to the configuration profile. Tags help organize and categorize your AWS AppConfig resources. Each tag consists of a key and an optional value, both of which you define.",
});

const Validators_1 = Schema.Struct({
  Type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "AWS AppConfig supports validators of type JSON_SCHEMA and LAMBDA.",
    }),
  ),
  Content: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Either the JSON Schema content or the Amazon Resource Name (ARN) of an Lambda function.",
    }).check(Schema.isMaxCodePoints(32768)),
  ),
}).annotate({
  description: "A list of methods for validating the configuration.",
  identifier: "Validators_1",
});

export type AWSConfigurationProfileProps =
  typeof AWSConfigurationProfilePropsSchema.Type;

export const AWSConfigurationProfileResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "appconfig",
    resource: "configurationprofile",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["LocationUri"], ["Type"], ["ApplicationId"]],
    },
    primaryIdentifier: [
      "/properties/ApplicationId",
      "/properties/ConfigurationProfileId",
    ],
  });

export const AWSConfigurationProfilePropsSchema = annotateResourceSchema(
  Schema.Struct({
    LocationUri: Schema.String.annotate({
      description:
        "A URI to locate the configuration. You can specify the AWS AppConfig hosted configuration store, Systems Manager (SSM) document, an SSM Parameter Store parameter, or an Amazon S3 object.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
    Type: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The type of configurations contained in the profile. When calling this API, enter one of the following values for Type: AWS.AppConfig.FeatureFlags, AWS.Freeform",
      }).check(resourcePattern_1),
    ),
    KmsKeyIdentifier: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The AWS Key Management Service key identifier (key ID, key alias, or key ARN) provided when the resource was created or updated.",
      }),
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A description of the configuration profile.",
      }).check(Schema.isMaxCodePoints(1024)),
    ),
    Validators: Schema.optionalKey(
      Schema.Array(Validators)
        .annotate({
          description: "A list of methods for validating the configuration.",
        })
        .check(Schema.isMaxLength(2)),
    ),
    RetrievalRoleArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("iam"),
              resource: Schema.Literal("role"),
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
          description:
            "The ARN of an IAM role with permission to access the configuration at the specified LocationUri.",
        }).check(
          Schema.isMinCodePoints(20),
          Schema.isMaxCodePoints(2048),
          resourcePattern_2,
        ),
      ]),
    ),
    DeletionProtectionCheck: Schema.optionalKey(ResourceInputAlternatives),
    ApplicationId: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("appconfig"),
            resource: Schema.Literal("application"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["ApplicationId"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({ description: "The application ID." }).check(
        resourcePattern_3,
      ),
    ]),
    Tags: Schema.optionalKey(ResourceInputItems),
    Name: Schema.String.annotate({
      description: "A name for the configuration profile.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  }),
  AWSConfigurationProfileResourceSchema,
);

export type AWSConfigurationProfileOutputs =
  typeof AWSConfigurationProfileOutputsSchema.Type;

export const AWSConfigurationProfileOutputsSchema = Schema.Struct({
  ConfigurationProfileId: Schema.optionalKey(
    Schema.String.annotate({ description: "The configuration profile ID" }),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name of the AWS Key Management Service key to encrypt new configuration data versions in the AWS AppConfig hosted configuration store. This attribute is only used for hosted configuration types. To encrypt data managed in other configuration stores, see the documentation for how to specify an AWS KMS key for that particular service.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_4,
    ),
  ),
  ApplicationId: Schema.String.annotate({
    description: "The application ID.",
  }).check(resourcePattern_3),
});

export type AWSConfigurationProfileRequest =
  typeof AWSConfigurationProfileRequestSchema.Type;

export const AWSConfigurationProfileRequestSchema = Schema.Struct({
  LocationUri: Schema.String.annotate({
    description:
      "A URI to locate the configuration. You can specify the AWS AppConfig hosted configuration store, Systems Manager (SSM) document, an SSM Parameter Store parameter, or an Amazon S3 object.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(2048)),
  Type: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of configurations contained in the profile. When calling this API, enter one of the following values for Type: AWS.AppConfig.FeatureFlags, AWS.Freeform",
    }).check(resourcePattern_1),
  ),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The AWS Key Management Service key identifier (key ID, key alias, or key ARN) provided when the resource was created or updated.",
    }),
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the configuration profile.",
    }).check(Schema.isMaxCodePoints(1024)),
  ),
  Validators: Schema.optionalKey(
    Schema.Array(Validators_1)
      .annotate({
        description: "A list of methods for validating the configuration.",
      })
      .check(Schema.isMaxLength(2)),
  ),
  RetrievalRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ARN of an IAM role with permission to access the configuration at the specified LocationUri.",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_2,
    ),
  ),
  DeletionProtectionCheck: Schema.optionalKey(ResourceInputAlternatives),
  ApplicationId: Schema.String.annotate({
    description: "The application ID.",
  }).check(resourcePattern_3),
  Tags: Schema.optionalKey(ResourceInputItems),
  Name: Schema.String.annotate({
    description: "A name for the configuration profile.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
});

/**
 * The AWSConfigurationProfileResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfigurationProfileResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("appconfig"),
  resource: Schema.tag("configurationprofile"),
});

/**
 * The AWSConfigurationProfileResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfigurationProfileResource<
  Props = AWSConfigurationProfileProps,
> extends ResourceDeclaration<
  typeof AWSConfigurationProfileResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConfigurationProfileId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConfigurationProfileId() {
    return this.readOutput(
      "ConfigurationProfileId",
      Schema.requiredKey(
        AWSConfigurationProfileOutputsSchema.fields.ConfigurationProfileId,
      ),
    );
  }
  /**
   * The KmsKeyArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get KmsKeyArn() {
    return this.readOutput(
      "KmsKeyArn",
      Schema.requiredKey(AWSConfigurationProfileOutputsSchema.fields.KmsKeyArn),
    );
  }
  /**
   * The ApplicationId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ApplicationId() {
    return this.readOutput(
      "ApplicationId",
      AWSConfigurationProfileOutputsSchema.fields.ApplicationId,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConfigurationProfileOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSConfigurationProfileOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSConfigurationProfileDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfigurationProfileDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConfigurationProfileResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfigurationProfileResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfigurationProfileResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfigurationProfileResource(fields);
}

/**
 * The AWSConfigurationProfile function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfigurationProfile = Effect.fn("AWSConfigurationProfile")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSConfigurationProfileProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(
      AWSConfigurationProfilePropsSchema,
    )(input.props);
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSConfigurationProfileResourceTypeSchema,
      {
        propsSchema: AWSConfigurationProfilePropsSchema,
        requestSchema: AWSConfigurationProfileRequestSchema,
        outputsSchema: AWSConfigurationProfileOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSConfigurationProfileResource =
      createAWSConfigurationProfileDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
