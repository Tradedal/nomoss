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
  ResourceOutputSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^([^/]+)(\\/[^/]+){0,2}$", "u"),
);

const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp("^[-_+=.:/@\\w\\s]{1,128}$", "u"),
);

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws|aws-cn|aws-us-gov|aws-iso-?[a-z]{0,2}):[A-Za-z0-9]{1,63}:[a-z]+-([a-z]{1,10}-)?[a-z]+-[0-9]+:([0-9]{12})?:.+$",
    "u",
  ),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^(\\d\\d\\d\\d)-([0][1-9]|[1][0-2])-([0][1-9]|[1-2](\\d)|[3][0-1])[T](?:([0-1](\\d)|[2][0-3]):[0-5](\\d):[0-5](\\d)|23:59:60)(?:\\.(\\d)+)?([Z]|[+-](\\d\\d)(:?(\\d\\d))?)$",
    "u",
  ),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9]{1,128}$", "u"),
);

const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp("arn:aws\\S*:securityhub:\\S*", "u"),
);

const ResourceInputAlternatives = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({
  description:
    "Whether the rule is active after it is created. If this parameter is equal to ``ENABLED``, ASH applies the rule to findings and finding updates after the rule is created.",
});

const ResourceInputItems = Schema.Array(Schema.String.check(resourcePattern_1))
  .annotate({
    description: "The rule action updates the ``Types`` field of a finding.",
  })
  .check(Schema.isMaxLength(50), Schema.isUnique());

const Int100 = Schema.Number.annotate({
  description: "Integer from 0 to 100.",
}).check(
  Schema.isInt(),
  Schema.isGreaterThanOrEqualTo(0),
  Schema.isLessThanOrEqualTo(100).annotate({
    expected: "a value less than or equal to 100",
    identifier: "int100",
  }),
);

const SeverityUpdate = Schema.Struct({
  Product: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The native severity as defined by the AWS service or integrated partner product that generated the finding.",
    }).check(Schema.isFinite()),
  ),
  Label: Schema.optionalKey(
    Schema.Literals([
      "INFORMATIONAL",
      "LOW",
      "MEDIUM",
      "HIGH",
      "CRITICAL",
    ]).annotate({
      description:
        "The severity value of the finding. The allowed values are the following.\n  +  ``INFORMATIONAL`` - No issue was found.\n  +  ``LOW`` - The issue does not require action on its own.\n  +  ``MEDIUM`` - The issue must be addressed but not urgently.\n  +  ``HIGH`` - The issue must be addressed as a priority.\n  +  ``CRITICAL`` - The issue must be remediated immediately to avoid it escalating.",
    }),
  ),
  Normalized: Schema.optionalKey(Int100),
}).annotate({
  description: "Updates to the severity information for a finding.",
  identifier: "SeverityUpdate",
});

const Map = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.Union([
    Schema.String.annotate({
      description: "The value for the key in the map",
    }).check(Schema.isMaxCodePoints(1024)),
    ResourceOutputSchema(
      Schema.String.annotate({
        description: "The value for the key in the map",
      }).check(Schema.isMaxCodePoints(1024)),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
)
  .annotate({
    description:
      "An object of user-defined name and value string pair added to a finding.",
  })
  .check(
    Schema.isMinProperties(1),
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
      identifier: "map",
    }),
  );

const ResourceInputAlternatives_1 = Schema.Literals([
  "UNKNOWN",
  "TRUE_POSITIVE",
  "FALSE_POSITIVE",
  "BENIGN_POSITIVE",
]).annotate({
  description:
    "The rule action updates the ``VerificationState`` field of a finding.",
});

