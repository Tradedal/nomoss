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
  new globalThis.RegExp("([\\w|\\d|\\.|_]+)", "u"),
);

const resourcePattern_2 = Schema.isPattern(new globalThis.RegExp("(.+)", "u"));

const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "(^[a-zA-Z0-9]$)|(^[a-zA-Z0-9]([a-zA-Z0-9\\._-])*[a-zA-Z0-9]$)",
    "u",
  ),
);

const AdvancedFieldSelector = Schema.Struct({
  Field: Schema.String.annotate({
    description:
      "A field in an event record on which to filter events to be logged. Supported fields include readOnly, eventCategory, eventSource (for management events), eventName, resources.type, and resources.ARN.",
  }).check(
    Schema.isMinLength(1),
    Schema.isMaxCodePoints(1000),
    resourcePattern_1,
  ),
  Equals: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_2,
      ),
    )
      .annotate({
        description:
          "An operator that includes events that match the exact value of the event record field specified as the value of Field. This is the only valid operator that you can use with the readOnly, eventCategory, and resources.type fields.",
      })
      .check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  StartsWith: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_2,
      ),
    )
      .annotate({
        description:
          "An operator that includes events that match the first few characters of the event record field specified as the value of Field.",
      })
      .check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  EndsWith: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_2,
      ),
    )
      .annotate({
        description:
          "An operator that includes events that match the last few characters of the event record field specified as the value of Field.",
      })
      .check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  NotEquals: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_2,
      ),
    )
      .annotate({
        description:
          "An operator that excludes events that match the exact value of the event record field specified as the value of Field.",
      })
      .check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  NotStartsWith: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_2,
      ),
    )
      .annotate({
        description:
          "An operator that excludes events that match the first few characters of the event record field specified as the value of Field.",
      })
      .check(Schema.isMinLength(1), Schema.isUnique()),
  ),
  NotEndsWith: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1),
        Schema.isMaxCodePoints(2048),
        resourcePattern_2,
      ),
    )
      .annotate({
        description:
          "An operator that excludes events that match the last few characters of the event record field specified as the value of Field.",
      })
      .check(Schema.isMinLength(1), Schema.isUnique()),
  ),
}).annotate({
  description: "A single selector statement in an advanced event selector.",
  identifier: "AdvancedFieldSelector",
});

const AdvancedEventSelector = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'An optional, descriptive name for an advanced event selector, such as "Log data events for only two S3 buckets".',
    }).check(Schema.isMinLength(1), Schema.isMaxCodePoints(1000)),
  ),
  FieldSelectors: Schema.Array(AdvancedFieldSelector)
    .annotate({
      description:
        "Contains all selector statements in an advanced event selector.",
    })
    .check(Schema.isMinLength(1), Schema.isUnique()),
}).annotate({
  description:
    "Advanced event selectors let you create fine-grained selectors for the following AWS CloudTrail event record fields. They help you control costs by logging only those events that are important to you.",
  identifier: "AdvancedEventSelector",
});

const ResourceInputItems = Schema.Array(AdvancedEventSelector)
  .annotate({
    description:
      "The advanced event selectors that were used to select events for the data store.",
  })
  .check(Schema.isUnique());

const DataResource = Schema.Struct({
  Type: Schema.String.annotate({
    description:
      "The resource type in which you want to log data events. You can specify AWS::S3::Object or AWS::Lambda::Function resources.",
  }),
  Values: Schema.optionalKey(
    Schema.Array(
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
        ]),
        Schema.String,
      ]),
    )
      .annotate({
        description:
          "An array of Amazon Resource Name (ARN) strings or partial ARN strings for the specified objects.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "CloudTrail supports data event logging for Amazon S3 objects and AWS Lambda functions. You can specify up to 250 resources for an individual event selector, but the total number of data resources cannot exceed 250 across all event selectors in a trail. This limit does not apply if you configure resource logging for all data events.",
  identifier: "DataResource",
});

const ResourceInputAlternatives = Schema.Literals([
  "All",
  "ReadOnly",
  "WriteOnly",
]).annotate({
  description:
    "Specify if you want your trail to log read-only events, write-only events, or all. For example, the EC2 GetConsoleOutput is a read-only API operation and RunInstances is a write-only API operation.",
});

const ResourceInputItems_1 = Schema.Array(Schema.String)
  .annotate({
    description:
      'An optional list of service event sources from which you do not want management events to be logged on your trail. In this release, the list can be empty (disables the filter), or it can filter out AWS Key Management Service events by containing "kms.amazonaws.com". By default, ExcludeManagementEventSources is empty, and AWS KMS events are included in events that are logged to your trail.',
  })
  .check(Schema.isUnique());

