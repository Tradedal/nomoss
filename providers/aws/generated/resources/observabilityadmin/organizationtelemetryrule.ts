// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Registry patterns can contain control characters that Biome rejects in regex literals.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z_\\-:]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[0-9A-Za-z-]+$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws([a-z0-9\\-]+)?:([a-zA-Z0-9\\-]+):([a-z0-9\\-]+)?:([0-9]{12})?:(.+)$",
    "u",
  ),
);

const ResourceType = Schema.Literals([
  "AWS::EC2::VPC",
  "AWS::WAFv2::WebACL",
  "AWS::CloudTrail",
  "AWS::EKS::Cluster",
  "AWS::ElasticLoadBalancingV2::LoadBalancer",
  "AWS::EC2::Instance",
  "AWS::SecurityHub::Hub",
]).annotate({
  description: "Resource Type associated with the Organization Telemetry Rule",
  identifier: "ResourceType",
});

const TelemetryType = Schema.Literals(["Logs", "Metrics"]).annotate({
  description: "Telemetry Type associated with the Organization Telemetry Rule",
  identifier: "TelemetryType",
});

const TelemetrySourceType = Schema.Literals([
  "VPC_FLOW_LOGS",
  "ROUTE53_RESOLVER_QUERY_LOGS",
  "EKS_AUDIT_LOGS",
  "EKS_AUTHENTICATOR_LOGS",
  "EKS_CONTROLLER_MANAGER_LOGS",
  "EKS_SCHEDULER_LOGS",
  "EKS_API_LOGS",
]).annotate({
  description: "The telemetry source type that goes into the array.",
  identifier: "TelemetrySourceType",
});

const TelemetrySourceTypes = Schema.Array(TelemetrySourceType)
  .annotate({ description: "The telemetry source types for a telemetry rule." })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "TelemetrySourceTypes",
    }),
  );

const DestinationType = Schema.Literal("cloud-watch-logs").annotate({
  description: "Type of telemetry destination",
  identifier: "DestinationType",
});

const DestinationPattern = Schema.String.annotate({
  description: "Pattern for telemetry data destination",
  identifier: "DestinationPattern",
});

const RetentionInDays = Schema.Number.annotate({
  description:
    "Number of days to retain the telemetry data in the specified destination",
}).check(
  Schema.isInt().annotate({
    expected: "an integer",
    identifier: "RetentionInDays",
  }),
);

const VPCFlowLogParameters = Schema.Struct({
  LogFormat: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The fields to include in the flow log record. If you omit this parameter, the flow log is created using the default format.",
    }),
  ),
  TrafficType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of traffic captured for the flow log. Default is ALL",
    }),
  ),
  MaxAggregationInterval: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum interval of time, in seconds, during which a flow of packets is captured and aggregated into a flow log record. Default is 600s.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description: "Telemetry parameters for VPC Flow logs",
  identifier: "VPCFlowLogParameters",
});

const ResourceInputItems = Schema.Array(Schema.String)
  .annotate({
    description:
      "An operator that includes events that match the last few characters of the event record field specified as the value of Field.",
  })
  .check(Schema.isUnique());

const ResourceInputItems_1 = Schema.Array(Schema.String)
  .annotate({
    description:
      "An operator that includes events that match the exact value of the event record field specified as the value of Field.",
  })
  .check(Schema.isUnique());

const ResourceInputItems_2 = Schema.Array(Schema.String)
  .annotate({
    description:
      "An operator that excludes events that match the last few characters of the event record field specified as the value of Field.",
  })
  .check(Schema.isUnique());

const ResourceInputItems_3 = Schema.Array(Schema.String)
  .annotate({
    description:
      "An operator that excludes events that match the exact value of the event record field specified as the value of Field.",
  })
  .check(Schema.isUnique());

const ResourceInputItems_4 = Schema.Array(Schema.String)
  .annotate({
    description:
      "An operator that excludes events that match the first few characters of the event record field specified as the value of Field.",
  })
  .check(Schema.isUnique());

const ResourceInputItems_5 = Schema.Array(Schema.String)
  .annotate({
    description:
      "An operator that includes events that match the first few characters of the event record field specified as the value of Field.",
  })
  .check(Schema.isUnique());

