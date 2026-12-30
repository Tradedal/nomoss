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

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp("^[a-z0-9.-]+$", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp(".*", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp("^([0-9]|0[0-9]|1[0-9]|2[0-3]):[0-5][0-9]$", "u"),
);

const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u"),
);

const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u"),
);

const ConflictResolution = Schema.Struct({
  ConflictResolvingModel: Schema.Literals(["RECENCY", "SOURCE"]).annotate({
    description:
      "How the auto-merging process should resolve conflicts between different profiles.",
  }),
  SourceName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ObjectType name that is used to resolve profile merging conflicts when choosing SOURCE as the ConflictResolvingModel.",
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
  ),
}).annotate({
  description:
    "How the auto-merging process should resolve conflicts between different profiles. For example, if Profile A and Profile B have the same FirstName and LastName (and that is the matching criteria), which EmailAddress should be used? ",
  identifier: "ConflictResolution",
});

const MatchingAttributes = Schema.Array(
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
).check(
  Schema.isMinLength(1),
  Schema.isMaxLength(20).annotate({
    expected: "a value with a length of at most 20",
    identifier: "MatchingAttributes",
  }),
);

const Consolidation = Schema.Struct({
  MatchingAttributesList: Schema.Array(MatchingAttributes)
    .annotate({ description: "A list of matching criteria." })
    .check(Schema.isMinLength(1), Schema.isMaxLength(10)),
}).annotate({
  description:
    "A list of matching attributes that represent matching criteria. If two profiles meet at least one of the requirements in the matching attributes list, they will be merged.",
  identifier: "Consolidation",
});

const AutoMerging = Schema.Struct({
  Enabled: Schema.Boolean.annotate({
    description:
      "The flag that enables the auto-merging of duplicate profiles.",
  }),
  ConflictResolution: Schema.optionalKey(ConflictResolution),
  Consolidation: Schema.optionalKey(Consolidation),
  MinAllowedConfidenceScoreForMerging: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "A number between 0 and 1 that represents the minimum confidence score required for profiles within a matching group to be merged during the auto-merge process. A higher score means higher similarity required to merge profiles.",
    }).check(
      Schema.isFinite(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(1),
    ),
  ),
}).annotate({
  description: "Configuration information about the auto-merging process.",
  identifier: "AutoMerging",
});

const S3ExportingConfig = Schema.Struct({
  S3BucketName: Schema.String.annotate({
    description:
      "The name of the S3 bucket where Identity Resolution Jobs write result files.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(63),
    resourcePattern_1,
  ),
  S3KeyName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The S3 key name of the location where Identity Resolution Jobs write result files.",
    }).check(
      Schema.isMinLength(1),
      Schema.isMaxCodePoints(800),
      resourcePattern_2,
    ),
  ),
}).annotate({
  description:
    "The S3 location where Identity Resolution Jobs write result files.",
  identifier: "S3ExportingConfig",
});

const ExportingConfig = Schema.Struct({
  S3Exporting: Schema.optionalKey(S3ExportingConfig),
}).annotate({
  description:
    "Configuration information for exporting Identity Resolution results, for example, to an S3 bucket.",
  identifier: "ExportingConfig",
});

const JobSchedule = Schema.Struct({
  DayOfTheWeek: Schema.Literals([
    "SUNDAY",
    "MONDAY",
    "TUESDAY",
    "WEDNESDAY",
    "THURSDAY",
    "FRIDAY",
    "SATURDAY",
  ]).annotate({
    description:
      "The day when the Identity Resolution Job should run every week.",
  }),
  Time: Schema.String.annotate({
    description:
      "The time when the Identity Resolution Job should run every week.",
  }).check(
    Schema.isMinCodePoints(3),
    Schema.isMaxCodePoints(5),
    resourcePattern_3,
  ),
}).annotate({
  description:
    "The day and time when do you want to start the Identity Resolution Job every week.",
  identifier: "JobSchedule",
});

const Matching = Schema.Struct({
  Enabled: Schema.Boolean.annotate({
    description:
      "The flag that enables the matching process of duplicate profiles.",
  }),
  AutoMerging: Schema.optionalKey(AutoMerging),
  ExportingConfig: Schema.optionalKey(ExportingConfig),
  JobSchedule: Schema.optionalKey(JobSchedule),
}).annotate({
  description:
    "The process of matching duplicate profiles. If Matching = true, Amazon Connect Customer Profiles starts a weekly batch process called Identity Resolution Job. If you do not specify a date and time for Identity Resolution Job to run, by default it runs every Saturday at 12AM UTC to detect duplicate profiles in your domains. After the Identity Resolution Job completes, use the GetMatches API to return and review the results. Or, if you have configured ExportingConfig in the MatchingRequest, you can download the results from S3.",
  identifier: "Matching",
});