const EventSelector = Schema.Struct({
  DataResources: Schema.optionalKey(
    Schema.Array(DataResource).check(Schema.isUnique()),
  ),
  IncludeManagementEvents: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specify if you want your event selector to include management events for your trail.",
    }),
  ),
  ReadWriteType: Schema.optionalKey(ResourceInputAlternatives),
  ExcludeManagementEventSources: Schema.optionalKey(ResourceInputItems_1),
}).annotate({
  description:
    "The type of email sending events to publish to the event destination.",
  identifier: "EventSelector",
});

const Tag = Schema.Struct({
  Key: Schema.String.annotate({
    description:
      "The key name of the tag. You can specify a value that is 1 to 127 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
  Value: Schema.String.annotate({
    description:
      "The value for the tag. You can specify a value that is 1 to 255 Unicode characters in length and cannot be prefixed with aws:. You can use any of the following characters: the set of Unicode letters, digits, whitespace, _, ., /, =, +, and -.",
  }),
}).annotate({
  description: "An arbitrary set of tags (key-value pairs) for this trail.",
  identifier: "Tag",
});

const ResourceInputItems_2 = Schema.Array(Tag);

const SourceEventCategory = Schema.Literals(["Management", "Data"]).annotate({
  description: "Event category for an insight selector.",
  identifier: "SourceEventCategory",
});

const InsightSelector = Schema.Struct({
  InsightType: Schema.optionalKey(
    Schema.String.annotate({
      description: "The type of insight to log on a trail.",
    }),
  ),
  EventCategories: Schema.optionalKey(
    Schema.Array(SourceEventCategory)
      .annotate({
        description:
          "The categories of events for which to log insights. By default, insights are logged for management events only.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "A string that contains insight types that are logged on a trail.",
  identifier: "InsightSelector",
});

const ResourceInputItems_3 = Schema.Array(InsightSelector)
  .annotate({
    description:
      "Lets you enable Insights event logging by specifying the Insights selectors that you want to enable on an existing trail.",
  })
  .check(Schema.isUnique());

const Template = Schema.Literals([
  "API_ACTIVITY",
  "RESOURCE_ACCESS",
  "USER_ACTIONS",
]).annotate({
  description: "A template used to configure aggregation rules.",
  identifier: "Template",
});

const AggregationConfiguration = Schema.Struct({
  EventCategory: Schema.Literal("Data").annotate({
    description: "The category of events to be aggregated.",
  }),
  Templates: Schema.Array(Template)
    .annotate({
      description: "Contains all templates in an aggregation configuration.",
    })
    .check(Schema.isMinLength(1), Schema.isMaxLength(50), Schema.isUnique()),
}).annotate({
  description:
    "Configure to add aggregation rules to aggregate CloudTrail Events.",
  identifier: "AggregationConfiguration",
});

const ResourceInputItems_4 = Schema.Array(AggregationConfiguration)
  .annotate({
    description:
      "Specifies the aggregation configuration to aggregate CloudTrail Events. A maximum of 1 aggregation configuration is allowed.",
  })
  .check(Schema.isMaxLength(1), Schema.isUnique());

const DataResource_1 = Schema.Struct({
  Type: Schema.String.annotate({
    description:
      "The resource type in which you want to log data events. You can specify AWS::S3::Object or AWS::Lambda::Function resources.",
  }),
  Values: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "An array of Amazon Resource Name (ARN) strings or partial ARN strings for the specified objects.",
      })
      .check(Schema.isUnique()),
  ),
}).annotate({
  description:
    "CloudTrail supports data event logging for Amazon S3 objects and AWS Lambda functions. You can specify up to 250 resources for an individual event selector, but the total number of data resources cannot exceed 250 across all event selectors in a trail. This limit does not apply if you configure resource logging for all data events.",
  identifier: "DataResource_1",
});

const EventSelector_1 = Schema.Struct({
  DataResources: Schema.optionalKey(
    Schema.Array(DataResource_1).check(Schema.isUnique()),
  ),
  IncludeManagementEvents: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specify if you want your event selector to include management events for your trail.",
    }),
  ),
  ReadWriteType: Schema.optionalKey(ResourceInputAlternatives),
  ExcludeManagementEventSources: Schema.optionalKey(ResourceInputItems_1),
}).annotate({
  description:
    "The type of email sending events to publish to the event destination.",
  identifier: "EventSelector_1",
});

export type AWSTrailProps = typeof AWSTrailPropsSchema.Type;

