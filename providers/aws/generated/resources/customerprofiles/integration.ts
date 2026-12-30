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

const resourcePattern_1 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".+", "u"));

const resourcePattern_3 = Schema.isPattern(new globalThis.RegExp("\\S+", "u"));

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("[\\w/!@#+=.-]+", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("[a-zA-Z0-9][\\w!@#.-]+", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("[\\w!@#\\-.?,\\s]*", "u"),
);

const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp("arn:aws:kms:.*:[0-9]+:.*", "u"),
);

const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z_][a-zA-Z_0-9-]*$", "u"),
);

const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const MarketoConnectorOperator = Schema.Literals([
  "PROJECTION",
  "LESS_THAN",
  "GREATER_THAN",
  "BETWEEN",
  "ADDITION",
  "MULTIPLICATION",
  "DIVISION",
  "SUBTRACTION",
  "MASK_ALL",
  "MASK_FIRST_N",
  "MASK_LAST_N",
  "VALIDATE_NON_NULL",
  "VALIDATE_NON_ZERO",
  "VALIDATE_NON_NEGATIVE",
  "VALIDATE_NUMERIC",
  "NO_OP",
]).annotate({ identifier: "MarketoConnectorOperator" });

const S3ConnectorOperator = Schema.Literals([
  "PROJECTION",
  "LESS_THAN",
  "GREATER_THAN",
  "BETWEEN",
  "LESS_THAN_OR_EQUAL_TO",
  "GREATER_THAN_OR_EQUAL_TO",
  "EQUAL_TO",
  "NOT_EQUAL_TO",
  "ADDITION",
  "MULTIPLICATION",
  "DIVISION",
  "SUBTRACTION",
  "MASK_ALL",
  "MASK_FIRST_N",
  "MASK_LAST_N",
  "VALIDATE_NON_NULL",
  "VALIDATE_NON_ZERO",
  "VALIDATE_NON_NEGATIVE",
  "VALIDATE_NUMERIC",
  "NO_OP",
]).annotate({ identifier: "S3ConnectorOperator" });

const SalesforceConnectorOperator = Schema.Literals([
  "PROJECTION",
  "LESS_THAN",
  "GREATER_THAN",
  "CONTAINS",
  "BETWEEN",
  "LESS_THAN_OR_EQUAL_TO",
  "GREATER_THAN_OR_EQUAL_TO",
  "EQUAL_TO",
  "NOT_EQUAL_TO",
  "ADDITION",
  "MULTIPLICATION",
  "DIVISION",
  "SUBTRACTION",
  "MASK_ALL",
  "MASK_FIRST_N",
  "MASK_LAST_N",
  "VALIDATE_NON_NULL",
  "VALIDATE_NON_ZERO",
  "VALIDATE_NON_NEGATIVE",
  "VALIDATE_NUMERIC",
  "NO_OP",
]).annotate({ identifier: "SalesforceConnectorOperator" });

const ServiceNowConnectorOperator = Schema.Literals([
  "PROJECTION",
  "LESS_THAN",
  "GREATER_THAN",
  "CONTAINS",
  "BETWEEN",
  "LESS_THAN_OR_EQUAL_TO",
  "GREATER_THAN_OR_EQUAL_TO",
  "EQUAL_TO",
  "NOT_EQUAL_TO",
  "ADDITION",
  "MULTIPLICATION",
  "DIVISION",
  "SUBTRACTION",
  "MASK_ALL",
  "MASK_FIRST_N",
  "MASK_LAST_N",
  "VALIDATE_NON_NULL",
  "VALIDATE_NON_ZERO",
  "VALIDATE_NON_NEGATIVE",
  "VALIDATE_NUMERIC",
  "NO_OP",
]).annotate({ identifier: "ServiceNowConnectorOperator" });

const ZendeskConnectorOperator = Schema.Literals([
  "PROJECTION",
  "GREATER_THAN",
  "ADDITION",
  "MULTIPLICATION",
  "DIVISION",
  "SUBTRACTION",
  "MASK_ALL",
  "MASK_FIRST_N",
  "MASK_LAST_N",
  "VALIDATE_NON_NULL",
  "VALIDATE_NON_ZERO",
  "VALIDATE_NON_NEGATIVE",
  "VALIDATE_NUMERIC",
  "NO_OP",
]).annotate({ identifier: "ZendeskConnectorOperator" });

const ConnectorOperator = Schema.Struct({
  Marketo: Schema.optionalKey(MarketoConnectorOperator),
  S3: Schema.optionalKey(S3ConnectorOperator),
  Salesforce: Schema.optionalKey(SalesforceConnectorOperator),
  ServiceNow: Schema.optionalKey(ServiceNowConnectorOperator),
  Zendesk: Schema.optionalKey(ZendeskConnectorOperator),
}).annotate({ identifier: "ConnectorOperator" });