const AdvancedFieldSelector = Schema.StructWithRest(
  Schema.Struct({
    Field: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A field in a CloudTrail event record on which to filter events to be logged",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
    ),
    EndsWith: Schema.optionalKey(ResourceInputItems),
    Equals: Schema.optionalKey(ResourceInputItems_1),
    NotEndsWith: Schema.optionalKey(ResourceInputItems_2),
    NotEquals: Schema.optionalKey(ResourceInputItems_3),
    NotStartsWith: Schema.optionalKey(ResourceInputItems_4),
    StartsWith: Schema.optionalKey(ResourceInputItems_5),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description: "A single selector statement in an advanced event selector.",
  identifier: "AdvancedFieldSelector",
});

const AdvancedEventSelector = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional descriptive name for the advanced event selector",
    }),
  ),
  FieldSelectors: Schema.Array(AdvancedFieldSelector)
    .annotate({
      description:
        "Contains all selector statements in an advanced event selector.",
    })
    .check(Schema.isUnique()),
}).annotate({
  description:
    "An advanced event selector that includes optional name and field selectors",
  identifier: "AdvancedEventSelector",
});

const CloudtrailParameters = Schema.Struct({
  AdvancedEventSelectors: Schema.Array(AdvancedEventSelector)
    .annotate({
      description:
        "Create fine-grained selectors for AWS CloudTrail management and data.",
    })
    .check(Schema.isUnique()),
}).annotate({
  description: "Telemetry parameters for Cloudtrail",
  identifier: "CloudtrailParameters",
});

const ResourceInputAlternatives = Schema.Literals(["plain", "json"]);

const ELBLoadBalancerLoggingParameters = Schema.StructWithRest(
  Schema.Struct({
    OutputFormat: Schema.optionalKey(ResourceInputAlternatives),
    FieldDelimiter: Schema.optionalKey(
      Schema.String.annotate({
        description: "A delimiter to delineate log fields",
      }),
    ),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description: "Telemetry parameters for ELB/NLB Load Balancer Logs",
  identifier: "ELBLoadBalancerLoggingParameters",
});

const SingleHeader = Schema.Struct({
  Name: Schema.String.annotate({ description: "The name of the header" }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
  ),
}).annotate({
  description: "Header for the field to match.",
  identifier: "SingleHeader",
});

const FieldToMatch = Schema.StructWithRest(
  Schema.Struct({
    SingleHeader: Schema.optionalKey(SingleHeader),
    UriPath: Schema.optionalKey(
      Schema.String.annotate({
        description: "This is the URI path to match this rule to.",
      }),
    ),
    QueryString: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The query string to find the resource to match this field to.",
      }),
    ),
    Method: Schema.optionalKey(
      Schema.String.annotate({
        description: "The method with which to match this rule.",
      }),
    ),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description: "The field that we want to match this rule to.",
  identifier: "FieldToMatch",
});

const RedactedFields = Schema.Array(FieldToMatch)
  .annotate({ description: "Fields not to be included in the logs." })
  .check(
    Schema.isMaxLength(100),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "RedactedFields",
    }),
  );

const FilterBehavior = Schema.Literals(["KEEP", "DROP"]).annotate({
  description: "The behavior required of the filter.",
  identifier: "FilterBehavior",
});

const FilterRequirement = Schema.Literals(["MEETS_ALL", "MEETS_ANY"]).annotate({
  description: "The requirement portion of the filter.",
  identifier: "FilterRequirement",
});

const Action = Schema.Literals([
  "ALLOW",
  "BLOCK",
  "COUNT",
  "CAPTCHA",
  "CHALLENGE",
  "EXCLUDED_AS_COUNT",
]).annotate({
  description: "The enumerated action to take.",
  identifier: "Action",
});

const ActionCondition = Schema.StructWithRest(
  Schema.Struct({ Action: Schema.optionalKey(Action) }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description: "The condition of the action desired in the filter.",
  identifier: "ActionCondition",
});

