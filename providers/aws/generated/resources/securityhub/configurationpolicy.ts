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
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[-_+=.:/@\\w\\s]{1,128}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]{1,128}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws\\S*:securityhub:[a-z0-9-]+:[0-9]{12}:configuration-policy\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const ParameterValue = Schema.Struct({
  Boolean: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "A control parameter that is a boolean.",
    }),
  ),
  Double: Schema.optionalKey(
    Schema.Number.annotate({
      description: "A control parameter that is a double.",
    }).check(Schema.isFinite()),
  ),
  Enum: Schema.optionalKey(
    Schema.String.annotate({
      description: "A control parameter that is an enum.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  EnumList: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isMaxCodePoints(2048)))
      .annotate({ description: "A control parameter that is a list of enums." })
      .check(Schema.isMaxLength(100), Schema.isUnique()),
  ),
  Integer: Schema.optionalKey(
    Schema.Number.annotate({
      description: "A control parameter that is an integer.",
    }).check(Schema.isInt()),
  ),
  IntegerList: Schema.optionalKey(
    Schema.Array(Schema.Int)
      .annotate({
        description: "A control parameter that is a list of integers.",
      })
      .check(Schema.isMaxLength(100), Schema.isUnique()),
  ),
  String: Schema.optionalKey(
    Schema.String.annotate({
      description: "A control parameter that is a string.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
  StringList: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isMaxCodePoints(2048)))
      .annotate({
        description: "A control parameter that is a list of strings.",
      })
      .check(Schema.isMaxLength(100), Schema.isUnique()),
  ),
})
  .annotate({
    description:
      "An object that includes the data type of a security control parameter and its current value.",
  })
  .check(
    Schema.isMinProperties(1),
    Schema.isMaxProperties(1).annotate({
      expected: "a value with at most 1 entry",
      identifier: "ParameterValue",
    }),
  );

const ParameterConfiguration = Schema.Struct({
  ValueType: Schema.Literals(["DEFAULT", "CUSTOM"]).annotate({
    description:
      "Identifies whether a control parameter uses a custom user-defined value or subscribes to the default AWS Security Hub behavior.",
  }),
  Value: Schema.optionalKey(ParameterValue),
}).annotate({
  description:
    "An object that provides the current value of a security control parameter and identifies whether it has been customized.",
  identifier: "ParameterConfiguration",
});

const SecurityControlCustomParameter = Schema.Struct({
  Parameters: Schema.optionalKey(
    Schema.Record(
      Schema.String.check(resourcePattern_1),
      ParameterConfiguration,
    )
      .annotate({
        description:
          "An object that specifies parameter values for a control in a configuration policy.",
      })
      .check(Schema.isMinProperties(1)),
  ),
  SecurityControlId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the security control.",
    }).check(Schema.isMaxCodePoints(2048)),
  ),
}).annotate({
  description:
    "An object of security control and control parameter value that are included in a configuration policy.",
  identifier: "SecurityControlCustomParameter",
});

const SecurityControlsConfiguration = Schema.Struct({
  DisabledSecurityControlIdentifiers: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isMaxCodePoints(2048)))
      .annotate({
        description:
          "A list of security controls that are disabled in the configuration policy",
      })
      .check(Schema.isMaxLength(1000), Schema.isUnique()),
  ),
  EnabledSecurityControlIdentifiers: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isMaxCodePoints(2048)))
      .annotate({
        description:
          "A list of security controls that are enabled in the configuration policy.",
      })
      .check(Schema.isMaxLength(1000), Schema.isUnique()),
  ),
  SecurityControlCustomParameters: Schema.optionalKey(
    Schema.Array(SecurityControlCustomParameter)
      .annotate({
        description:
          "A list of security controls and control parameter values that are included in a configuration policy.",
      })
      .check(Schema.isMaxLength(1000), Schema.isUnique()),
  ),
}).annotate({
  description:
    "An object that defines which security controls are enabled in an AWS Security Hub configuration policy.",
  identifier: "SecurityControlsConfiguration",
});

