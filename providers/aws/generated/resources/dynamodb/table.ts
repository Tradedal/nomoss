// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceInputJson,
  ResourceInputJsonSchema,
  type ResourceKey,
  ResourceOutput,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

interface OnDemandThroughput {
  readonly MaxReadRequestUnits?: number;
  readonly MaxWriteRequestUnits?: number;
}
const OnDemandThroughput = Schema.Struct({
  MaxReadRequestUnits: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Maximum number of read request units for the specified table.\n To specify a maximum ``OnDemandThroughput`` on your table, set the value of ``MaxReadRequestUnits`` as greater than or equal to 1. To remove the maximum ``OnDemandThroughput`` that is currently set on your table, set the value of ``MaxReadRequestUnits`` to -1.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
  MaxWriteRequestUnits: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Maximum number of write request units for the specified table.\n To specify a maximum ``OnDemandThroughput`` on your table, set the value of ``MaxWriteRequestUnits`` as greater than or equal to 1. To remove the maximum ``OnDemandThroughput`` that is currently set on your table, set the value of ``MaxWriteRequestUnits`` to -1.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
  ),
}).annotate({
  description:
    "Sets the maximum number of read and write units for the specified on-demand table. If you use this property, you must specify ``MaxReadRequestUnits``, ``MaxWriteRequestUnits``, or both.",
  identifier: "OnDemandThroughput",
});
type ResourceInputAlternatives = string | string | string;
const ResourceInputAlternatives = Schema.Union([
  Schema.String.annotate({
    description:
      "The KMS key that should be used for the KMS encryption. To specify a key, use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. Note that you should only provide this parameter if the key is different from the default DynamoDB key ``alias/aws/dynamodb``.",
  }),
  Schema.String.annotate({
    description:
      "The KMS key that should be used for the KMS encryption. To specify a key, use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. Note that you should only provide this parameter if the key is different from the default DynamoDB key ``alias/aws/dynamodb``.",
  }),
  Schema.String.annotate({
    description:
      "The KMS key that should be used for the KMS encryption. To specify a key, use its key ID, Amazon Resource Name (ARN), alias name, or alias ARN. Note that you should only provide this parameter if the key is different from the default DynamoDB key ``alias/aws/dynamodb``.",
  }),
]);
interface SSESpecification {
  readonly SSEEnabled: boolean;
  readonly SSEType?: string;
  readonly KMSMasterKeyId?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kms";
        readonly resource: "alias";
      }>
    | ResourceInputAlternatives;
}
const SSESpecification = Schema.Struct({
  SSEEnabled: Schema.Boolean.annotate({
    description:
      "Indicates whether server-side encryption is done using an AWS managed key or an AWS owned key. If enabled (true), server-side encryption type is set to ``KMS`` and an AWS managed key is used (KMS charges apply). If disabled (false) or not specified, server-side encryption is set to AWS owned key.",
  }),
  SSEType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Server-side encryption type. The only supported value is:\n  +  ``KMS`` - Server-side encryption that uses KMSlong. The key is stored in your account and is managed by KMS (KMS charges apply).",
    }),
  ),
  KMSMasterKeyId: Schema.optionalKey(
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
      ResourceInputAlternatives,
    ]),
  ),
}).annotate({
  description: "Represents the settings used to enable server-side encryption.",
  identifier: "SSESpecification",
});
type ResourceInputAlternatives_1 = "MICROSECOND" | "MILLISECOND";
const ResourceInputAlternatives_1 = Schema.Literals([
  "MICROSECOND",
  "MILLISECOND",
]).annotate({
  description:
    "The precision for the time and date that the stream was created.",
});
interface KinesisStreamSpecification {
  readonly ApproximateCreationDateTimePrecision?: ResourceInputAlternatives_1;
  readonly StreamArn:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kinesis";
        readonly resource: "stream";
      }>
    | string;
}
const KinesisStreamSpecification = Schema.Struct({
  ApproximateCreationDateTimePrecision: Schema.optionalKey(
    ResourceInputAlternatives_1,
  ),
  StreamArn: Schema.Union([
    Schema.Union([
      ResourceReferenceSchema(
        Schema.Struct({
          provider: Schema.Literal("aws"),
          service: Schema.Literal("kinesis"),
          resource: Schema.Literal("stream"),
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
        "The ARN for a specific Kinesis data stream.\n Length Constraints: Minimum length of 37. Maximum length of 1024.",
    }),
  ]),
}).annotate({
  description:
    "The Kinesis Data Streams configuration for the specified table.",
  identifier: "KinesisStreamSpecification",
});
interface ResourcePolicy {
  readonly PolicyDocument: {
    readonly [x: string]: ResourceInputJson;
  };
}
const ResourcePolicy = Schema.Struct({
  PolicyDocument: Schema.Record(
    Schema.String,
    ResourceInputJsonSchema,
  ).annotate({
    description:
      "A resource-based policy document that contains permissions to add to the specified DDB table, index, or both. In a CFNshort template, you can provide the policy in JSON or YAML format because CFNshort converts YAML to JSON before submitting it to DDB. For more information about resource-based policies, see [Using resource-based policies for](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/access-control-resource-based.html) and [Resource-based policy examples](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-examples.html).",
  }),
}).annotate({
  description:
    "Creates or updates a resource-based policy document that contains the permissions for DDB resources, such as a table, its indexes, and stream. Resource-based policies let you define access permissions by specifying who has access to each resource, and the actions they are allowed to perform on each resource.\n In a CFNshort template, you can provide the policy in JSON or YAML format because CFNshort converts YAML to JSON before submitting it to DDB. For more information about resource-based policies, see [Using resource-based policies for](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/access-control-resource-based.html) and [Resource-based policy examples](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-examples.html).\n While defining resource-based policies in your CFNshort templates, the following considerations apply:\n  +  The maximum size supported for a resource-based policy document in JSON format is 20 KB. DDB counts whitespaces when calculating the size of a policy against this limit. \n  +  Resource-based policies don't support [drift detection](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html#). If you update a policy outside of the CFNshort stack template, you'll need to update the CFNshort stack with the changes.\n  +  Resource-based policies don't support out-of-band changes. If you add, update, or delete a policy outside of the CFNshort template, the change won't be overwritten if there are no changes to the policy within the template.\n For example, say that your template contains a resource-based policy, which you later update outside of the template. If you don't make any changes to the policy in the template, the updated policy in DDB won’t be synced with the policy in the template.\n Conversely, say that your template doesn’t contain a resource-based policy, but you add a policy outside of the template. This policy won’t be removed from DDB as long as you don’t add it to the template. When you add a policy to the template and update the stack, the existing policy in DDB will be updated to match the one defined in the template.\n  \n For a full list of all considerations, see [Resource-based policy considerations](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-considerations.html).",
  identifier: "ResourcePolicy",
});
interface StreamSpecification {
  readonly StreamViewType: string;
  readonly ResourcePolicy?: ResourcePolicy;
}
const StreamSpecification = Schema.Struct({
  StreamViewType: Schema.String.annotate({
    description:
      "When an item in the table is modified, ``StreamViewType`` determines what information is written to the stream for this table. Valid values for ``StreamViewType`` are:\n  +  ``KEYS_ONLY`` - Only the key attributes of the modified item are written to the stream.\n  +  ``NEW_IMAGE`` - The entire item, as it appears after it was modified, is written to the stream.\n  +  ``OLD_IMAGE`` - The entire item, as it appeared before it was modified, is written to the stream.\n  +  ``NEW_AND_OLD_IMAGES`` - Both the new and the old item images of the item are written to the stream.",
  }),
  ResourcePolicy: Schema.optionalKey(ResourcePolicy),
}).annotate({
  description:
    "Represents the DynamoDB Streams configuration for a table in DynamoDB.",
  identifier: "StreamSpecification",
});
interface ContributorInsightsSpecification {
  readonly Mode?: "ACCESSED_AND_THROTTLED_KEYS" | "THROTTLED_KEYS";
  readonly Enabled: boolean;
}
const ContributorInsightsSpecification = Schema.Struct({
  Mode: Schema.optionalKey(
    Schema.Literals(["ACCESSED_AND_THROTTLED_KEYS", "THROTTLED_KEYS"]).annotate(
      {
        description:
          "Specifies the CloudWatch Contributor Insights mode for a table. Valid values are ``ACCESSED_AND_THROTTLED_KEYS`` (tracks all access and throttled events) or ``THROTTLED_KEYS`` (tracks only throttled events). This setting determines what type of contributor insights data is collected for the table.",
      },
    ),
  ),
  Enabled: Schema.Boolean.annotate({
    description:
      "Indicates whether CloudWatch Contributor Insights are to be enabled (true) or disabled (false).",
  }),
}).annotate({
  description:
    "Configures contributor insights settings for a table or one of its indexes.",
  identifier: "ContributorInsightsSpecification",
});
interface S3BucketSource {
  readonly S3Bucket: string;
  readonly S3KeyPrefix?: string;
  readonly S3BucketOwner?: string;
}
const S3BucketSource = Schema.Struct({
  S3Bucket: Schema.String.annotate({
    description: "The S3 bucket that is being imported from.",
  }),
  S3KeyPrefix: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The key prefix shared by all S3 Objects that are being imported.",
    }),
  ),
  S3BucketOwner: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The account number of the S3 bucket that is being imported from. If the bucket is owned by the requester this is optional.",
    }),
  ),
}).annotate({
  description: "The S3 bucket that is being imported from.",
  identifier: "S3BucketSource",
});
interface Csv {
  readonly Delimiter?: string;
  readonly HeaderList?: globalThis.ReadonlyArray<string>;
}
const Csv = Schema.Struct({
  Delimiter: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The delimiter used for separating items in the CSV file being imported.",
    }),
  ),
  HeaderList: Schema.optionalKey(
    Schema.Array(Schema.String)
      .annotate({
        description:
          "List of the headers used to specify a common header for all source CSV files being imported. If this field is specified then the first line of each CSV file is treated as data instead of the header. If this field is not specified the the first line of each CSV file is treated as the header.",
      })
      .check(
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
  ),
}).annotate({
  description:
    "The options for imported source files in CSV format. The values are Delimiter and HeaderList.",
  identifier: "Csv",
});
interface InputFormatOptions {
  readonly Csv?: Csv;
}
const InputFormatOptions = Schema.Struct({
  Csv: Schema.optionalKey(Csv),
}).annotate({
  description:
    "The format options for the data that was imported into the target table. There is one value, CsvOption.",
  identifier: "InputFormatOptions",
});
interface ImportSourceSpecification {
  readonly S3BucketSource: S3BucketSource;
  readonly InputFormat: string;
  readonly InputFormatOptions?: InputFormatOptions;
  readonly InputCompressionType?: string;
}
const ImportSourceSpecification = Schema.Struct({
  S3BucketSource: S3BucketSource,
  InputFormat: Schema.String.annotate({
    description:
      "The format of the source data. Valid values for ``ImportFormat`` are ``CSV``, ``DYNAMODB_JSON`` or ``ION``.",
  }),
  InputFormatOptions: Schema.optionalKey(InputFormatOptions),
  InputCompressionType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Type of compression to be used on the input coming from the imported table.",
    }),
  ),
}).annotate({
  description:
    "Specifies the properties of data being imported from the S3 bucket source to the table.",
  identifier: "ImportSourceSpecification",
});
type PointInTimeRecoverySpecification =
  | {
      readonly PointInTimeRecoveryEnabled?: boolean;
      readonly RecoveryPeriodInDays?: number;
    }
  | {
      readonly PointInTimeRecoveryEnabled: boolean;
      readonly RecoveryPeriodInDays?: number;
    };