const LabelNameCondition = Schema.StructWithRest(
  Schema.Struct({
    LabelName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The label name of the condition.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1024),
        resourcePattern_1,
      ),
    ),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description: "The label name of the condition.",
  identifier: "LabelNameCondition",
});

const Condition = Schema.StructWithRest(
  Schema.Struct({
    ActionCondition: Schema.optionalKey(ActionCondition),
    LabelNameCondition: Schema.optionalKey(LabelNameCondition),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description: "A condition for a filter.",
  identifier: "Condition",
});

const Conditions = Schema.Array(Condition)
  .annotate({ description: "A list of conditions for a filter." })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Conditions",
    }),
  );

const Filter = Schema.StructWithRest(
  Schema.Struct({
    Behavior: Schema.optionalKey(FilterBehavior),
    Requirement: Schema.optionalKey(FilterRequirement),
    Conditions: Schema.optionalKey(Conditions),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({ description: "A filter to be applied", identifier: "Filter" });

const Filters = Schema.Array(Filter)
  .annotate({ description: "A list of filters to be applied." })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Filters",
    }),
  );

const LoggingFilter = Schema.StructWithRest(
  Schema.Struct({
    Filters: Schema.optionalKey(Filters),
    DefaultBehavior: Schema.optionalKey(FilterBehavior),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description:
    "Default handling for logs that don't match any of the specified filtering conditions.",
  identifier: "LoggingFilter",
});

const WAFLogType = Schema.Literal("WAF_LOGS").annotate({
  description: "The type of logs to generate for WAF.",
  identifier: "WAFLogType",
});

const WAFLoggingParameters = Schema.StructWithRest(
  Schema.Struct({
    RedactedFields: Schema.optionalKey(RedactedFields),
    LoggingFilter: Schema.optionalKey(LoggingFilter),
    LogType: Schema.optionalKey(WAFLogType),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description: "Telemetry parameters for WAF v2 Web ACL",
  identifier: "WAFLoggingParameters",
});

const ResourceInputProperties = Schema.Struct({
  LogTypes: Schema.optionalKey(
    Schema.Array(Schema.Literal("SECURITY_FINDING_LOGS"))
      .annotate({ description: "Types of logs to deliver" })
      .check(Schema.isMinLength(1), Schema.isUnique()),
  ),
}).annotate({ description: "Parameters for log delivery configuration" });

const TelemetryDestinationConfiguration = Schema.Struct({
  DestinationType: Schema.optionalKey(DestinationType),
  DestinationPattern: Schema.optionalKey(DestinationPattern),
  RetentionInDays: Schema.optionalKey(RetentionInDays),
  VPCFlowLogParameters: Schema.optionalKey(VPCFlowLogParameters),
  CloudtrailParameters: Schema.optionalKey(CloudtrailParameters),
  ELBLoadBalancerLoggingParameters: Schema.optionalKey(
    ELBLoadBalancerLoggingParameters,
  ),
  WAFLoggingParameters: Schema.optionalKey(WAFLoggingParameters),
  LogDeliveryParameters: Schema.optionalKey(ResourceInputProperties),
}).annotate({
  description: "The destination configuration for telemetry data",
  identifier: "TelemetryDestinationConfiguration",
});

const Scope = Schema.String.annotate({
  description: "Selection Criteria on scope level for rule application",
  identifier: "Scope",
});

const SelectionCriteria = Schema.String.annotate({
  description: "Selection Criteria on resource level for rule application",
  identifier: "SelectionCriteria",
});

const AllowFieldUpdates = Schema.Boolean.annotate({
  description:
    "When true, configuration drift in managed telemetry resources will be detected and remediated for resource-level fields.",
  identifier: "AllowFieldUpdates",
});

const ResourceInputItems_6 = Schema.Array(Schema.String)
  .annotate({
    description: "List of AWS region codes where the rule should be replicated",
  })
  .check(Schema.isUnique());

const TelemetryRule = Schema.Struct({
  ResourceType: ResourceType,
  TelemetryType: TelemetryType,
  TelemetrySourceTypes: Schema.optionalKey(TelemetrySourceTypes),
  DestinationConfiguration: Schema.optionalKey(
    TelemetryDestinationConfiguration,
  ),
  Scope: Schema.optionalKey(Scope),
  SelectionCriteria: Schema.optionalKey(SelectionCriteria),
  AllowFieldUpdates: Schema.optionalKey(AllowFieldUpdates),
  Regions: Schema.optionalKey(ResourceInputItems_6),
  AllRegions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "When true, the rule is replicated to all supported regions",
    }),
  ),
}).annotate({ description: "The telemetry rule", identifier: "TelemetryRule" });

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 128 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(128)),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
}).annotate({
  description: "A key-value pair to associate with a resource",
  identifier: "Tag",
});