const Arn = Schema.String.annotate({
  description: "The Amazon Resource Name (ARN) of the automation rule.",
}).check(
  Schema.isMinCodePoints(12),
  Schema.isMaxCodePoints(2048),
  resourcePattern_3.annotate({
    expected:
      "a string matching the RegExp ^arn:(aws|aws-cn|aws-us-gov|aws-iso-?[a-z]{0,2}):[A-Za-z0-9]{1,63}:[a-z]+-([a-z]{1,10}-)?[a-z]+-[0-9]+:([0-9]{12})?:.+$",
    identifier: "arn",
  }),
);

const ArnOrId = Schema.Union([
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(512)),
  Arn,
]).annotate({
  description: "The Amazon Resource Name (ARN) or Id of the automation rule.",
  identifier: "arnOrId",
});

const RelatedFinding = Schema.Struct({ ProductArn: Arn, Id: ArnOrId }).annotate(
  {
    description:
      "Provides details about a list of findings that the current finding relates to.",
    identifier: "RelatedFinding",
  },
);

const ResourceInputItems_1 = Schema.Array(RelatedFinding)
  .annotate({
    description:
      "The rule action will update the ``RelatedFindings`` field of a finding.",
  })
  .check(Schema.isMinLength(1), Schema.isMaxLength(10));

const NoteUpdate = Schema.Struct({
  Text: Schema.String.annotate({ description: "The updated note text." }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(512),
  ),
  UpdatedBy: ArnOrId,
}).annotate({ description: "The updated note.", identifier: "NoteUpdate" });

const WorkflowUpdate = Schema.Struct({
  Status: Schema.Literals([
    "NEW",
    "NOTIFIED",
    "RESOLVED",
    "SUPPRESSED",
  ]).annotate({
    description:
      "The status of the investigation into the finding. The workflow status is specific to an individual finding. It does not affect the generation of new findings. For example, setting the workflow status to ``SUPPRESSED`` or ``RESOLVED`` does not prevent a new finding for the same issue.\n The allowed values are the following.\n  +  ``NEW`` - The initial state of a finding, before it is reviewed.\n Security Hub CSPM also resets ``WorkFlowStatus`` from ``NOTIFIED`` or ``RESOLVED`` to ``NEW`` in the following cases:\n  +  The record state changes from ``ARCHIVED`` to ``ACTIVE``.\n  +  The compliance status changes from ``PASSED`` to either ``WARNING``, ``FAILED``, or ``NOT_AVAILABLE``.\n\n  +  ``NOTIFIED`` - Indicates that you notified the resource owner about the security issue. Used when the initial reviewer is not the resource owner, and needs intervention from the resource owner.\n  +  ``RESOLVED`` - The finding was reviewed and remediated and is now considered resolved.\n  +  ``SUPPRESSED`` - Indicates that you reviewed the finding and don't believe that any action is needed. The finding is no longer updated.",
  }),
}).annotate({
  description:
    "Used to update information about the investigation into the finding.",
  identifier: "WorkflowUpdate",
});