export const AWSTrailResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "cloudtrail",
  resource: "trail",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["TrailName"]],
  },
  primaryIdentifier: ["/properties/TrailName"],
});

export const AWSTrailPropsSchema = annotateResourceSchema(
  Schema.Struct({
    CloudWatchLogsLogGroupArn: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("logs"),
              resource: Schema.Literal("loggroup"),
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
            "Specifies a log group name using an Amazon Resource Name (ARN), a unique identifier that represents the log group to which CloudTrail logs will be delivered. Not required unless you specify CloudWatchLogsRoleArn.",
        }),
      ]),
    ),
    CloudWatchLogsRoleArn: Schema.optionalKey(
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
            "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group.",
        }),
      ]),
    ),
    EnableLogFileValidation: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether log file validation is enabled. The default is false.",
      }),
    ),
    AdvancedEventSelectors: Schema.optionalKey(ResourceInputItems),
    EventSelectors: Schema.optionalKey(
      Schema.Array(EventSelector)
        .annotate({
          description:
            "Use event selectors to further specify the management and data event settings for your trail. By default, trails created without specific event selectors will be configured to log all read and write management events, and no data events. When an event occurs in your account, CloudTrail evaluates the event selector for all trails. For each trail, if the event matches any event selector, the trail processes and logs the event. If the event doesn't match any event selector, the trail doesn't log the event. You can configure up to five event selectors for a trail.",
        })
        .check(Schema.isMaxLength(5), Schema.isUnique()),
    ),
    IncludeGlobalServiceEvents: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether the trail is publishing events from global services such as IAM to the log files.",
      }),
    ),
    IsLogging: Schema.Boolean.annotate({
      description: "Whether the CloudTrail is currently logging AWS API calls.",
    }),
    IsMultiRegionTrail: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether the trail applies only to the current region or to all regions. The default is false. If the trail exists only in the current region and this value is set to true, shadow trails (replications of the trail) will be created in the other regions. If the trail exists in all regions and this value is set to false, the trail will remain in the region where it was created, and its shadow trails in other regions will be deleted. As a best practice, consider using trails that log events in all regions.",
      }),
    ),
    IsOrganizationTrail: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Specifies whether the trail is created for all accounts in an organization in AWS Organizations, or only for the current AWS account. The default is false, and cannot be true unless the call is made on behalf of an AWS account that is the master account for an organization in AWS Organizations.",
      }),
    ),
    KMSKeyId: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("kms"),
              resource: Schema.Literal("alias"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["AliasName"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "Specifies the KMS key ID to use to encrypt the logs delivered by CloudTrail. The value can be an alias name prefixed by 'alias/', a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.",
        }),
      ]),
    ),
    S3BucketName: Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("s3"),
            resource: Schema.Literal("bucket"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["BucketName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description:
          "Specifies the name of the Amazon S3 bucket designated for publishing log files. See Amazon S3 Bucket Naming Requirements.",
      }),
    ]),
    S3KeyPrefix: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see Finding Your CloudTrail Log Files. The maximum length is 200 characters.",
      }).check(Schema.isMaxCodePoints(200)),
    ),
    SnsTopicName: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("sns"),
              resource: Schema.Literal("topic"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["TopicName"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
        ]),
        Schema.String.annotate({
          description:
            "Specifies the name of the Amazon SNS topic defined for notification of log file delivery. The maximum length is 256 characters.",
        }).check(Schema.isMaxCodePoints(256)),
      ]),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_2),
    TrailName: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(3),
        Schema.isMaxCodePoints(128),
        resourcePattern_3,
      ),
    ),
    InsightSelectors: Schema.optionalKey(ResourceInputItems_3),
    AggregationConfigurations: Schema.optionalKey(ResourceInputItems_4),
  }),
  AWSTrailResourceSchema,
);

export type AWSTrailOutputs = typeof AWSTrailOutputsSchema.Type;

export const AWSTrailOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String),
  SnsTopicArn: Schema.optionalKey(Schema.String),
  TrailName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
});

export type AWSTrailRequest = typeof AWSTrailRequestSchema.Type;