const AttributeTypesSelector = Schema.Struct({
  AttributeMatchingModel: Schema.Literals([
    "ONE_TO_ONE",
    "MANY_TO_MANY",
  ]).annotate({
    description:
      "Configures the AttributeMatchingModel, you can either choose ONE_TO_ONE or MANY_TO_MANY.",
  }),
  Address: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    )
      .annotate({
        description:
          "The Address type. You can choose from Address, BusinessAddress, MaillingAddress, and ShippingAddress. You only can use the Address type in the MatchingRule. For example, if you want to match profile based on BusinessAddress.City or MaillingAddress.City, you need to choose the BusinessAddress and the MaillingAddress to represent the Address type and specify the Address.City on the matching rule.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(4)),
  ),
  EmailAddress: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    )
      .annotate({
        description:
          "The Email type. You can choose from EmailAddress, BusinessEmailAddress and PersonalEmailAddress. You only can use the EmailAddress type in the MatchingRule. For example, if you want to match profile based on PersonalEmailAddress or BusinessEmailAddress, you need to choose the PersonalEmailAddress and the BusinessEmailAddress to represent the EmailAddress type and only specify the EmailAddress on the matching rule.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(3)),
  ),
  PhoneNumber: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
    )
      .annotate({
        description:
          "The PhoneNumber type. You can choose from PhoneNumber, HomePhoneNumber, and MobilePhoneNumber. You only can use the PhoneNumber type in the MatchingRule. For example, if you want to match a profile based on Phone or HomePhone, you need to choose the Phone and the HomePhone to represent the PhoneNumber type and only specify the PhoneNumber on the matching rule.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(4)),
  ),
}).annotate({
  description:
    "Configures information about the AttributeTypesSelector where the rule-based identity resolution uses to match profiles.",
  identifier: "AttributeTypesSelector",
});

const MatchingRuleAttributeList = Schema.Array(
  Schema.String.check(Schema.isMinLength(1), Schema.isMaxCodePoints(255)),
)
  .annotate({
    description:
      "A single rule level of the MatchRules. Configures how the rule-based matching process should match profiles.",
  })
  .check(
    Schema.isMinLength(1),
    Schema.isMaxLength(15).annotate({
      expected: "a value with a length of at most 15",
      identifier: "MatchingRuleAttributeList",
    }),
  );

const MatchingRule = Schema.Struct({
  Rule: MatchingRuleAttributeList,
}).annotate({
  description:
    "Specifies how does the rule-based matching process should match profiles.",
  identifier: "MatchingRule",
});

const RuleBasedMatching = Schema.Struct({
  Enabled: Schema.Boolean.annotate({
    description:
      "The flag that enables the rule-based matching process of duplicate profiles.",
  }),
  AttributeTypesSelector: Schema.optionalKey(AttributeTypesSelector),
  ConflictResolution: Schema.optionalKey(ConflictResolution),
  ExportingConfig: Schema.optionalKey(ExportingConfig),
  MatchingRules: Schema.optionalKey(
    Schema.Array(MatchingRule)
      .annotate({
        description:
          "Configures how the rule-based matching process should match profiles. You can have up to 15 MatchingRule in the MatchingRules.",
      })
      .check(Schema.isMinLength(1), Schema.isMaxLength(15)),
  ),
  MaxAllowedRuleLevelForMatching: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Indicates the maximum allowed rule level for matching.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(15),
    ),
  ),
  MaxAllowedRuleLevelForMerging: Schema.optionalKey(
    Schema.Number.annotate({
      description: "Indicates the maximum allowed rule level for merging.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(1),
      Schema.isLessThanOrEqualTo(15),
    ),
  ),
  Status: Schema.optionalKey(
    Schema.Literals(["PENDING", "IN_PROGRESS", "ACTIVE"]),
  ),
}).annotate({
  description:
    "The process of matching duplicate profiles using the Rule-Based matching. If RuleBasedMatching = true, Amazon Connect Customer Profiles will start to match and merge your profiles according to your configuration in the RuleBasedMatchingRequest. You can use the ListRuleBasedMatches and GetSimilarProfiles API to return and review the results. Also, if you have configured ExportingConfig in the RuleBasedMatchingRequest, you can download the results from S3.",
  identifier: "RuleBasedMatching",
});

const Readiness = Schema.Struct({
  ProgressPercentage: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The percentage of progress completed.",
    }).check(
      Schema.isInt(),
      Schema.isGreaterThanOrEqualTo(0),
      Schema.isLessThanOrEqualTo(100),
    ),
  ),
  Message: Schema.optionalKey(
    Schema.String.annotate({
      description: "A message describing the current progress.",
    }),
  ),
}).annotate({
  description: "Progress information for data store setup.",
  identifier: "Readiness",
});