const AutomationRulesFindingFieldsUpdate = Schema.StructWithRest(
  Schema.Struct({
    Types: Schema.optionalKey(ResourceInputItems),
    Severity: Schema.optionalKey(SeverityUpdate),
    Confidence: Schema.optionalKey(Int100),
    Criticality: Schema.optionalKey(Int100),
    UserDefinedFields: Schema.optionalKey(Map),
    VerificationState: Schema.optionalKey(ResourceInputAlternatives_1),
    RelatedFindings: Schema.optionalKey(ResourceInputItems_1),
    Note: Schema.optionalKey(NoteUpdate),
    Workflow: Schema.optionalKey(WorkflowUpdate),
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description:
    "Identifies the finding fields that the automation rule action updates when a finding matches the defined criteria.",
  identifier: "AutomationRulesFindingFieldsUpdate",
});

const AutomationRulesAction = Schema.StructWithRest(
  Schema.Struct({
    Type: Schema.Literal("FINDING_FIELDS_UPDATE").annotate({
      description:
        "Specifies the type of action that Security Hub CSPM takes when a finding matches the defined criteria of a rule.",
    }),
    FindingFieldsUpdate: AutomationRulesFindingFieldsUpdate,
  }),
  [Schema.Record(Schema.String, ResourceInputJsonSchema)],
).annotate({
  description:
    "One or more actions that ASHlong takes when a finding matches the defined criteria of a rule.",
  identifier: "AutomationRulesAction",
});

const StringFilterComparison = Schema.Literals([
  "EQUALS",
  "PREFIX",
  "NOT_EQUALS",
  "PREFIX_NOT_EQUALS",
  "CONTAINS",
  "NOT_CONTAINS",
]).annotate({
  description:
    "The condition to apply to a string value when filtering Security Hub findings.",
  identifier: "StringFilterComparison",
});

const StringFilter = Schema.Struct({
  Comparison: StringFilterComparison,
  Value: Schema.String.annotate({
    description:
      "The string filter value. Filter values are case sensitive. For example, the product name for control-based findings is ``Security Hub CSPM``. If you provide ``security hub`` as the filter value, there's no match.",
  }),
}).annotate({
  description: "A string filter for filtering ASHlong findings.",
  identifier: "StringFilter",
});

const DateRange = Schema.Struct({
  Unit: Schema.Literal("DAYS").annotate({
    description: "A date range unit for the date filter.",
  }),
  Value: Schema.Number.annotate({
    description: "A date range value for the date filter.",
  }).check(Schema.isFinite()),
}).annotate({
  description: "A date range for the date filter.",
  identifier: "DateRange",
});

const ISO8601DateString = Schema.String.annotate({
  description: "The date and time, in UTC and ISO 8601 format.",
}).check(
  resourcePattern_4.annotate({
    expected:
      "a string matching the RegExp ^(\\d\\d\\d\\d)-([0][1-9]|[1][0-2])-([0][1-9]|[1-2](\\d)|[3][0-1])[T](?:([0-1](\\d)|[2][0-3]):[0-5](\\d):[0-5](\\d)|23:59:60)(?:\\.(\\d)+)?([Z]|[+-](\\d\\d)(:?(\\d\\d))?)$",
    identifier: "ISO8601DateString",
  }),
);

const DateFilter = Schema.Union(
  [
    Schema.Struct({
      DateRange: DateRange,
      End: Schema.optionalKey(ISO8601DateString),
      Start: Schema.optionalKey(ISO8601DateString),
    }).annotate({ description: "A date filter for querying findings." }),
    Schema.Struct({
      Start: ISO8601DateString,
      End: ISO8601DateString,
      DateRange: Schema.optionalKey(DateRange),
    }).annotate({ description: "A date filter for querying findings." }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "DateFilter" });

const NumberFilter = Schema.Union(
  [
    Schema.Struct({
      Eq: Schema.Number.annotate({
        description:
          "The equal-to condition to be applied to a single field when querying for findings.",
      }).check(Schema.isFinite()),
      Gte: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "The greater-than-equal condition to be applied to a single field when querying for findings.",
        }).check(Schema.isFinite()),
      ),
      Lte: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            "The less-than-equal condition to be applied to a single field when querying for findings.",
        }).check(Schema.isFinite()),
      ),
    }).annotate({ description: "A number filter for querying findings." }),
    Schema.Union([
      Schema.Struct({
        Gte: Schema.Number.annotate({
          description:
            "The greater-than-equal condition to be applied to a single field when querying for findings.",
        }).check(Schema.isFinite()),
        Eq: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              "The equal-to condition to be applied to a single field when querying for findings.",
          }).check(Schema.isFinite()),
        ),
        Lte: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              "The less-than-equal condition to be applied to a single field when querying for findings.",
          }).check(Schema.isFinite()),
        ),
      }).annotate({ description: "A number filter for querying findings." }),
      Schema.Struct({
        Lte: Schema.Number.annotate({
          description:
            "The less-than-equal condition to be applied to a single field when querying for findings.",
        }).check(Schema.isFinite()),
        Eq: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              "The equal-to condition to be applied to a single field when querying for findings.",
          }).check(Schema.isFinite()),
        ),
        Gte: Schema.optionalKey(
          Schema.Number.annotate({
            description:
              "The greater-than-equal condition to be applied to a single field when querying for findings.",
          }).check(Schema.isFinite()),
        ),
      }).annotate({ description: "A number filter for querying findings." }),
    ]),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "NumberFilter" });

