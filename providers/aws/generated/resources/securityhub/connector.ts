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
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]{1,128}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^(\\d\\d\\d\\d)-([0][1-9]|[1][0-2])-([0][1-9]|[1-2](\\d)|[3][0-1])[T](?:([0-1](\\d)|[2][0-3]):[0-5](\\d):[0-5](\\d)|23:59:60)(?:\\.(\\d)+)?([Z]|[+-](\\d\\d)(:?(\\d\\d))?)$",
    "u",
  ),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws\\S*:securityhub:[a-z0-9-]+:[0-9]{12}:connector\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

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
  description: "The configuration settings for an Azure CSPM provider",
  identifier: "AzureProviderConfiguration",
});

const Provider = Schema.Struct({ Azure: AzureProviderConfiguration }).annotate({
  description: "The CSPM provider configuration for the connector",
  identifier: "Provider",
});

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.Union([
    Schema.String.annotate({ description: "The value for the tag." }).check(
      Schema.isMaxCodePoints(256),
    ),
    ResourceOutputSchema(
      Schema.String.annotate({ description: "The value for the tag." }).check(
        Schema.isMaxCodePoints(256),
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tags",
});

const ConnectorStatus = Schema.String.annotate({
  description: "The status of the connector",
  identifier: "ConnectorStatus",
});

const ISO8601DateString = Schema.String.annotate({
  description: "The timestamp formatted in ISO8601",
}).check(
  resourcePattern_2.annotate({
    expected:
      "a string matching the RegExp ^(\\d\\d\\d\\d)-([0][1-9]|[1][0-2])-([0][1-9]|[1-2](\\d)|[3][0-1])[T](?:([0-1](\\d)|[2][0-3]):[0-5](\\d):[0-5](\\d)|23:59:60)(?:\\.(\\d)+)?([Z]|[+-](\\d\\d)(:?(\\d\\d))?)$",
    identifier: "ISO8601DateString",
  }),
);

const EnablementStatus = Schema.String.annotate({
  description: "The enablement status of the connector",
  identifier: "EnablementStatus",
});

const HealthIssueCode = Schema.String.annotate({
  description: "The code identifying the type of health issue",
  identifier: "HealthIssueCode",
});

const HealthIssue = Schema.Struct({
  Code: HealthIssueCode,
  Message: Schema.String.annotate({
    description: "The message describing the health issue",
  }),
}).annotate({
  description: "A health issue associated with the connector",
  identifier: "HealthIssue",
});

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_1),
  Schema.String.annotate({ description: "The value for the tag." }).check(
    Schema.isMaxCodePoints(256),
  ),
).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tags_1",
});

export type AWSConnectorProps = typeof AWSConnectorPropsSchema.Type;

export const AWSConnectorResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "securityhub",
  resource: "connector",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"], ["Provider", "Azure", "AWSConfigConnectorArn"]],
  },
  primaryIdentifier: ["/properties/ConnectorArn"],
});

export const AWSConnectorPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Name: Schema.String.annotate({ description: "The name of the connector" }),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "A description of the connector" }),
    ),
    Provider: Provider,
    Tags: Schema.optionalKey(Tags),
  }),
  AWSConnectorResourceSchema,
);

export type AWSConnectorOutputs = typeof AWSConnectorOutputsSchema.Type;

export const AWSConnectorOutputsSchema = Schema.Struct({
  ConnectorArn: Schema.optionalKey(
    Schema.String.annotate({ description: "The ARN of the connector" }).check(
      resourcePattern_3,
    ),
  ),
  ConnectorId: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the connector" }).check(
      resourcePattern_4,
    ),
  ),
  ConnectorStatus: Schema.optionalKey(ConnectorStatus),
  Message: Schema.optionalKey(
    Schema.String.annotate({
      description: "The message associated with the connector status change",
    }),
  ),
  LastCheckedAt: Schema.optionalKey(ISO8601DateString),
  CreatedAt: Schema.optionalKey(ISO8601DateString),
  LastUpdatedAt: Schema.optionalKey(ISO8601DateString),
  CreatedBy: Schema.optionalKey(
    Schema.String.annotate({
      description: "The principal that created the connector",
    }),
  ),
  EnablementStatus: Schema.optionalKey(EnablementStatus),
  Issues: Schema.optionalKey(
    Schema.Array(HealthIssue).annotate({
      description: "The list of health issues associated with the connector",
    }),
  ),
});

export type AWSConnectorRequest = typeof AWSConnectorRequestSchema.Type;

export const AWSConnectorRequestSchema = Schema.Struct({
  Name: Schema.String.annotate({ description: "The name of the connector" }),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "A description of the connector" }),
  ),
  Provider: Provider,
  Tags: Schema.optionalKey(Tags_1),
});

/**
 * The AWSConnectorResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSConnectorResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securityhub"),
  resource: Schema.tag("connector"),
});

/**
 * The AWSConnectorResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSConnectorResource<
  Props = AWSConnectorProps,
> extends ResourceDeclaration<
  typeof AWSConnectorResourceTypeSchema.Type,
  Props
> {
  /**
   * The ConnectorArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectorArn() {
    return this.readOutput(
      "ConnectorArn",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.ConnectorArn),
    );
  }
  /**
   * The ConnectorId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectorId() {
    return this.readOutput(
      "ConnectorId",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.ConnectorId),
    );
  }
  /**
   * The ConnectorStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get ConnectorStatus() {
    return this.readOutput(
      "ConnectorStatus",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.ConnectorStatus),
    );
  }
  /**
   * The Message getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Message() {
    return this.readOutput(
      "Message",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.Message),
    );
  }
  /**
   * The LastCheckedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastCheckedAt() {
    return this.readOutput(
      "LastCheckedAt",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.LastCheckedAt),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.LastUpdatedAt),
    );
  }
  /**
   * The CreatedBy getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedBy() {
    return this.readOutput(
      "CreatedBy",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.CreatedBy),
    );
  }
  /**
   * The EnablementStatus getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get EnablementStatus() {
    return this.readOutput(
      "EnablementStatus",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.EnablementStatus),
    );
  }
  /**
   * The Issues getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Issues() {
    return this.readOutput(
      "Issues",
      Schema.requiredKey(AWSConnectorOutputsSchema.fields.Issues),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSConnectorOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSConnectorOutputsSchema.fields, name);
  }
}

/**
 * The createAWSConnectorDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSConnectorDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSConnectorResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSConnectorResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSConnectorResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSConnectorResource(fields);
}

/**
 * The AWSConnector function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSConnector = Effect.fn("AWSConnector")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSConnectorProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSConnectorPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSConnectorResourceTypeSchema,
    {
      propsSchema: AWSConnectorPropsSchema,
      requestSchema: AWSConnectorRequestSchema,
      outputsSchema: AWSConnectorOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSConnectorResource = createAWSConnectorDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
