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
  new globalThis.RegExp(
    "^(\\d\\d\\d\\d)-([0][1-9]|[1][0-2])-([0][1-9]|[1-2](\\d)|[3][0-1])[T](?:([0-1](\\d)|[2][0-3]):[0-5](\\d):[0-5](\\d)|23:59:60)(?:\\.(\\d)+)?([Z]|[+-](\\d\\d)(:?(\\d\\d))?)$",
    "u",
  ),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(".*\\S.*", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]{1,128}$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws\\S*:securityhub:[a-z0-9-]+:[0-9]{12}:automation-rulev2\\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$",
    "u",
  ),
);

const ResourceInputAlternatives = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ description: "The status of the automation rule" });

const OcsfStringField = Schema.Literals([
  "activity_name",
  "cloud.account.name",
  "cloud.account.uid",
  "cloud.provider",
  "cloud.region",
  "compliance.assessments.category",
  "compliance.assessments.name",
  "compliance.control",
  "compliance.status",
  "compliance.standards",
  "finding_info.desc",
  "finding_info.src_url",
  "finding_info.title",
  "finding_info.types",
  "finding_info.uid",
  "finding_info.related_events.uid",
  "finding_info.related_events.product.uid",
  "finding_info.related_events.title",
  "metadata.product.feature.uid",
  "metadata.product.name",
  "metadata.product.uid",
  "metadata.product.vendor_name",
  "remediation.desc",
  "remediation.references",
  "resources.cloud_partition",
  "resources.name",
  "resources.region",
  "resources.type",
  "resources.uid",
  "vulnerabilities.fix_coverage",
  "class_name",
  "vendor_attributes.severity",
]).annotate({
  description: "The name of the field",
  identifier: "OcsfStringField",
});

const StringFilter = Schema.Struct({
  Value: Schema.String.annotate({
    description: "The string filter value",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(4096)),
  Comparison: Schema.Literals([
    "EQUALS",
    "PREFIX",
    "NOT_EQUALS",
    "PREFIX_NOT_EQUALS",
    "CONTAINS",
  ]).annotate({
    description:
      "The condition to apply to a string value when filtering findings",
  }),
}).annotate({
  description: "A string filter for filtering findings",
  identifier: "StringFilter",
});

const OcsfStringFilter = Schema.Struct({
  FieldName: OcsfStringField,
  Filter: StringFilter,
}).annotate({
  description:
    "Enables filtering of security findings based on string field values in OCSF",
  identifier: "OcsfStringFilter",
});

const DateRange = Schema.Struct({
  Unit: Schema.Literal("DAYS").annotate({
    description: "A date range unit for the date filter",
  }),
  Value: Schema.Number.annotate({
    description: "A date range value for the date filter",
  }).check(Schema.isFinite()),
}).annotate({
  description: "A date range for the date filter",
  identifier: "DateRange",
});

const ISO8601DateString = Schema.String.annotate({
  description: "The timestamp formatted in ISO8601",
}).check(
  resourcePattern_1.annotate({
    expected:
      "a string matching the RegExp ^(\\d\\d\\d\\d)-([0][1-9]|[1][0-2])-([0][1-9]|[1-2](\\d)|[3][0-1])[T](?:([0-1](\\d)|[2][0-3]):[0-5](\\d):[0-5](\\d)|23:59:60)(?:\\.(\\d)+)?([Z]|[+-](\\d\\d)(:?(\\d\\d))?)$",
    identifier: "ISO8601DateString",
  }),
);

const DateFilter = Schema.Struct({
  DateRange: Schema.optionalKey(DateRange),
  End: Schema.optionalKey(ISO8601DateString),
  Start: Schema.optionalKey(ISO8601DateString),
}).annotate({
  description: "A date filter for querying findings",
  identifier: "DateFilter",
});

const OcsfDateFilter = Schema.Struct({
  FieldName: Schema.Literals([
    "finding_info.created_time_dt",
    "finding_info.first_seen_time_dt",
    "finding_info.last_seen_time_dt",
    "finding_info.modified_time_dt",
  ]).annotate({ description: "The name of the field" }),
  Filter: DateFilter,
}).annotate({
  description:
    "Enables filtering of security findings based on date and timestamp fields in OCSF",
  identifier: "OcsfDateFilter",
});

const BooleanFilter = Schema.Struct({
  Value: Schema.Boolean.annotate({ description: "The value of the boolean" }),
}).annotate({
  description: "Boolean filter for querying findings",
  identifier: "BooleanFilter",
});

const OcsfBooleanFilter = Schema.Struct({
  FieldName: Schema.Literals([
    "compliance.assessments.meets_criteria",
    "vulnerabilities.is_exploit_available",
    "vulnerabilities.is_fix_available",
  ]).annotate({ description: "The name of the field" }),
  Filter: BooleanFilter,
}).annotate({
  description:
    "Enables filtering of security findings based on boolean field values in OCSF",
  identifier: "OcsfBooleanFilter",
});

const NumberFilter = Schema.Struct({
  Eq: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The equal-to condition to be applied to a single field when querying for findings",
    }).check(Schema.isFinite()),
  ),
  Gte: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The greater-than-equal condition to be applied to a single field when querying for findings",
    }).check(Schema.isFinite()),
  ),
  Lte: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The less-than-equal condition to be applied to a single field when querying for findings",
    }).check(Schema.isFinite()),
  ),
}).annotate({
  description: "A number filter for querying findings",
  identifier: "NumberFilter",
});