const MapFilter = Schema.Struct({
  Comparison: Schema.Literals([
    "EQUALS",
    "NOT_EQUALS",
    "CONTAINS",
    "NOT_CONTAINS",
  ]).annotate({
    description:
      "The condition to apply to the key value when filtering Security Hub CSPM findings with a map filter.\n To search for values that have the filter value, use one of the following comparison operators:\n  +  To search for values that include the filter value, use ``CONTAINS``. For example, for the ``ResourceTags`` field, the filter ``Department CONTAINS Security`` matches findings that include the value ``Security`` for the ``Department`` tag. In the same example, a finding with a value of ``Security team`` for the ``Department`` tag is a match.\n  +  To search for values that exactly match the filter value, use ``EQUALS``. For example, for the ``ResourceTags`` field, the filter ``Department EQUALS Security`` matches findings that have the value ``Security`` for the ``Department`` tag.\n\n ``CONTAINS`` and ``EQUALS`` filters on the same field are joined by ``OR``. A finding matches if it matches any one of those filters. For example, the filters ``Department CONTAINS Security OR Department CONTAINS Finance`` match a finding that includes either ``Security``, ``Finance``, or both values.\n To search for values that don't have the filter value, use one of the following comparison operators:\n  +  To search for values that exclude the filter value, use ``NOT_CONTAINS``. For example, for the ``ResourceTags`` field, the filter ``Department NOT_CONTAINS Finance`` matches findings that exclude the value ``Finance`` for the ``Department`` tag.\n  +  To search for values other than the filter value, use ``NOT_EQUALS``. For example, for the ``ResourceTags`` field, the filter ``Department NOT_EQUALS Finance`` matches findings that don’t have the value ``Finance`` for the ``Department`` tag.\n\n ``NOT_CONTAINS`` and ``NOT_EQUALS`` filters on the same field are joined by ``AND``. A finding matches only if it matches all of those filters. For example, the filters ``Department NOT_CONTAINS Security AND Department NOT_CONTAINS Finance`` match a finding that excludes both the ``Security`` and ``Finance`` values.\n ``CONTAINS`` filters can only be used with other ``CONTAINS`` filters. ``NOT_CONTAINS`` filters can only be used with other ``NOT_CONTAINS`` filters.\n You can’t have both a ``CONTAINS`` filter and a ``NOT_CONTAINS`` filter on the same field. Similarly, you can’t have both an ``EQUALS`` filter and a ``NOT_EQUALS`` filter on the same field. Combining filters in this way returns an error.\n ``CONTAINS`` and ``NOT_CONTAINS`` operators can be used only with automation rules. For more information, see [Automation rules](https://docs.aws.amazon.com/securityhub/latest/userguide/automation-rules.html) in the *User Guide*.",
  }),
  Key: Schema.String.annotate({
    description:
      "The key of the map filter. For example, for ``ResourceTags``, ``Key`` identifies the name of the tag. For ``UserDefinedFields``, ``Key`` is the name of the field.",
  }),
  Value: Schema.String.annotate({
    description:
      "The value for the key in the map filter. Filter values are case sensitive. For example, one of the values for a tag called ``Department`` might be ``Security``. If you provide ``security`` as the filter value, then there's no match.",
  }),
}).annotate({
  description:
    "A map filter for filtering ASHlong findings. Each map filter provides the field to check for, the value to check for, and the comparison operator.",
  identifier: "MapFilter",
});