const ResourceInputItems_7 = Schema.Array(Tag)
  .annotate({
    description: "An array of key-value pairs to apply to this resource",
  })
  .check(Schema.isUnique());

const RegionStatus = Schema.Struct({
  Region: Schema.optionalKey(
    Schema.String.annotate({ description: "The AWS region code" }),
  ),
  Status: Schema.optionalKey(
    Schema.String.annotate({
      description: "The replication status of the rule in this region",
    }),
  ),
  RuleArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ARN of the rule in this region",
    }),
  ),
}).annotate({
  description: "Status of a telemetry rule in a specific region",
  identifier: "RegionStatus",
});

const AdvancedFieldSelector_1 = Schema.StructWithRest(
  Schema.Struct({
    Field: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A field in a CloudTrail event record on which to filter events to be logged",
      }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
    ),
    EndsWith: Schema.optionalKey(ResourceInputItems),
    Equals: Schema.optionalKey(ResourceInputItems_1),
    NotEndsWith: Schema.optionalKey(ResourceInputItems_2),
    NotEquals: Schema.optionalKey(ResourceInputItems_3),
    NotStartsWith: Schema.optionalKey(ResourceInputItems_4),
    StartsWith: Schema.optionalKey(ResourceInputItems_5),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A single selector statement in an advanced event selector.",
  identifier: "AdvancedFieldSelector_1",
});

const AdvancedEventSelector_1 = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An optional descriptive name for the advanced event selector",
    }),
  ),
  FieldSelectors: Schema.Array(AdvancedFieldSelector_1)
    .annotate({
      description:
        "Contains all selector statements in an advanced event selector.",
    })
    .check(Schema.isUnique()),
}).annotate({
  description:
    "An advanced event selector that includes optional name and field selectors",
  identifier: "AdvancedEventSelector_1",
});

const CloudtrailParameters_1 = Schema.Struct({
  AdvancedEventSelectors: Schema.Array(AdvancedEventSelector_1)
    .annotate({
      description:
        "Create fine-grained selectors for AWS CloudTrail management and data.",
    })
    .check(Schema.isUnique()),
}).annotate({
  description: "Telemetry parameters for Cloudtrail",
  identifier: "CloudtrailParameters_1",
});

const ELBLoadBalancerLoggingParameters_1 = Schema.StructWithRest(
  Schema.Struct({
    OutputFormat: Schema.optionalKey(ResourceInputAlternatives),
    FieldDelimiter: Schema.optionalKey(
      Schema.String.annotate({
        description: "A delimiter to delineate log fields",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Telemetry parameters for ELB/NLB Load Balancer Logs",
  identifier: "ELBLoadBalancerLoggingParameters_1",
});

const FieldToMatch_1 = Schema.StructWithRest(
  Schema.Struct({
    SingleHeader: Schema.optionalKey(SingleHeader),
    UriPath: Schema.optionalKey(
      Schema.String.annotate({
        description: "This is the URI path to match this rule to.",
      }),
    ),
    QueryString: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The query string to find the resource to match this field to.",
      }),
    ),
    Method: Schema.optionalKey(
      Schema.String.annotate({
        description: "The method with which to match this rule.",
      }),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "The field that we want to match this rule to.",
  identifier: "FieldToMatch_1",
});

const RedactedFields_1 = Schema.Array(FieldToMatch_1)
  .annotate({ description: "Fields not to be included in the logs." })
  .check(
    Schema.isMaxLength(100),
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "RedactedFields_1",
    }),
  );

const ActionCondition_1 = Schema.StructWithRest(
  Schema.Struct({ Action: Schema.optionalKey(Action) }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "The condition of the action desired in the filter.",
  identifier: "ActionCondition_1",
});

const LabelNameCondition_1 = Schema.StructWithRest(
  Schema.Struct({
    LabelName: Schema.optionalKey(
      Schema.String.annotate({
        description: "The label name of the condition.",
      }).check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(1024),
        resourcePattern_1,
      ),
    ),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "The label name of the condition.",
  identifier: "LabelNameCondition_1",
});

const Condition_1 = Schema.StructWithRest(
  Schema.Struct({
    ActionCondition: Schema.optionalKey(ActionCondition_1),
    LabelNameCondition: Schema.optionalKey(LabelNameCondition_1),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "A condition for a filter.",
  identifier: "Condition_1",
});

const Conditions_1 = Schema.Array(Condition_1)
  .annotate({ description: "A list of conditions for a filter." })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Conditions_1",
    }),
  );