const OcsfNumberFilter = Schema.Struct({
  FieldName: Schema.Literals([
    "activity_id",
    "compliance.status_id",
    "confidence_score",
    "finding_info.related_events_count",
    "vendor_attributes.severity_id",
  ]).annotate({ description: "The name of the field" }),
  Filter: NumberFilter,
}).annotate({
  description:
    "Enables filtering of security findings based on numerical field values in OCSF",
  identifier: "OcsfNumberFilter",
});

const MapFilter = Schema.Struct({
  Comparison: Schema.Literals(["EQUALS", "NOT_EQUALS"]).annotate({
    description:
      "The condition to apply to the key value when filtering findings with a map filter",
  }),
  Key: Schema.String.annotate({
    description: "The key of the map filter",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(4096)),
  Value: Schema.String.annotate({
    description: "The value for the key in the map filter",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(4096)),
}).annotate({
  description: "A map filter for filtering findings",
  identifier: "MapFilter",
});

const OcsfMapFilter = Schema.Struct({
  FieldName: Schema.Literal("resources.tags").annotate({
    description: "The name of the field",
  }),
  Filter: MapFilter,
}).annotate({
  description:
    "Enables filtering of security findings based on map field values in OCSF",
  identifier: "OcsfMapFilter",
});

const AllowedOperators = Schema.Literals(["AND", "OR"]).annotate({
  description: "The logical operator used to combine multiple conditions",
  identifier: "AllowedOperators",
});

const CompositeFilter = Schema.Struct({
  StringFilters: Schema.optionalKey(
    Schema.Array(OcsfStringFilter)
      .annotate({
        description: "Enables filtering based on string field values",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(20), Schema.isUnique()),
  ),
  DateFilters: Schema.optionalKey(
    Schema.Array(OcsfDateFilter)
      .annotate({
        description: "Enables filtering based on date and timestamp fields",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(20), Schema.isUnique()),
  ),
  BooleanFilters: Schema.optionalKey(
    Schema.Array(OcsfBooleanFilter)
      .annotate({
        description: "Enables filtering based on boolean field values",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(20), Schema.isUnique()),
  ),
  NumberFilters: Schema.optionalKey(
    Schema.Array(OcsfNumberFilter)
      .annotate({
        description: "Enables filtering based on numerical field values",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(20), Schema.isUnique()),
  ),
  MapFilters: Schema.optionalKey(
    Schema.Array(OcsfMapFilter)
      .annotate({ description: "Enables filtering based on map field value" })
      .check(Schema.isMinLength(1), Schema.isMaxLength(20)),
  ),
  Operator: Schema.optionalKey(AllowedOperators),
}).annotate({
  description:
    "Enables the creation of filtering criteria for security findings",
  identifier: "CompositeFilter",
});

const OcsfFindingFilters = Schema.Struct({
  CompositeFilters: Schema.optionalKey(
    Schema.Array(CompositeFilter)
      .annotate({
        description:
          "Enables the creation of complex filtering conditions by combining filter",
      })
      .check(Schema.isUnique()),
  ),
  CompositeOperator: Schema.optionalKey(AllowedOperators),
}).annotate({
  description: "The filtering conditions that align with OCSF standards",
  identifier: "OcsfFindingFilters",
});

const Criteria = Schema.Struct({
  OcsfFindingCriteria: Schema.optionalKey(OcsfFindingFilters),
}).annotate({
  description:
    "Defines the parameters and conditions used to evaluate and filter security findings",
  identifier: "Criteria",
});

const AutomationRulesFindingFieldsUpdateV2 = Schema.Struct({
  SeverityId: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The severity level to be assigned to findings that match the automation rule criteria",
    }).check(Schema.isInt()),
  ),
  Comment: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Notes or contextual information for findings that are modified by the automation rule",
    }).check(resourcePattern_2),
  ),
  StatusId: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The status to be applied to findings that match automation rule criteria",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description:
    "The changes to be applied to fields in a security finding when an automation rule is triggered",
  identifier: "AutomationRulesFindingFieldsUpdateV2",
});

const ExternalIntegrationConfiguration = Schema.Struct({
  ConnectorArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the connector that establishes the integration",
    }).check(resourcePattern_2),
  ),
}).annotate({
  description:
    "The settings for integrating automation rule actions with external systems or service",
  identifier: "ExternalIntegrationConfiguration",
});

