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
  new globalThis.RegExp(".*\\S.*", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]{1,128}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^(\\d\\d\\d\\d)-([0][1-9]|[1][0-2])-([0][1-9]|[1-2](\\d)|[3][0-1])[T](?:([0-1](\\d)|[2][0-3]):[0-5](\\d):[0-5](\\d)|23:59:60)(?:\\.(\\d)+)?([Z]|[+-](\\d\\d)(:?(\\d\\d))?)$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws\\S*:securityhub:[a-z0-9-]+:[0-9]{12}:connectorv2\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const JiraCloudProviderConfiguration = Schema.Struct({
  ProjectKey: Schema.String.annotate({
    description: "The project key for a Jira Cloud instance",
  }).check(Schema.isMinCodePoints(2), Schema.isMaxCodePoints(10)),
}).annotate({
  description:
    "The initial configuration settings required to establish an integration between Security Hub and Jira Cloud",
  identifier: "JiraCloudProviderConfiguration",
});

const ServiceNowProviderConfiguration = Schema.Struct({
  InstanceName: Schema.String.annotate({
    description: "The instance name of ServiceNow ITSM",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  SecretArn: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of the AWS Secrets Manager secret that contains the ServiceNow credentials",
  }).check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_1,
  ),
}).annotate({
  description:
    "The initial configuration settings required to establish an integration between Security Hub and ServiceNow ITSM",
  identifier: "ServiceNowProviderConfiguration",
});

const AzureScopeConfiguration = Schema.Struct({
  ScopeType: Schema.Literals(["TENANT", "SUBSCRIPTION"]).annotate({
    description: "The scope type for the Azure connector",
  }),
  ScopeValues: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description: "The list of scope values for the Azure connector",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(100), Schema.isUnique()),
  ),
}).annotate({
  description: "The scope configuration for an Azure connector",
  identifier: "AzureScopeConfiguration",
});

const AzureProviderConfiguration = Schema.Struct({
  AWSConfigConnectorArn: Schema.String.annotate({
    description:
      "The ARN of the AWS Config connector used for the Azure integration",
  }),
  ScopeConfiguration: AzureScopeConfiguration,
  AzureRegions: Schema.Array(Schema.String)
    .annotate({
      description:
        "The list of Azure regions to include in the connector scope",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(100), Schema.isUnique()),
}).annotate({
  description:
    "The configuration settings required to establish an integration between AWS Security Hub and Azure",
  identifier: "AzureProviderConfiguration",
});

const Provider = Schema.Union(
  [
    Schema.Struct({ JiraCloud: JiraCloudProviderConfiguration }).annotate({
      description: "The third-party provider configuration for the connector",
    }),
    Schema.Struct({ ServiceNow: ServiceNowProviderConfiguration }).annotate({
      description: "The third-party provider configuration for the connector",
    }),
    Schema.Struct({ Azure: AzureProviderConfiguration }).annotate({
      description: "The third-party provider configuration for the connector",
    }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "Provider" });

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

const ISO8601DateString = Schema.String.annotate({
  description: "The timestamp formatted in ISO8601",
}).check(
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^(\\d\\d\\d\\d)-([0][1-9]|[1][0-2])-([0][1-9]|[1-2](\\d)|[3][0-1])[T](?:([0-1](\\d)|[2][0-3]):[0-5](\\d):[0-5](\\d)|23:59:60)(?:\\.(\\d)+)?([Z]|[+-](\\d\\d)(:?(\\d\\d))?)$",
    identifier: "ISO8601DateString",
  }),
);

const HealthIssue = Schema.Struct({
  Code: Schema.String.annotate({
    description: "The code identifying the type of health issue",
  }),
  Message: Schema.String.annotate({
    description: "The message describing the health issue",
  }),
}).annotate({
  description: "A health issue associated with the connector",
  identifier: "HealthIssue",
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

export type AWSConnectorV2Props = typeof AWSConnectorV2PropsSchema.Type;

export const AWSConnectorV2ResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "securityhub",
    resource: "connectorv2",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [
        ["Name"],
        ["KmsKeyArn"],
        ["Provider", "ServiceNow", "InstanceName"],
        ["Provider", "Azure", "AWSConfigConnectorArn"],
      ],
    },
    primaryIdentifier: ["/properties/ConnectorArn"],
  },
);

export const AWSConnectorV2PropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({
      description: "The name of the connector",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(64),
      resourcePattern_1,
    ),
    Description: Schema.optionalKey(
      Schema.String.annotate({
        description: "A description of the connector",
      }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
    ),
    KmsKeyArn: Schema.optionalKey(
      Schema.String.annotate({
        description: "The ARN of KMS key used for the connector",
      }).check(
        Schema.isMinCodePoints(20),
        Schema.isMaxCodePoints(2048),
        resourcePattern_1,
      ),
    ),
    Provider: Provider,
    Tags: Schema.optionalKey(Tags),
  }),
  AWSConnectorV2ResourceSchema,
);