const Filter_1 = Schema.StructWithRest(
  Schema.Struct({
    Behavior: Schema.optionalKey(FilterBehavior),
    Requirement: Schema.optionalKey(FilterRequirement),
    Conditions: Schema.optionalKey(Conditions_1),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({ description: "A filter to be applied", identifier: "Filter_1" });

const Filters_1 = Schema.Array(Filter_1)
  .annotate({ description: "A list of filters to be applied." })
  .check(
    Schema.isUnique().annotate({
      expected: "an array with unique items",
      identifier: "Filters_1",
    }),
  );

const LoggingFilter_1 = Schema.StructWithRest(
  Schema.Struct({
    Filters: Schema.optionalKey(Filters_1),
    DefaultBehavior: Schema.optionalKey(FilterBehavior),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Default handling for logs that don't match any of the specified filtering conditions.",
  identifier: "LoggingFilter_1",
});

const WAFLoggingParameters_1 = Schema.StructWithRest(
  Schema.Struct({
    RedactedFields: Schema.optionalKey(RedactedFields_1),
    LoggingFilter: Schema.optionalKey(LoggingFilter_1),
    LogType: Schema.optionalKey(WAFLogType),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description: "Telemetry parameters for WAF v2 Web ACL",
  identifier: "WAFLoggingParameters_1",
});

const TelemetryDestinationConfiguration_1 = Schema.Struct({
  DestinationType: Schema.optionalKey(DestinationType),
  DestinationPattern: Schema.optionalKey(DestinationPattern),
  RetentionInDays: Schema.optionalKey(RetentionInDays),
  VPCFlowLogParameters: Schema.optionalKey(VPCFlowLogParameters),
  CloudtrailParameters: Schema.optionalKey(CloudtrailParameters_1),
  ELBLoadBalancerLoggingParameters: Schema.optionalKey(
    ELBLoadBalancerLoggingParameters_1,
  ),
  WAFLoggingParameters: Schema.optionalKey(WAFLoggingParameters_1),
  LogDeliveryParameters: Schema.optionalKey(ResourceInputProperties),
}).annotate({
  description: "The destination configuration for telemetry data",
  identifier: "TelemetryDestinationConfiguration_1",
});

const TelemetryRule_1 = Schema.Struct({
  ResourceType: ResourceType,
  TelemetryType: TelemetryType,
  TelemetrySourceTypes: Schema.optionalKey(TelemetrySourceTypes),
  DestinationConfiguration: Schema.optionalKey(
    TelemetryDestinationConfiguration_1,
  ),
  Scope: Schema.optionalKey(Scope),
  SelectionCriteria: Schema.optionalKey(SelectionCriteria),
  AllowFieldUpdates: Schema.optionalKey(AllowFieldUpdates),
  Regions: Schema.optionalKey(ResourceInputItems_6),
  AllRegions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "When true, the rule is replicated to all supported regions",
    }),
  ),
}).annotate({
  description: "The telemetry rule",
  identifier: "TelemetryRule_1",
});

export type AWSOrganizationTelemetryRuleProps =
  typeof AWSOrganizationTelemetryRulePropsSchema.Type;

export const AWSOrganizationTelemetryRuleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "observabilityadmin",
    resource: "organizationtelemetryrule",
    operation: "create",
    stateSecretOutputKeys: [],
    replacement: {
      order: "createBeforeDestroy",
      properties: [["RuleName"], ["Rule", "AllRegions"]],
    },
    primaryIdentifier: ["/properties/RuleArn"],
  });