const SecurityHubPolicy = Schema.Struct({
  EnabledStandardIdentifiers: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.isMaxCodePoints(2048)))
      .annotate({
        description:
          "A list that defines which security standards are enabled in the configuration policy.",
      })
      .check(Schema.isMaxLength(1000), Schema.isUnique()),
  ),
  ServiceEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Indicates whether Security Hub is enabled in the policy.",
    }),
  ),
  SecurityControlsConfiguration: Schema.optionalKey(
    SecurityControlsConfiguration,
  ),
}).annotate({
  description: "An object that defines how AWS Security Hub is configured.",
  identifier: "SecurityHubPolicy",
});

const Policy = Schema.Struct({
  SecurityHub: Schema.optionalKey(SecurityHubPolicy),
}).annotate({
  description: "An object that defines how Security Hub is configured.",
  identifier: "Policy",
});

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String.annotate({
      description:
        "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
    }).check(Schema.isMaxCodePoints(256)),
    ResourceOutputSchema(
      Schema.String.annotate({
        description:
          "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
      }).check(Schema.isMaxCodePoints(256)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tags",
});

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tags_1",
});

export type AWSConfigurationPolicyProps =
  typeof AWSConfigurationPolicyPropsSchema.Type;

export const AWSConfigurationPolicyResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "securityhub",
    resource: "configurationpolicy",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/Arn"],
  });

export const AWSConfigurationPolicyPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The name of the configuration policy.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "The description of the configuration policy.",
      }).check(Schema.isMaxCodePoints(512)),
    ),
    ConfigurationPolicy: Policy,
    Tags: Schema.optionalKey(Tags),
  }),
  AWSConfigurationPolicyResourceSchema,
);

export type AWSConfigurationPolicyOutputs =
  typeof AWSConfigurationPolicyOutputsSchema.Type;

export const AWSConfigurationPolicyOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of the configuration policy.",
    }).check(resourcePattern_3),
  ),
  Id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The universally unique identifier (UUID) of the configuration policy.",
    }).check(resourcePattern_4),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date and time, in UTC and ISO 8601 format.",
    }),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The date and time, in UTC and ISO 8601 format.",
    }),
  ),
  ServiceEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether the service that the configuration policy applies to is enabled in the policy.",
    }),
  ),
});

export type AWSConfigurationPolicyRequest =
  typeof AWSConfigurationPolicyRequestSchema.Type;

export const AWSConfigurationPolicyRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the configuration policy.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "The description of the configuration policy.",
    }).check(Schema.isMaxCodePoints(512)),
  ),
  ConfigurationPolicy: Policy,
  Tags: Schema.optionalKey(Tags_1),
});

/**
 * The AWSConfigurationPolicyResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConfigurationPolicyResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securityhub"),
  resource: Schema.tag("configurationpolicy"),
});

/**
 * The AWSConfigurationPolicyResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConfigurationPolicyResource<
  Props = AWSConfigurationPolicyProps,
> extends ResourceDeclaration<
  typeof AWSConfigurationPolicyResourceTypeSchema.Type,
  Props
> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSConfigurationPolicyOutputsSchema.fields.Arn),
    );
  }
  /**
   * The Id getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Id() {
    return this.readOutput(
      "Id",
      Schema.requiredKey(AWSConfigurationPolicyOutputsSchema.fields.Id),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSConfigurationPolicyOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSConfigurationPolicyOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The ServiceEnabled getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ServiceEnabled() {
    return this.readOutput(
      "ServiceEnabled",
      Schema.requiredKey(
        AWSConfigurationPolicyOutputsSchema.fields.ServiceEnabled,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConfigurationPolicyOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(
      AWSConfigurationPolicyOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSConfigurationPolicyDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConfigurationPolicyDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConfigurationPolicyResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConfigurationPolicyResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConfigurationPolicyResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConfigurationPolicyResource(fields);
}

/**
 * The AWSConfigurationPolicy function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConfigurationPolicy = Effect.fn("AWSConfigurationPolicy")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSConfigurationPolicyProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSConfigurationPolicyPropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSConfigurationPolicyResourceTypeSchema,
      {
        propsSchema: AWSConfigurationPolicyPropsSchema,
        requestSchema: AWSConfigurationPolicyRequestSchema,
        outputsSchema: AWSConfigurationPolicyOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSConfigurationPolicyResource =
      createAWSConfigurationPolicyDeclaration(
        entity,
        props,
        declaration.outputs,
      );
    return resource;
  },
);