export type AWSConnectorV2Outputs = typeof AWSConnectorV2OutputsSchema.Type;

export const AWSConnectorV2OutputsSchema = Schema.Struct({
  ConnectorArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the connector" }).check(
      resourcePattern_4,
    ),
  ),
  ConnectorId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the connector" }).check(
      resourcePattern_5,
    ),
  ),
  Message: Schema.optionalKey(
    Schema.String.annotate({
      description: "The message of the connector status change",
    }),
  ),
  ConnectorStatus: Schema.optionalKey(
    Schema.String.annotate({ description: "The status of the connector" }),
  ),
  LastUpdatedAt: Schema.optionalKey(ISO8601DateString),
  LastCheckedAt: Schema.optionalKey(ISO8601DateString),
  CreatedAt: Schema.optionalKey(ISO8601DateString),
  EnablementStatus: Schema.optionalKey(
    Schema.String.annotate({
      description: "The enablement status of the connector",
    }),
  ),
  EnablementStatusReason: Schema.optionalKey(
    Schema.String.annotate({
      description: "The reason for the enablement status of the connector",
    }),
  ),
  Issues: Schema.optionalKey(
    Schema.Array(HealthIssue).annotate({
      description: "The list of health issues associated with the connector",
    }),
  ),
});

export type AWSConnectorV2Request = typeof AWSConnectorV2RequestSchema.Type;

export const AWSConnectorV2RequestSchema = Schema.Struct({
  Name: Schema.String.annotate({
    description: "The name of the connector",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_1,
  ),
  Description: Schema.optionalKey(
    Schema.String.annotate({
      description: "A description of the connector",
    }).check(Schema.isMaxCodePoints(256), resourcePattern_1),
  ),
  KmsKeyArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of KMS key used for the connector",
    }).check(
      Schema.isMinCodePoints(20),
      Schema.isMaxCodePoints(2048),
      resourcePattern_1,
    ),
  ),
  Provider: Provider,
  Tags: Schema.optionalKey(Tags_1),
});

/**
 * The AWSConnectorV2ResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConnectorV2ResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securityhub"),
  resource: Schema.tag("connectorv2"),
});

/**
 * The AWSConnectorV2Resource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConnectorV2Resource<
  Props = AWSConnectorV2Props,
> extends ResourceDeclaration<
  typeof AWSConnectorV2ResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConnectorArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectorArn() {
    return this.readOutput(
      "ConnectorArn",
      Schema.requiredKey(AWSConnectorV2OutputsSchema.fields.ConnectorArn),
    );
  }
  /**
   * The ConnectorId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectorId() {
    return this.readOutput(
      "ConnectorId",
      Schema.requiredKey(AWSConnectorV2OutputsSchema.fields.ConnectorId),
    );
  }
  /**
   * The Message getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Message() {
    return this.readOutput(
      "Message",
      Schema.requiredKey(AWSConnectorV2OutputsSchema.fields.Message),
    );
  }
  /**
   * The ConnectorStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectorStatus() {
    return this.readOutput(
      "ConnectorStatus",
      Schema.requiredKey(AWSConnectorV2OutputsSchema.fields.ConnectorStatus),
    );
  }
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(AWSConnectorV2OutputsSchema.fields.LastUpdatedAt),
    );
  }
  /**
   * The LastCheckedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastCheckedAt() {
    return this.readOutput(
      "LastCheckedAt",
      Schema.requiredKey(AWSConnectorV2OutputsSchema.fields.LastCheckedAt),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSConnectorV2OutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The EnablementStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnablementStatus() {
    return this.readOutput(
      "EnablementStatus",
      Schema.requiredKey(AWSConnectorV2OutputsSchema.fields.EnablementStatus),
    );
  }
  /**
   * The EnablementStatusReason getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnablementStatusReason() {
    return this.readOutput(
      "EnablementStatusReason",
      Schema.requiredKey(
        AWSConnectorV2OutputsSchema.fields.EnablementStatusReason,
      ),
    );
  }
  /**
   * The Issues getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Issues() {
    return this.readOutput(
      "Issues",
      Schema.requiredKey(AWSConnectorV2OutputsSchema.fields.Issues),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConnectorV2OutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConnectorV2OutputsSchema.fields, name);
  }
}

/**
 * The createAWSConnectorV2Declaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConnectorV2Declaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConnectorV2ResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConnectorV2Resource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConnectorV2ResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConnectorV2Resource(fields);
}

/**
 * The AWSConnectorV2 function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConnectorV2 = Effect.fn("AWSConnectorV2")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConnectorV2Props;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSConnectorV2PropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConnectorV2ResourceTypeSchema,
    {
      propsSchema: AWSConnectorV2PropsSchema,
      requestSchema: AWSConnectorV2RequestSchema,
      outputsSchema: AWSConnectorV2OutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConnectorV2Resource = createAWSConnectorV2Declaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