const PointInTimeRecoverySpecification = Schema.Union([
  Schema.Struct({
    PointInTimeRecoveryEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Indicates whether point in time recovery is enabled (true) or disabled (false) on the table.",
      }),
    ),
    RecoveryPeriodInDays: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of preceding days for which continuous backups are taken and maintained. Your table data is only recoverable to any point-in-time from within the configured recovery period. This parameter is optional. If no value is provided, the value will default to 35.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(35).annotate({
            expected: "a value less than or equal to 35",
          }),
        ),
    ),
  })
    .annotate({
      description: "The settings used to enable point in time recovery.",
    })
    .check(
      Schema.isMaxProperties(0).annotate({
        expected: "a value with at most 0 entries",
      }),
    ),
  Schema.Struct({
    PointInTimeRecoveryEnabled: Schema.Boolean.annotate({
      description:
        "Indicates whether point in time recovery is enabled (true) or disabled (false) on the table.",
    }),
    RecoveryPeriodInDays: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "The number of preceding days for which continuous backups are taken and maintained. Your table data is only recoverable to any point-in-time from within the configured recovery period. This parameter is optional. If no value is provided, the value will default to 35.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(35).annotate({
            expected: "a value less than or equal to 35",
          }),
        ),
    ),
  }).annotate({
    description: "The settings used to enable point in time recovery.",
  }),
]).annotate({ identifier: "PointInTimeRecoverySpecification" });
interface ProvisionedThroughput {
  readonly WriteCapacityUnits: number;
  readonly ReadCapacityUnits: number;
}
const ProvisionedThroughput = Schema.Struct({
  WriteCapacityUnits: Schema.Number.annotate({
    description:
      "The maximum number of writes consumed per second before DynamoDB returns a ``ThrottlingException``. For more information, see [Specifying Read and Write Requirements](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html) in the *Amazon DynamoDB Developer Guide*.\n If read/write capacity mode is ``PAY_PER_REQUEST`` the value is set to 0.",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
  ReadCapacityUnits: Schema.Number.annotate({
    description:
      "The maximum number of strongly consistent reads consumed per second before DynamoDB returns a ``ThrottlingException``. For more information, see [Specifying Read and Write Requirements](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/ProvisionedThroughput.html) in the *Amazon DynamoDB Developer Guide*.\n If read/write capacity mode is ``PAY_PER_REQUEST`` the value is set to 0.",
  }).check(Schema.isInt().annotate({ expected: "an integer" })),
}).annotate({
  description:
    "Throughput for the specified table, which consists of values for ``ReadCapacityUnits`` and ``WriteCapacityUnits``. For more information about the contents of a provisioned throughput structure, see [Table ProvisionedThroughput](https://docs.aws.amazon.com/amazondynamodb/latest/APIReference/API_ProvisionedThroughput.html).",
  identifier: "ProvisionedThroughput",
});
type WarmThroughput =
  | {
      readonly ReadUnitsPerSecond: number;
      readonly WriteUnitsPerSecond?: number;
    }
  | {
      readonly WriteUnitsPerSecond: number;
      readonly ReadUnitsPerSecond?: number;
    };
const WarmThroughput = Schema.Union([
  Schema.Struct({
    ReadUnitsPerSecond: Schema.Number.annotate({
      description:
        "Represents the number of read operations your base table can instantaneously support.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    WriteUnitsPerSecond: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Represents the number of write operations your base table can instantaneously support.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
  }).annotate({
    description:
      "Provides visibility into the number of read and write operations your table or secondary index can instantaneously support. The settings can be modified using the ``UpdateTable`` operation to meet the throughput requirements of an upcoming peak event.",
  }),
  Schema.Struct({
    WriteUnitsPerSecond: Schema.Number.annotate({
      description:
        "Represents the number of write operations your base table can instantaneously support.",
    })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ),
    ReadUnitsPerSecond: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          "Represents the number of read operations your base table can instantaneously support.",
      })
        .check(Schema.isInt().annotate({ expected: "an integer" }))
        .check(
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
    ),
  }).annotate({
    description:
      "Provides visibility into the number of read and write operations your table or secondary index can instantaneously support. The settings can be modified using the ``UpdateTable`` operation to meet the throughput requirements of an upcoming peak event.",
  }),
]).annotate({ identifier: "WarmThroughput" });
interface AttributeDefinition {
  readonly AttributeType: string;
  readonly AttributeName: string;
}
const AttributeDefinition = Schema.Struct({
  AttributeType: Schema.String.annotate({
    description:
      "The data type for the attribute, where:\n  +  ``S`` - the attribute is of type String\n  +  ``N`` - the attribute is of type Number\n  +  ``B`` - the attribute is of type Binary",
  }),
  AttributeName: Schema.String.annotate({
    description: "A name for the attribute.",
  }),
}).annotate({
  description:
    "Represents an attribute for describing the schema for the table and indexes.",
  identifier: "AttributeDefinition",
});
type ResourceInputItems = globalThis.ReadonlyArray<AttributeDefinition>;
const ResourceInputItems = Schema.Array(AttributeDefinition)
  .annotate({
    description:
      "A list of attributes that describe the key schema for the table and indexes.\n This property is required to create a DDB table.\n Update requires: [Some interruptions](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-update-behaviors.html#update-some-interrupt). Replacement if you edit an existing AttributeDefinition.",
  })
  .check(
    Schema.isUnique().annotate({ expected: "an array with unique items" }),
  );
interface Projection {
  readonly NonKeyAttributes?: globalThis.ReadonlyArray<string>;
  readonly ProjectionType?: string;
}
const Projection = Schema.Struct({
  NonKeyAttributes: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Represents the non-key attribute names which will be projected into the index.\n For global and local secondary indexes, the total count of ``NonKeyAttributes`` summed across all of the secondary indexes, must not exceed 100. If you project the same attribute into two different indexes, this counts as two distinct attributes when determining the total. This limit only applies when you specify the ProjectionType of ``INCLUDE``. You still can specify the ProjectionType of ``ALL`` to project all attributes from the source table, even if the table has more than 100 attributes.",
    }),
  ),
  ProjectionType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The set of attributes that are projected into the index:\n  +  ``KEYS_ONLY`` - Only the index and primary keys are projected into the index.\n  +  ``INCLUDE`` - In addition to the attributes described in ``KEYS_ONLY``, the secondary index will include other non-key attributes that you specify.\n  +  ``ALL`` - All of the table attributes are projected into the index.\n  \n When using the DynamoDB console, ``ALL`` is selected by default.",
    }),
  ),
}).annotate({
  description:
    "Represents attributes that are copied (projected) from the table into an index. These are in addition to the primary key attributes and index key attributes, which are automatically projected.",
  identifier: "Projection",
});
interface KeySchema {
  readonly KeyType: string;
  readonly AttributeName: string;
}
const KeySchema = Schema.Struct({
  KeyType: Schema.String.annotate({
    description:
      'The role that this key attribute will assume:\n  +  ``HASH`` - partition key\n  +  ``RANGE`` - sort key\n  \n  The partition key of an item is also known as its *hash attribute*. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.\n The sort key of an item is also known as its *range attribute*. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.',
  }),
  AttributeName: Schema.String.annotate({
    description: "The name of a key attribute.",
  }),
}).annotate({
  description:
    "Represents *a single element* of a key schema. A key schema specifies the attributes that make up the primary key of a table, or the key attributes of an index.\n A ``KeySchemaElement`` represents exactly one attribute of the primary key. For example, a simple primary key would be represented by one ``KeySchemaElement`` (for the partition key). A composite primary key would require one ``KeySchemaElement`` for the partition key, and another ``KeySchemaElement`` for the sort key.\n A ``KeySchemaElement`` must be a scalar, top-level attribute (not a nested attribute). The data type must be one of String, Number, or Binary. The attribute cannot be nested within a List or a Map.",
  identifier: "KeySchema",
});
interface GlobalSecondaryIndex {
  readonly IndexName: string;
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly ContributorInsightsSpecification?: ContributorInsightsSpecification;
  readonly Projection: Projection;
  readonly ProvisionedThroughput?: ProvisionedThroughput;
  readonly KeySchema: globalThis.ReadonlyArray<KeySchema>;
  readonly WarmThroughput?: WarmThroughput;
}
const GlobalSecondaryIndex = Schema.Struct({
  IndexName: Schema.String.annotate({
    description:
      "The name of the global secondary index. The name must be unique among all other indexes on this table.",
  }),
  OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
  ContributorInsightsSpecification: Schema.optionalKey(
    ContributorInsightsSpecification,
  ),
  Projection: Projection,
  ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughput),
  KeySchema: Schema.Array(KeySchema)
    .annotate({
      description:
        'The complete key schema for a global secondary index, which consists of one or more pairs of attribute names and key types:\n  +  ``HASH`` - partition key\n  +  ``RANGE`` - sort key\n  \n  The partition key of an item is also known as its *hash attribute*. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.\n The sort key of an item is also known as its *range attribute*. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.',
    })
    .check(
      Schema.isUnique().annotate({ expected: "an array with unique items" }),
    ),
  WarmThroughput: Schema.optionalKey(WarmThroughput),
}).annotate({
  description: "Represents the properties of a global secondary index.",
  identifier: "GlobalSecondaryIndex",
});
type ResourceInputItems_1 = globalThis.ReadonlyArray<GlobalSecondaryIndex>;
const ResourceInputItems_1 = Schema.Array(GlobalSecondaryIndex).annotate({
  description:
    "Global secondary indexes to be created on the table. You can create up to 20 global secondary indexes.\n  If you update a table to include a new global secondary index, CFNlong initiates the index creation and then proceeds with the stack update. CFNlong doesn't wait for the index to complete creation because the backfilling phase can take a long time, depending on the size of the table. You can't use the index or update the table until the index's status is ``ACTIVE``. You can track its status by using the DynamoDB [DescribeTable](https://docs.aws.amazon.com/cli/latest/reference/dynamodb/describe-table.html) command.\n If you add or delete an index during an update, we recommend that you don't update any other resources. If your stack fails to update and is rolled back while adding a new index, you must manually delete the index. \n Updates are not supported. The following are exceptions:\n  +  If you update either the contributor insights specification or the provisioned throughput values of global secondary indexes, you can update the table without interruption.\n  +  You can delete or add one global secondary index without interruption. If you do both in the same update (for example, by changing the index's logical ID), the update fails.",
});
interface ResourcePolicy_1 {
  readonly PolicyDocument: {
    readonly [x: string]: ResourceInputJson;
  };
}
const ResourcePolicy_1 = Schema.Struct({
  PolicyDocument: Schema.Record(
    Schema.String,
    ResourceInputJsonSchema,
  ).annotate({
    description:
      "A resource-based policy document that contains permissions to add to the specified DDB table, index, or both. In a CFNshort template, you can provide the policy in JSON or YAML format because CFNshort converts YAML to JSON before submitting it to DDB. For more information about resource-based policies, see [Using resource-based policies for](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/access-control-resource-based.html) and [Resource-based policy examples](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-examples.html).",
  }),
}).annotate({
  description:
    "Creates or updates a resource-based policy document that contains the permissions for DDB resources, such as a table, its indexes, and stream. Resource-based policies let you define access permissions by specifying who has access to each resource, and the actions they are allowed to perform on each resource.\n In a CFNshort template, you can provide the policy in JSON or YAML format because CFNshort converts YAML to JSON before submitting it to DDB. For more information about resource-based policies, see [Using resource-based policies for](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/access-control-resource-based.html) and [Resource-based policy examples](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-examples.html).\n While defining resource-based policies in your CFNshort templates, the following considerations apply:\n  +  The maximum size supported for a resource-based policy document in JSON format is 20 KB. DDB counts whitespaces when calculating the size of a policy against this limit. \n  +  Resource-based policies don't support [drift detection](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html#). If you update a policy outside of the CFNshort stack template, you'll need to update the CFNshort stack with the changes.\n  +  Resource-based policies don't support out-of-band changes. If you add, update, or delete a policy outside of the CFNshort template, the change won't be overwritten if there are no changes to the policy within the template.\n For example, say that your template contains a resource-based policy, which you later update outside of the template. If you don't make any changes to the policy in the template, the updated policy in DDB won’t be synced with the policy in the template.\n Conversely, say that your template doesn’t contain a resource-based policy, but you add a policy outside of the template. This policy won’t be removed from DDB as long as you don’t add it to the template. When you add a policy to the template and update the stack, the existing policy in DDB will be updated to match the one defined in the template.\n  \n For a full list of all considerations, see [Resource-based policy considerations](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-considerations.html).",
  identifier: "ResourcePolicy_1",
});
interface LocalSecondaryIndex {
  readonly IndexName: string;
  readonly Projection: Projection;
  readonly KeySchema: globalThis.ReadonlyArray<KeySchema>;
}
const LocalSecondaryIndex = Schema.Struct({
  IndexName: Schema.String.annotate({
    description:
      "The name of the local secondary index. The name must be unique among all other indexes on this table.",
  }),
  Projection: Projection,
  KeySchema: Schema.Array(KeySchema)
    .annotate({
      description:
        'The complete key schema for the local secondary index, consisting of one or more pairs of attribute names and key types:\n  +  ``HASH`` - partition key\n  +  ``RANGE`` - sort key\n  \n  The partition key of an item is also known as its *hash attribute*. The term "hash attribute" derives from DynamoDB\'s usage of an internal hash function to evenly distribute data items across partitions, based on their partition key values.\n The sort key of an item is also known as its *range attribute*. The term "range attribute" derives from the way DynamoDB stores items with the same partition key physically close together, in sorted order by the sort key value.',
    })
    .check(
      Schema.isUnique().annotate({ expected: "an array with unique items" }),
    ),
}).annotate({
  description:
    "Represents the properties of a local secondary index. A local secondary index can only be created when its parent table is created.",
  identifier: "LocalSecondaryIndex",
});
type ResourceInputItems_2 = globalThis.ReadonlyArray<LocalSecondaryIndex>;
const ResourceInputItems_2 = Schema.Array(LocalSecondaryIndex).annotate({
  description:
    "Local secondary indexes to be created on the table. You can create up to 5 local secondary indexes. Each index is scoped to a given hash key value. The size of each hash key can be up to 10 gigabytes.",
});
type ResourceInputItems_3 = globalThis.ReadonlyArray<KeySchema>;
const ResourceInputItems_3 = Schema.Array(KeySchema).check(
  Schema.isUnique().annotate({ expected: "an array with unique items" }),
);
interface Tag {
  readonly Value: string;
  readonly Key: string;
}
const Tag = Schema.Struct({
  Value: Schema.String.annotate({
    description:
      "The value of the tag. Tag values are case-sensitive and can be null.",
  }),
  Key: Schema.String.annotate({
    description:
      "The key of the tag. Tag keys are case sensitive. Each DynamoDB table can only have up to one tag with the same key. If you try to add an existing tag (same key), the existing tag value will be updated to the new value.",
  }),
}).annotate({
  description:
    "Describes a tag. A tag is a key-value pair. You can add up to 50 tags to a single DynamoDB table. \n AWS-assigned tag names and values are automatically assigned the ``aws:`` prefix, which the user cannot assign. AWS-assigned tag names do not count towards the tag limit of 50. User-assigned tag names have the prefix ``user:`` in the Cost Allocation Report. You cannot backdate the application of a tag.\n For an overview on tagging DynamoDB resources, see [Tagging for DynamoDB](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Tagging.html) in the *Amazon DynamoDB Developer Guide*.",
  identifier: "Tag",
});
type ResourceInputItems_4 = globalThis.ReadonlyArray<Tag>;
const ResourceInputItems_4 = Schema.Array(Tag).annotate({
  description:
    "An array of key-value pairs to apply to this resource.\n For more information, see [Tag](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-resource-tags.html).",
});
interface TimeToLiveSpecification {
  readonly Enabled: boolean;
  readonly AttributeName?: string;
}
const TimeToLiveSpecification = Schema.Struct({
  Enabled: Schema.Boolean.annotate({
    description:
      "Indicates whether TTL is to be enabled (true) or disabled (false) on the table.",
  }),
  AttributeName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the TTL attribute used to store the expiration time for items in the table.\n   +  The ``AttributeName`` property is required when enabling the TTL, or when TTL is already enabled.\n  +  To update this property, you must first disable TTL and then enable TTL with the new attribute name.",
    }),
  ),
}).annotate({
  description:
    "Represents the settings used to enable or disable Time to Live (TTL) for the specified table.",
  identifier: "TimeToLiveSpecification",
});
interface SSESpecification_1 {
  readonly SSEEnabled: boolean;
  readonly SSEType?: string;
  readonly KMSMasterKeyId?: ResourceInputAlternatives;
}
const SSESpecification_1 = Schema.Struct({
  SSEEnabled: Schema.Boolean.annotate({
    description:
      "Indicates whether server-side encryption is done using an AWS managed key or an AWS owned key. If enabled (true), server-side encryption type is set to ``KMS`` and an AWS managed key is used (KMS charges apply). If disabled (false) or not specified, server-side encryption is set to AWS owned key.",
  }),
  SSEType: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Server-side encryption type. The only supported value is:\n  +  ``KMS`` - Server-side encryption that uses KMSlong. The key is stored in your account and is managed by KMS (KMS charges apply).",
    }),
  ),
  KMSMasterKeyId: Schema.optionalKey(ResourceInputAlternatives),
}).annotate({
  description: "Represents the settings used to enable server-side encryption.",
  identifier: "SSESpecification_1",
});
interface KinesisStreamSpecification_1 {
  readonly ApproximateCreationDateTimePrecision?: ResourceInputAlternatives_1;
  readonly StreamArn: string;
}
const KinesisStreamSpecification_1 = Schema.Struct({
  ApproximateCreationDateTimePrecision: Schema.optionalKey(
    ResourceInputAlternatives_1,
  ),
  StreamArn: Schema.String.annotate({
    description:
      "The ARN for a specific Kinesis data stream.\n Length Constraints: Minimum length of 37. Maximum length of 1024.",
  }),
}).annotate({
  description:
    "The Kinesis Data Streams configuration for the specified table.",
  identifier: "KinesisStreamSpecification_1",
});
interface ResourcePolicy_2 {
  readonly PolicyDocument: {
    readonly [x: string]: Schema.Json;
  };
}
const ResourcePolicy_2 = Schema.Struct({
  PolicyDocument: Schema.Record(
    Schema.String,
    Schema.Json.annotate({ expected: "JSON value" }),
  ).annotate({
    description:
      "A resource-based policy document that contains permissions to add to the specified DDB table, index, or both. In a CFNshort template, you can provide the policy in JSON or YAML format because CFNshort converts YAML to JSON before submitting it to DDB. For more information about resource-based policies, see [Using resource-based policies for](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/access-control-resource-based.html) and [Resource-based policy examples](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-examples.html).",
  }),
}).annotate({
  description:
    "Creates or updates a resource-based policy document that contains the permissions for DDB resources, such as a table, its indexes, and stream. Resource-based policies let you define access permissions by specifying who has access to each resource, and the actions they are allowed to perform on each resource.\n In a CFNshort template, you can provide the policy in JSON or YAML format because CFNshort converts YAML to JSON before submitting it to DDB. For more information about resource-based policies, see [Using resource-based policies for](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/access-control-resource-based.html) and [Resource-based policy examples](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-examples.html).\n While defining resource-based policies in your CFNshort templates, the following considerations apply:\n  +  The maximum size supported for a resource-based policy document in JSON format is 20 KB. DDB counts whitespaces when calculating the size of a policy against this limit. \n  +  Resource-based policies don't support [drift detection](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-stack-drift.html#). If you update a policy outside of the CFNshort stack template, you'll need to update the CFNshort stack with the changes.\n  +  Resource-based policies don't support out-of-band changes. If you add, update, or delete a policy outside of the CFNshort template, the change won't be overwritten if there are no changes to the policy within the template.\n For example, say that your template contains a resource-based policy, which you later update outside of the template. If you don't make any changes to the policy in the template, the updated policy in DDB won’t be synced with the policy in the template.\n Conversely, say that your template doesn’t contain a resource-based policy, but you add a policy outside of the template. This policy won’t be removed from DDB as long as you don’t add it to the template. When you add a policy to the template and update the stack, the existing policy in DDB will be updated to match the one defined in the template.\n  \n For a full list of all considerations, see [Resource-based policy considerations](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/rbac-considerations.html).",
  identifier: "ResourcePolicy_2",
});
interface StreamSpecification_1 {
  readonly StreamViewType: string;
  readonly ResourcePolicy?: ResourcePolicy_2;
}
const StreamSpecification_1 = Schema.Struct({
  StreamViewType: Schema.String.annotate({
    description:
      "When an item in the table is modified, ``StreamViewType`` determines what information is written to the stream for this table. Valid values for ``StreamViewType`` are:\n  +  ``KEYS_ONLY`` - Only the key attributes of the modified item are written to the stream.\n  +  ``NEW_IMAGE`` - The entire item, as it appears after it was modified, is written to the stream.\n  +  ``OLD_IMAGE`` - The entire item, as it appeared before it was modified, is written to the stream.\n  +  ``NEW_AND_OLD_IMAGES`` - Both the new and the old item images of the item are written to the stream.",
  }),
  ResourcePolicy: Schema.optionalKey(ResourcePolicy_2),
}).annotate({
  description:
    "Represents the DynamoDB Streams configuration for a table in DynamoDB.",
  identifier: "StreamSpecification_1",
});
export interface AWSTableProps {
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly SSESpecification?: SSESpecification;
  readonly KinesisStreamSpecification?: KinesisStreamSpecification;
  readonly StreamSpecification?: StreamSpecification;
  readonly ContributorInsightsSpecification?: ContributorInsightsSpecification;
  readonly ImportSourceSpecification?: ImportSourceSpecification;
  readonly PointInTimeRecoverySpecification?: PointInTimeRecoverySpecification;
  readonly ProvisionedThroughput?: ProvisionedThroughput;
  readonly WarmThroughput?: WarmThroughput;
  readonly TableName?: string;
  readonly AttributeDefinitions?: ResourceInputItems;
  readonly GlobalSecondaryIndexes?: ResourceInputItems_1;
  readonly BillingMode?: string;
  readonly ResourcePolicy?: ResourcePolicy_1;
  readonly LocalSecondaryIndexes?: ResourceInputItems_2;
  readonly KeySchema:
    | ResourceInputItems_3
    | {
        readonly [x: string]: ResourceInputJson;
      };
  readonly DeletionProtectionEnabled?: boolean;
  readonly TableClass?: string;
  readonly Tags?: ResourceInputItems_4;
  readonly TimeToLiveSpecification?: TimeToLiveSpecification;
}
export const AWSTableResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "dynamodb",
  resource: "table",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["TableName"], ["ImportSourceSpecification"]],
  },
  primaryIdentifier: ["/properties/TableName"],
});
export const AWSTablePropsSchema = annotateResourceSchema(
  Schema.Struct({
    OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
    SSESpecification: Schema.optionalKey(SSESpecification),
    KinesisStreamSpecification: Schema.optionalKey(KinesisStreamSpecification),
    StreamSpecification: Schema.optionalKey(StreamSpecification),
    ContributorInsightsSpecification: Schema.optionalKey(
      ContributorInsightsSpecification,
    ),
    ImportSourceSpecification: Schema.optionalKey(ImportSourceSpecification),
    PointInTimeRecoverySpecification: Schema.optionalKey(
      PointInTimeRecoverySpecification,
    ),
    ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughput),
    WarmThroughput: Schema.optionalKey(WarmThroughput),
    TableName: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "A name for the table. If you don't specify a name, CFNlong generates a unique physical ID and uses that ID for the table name. For more information, see [Name Type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).\n  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
      }),
    ),
    AttributeDefinitions: Schema.optionalKey(ResourceInputItems),
    GlobalSecondaryIndexes: Schema.optionalKey(ResourceInputItems_1),
    BillingMode: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Specify how you are charged for read and write throughput and how you manage capacity.\n Valid values include:\n  +  ``PAY_PER_REQUEST`` - We recommend using ``PAY_PER_REQUEST`` for most DynamoDB workloads. ``PAY_PER_REQUEST`` sets the billing mode to [On-demand capacity mode](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html). \n  +  ``PROVISIONED`` - We recommend using ``PROVISIONED`` for steady workloads with predictable growth where capacity requirements can be reliably forecasted. ``PROVISIONED`` sets the billing mode to [Provisioned capacity mode](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/provisioned-capacity-mode.html).\n  \n If not specified, the default is ``PROVISIONED``.",
      }),
    ),
    ResourcePolicy: Schema.optionalKey(ResourcePolicy_1),
    LocalSecondaryIndexes: Schema.optionalKey(ResourceInputItems_2),
    KeySchema: Schema.Union(
      [
        ResourceInputItems_3,
        Schema.Record(Schema.String, ResourceInputJsonSchema),
      ],
      { mode: "oneOf" },
    ).annotate({
      description:
        "Specifies the attributes that make up the primary key for the table. The attributes in the ``KeySchema`` property must also be defined in the ``AttributeDefinitions`` property.",
    }),
    DeletionProtectionEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          "Determines if a table is protected from deletion. When enabled, the table cannot be deleted by any user or process. This setting is disabled by default. For more information, see [Using deletion protection](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.Basics.html#WorkingWithTables.Basics.DeletionProtection) in the *Developer Guide*.",
      }),
    ),
    TableClass: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The table class of the new table. Valid values are ``STANDARD`` and ``STANDARD_INFREQUENT_ACCESS``.",
      }),
    ),
    Tags: Schema.optionalKey(ResourceInputItems_4),
    TimeToLiveSpecification: Schema.optionalKey(TimeToLiveSpecification),
  }),
  AWSTableResourceSchema,
);
export interface AWSTableOutputs {
  readonly Arn?: string;
  readonly StreamArn?: string;
  readonly TableName?: string;
}
export const AWSTableOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  StreamArn: Schema.optionalKey(Schema.String.annotate({ description: "" })),
  TableName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for the table. If you don't specify a name, CFNlong generates a unique physical ID and uses that ID for the table name. For more information, see [Name Type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).\n  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
    }),
  ),
});
export interface AWSTableRequest {
  readonly OnDemandThroughput?: OnDemandThroughput;
  readonly SSESpecification?: SSESpecification_1;
  readonly KinesisStreamSpecification?: KinesisStreamSpecification_1;
  readonly StreamSpecification?: StreamSpecification_1;
  readonly ContributorInsightsSpecification?: ContributorInsightsSpecification;
  readonly ImportSourceSpecification?: ImportSourceSpecification;
  readonly PointInTimeRecoverySpecification?: PointInTimeRecoverySpecification;
  readonly ProvisionedThroughput?: ProvisionedThroughput;
  readonly WarmThroughput?: WarmThroughput;
  readonly TableName?: string;
  readonly AttributeDefinitions?: ResourceInputItems;
  readonly GlobalSecondaryIndexes?: ResourceInputItems_1;
  readonly BillingMode?: string;
  readonly ResourcePolicy?: ResourcePolicy_2;
  readonly LocalSecondaryIndexes?: ResourceInputItems_2;
  readonly KeySchema:
    | ResourceInputItems_3
    | {
        readonly [x: string]: Schema.Json;
      };
  readonly DeletionProtectionEnabled?: boolean;
  readonly TableClass?: string;
  readonly Tags?: ResourceInputItems_4;
  readonly TimeToLiveSpecification?: TimeToLiveSpecification;
}
export const AWSTableRequestSchema = Schema.Struct({
  OnDemandThroughput: Schema.optionalKey(OnDemandThroughput),
  SSESpecification: Schema.optionalKey(SSESpecification_1),
  KinesisStreamSpecification: Schema.optionalKey(KinesisStreamSpecification_1),
  StreamSpecification: Schema.optionalKey(StreamSpecification_1),
  ContributorInsightsSpecification: Schema.optionalKey(
    ContributorInsightsSpecification,
  ),
  ImportSourceSpecification: Schema.optionalKey(ImportSourceSpecification),
  PointInTimeRecoverySpecification: Schema.optionalKey(
    PointInTimeRecoverySpecification,
  ),
  ProvisionedThroughput: Schema.optionalKey(ProvisionedThroughput),
  WarmThroughput: Schema.optionalKey(WarmThroughput),
  TableName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for the table. If you don't specify a name, CFNlong generates a unique physical ID and uses that ID for the table name. For more information, see [Name Type](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/aws-properties-name.html).\n  If you specify a name, you cannot perform updates that require replacement of this resource. You can perform updates that require no or some interruption. If you must replace the resource, specify a new name.",
    }),
  ),
  AttributeDefinitions: Schema.optionalKey(ResourceInputItems),
  GlobalSecondaryIndexes: Schema.optionalKey(ResourceInputItems_1),
  BillingMode: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specify how you are charged for read and write throughput and how you manage capacity.\n Valid values include:\n  +  ``PAY_PER_REQUEST`` - We recommend using ``PAY_PER_REQUEST`` for most DynamoDB workloads. ``PAY_PER_REQUEST`` sets the billing mode to [On-demand capacity mode](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/on-demand-capacity-mode.html). \n  +  ``PROVISIONED`` - We recommend using ``PROVISIONED`` for steady workloads with predictable growth where capacity requirements can be reliably forecasted. ``PROVISIONED`` sets the billing mode to [Provisioned capacity mode](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/provisioned-capacity-mode.html).\n  \n If not specified, the default is ``PROVISIONED``.",
    }),
  ),
  ResourcePolicy: Schema.optionalKey(ResourcePolicy_2),
  LocalSecondaryIndexes: Schema.optionalKey(ResourceInputItems_2),
  KeySchema: Schema.Union(
    [
      ResourceInputItems_3,
      Schema.Record(
        Schema.String,
        Schema.Json.annotate({ expected: "JSON value" }),
      ),
    ],
    { mode: "oneOf" },
  ).annotate({
    description:
      "Specifies the attributes that make up the primary key for the table. The attributes in the ``KeySchema`` property must also be defined in the ``AttributeDefinitions`` property.",
  }),
  DeletionProtectionEnabled: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Determines if a table is protected from deletion. When enabled, the table cannot be deleted by any user or process. This setting is disabled by default. For more information, see [Using deletion protection](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/WorkingWithTables.Basics.html#WorkingWithTables.Basics.DeletionProtection) in the *Developer Guide*.",
    }),
  ),
  TableClass: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The table class of the new table. Valid values are ``STANDARD`` and ``STANDARD_INFREQUENT_ACCESS``.",
    }),
  ),
  Tags: Schema.optionalKey(ResourceInputItems_4),
  TimeToLiveSpecification: Schema.optionalKey(TimeToLiveSpecification),
});
/**
 * The AWSTableRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSTableRelationshipIssues = [
  {
    propertyPath: ["SSESpecification", "KMSMasterKeyId"],
    sourceType: "AWS::KMS::Key",
    sourceProperties: [["Arn"], ["KeyId"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];
export const AWSTableResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("dynamodb"),
  resource: Schema.Literal("table"),
});
/**
 * The AWSTableResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSTableResource<Props = AWSTableProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "dynamodb";
  readonly resource: "table";
}> {
  constructor(
    key: ResourceKey,
    readonly props: Props,
    private readonly binding?: ResourceOutputBinding,
  ) {
    super({
      key,
      resourceType: {
        provider: "aws",
        service: "dynamodb",
        resource: "table",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Arn(): Required<AWSTableOutputs>["Arn"] {
    const value: Required<AWSTableOutputs>["Arn"] = ResourceOutputBinding.value(
      this.binding,
      this.key,
      "Arn",
      Schema.requiredKey(AWSTableOutputsSchema.fields.Arn),
    );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get StreamArn(): Required<AWSTableOutputs>["StreamArn"] {
    const value: Required<AWSTableOutputs>["StreamArn"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "StreamArn",
        Schema.requiredKey(AWSTableOutputsSchema.fields.StreamArn),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get TableName(): Required<AWSTableOutputs>["TableName"] {
    const value: Required<AWSTableOutputs>["TableName"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "TableName",
        Schema.requiredKey(AWSTableOutputsSchema.fields.TableName),
      );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSTableOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSTableOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSTableDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSTableResource<Props> {
  const resource: AWSTableResource<Props> = new AWSTableResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSTable resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSTable = Effect.fn("AWSTable")(function* (input: {
  logicalId: string;
  props: AWSTableProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSTablePropsSchema)(input.props);
  yield* declaration.registerEntity(AWSTableResourceTypeSchema, {
    propsSchema: AWSTablePropsSchema,
    requestSchema: AWSTableRequestSchema,
    outputsSchema: AWSTableOutputsSchema,
    props,
  });
  const resource: AWSTableResource = createAWSTableDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