const DestinationField = Schema.String.check(
  Schema.isMaxCodePoints(256),
  resourcePattern_1.annotate({
    expected: "a string matching the RegExp .*",
    identifier: "DestinationField",
  }),
);

const TaskType = Schema.Literals([
  "Arithmetic",
  "Filter",
  "Map",
  "Mask",
  "Merge",
  "Truncate",
  "Validate",
]).annotate({ identifier: "TaskType" });

const OperatorPropertiesKeys = Schema.Literals([
  "VALUE",
  "VALUES",
  "DATA_TYPE",
  "UPPER_BOUND",
  "LOWER_BOUND",
  "SOURCE_DATA_TYPE",
  "DESTINATION_DATA_TYPE",
  "VALIDATION_ACTION",
  "MASK_VALUE",
  "MASK_LENGTH",
  "TRUNCATE_LENGTH",
  "MATH_OPERATION_FIELDS_ORDER",
  "CONCAT_FORMAT",
  "SUBFIELD_CATEGORY_MAP",
]).annotate({ identifier: "OperatorPropertiesKeys" });

const TaskPropertiesMap = Schema.Struct({
  OperatorPropertyKey: OperatorPropertiesKeys,
  Property: Schema.String.check(
    Schema.isMaxCodePoints(2048),
    resourcePattern_2,
  ),
}).annotate({ identifier: "TaskPropertiesMap" });

const Task = Schema.Struct({
  ConnectorOperator: Schema.optionalKey(ConnectorOperator),
  SourceFields: Schema.Array(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_1),
  ),
  DestinationField: Schema.optionalKey(DestinationField),
  TaskType: TaskType,
  TaskProperties: Schema.optionalKey(Schema.Array(TaskPropertiesMap)),
}).annotate({ identifier: "Task" });

const TriggerType = Schema.Literals([
  "Scheduled",
  "Event",
  "OnDemand",
]).annotate({ identifier: "TriggerType" });

const Date = Schema.Number.check(
  Schema.isFinite().annotate({
    expected: "a finite number",
    identifier: "Date",
  }),
);

const ScheduledTriggerProperties = Schema.Struct({
  ScheduleExpression: Schema.String.check(
    Schema.isMaxCodePoints(256),
    resourcePattern_1,
  ),
  DataPullMode: Schema.optionalKey(
    Schema.Literals(["Incremental", "Complete"]),
  ),
  ScheduleStartTime: Schema.optionalKey(Date),
  ScheduleEndTime: Schema.optionalKey(Date),
  Timezone: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_1),
  ),
  ScheduleOffset: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(36000),
    ),
  ),
  FirstExecutionFrom: Schema.optionalKey(Date),
}).annotate({ identifier: "ScheduledTriggerProperties" });

const TriggerProperties = Schema.Struct({
  Scheduled: Schema.optionalKey(ScheduledTriggerProperties),
}).annotate({ identifier: "TriggerProperties" });

const TriggerConfig = Schema.Struct({
  TriggerType: TriggerType,
  TriggerProperties: Schema.optionalKey(TriggerProperties),
}).annotate({ identifier: "TriggerConfig" });

const ConnectorType = Schema.Literals([
  "Salesforce",
  "Marketo",
  "ServiceNow",
  "Zendesk",
  "S3",
]).annotate({ identifier: "ConnectorType" });

const IncrementalPullConfig = Schema.Struct({
  DatetimeTypeFieldName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256)),
  ),
}).annotate({ identifier: "IncrementalPullConfig" });

const Object = Schema.String.check(
  Schema.isMaxCodePoints(512),
  resourcePattern_3.annotate({
    expected: "a string matching the RegExp \\S+",
    identifier: "Object",
  }),
);

const MarketoSourceProperties = Schema.Struct({ Object: Object }).annotate({
  identifier: "MarketoSourceProperties",
});

const S3SourceProperties = Schema.Struct({
  BucketName: Schema.String.check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
    resourcePattern_3,
  ),
  BucketPrefix: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(512), resourcePattern_1),
  ),
}).annotate({ identifier: "S3SourceProperties" });

const SalesforceSourceProperties = Schema.Struct({
  Object: Object,
  EnableDynamicFieldUpdate: Schema.optionalKey(Schema.Boolean),
  IncludeDeletedRecords: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "SalesforceSourceProperties" });

const ServiceNowSourceProperties = Schema.Struct({ Object: Object }).annotate({
  identifier: "ServiceNowSourceProperties",
});

const ZendeskSourceProperties = Schema.Struct({ Object: Object }).annotate({
  identifier: "ZendeskSourceProperties",
});

const SourceConnectorProperties = Schema.Struct({
  Marketo: Schema.optionalKey(MarketoSourceProperties),
  S3: Schema.optionalKey(S3SourceProperties),
  Salesforce: Schema.optionalKey(SalesforceSourceProperties),
  ServiceNow: Schema.optionalKey(ServiceNowSourceProperties),
  Zendesk: Schema.optionalKey(ZendeskSourceProperties),
}).annotate({ identifier: "SourceConnectorProperties" });