const AutomationRulesActionV2 = Schema.Struct({
  Type: Schema.Literals([
    "FINDING_FIELDS_UPDATE",
    "EXTERNAL_INTEGRATION",
  ]).annotate({
    description: "The category of action to be executed by the automation rule",
  }),
  FindingFieldsUpdate: Schema.optionalKey(AutomationRulesFindingFieldsUpdateV2),
  ExternalIntegrationConfiguration: Schema.optionalKey(
    ExternalIntegrationConfiguration,
  ),
}).annotate({
  description: "Allows you to configure automated responses",
  identifier: "AutomationRulesActionV2",
});

const ResourceInputItems = Schema.Array(AutomationRulesActionV2)
  .annotate({
    description:
      "A list of actions to be performed when the rule criteria is met",
  })
  .check(Schema.isMinLength(1), Schema.isMaxLength(1), Schema.isUnique());

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_3),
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
  Schema.String.check(resourcePattern_3),
  Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tags_1",
});

export type AWSAutomationRuleV2Props =
  typeof AWSAutomationRuleV2PropsSchema.Type;

export const AWSAutomationRuleV2ResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "securityhub",
    resource: "automationrulev2",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/RuleArn"],
  });

export const AWSAutomationRuleV2PropsSchema = annotateResourceSchema(
  Schema.Struct({
    RuleName: Schema.String.annotate({
      description: "The name of the automation rule",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
    RuleStatus: Schema.optionalKey(ResourceInputAlternatives),
    Description: Schema.String.annotate({
      description: "A description of the automation rule",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
      resourcePattern_2,
    ),
    RuleOrder: Schema.Number.annotate({
      description: "The value for the rule priority",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1000),
    ),
    Criteria: Criteria,
    Actions: ResourceInputItems,
    Tags: Schema.optionalKey(Tags),
  }),
  AWSAutomationRuleV2ResourceSchema,
);

export type AWSAutomationRuleV2Outputs =
  typeof AWSAutomationRuleV2OutputsSchema.Type;

export const AWSAutomationRuleV2OutputsSchema = Schema.Struct({
  RuleArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the automation rule",
    }).check(resourcePattern_4),
  ),
  RuleId: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the automation rule",
    }).check(resourcePattern_5),
  ),
  CreatedAt: Schema.optionalKey(ISO8601DateString),
  UpdatedAt: Schema.optionalKey(ISO8601DateString),
});

export type AWSAutomationRuleV2Request =
  typeof AWSAutomationRuleV2RequestSchema.Type;

export const AWSAutomationRuleV2RequestSchema = Schema.Struct({
  RuleName: Schema.String.annotate({
    description: "The name of the automation rule",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  RuleStatus: Schema.optionalKey(ResourceInputAlternatives),
  Description: Schema.String.annotate({
    description: "A description of the automation rule",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(256),
    resourcePattern_2,
  ),
  RuleOrder: Schema.Number.annotate({
    description: "The value for the rule priority",
  }).check(
    Schema.isFinite(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1000),
  ),
  Criteria: Criteria,
  Actions: ResourceInputItems,
  Tags: Schema.optionalKey(Tags_1),
});

/**
 * The AWSAutomationRuleV2ResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAutomationRuleV2ResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securityhub"),
  resource: Schema.tag("automationrulev2"),
});

/**
 * The AWSAutomationRuleV2Resource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAutomationRuleV2Resource<
  Props = AWSAutomationRuleV2Props,
> extends ResourceDeclaration<
  typeof AWSAutomationRuleV2ResourceTypeSchema.Type,
  Props
> {
  /**
   * The RuleArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RuleArn() {
    return this.readOutput(
      "RuleArn",
      Schema.requiredKey(AWSAutomationRuleV2OutputsSchema.fields.RuleArn),
    );
  }
  /**
   * The RuleId getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RuleId() {
    return this.readOutput(
      "RuleId",
      Schema.requiredKey(AWSAutomationRuleV2OutputsSchema.fields.RuleId),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSAutomationRuleV2OutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSAutomationRuleV2OutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAutomationRuleV2OutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAutomationRuleV2OutputsSchema.fields, name);
  }
}

/**
 * The createAWSAutomationRuleV2Declaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAutomationRuleV2Declaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAutomationRuleV2ResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAutomationRuleV2Resource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAutomationRuleV2ResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAutomationRuleV2Resource(fields);
}

/**
 * The AWSAutomationRuleV2 function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAutomationRuleV2 = Effect.fn("AWSAutomationRuleV2")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAutomationRuleV2Props;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAutomationRuleV2PropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAutomationRuleV2ResourceTypeSchema,
      {
        propsSchema: AWSAutomationRuleV2PropsSchema,
        requestSchema: AWSAutomationRuleV2RequestSchema,
        outputsSchema: AWSAutomationRuleV2OutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAutomationRuleV2Resource =
      createAWSAutomationRuleV2Declaration(entity, props, declaration.outputs);
    return resource;
  },
);