export const AWSOrganizationTelemetryRulePropsSchema = annotateResourceSchema(
  Schema.Struct({
    RuleName: Schema.String.annotate({
      description: "The name of the organization telemetry rule",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(100),
      resourcePattern_2,
    ),
    Rule: TelemetryRule,
    Tags: Schema.optionalKey(ResourceInputItems_7),
  }),
  AWSOrganizationTelemetryRuleResourceSchema,
);

export type AWSOrganizationTelemetryRuleOutputs =
  typeof AWSOrganizationTelemetryRuleOutputsSchema.Type;

export const AWSOrganizationTelemetryRuleOutputsSchema = Schema.Struct({
  RuleArn: Schema.optionalKey(
    Schema.String.annotate({
      description: "The arn of the organization telemetry rule",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(1011),
      resourcePattern_3,
    ),
  ),
  RegionStatuses: Schema.optionalKey(
    Schema.Array(RegionStatus).annotate({
      description: "Per-region replication status of the rule",
    }),
  ),
});

export type AWSOrganizationTelemetryRuleRequest =
  typeof AWSOrganizationTelemetryRuleRequestSchema.Type;

export const AWSOrganizationTelemetryRuleRequestSchema = Schema.Struct({
  RuleName: Schema.String.annotate({
    description: "The name of the organization telemetry rule",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(100),
    resourcePattern_2,
  ),
  Rule: TelemetryRule_1,
  Tags: Schema.optionalKey(ResourceInputItems_7),
});

/**
 * The AWSOrganizationTelemetryRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSOrganizationTelemetryRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("observabilityadmin"),
  resource: Schema.tag("organizationtelemetryrule"),
});

/**
 * The AWSOrganizationTelemetryRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSOrganizationTelemetryRuleResource<
  Props = AWSOrganizationTelemetryRuleProps,
> extends ResourceDeclaration<
  typeof AWSOrganizationTelemetryRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The RuleArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RuleArn() {
    return this.readOutput(
      "RuleArn",
      Schema.requiredKey(
        AWSOrganizationTelemetryRuleOutputsSchema.fields.RuleArn,
      ),
    );
  }
  /**
   * The RegionStatuses getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RegionStatuses() {
    return this.readOutput(
      "RegionStatuses",
      Schema.requiredKey(
        AWSOrganizationTelemetryRuleOutputsSchema.fields.RegionStatuses,
      ),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<
    Name extends keyof typeof AWSOrganizationTelemetryRuleOutputsSchema.fields,
  >(name: Name) {
    return this.outputReference(
      AWSOrganizationTelemetryRuleOutputsSchema.fields,
      name,
    );
  }
}

/**
 * The createAWSOrganizationTelemetryRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSOrganizationTelemetryRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<
        typeof AWSOrganizationTelemetryRuleResourceTypeSchema.Type
      >,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSOrganizationTelemetryRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSOrganizationTelemetryRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSOrganizationTelemetryRuleResource(fields);
}

/**
 * The AWSOrganizationTelemetryRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSOrganizationTelemetryRule = Effect.fn(
  "AWSOrganizationTelemetryRule",
)(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSOrganizationTelemetryRuleProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(
    AWSOrganizationTelemetryRulePropsSchema,
  )(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSOrganizationTelemetryRuleResourceTypeSchema,
    {
      propsSchema: AWSOrganizationTelemetryRulePropsSchema,
      requestSchema: AWSOrganizationTelemetryRuleRequestSchema,
      outputsSchema: AWSOrganizationTelemetryRuleOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSOrganizationTelemetryRuleResource =
    createAWSOrganizationTelemetryRuleDeclaration(
      entity,
      props,
      declaration.outputs,
    );
  return resource;
});