const AutomationRulesFindingFilters = Schema.Struct({
  ProductArn: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "The Amazon Resource Name (ARN) for a third-party product that generated a finding in Security Hub CSPM.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  AwsAccountId: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "The AWS-account ID in which a finding was generated.\n  Array Members: Minimum number of 1 item. Maximum number of 100 items.",
      })
      .check(Schema.isMaxLength(100)),
  ),
  Id: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "The product-specific identifier for a finding.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  GeneratorId: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "The identifier for the solution-specific component that generated a finding.\n  Array Members: Minimum number of 1 item. Maximum number of 100 items.",
      })
      .check(Schema.isMaxLength(100)),
  ),
  Type: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "One or more finding types in the format of namespace/category/classifier that classify a finding. For a list of namespaces, classifiers, and categories, see [Types taxonomy for ASFF](https://docs.aws.amazon.com/securityhub/latest/userguide/securityhub-findings-format-type-taxonomy.html) in the *User Guide*.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  FirstObservedAt: Schema.optionalKey(
    Schema.Array(DateFilter)
      .annotate({
        description:
          "A timestamp that indicates when the potential security issue captured by a finding was first observed by the security findings product.\n For more information about the validation and formatting of timestamp fields in ASHlong, see [Timestamps](https://docs.aws.amazon.com/securityhub/1.0/APIReference/Welcome.html#timestamps).\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  LastObservedAt: Schema.optionalKey(
    Schema.Array(DateFilter)
      .annotate({
        description:
          "A timestamp that indicates when the security findings provider most recently observed a change in the resource that is involved in the finding.\n For more information about the validation and formatting of timestamp fields in ASHlong, see [Timestamps](https://docs.aws.amazon.com/securityhub/1.0/APIReference/Welcome.html#timestamps).\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  CreatedAt: Schema.optionalKey(
    Schema.Array(DateFilter)
      .annotate({
        description:
          "A timestamp that indicates when this finding record was created.\n For more information about the validation and formatting of timestamp fields in ASHlong, see [Timestamps](https://docs.aws.amazon.com/securityhub/1.0/APIReference/Welcome.html#timestamps).\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  UpdatedAt: Schema.optionalKey(
    Schema.Array(DateFilter)
      .annotate({
        description:
          "A timestamp that indicates when the finding record was most recently updated.\n For more information about the validation and formatting of timestamp fields in ASHlong, see [Timestamps](https://docs.aws.amazon.com/securityhub/1.0/APIReference/Welcome.html#timestamps).\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  Confidence: Schema.optionalKey(
    Schema.Array(NumberFilter)
      .annotate({
        description:
          "The likelihood that a finding accurately identifies the behavior or issue that it was intended to identify. ``Confidence`` is scored on a 0–100 basis using a ratio scale. A value of ``0`` means 0 percent confidence, and a value of ``100`` means 100 percent confidence. For example, a data exfiltration detection based on a statistical deviation of network traffic has low confidence because an actual exfiltration hasn't been verified. For more information, see [Confidence](https://docs.aws.amazon.com/securityhub/latest/userguide/asff-top-level-attributes.html#asff-confidence) in the *User Guide*.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  Criticality: Schema.optionalKey(
    Schema.Array(NumberFilter)
      .annotate({
        description:
          "The level of importance that is assigned to the resources that are associated with a finding. ``Criticality`` is scored on a 0–100 basis, using a ratio scale that supports only full integers. A score of ``0`` means that the underlying resources have no criticality, and a score of ``100`` is reserved for the most critical resources. For more information, see [Criticality](https://docs.aws.amazon.com/securityhub/latest/userguide/asff-top-level-attributes.html#asff-criticality) in the *User Guide*.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  Title: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "A finding's title.\n  Array Members: Minimum number of 1 item. Maximum number of 100 items.",
      })
      .check(Schema.isMaxLength(100)),
  ),
  Description: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "A finding's description.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  SourceUrl: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "Provides a URL that links to a page about the current finding in the finding product.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  ProductName: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "Provides the name of the product that generated the finding. For control-based findings, the product name is Security Hub CSPM.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  CompanyName: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "The name of the company for the product that generated the finding. For control-based findings, the company is AWS.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  SeverityLabel: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "The severity value of the finding.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  ResourceType: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "A finding's title.\n  Array Members: Minimum number of 1 item. Maximum number of 100 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  ResourceId: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "The identifier for the given resource type. For AWS resources that are identified by Amazon Resource Names (ARNs), this is the ARN. For AWS resources that lack ARNs, this is the identifier as defined by the AWS-service that created the resource. For non-AWS resources, this is a unique identifier that is associated with the resource.\n  Array Members: Minimum number of 1 item. Maximum number of 100 items.",
      })
      .check(Schema.isMaxLength(100)),
  ),
  ResourcePartition: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "The partition in which the resource that the finding pertains to is located. A partition is a group of AWS-Regions. Each AWS-account is scoped to one partition.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  ResourceRegion: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "The AWS-Region where the resource that a finding pertains to is located.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  ResourceTags: Schema.optionalKey(
    Schema.Array(MapFilter)
      .annotate({
        description:
          "A list of AWS tags associated with a resource at the time the finding was processed.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  ResourceDetailsOther: Schema.optionalKey(
    Schema.Array(MapFilter)
      .annotate({
        description:
          "Custom fields and values about the resource that a finding pertains to.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  ComplianceStatus: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "The result of a security check. This field is only used for findings generated from controls.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  ComplianceSecurityControlId: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "The security control ID for which a finding was generated. Security control IDs are the same across standards.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  ComplianceAssociatedStandardsId: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "The unique identifier of a standard in which a control is enabled. This field consists of the resource portion of the Amazon Resource Name (ARN) returned for a standard in the [DescribeStandards](https://docs.aws.amazon.com/securityhub/1.0/APIReference/API_DescribeStandards.html) API response.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  VerificationState: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "Provides the veracity of a finding.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  WorkflowStatus: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "Provides information about the status of the investigation into a finding.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  RecordState: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "Provides the current state of a finding.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  RelatedFindingsProductArn: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "The ARN for the product that generated a related finding.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  RelatedFindingsId: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "The product-generated identifier for a related finding.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  NoteText: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "The text of a user-defined note that's added to a finding.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  NoteUpdatedAt: Schema.optionalKey(
    Schema.Array(DateFilter)
      .annotate({
        description:
          "The timestamp of when the note was updated.\n For more information about the validation and formatting of timestamp fields in ASHlong, see [Timestamps](https://docs.aws.amazon.com/securityhub/1.0/APIReference/Welcome.html#timestamps).\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  NoteUpdatedBy: Schema.optionalKey(
    Schema.Array(StringFilter)
      .annotate({
        description:
          "The principal that created a note.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
  UserDefinedFields: Schema.optionalKey(
    Schema.Array(MapFilter)
      .annotate({
        description:
          "A list of user-defined name and value string pairs added to a finding.\n  Array Members: Minimum number of 1 item. Maximum number of 20 items.",
      })
      .check(Schema.isMaxLength(20)),
  ),
}).annotate({
  description: "The criteria that determine which findings a rule applies to.",
  identifier: "AutomationRulesFindingFilters",
});

const Tags = Schema.Record(
  Schema.String.check(resourcePattern_5),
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

const Map_1 = Schema.Record(
  Schema.String.check(resourcePattern_2),
  Schema.String.annotate({
    description: "The value for the key in the map",
  }).check(Schema.isMaxCodePoints(1024)),
)
  .annotate({
    description:
      "An object of user-defined name and value string pair added to a finding.",
  })
  .check(
    Schema.isMinProperties(1),
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
      identifier: "map_1",
    }),
  );

const AutomationRulesFindingFieldsUpdate_1 = Schema.StructWithRest(
  Schema.Struct({
    Types: Schema.optionalKey(ResourceInputItems),
    Severity: Schema.optionalKey(SeverityUpdate),
    Confidence: Schema.optionalKey(Int100),
    Criticality: Schema.optionalKey(Int100),
    UserDefinedFields: Schema.optionalKey(Map_1),
    VerificationState: Schema.optionalKey(ResourceInputAlternatives_1),
    RelatedFindings: Schema.optionalKey(ResourceInputItems_1),
    Note: Schema.optionalKey(NoteUpdate),
    Workflow: Schema.optionalKey(WorkflowUpdate),
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "Identifies the finding fields that the automation rule action updates when a finding matches the defined criteria.",
  identifier: "AutomationRulesFindingFieldsUpdate_1",
});

const AutomationRulesAction_1 = Schema.StructWithRest(
  Schema.Struct({
    Type: Schema.Literal("FINDING_FIELDS_UPDATE").annotate({
      description:
        "Specifies the type of action that Security Hub CSPM takes when a finding matches the defined criteria of a rule.",
    }),
    FindingFieldsUpdate: AutomationRulesFindingFieldsUpdate_1,
  }),
  [
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ),
  ],
).annotate({
  description:
    "One or more actions that ASHlong takes when a finding matches the defined criteria of a rule.",
  identifier: "AutomationRulesAction_1",
});

const Tags_1 = Schema.Record(
  Schema.String.check(resourcePattern_5),
  Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 0 to 256 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }).check(Schema.isMaxCodePoints(256)),
).annotate({
  description: "A key-value pair to associate with a resource.",
  identifier: "Tags_1",
});

export type AWSAutomationRuleProps = typeof AWSAutomationRulePropsSchema.Type;

export const AWSAutomationRuleResourceSchema =
  ResourceSchemaAnnotationSchema.make({
    provider: "aws",
    service: "securityhub",
    resource: "automationrule",
    operation: "create",
    stateSecretOutputKeys: [],
    primaryIdentifier: ["/properties/RuleArn"],
  });

export const AWSAutomationRulePropsSchema = annotateResourceSchema(
  Schema.Struct({
    RuleStatus: Schema.optionalKey(ResourceInputAlternatives),
    RuleOrder: Schema.Number.annotate({
      description:
        "An integer ranging from 1 to 1000 that represents the order in which the rule action is applied to findings. Security Hub CSPM applies rules with lower values for this parameter first.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(1000),
    ),
    Description: Schema.String.annotate({
      description: "A description of the rule.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
    RuleName: Schema.String.annotate({
      description: "The name of the rule.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
    IsTerminal: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether a rule is the last to be applied with respect to a finding that matches the rule criteria. This is useful when a finding matches the criteria for multiple rules, and each rule has different actions. If a rule is terminal, Security Hub CSPM applies the rule action to a finding that matches the rule criteria and doesn't evaluate other rules for the finding. By default, a rule isn't terminal.",
      }),
    ),
    Actions: Schema.Array(AutomationRulesAction)
      .annotate({
        description:
          "One or more actions to update finding fields if a finding matches the conditions specified in ``Criteria``.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(1)),
    Criteria: AutomationRulesFindingFilters,
    Tags: Schema.optionalKey(Tags),
  }),
  AWSAutomationRuleResourceSchema,
);

export type AWSAutomationRuleOutputs =
  typeof AWSAutomationRuleOutputsSchema.Type;

export const AWSAutomationRuleOutputsSchema = Schema.Struct({
  RuleArn: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(resourcePattern_6),
  ),
  CreatedAt: Schema.optionalKey(ISO8601DateString),
  UpdatedAt: Schema.optionalKey(ISO8601DateString),
  CreatedBy: Schema.optionalKey(
    Schema.String.annotate({ description: "" }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(256),
    ),
  ),
});

export type AWSAutomationRuleRequest =
  typeof AWSAutomationRuleRequestSchema.Type;

export const AWSAutomationRuleRequestSchema = Schema.Struct({
  RuleStatus: Schema.optionalKey(ResourceInputAlternatives),
  RuleOrder: Schema.Number.annotate({
    description:
      "An integer ranging from 1 to 1000 that represents the order in which the rule action is applied to findings. Security Hub CSPM applies rules with lower values for this parameter first.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1000),
  ),
  Description: Schema.String.annotate({
    description: "A description of the rule.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1024)),
  RuleName: Schema.String.annotate({
    description: "The name of the rule.",
  }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(256)),
  IsTerminal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether a rule is the last to be applied with respect to a finding that matches the rule criteria. This is useful when a finding matches the criteria for multiple rules, and each rule has different actions. If a rule is terminal, Security Hub CSPM applies the rule action to a finding that matches the rule criteria and doesn't evaluate other rules for the finding. By default, a rule isn't terminal.",
    }),
  ),
  Actions: Schema.Array(AutomationRulesAction_1)
    .annotate({
      description:
        "One or more actions to update finding fields if a finding matches the conditions specified in ``Criteria``.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(1)),
  Criteria: AutomationRulesFindingFilters,
  Tags: Schema.optionalKey(Tags_1),
});

/**
 * The AWSAutomationRuleResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSAutomationRuleResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("securityhub"),
  resource: Schema.tag("automationrule"),
});

/**
 * The AWSAutomationRuleResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSAutomationRuleResource<
  Props = AWSAutomationRuleProps,
> extends ResourceDeclaration<
  typeof AWSAutomationRuleResourceTypeSchema.Type,
  Props
> {
  /**
   * The RuleArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get RuleArn() {
    return this.readOutput(
      "RuleArn",
      Schema.requiredKey(AWSAutomationRuleOutputsSchema.fields.RuleArn),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSAutomationRuleOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The UpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get UpdatedAt() {
    return this.readOutput(
      "UpdatedAt",
      Schema.requiredKey(AWSAutomationRuleOutputsSchema.fields.UpdatedAt),
    );
  }
  /**
   * The CreatedBy getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedBy() {
    return this.readOutput(
      "CreatedBy",
      Schema.requiredKey(AWSAutomationRuleOutputsSchema.fields.CreatedBy),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSAutomationRuleOutputsSchema.fields>(
    name: Name,
  ) {
    return this.outputReference(AWSAutomationRuleOutputsSchema.fields, name);
  }
}

/**
 * The createAWSAutomationRuleDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSAutomationRuleDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSAutomationRuleResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSAutomationRuleResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSAutomationRuleResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSAutomationRuleResource(fields);
}

/**
 * The AWSAutomationRule function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSAutomationRule = Effect.fn("AWSAutomationRule")(
  function* (input: {
    logicalId: string;
    retainOnDelete?: boolean;
    lifecycle?: ResourceLifecycleOptions;
    props: AWSAutomationRuleProps;
  }) {
    const graph = yield* ResourceGraphBuilder;
    const props = yield* Schema.decodeEffect(AWSAutomationRulePropsSchema)(
      input.props,
    );
    const declaration = yield* graph.resource({ logicalId: input.logicalId });
    const entity = yield* declaration.registerEntity(
      AWSAutomationRuleResourceTypeSchema,
      {
        propsSchema: AWSAutomationRulePropsSchema,
        requestSchema: AWSAutomationRuleRequestSchema,
        outputsSchema: AWSAutomationRuleOutputsSchema,
        props,
        lifecycle: input.lifecycle,
        retainOnDelete: input.retainOnDelete,
      },
    );
    const resource: AWSAutomationRuleResource =
      createAWSAutomationRuleDeclaration(entity, props, declaration.outputs);
    return resource;
  },
);