const DataStore = Schema.Struct({
  Enabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the data store is enabled.",
    }),
  ),
  Readiness: Schema.optionalKey(Readiness),
}).annotate({
  description: "Configuration and status of the data store for the domain.",
  identifier: "DataStore",
});

const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(128),
    resourcePattern_4,
  ),
  Value: Schema.String.check(Schema.isMaxCodePoints(256)),
}).annotate({ identifier: "Tag" });

const ResourceInputProperties = Schema.Struct({
  DomainName: Schema.String.annotate({
    description: "The unique name of the domain.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_5,
  ),
  DeadLetterQueueUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: "The URL of the SQS dead letter queue",
    }).check(Schema.isMaxCodePoints(255)),
  ),
  DefaultEncryptionKey: Schema.optionalKey(
    Schema.String.annotate({ description: "The default encryption key" }).check(
      Schema.isMaxCodePoints(255),
    ),
  ),
  DefaultExpirationDays: Schema.Number.annotate({
    description:
      "The default number of days until the data within the domain expires.",
  }).check(
    Schema.isInt(),
    Schema.isGreaterThanOrEqualTo(1),
    Schema.isLessThanOrEqualTo(1098),
  ),
  Matching: Schema.optionalKey(Matching),
  RuleBasedMatching: Schema.optionalKey(RuleBasedMatching),
  DataStore: Schema.optionalKey(DataStore),
  Tags: Schema.optionalKey(
    Schema.Array(Tag)
      .annotate({
        description: "The tags (keys and values) associated with the domain",
      })
      .check(Schema.isMinLength(0), Schema.isMaxLength(50)),
  ),
});

const DomainStats = Schema.Struct({
  MeteringProfileCount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of profiles that you are currently paying for in the domain. If you have more than 100 objects associated with a single profile, that profile counts as two profiles. If you have more than 200 objects, that profile counts as three, and so on.",
    }).check(Schema.isFinite()),
  ),
  ObjectCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The total number of objects in domain.",
    }).check(Schema.isFinite()),
  ),
  ProfileCount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The total number of profiles currently in the domain.",
    }).check(Schema.isFinite()),
  ),
  TotalSize: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The total size, in bytes, of all objects in the domain.",
    }).check(Schema.isFinite()),
  ),
}).annotate({
  description: "Usage-specific statistics about the domain.",
  identifier: "DomainStats",
});

export type AWSDomainProps = typeof AWSDomainPropsSchema.Type;

export const AWSDomainResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "customerprofiles",
  resource: "domain",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["DomainName"]],
  },
  primaryIdentifier: ["/properties/DomainName"],
});

export const AWSDomainPropsSchema = annotateResourceSchema(
  ResourceInputProperties,
  AWSDomainResourceSchema,
);

export type AWSDomainOutputs = typeof AWSDomainOutputsSchema.Type;

export const AWSDomainOutputsSchema = Schema.Struct({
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
  Stats: Schema.optionalKey(DomainStats),
  DomainName: Schema.String.annotate({
    description: "The unique name of the domain.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(64),
    resourcePattern_5,
  ),
});

export type AWSDomainRequest = typeof AWSDomainRequestSchema.Type;

export const AWSDomainRequestSchema = ResourceInputProperties;

/**
 * The AWSDomainResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSDomainResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("customerprofiles"),
  resource: Schema.tag("domain"),
});

/**
 * The AWSDomainResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSDomainResource<
  Props = AWSDomainProps,
> extends ResourceDeclaration<typeof AWSDomainResourceTypeSchema.Type, Props> {
  /**
   * The LastUpdatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get LastUpdatedAt() {
    return this.readOutput(
      "LastUpdatedAt",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.LastUpdatedAt),
    );
  }
  /**
   * The CreatedAt getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get CreatedAt() {
    return this.readOutput(
      "CreatedAt",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.CreatedAt),
    );
  }
  /**
   * The Stats getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Stats() {
    return this.readOutput(
      "Stats",
      Schema.requiredKey(AWSDomainOutputsSchema.fields.Stats),
    );
  }
  /**
   * The DomainName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get DomainName() {
    return this.readOutput(
      "DomainName",
      AWSDomainOutputsSchema.fields.DomainName,
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSDomainOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSDomainOutputsSchema.fields, name);
  }
}

/**
 * The createAWSDomainDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSDomainDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSDomainResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSDomainResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSDomainResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSDomainResource(fields);
}

/**
 * The AWSDomain function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSDomain = Effect.fn("AWSDomain")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSDomainProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSDomainPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSDomainResourceTypeSchema,
    {
      propsSchema: AWSDomainPropsSchema,
      requestSchema: AWSDomainRequestSchema,
      outputsSchema: AWSDomainOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSDomainResource = createAWSDomainDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