const SourceFlowConfig = Schema.Struct({
  ConnectorType: ConnectorType,
  ConnectorProfileName: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_4),
  ),
  IncrementalPullConfig: Schema.optionalKey(IncrementalPullConfig),
  SourceConnectorProperties: SourceConnectorProperties,
}).annotate({ identifier: "SourceFlowConfig" });

const FlowDefinition = Schema.Struct({
  FlowName: Schema.String.check(Schema.isMaxCodePoints(256), resourcePattern_5),
  Description: Schema.optionalKey(
    Schema.String.check(Schema.isMaxCodePoints(2048), resourcePattern_6),
  ),
  KmsArn: Schema.String.check(
    Schema.isMinCodePoints(20),
    Schema.isMaxCodePoints(2048),
    resourcePattern_7,
  ),
  Tasks: Schema.Array(Task),
  TriggerConfig: TriggerConfig,
  SourceFlowConfig: SourceFlowConfig,
}).annotate({ identifier: "FlowDefinition" });

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_8,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ObjectTypeMapping = Schema.Struct({
  Key: Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  Value: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(255),
    resourcePattern_9,
  ),
}).annotate({ identifier: "ObjectTypeMapping" });

const ResourceInputProperties = Schema.Struct({
  DomainName: Schema.String.annotate({
    description: "The unique name of the domain.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_10,
  ),
  Uri: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URI of the S3 bucket or any other type of data source.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
  FlowDefinition: Schema.optionalKey(FlowDefinition),
  ObjectTypeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the ObjectType defined for the 3rd party data in Profile Service",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(255),
      resourcePattern_9,
    ),
  ),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description:
          "The tags (keys and values) associated with the integration",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
  ObjectTypeNames: Schema.optionalKey(
    Schema.Array(ObjectTypeMapping).annotate({
      description:
        "The mapping between 3rd party event types and ObjectType names",
    }),
  ),
  EventTriggerNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(64),
        resourcePattern_10,
      ),
    )
      .annotate({
        description:
          "A list of unique names for active event triggers associated with the integration.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(1)),
  ),
  Scope: Schema.optionalKey(
    Schema.Literals(["PROFILE", "DOMAIN"]).annotate({
      description: "Scope of the integration, such as 'PROFILE' or 'DOMAIN'",
    }),
  ),
});

export type AWSIntegrationProps = typeof AWSIntegrationPropsSchema.Type;

export const AWSIntegrationResourceSchema = ResourceSchemaAnnotationSchema.make(
  {
    provider: "aws",
    service: "customerprofiles",
    resource: "integration",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["DomainName"], ["Uri"]],
    },
    primaryIdentifier: ["/properties/DomainName", "/properties/Uri"],
  },
);

export const AWSIntegrationPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSIntegrationResourceSchema,
);

export type AWSIntegrationOutputs = typeof AWSIntegrationOutputsSchema.Type;

export const AWSIntegrationOutputsSchema = Schema.Struct({
  LastUpdatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time of this integration got last updated at",
    }),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.String.annotate({
      description: "The time of this integration got created",
    }),
  ),
  DomainName: Schema.String.annotate({
    description: "The unique name of the domain.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_10,
  ),
  Uri: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URI of the S3 bucket or any other type of data source.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
});

export type AWSIntegrationRequest = typeof AWSIntegrationRequestSchema.Type;

export const AWSIntegrationRequestSchema = ResourceInputProperties;

/**
 * The AWSIntegrationResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSIntegrationResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("customerprofiles"),
  resource: Schema.tag("integration"),
});

/**
 * The AWSIntegrationResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSIntegrationResource<
  Props = AWSIntegrationProps,
> extends ResourceDeclaration<
  typeof AWSIntegrationResourceTypeSchema.Type,
  Props
> {
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(AWSIntegrationOutputsSchema.fields.LastUpdatedAt),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSIntegrationOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      AWSIntegrationOutputsSchema.fields.DomainName,
    );
  }
  /**
   * The Uri getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Uri() {
    return this.readOutput(
      "Uri",
      Schema.requiredKey(AWSIntegrationOutputsSchema.fields.Uri),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSIntegrationOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSIntegrationOutputsSchema.fields, name);
  }
}

/**
 * The createAWSIntegrationDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSIntegrationDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSIntegrationResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSIntegrationResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSIntegrationResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSIntegrationResource(fields);
}

/**
 * The AWSIntegration function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSIntegration = Effect.fn("AWSIntegration")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSIntegrationProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSIntegrationPropsSchema)(
    input.props,
  );
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSIntegrationResourceTypeSchema,
    {
      propsSchema: AWSIntegrationPropsSchema,
      requestSchema: AWSIntegrationRequestSchema,
      outputsSchema: AWSIntegrationOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSIntegrationResource = createAWSIntegrationDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