export const AWSTrailRequestSchema = Schema.Struct({
  CloudWatchLogsLogGroupArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies a log group name using an Amazon Resource Name (ARN), a unique identifier that represents the log group to which CloudTrail logs will be delivered. Not required unless you specify CloudWatchLogsRoleArn.",
    }),
  ),
  CloudWatchLogsRoleArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the role for the CloudWatch Logs endpoint to assume to write to a user's log group.",
    }),
  ),
  EnableLogFileValidation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether log file validation is enabled. The default is false.",
    }),
  ),
  AdvancedEventSelectors: Schema.optionalKey(ResourceInputItems),
  EventSelectors: Schema.optionalKey(
    Schema.Array(EventSelector_1)
      .annotate({
        description:
          "Use event selectors to further specify the management and data event settings for your trail. By default, trails created without specific event selectors will be configured to log all read and write management events, and no data events. When an event occurs in your account, CloudTrail evaluates the event selector for all trails. For each trail, if the event matches any event selector, the trail processes and logs the event. If the event doesn't match any event selector, the trail doesn't log the event. You can configure up to five event selectors for a trail.",
      })
      .check(Schema.isMaxLength(5), Schema.isUnique()),
  ),
  IncludeGlobalServiceEvents: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether the trail is publishing events from global services such as IAM to the log files.",
    }),
  ),
  IsLogging: Schema.Boolean.annotate({
    description: "Whether the CloudTrail is currently logging AWS API calls.",
  }),
  IsMultiRegionTrail: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether the trail applies only to the current region or to all regions. The default is false. If the trail exists only in the current region and this value is set to true, shadow trails (replications of the trail) will be created in the other regions. If the trail exists in all regions and this value is set to false, the trail will remain in the region where it was created, and its shadow trails in other regions will be deleted. As a best practice, consider using trails that log events in all regions.",
    }),
  ),
  IsOrganizationTrail: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether the trail is created for all accounts in an organization in AWS Organizations, or only for the current AWS account. The default is false, and cannot be true unless the call is made on behalf of an AWS account that is the master account for an organization in AWS Organizations.",
    }),
  ),
  KMSKeyId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the KMS key ID to use to encrypt the logs delivered by CloudTrail. The value can be an alias name prefixed by 'alias/', a fully specified ARN to an alias, a fully specified ARN to a key, or a globally unique identifier.",
    }),
  ),
  S3BucketName: Schema.String.annotate({
    description:
      "Specifies the name of the Amazon S3 bucket designated for publishing log files. See Amazon S3 Bucket Naming Requirements.",
  }),
  S3KeyPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the Amazon S3 key prefix that comes after the name of the bucket you have designated for log file delivery. For more information, see Finding Your CloudTrail Log Files. The maximum length is 200 characters.",
    }).check(Schema.isMaxCodePoints(200)),
  ),
  SnsTopicName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies the name of the Amazon SNS topic defined for notification of log file delivery. The maximum length is 256 characters.",
    }).check(Schema.isMaxCodePoints(256)),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_2),
  TrailName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3),
      Schema.isMaxCodePoints(128),
      resourcePattern_3,
    ),
  ),
  InsightSelectors: Schema.optionalKey(ResourceInputItems_3),
  AggregationConfigurations: Schema.optionalKey(ResourceInputItems_4),
});

/**
 * The AWSTrailRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSTrailRelationshipIssues = [
  {
    propertyPath: ["KMSKeyId"],
    sourceType: "AWS::KMS::Key",
    sourceProperties: [["Arn"], ["KeyId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSTrailResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSTrailResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("cloudtrail"),
  resource: Schema.tag("trail"),
});

/**
 * The AWSTrailResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSTrailResource<
  Props = AWSTrailProps,
> extends ResourceDeclaration<typeof AWSTrailResourceTypeSchema.Type, Props> {
  /**
   * The Arn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Arn() {
    return this.readOutput(
      "Arn",
      Schema.requiredKey(AWSTrailOutputsSchema.fields.Arn),
    );
  }
  /**
   * The SnsTopicArn getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get SnsTopicArn() {
    return this.readOutput(
      "SnsTopicArn",
      Schema.requiredKey(AWSTrailOutputsSchema.fields.SnsTopicArn),
    );
  }
  /**
   * The TrailName getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get TrailName() {
    return this.readOutput(
      "TrailName",
      Schema.requiredKey(AWSTrailOutputsSchema.fields.TrailName),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSTrailOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSTrailOutputsSchema.fields, name);
  }
}

/**
 * The createAWSTrailDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSTrailDeclaration<Props>(
  source: ResourceKey | ResourceEntity<typeof AWSTrailResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTrailResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSTrailResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSTrailResource(fields);
}

/**
 * The AWSTrail function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSTrail = Effect.fn("AWSTrail")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSTrailProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSTrailPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(AWSTrailResourceTypeSchema, {
    propsSchema: AWSTrailPropsSchema,
    requestSchema: AWSTrailRequestSchema,
    outputsSchema: AWSTrailOutputsSchema,
    props,
    lifecycle: input.lifecycle,
    retainOnDelete: input.retainOnDelete,
  });
  const resource: AWSTrailResource = createAWSTrailDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
