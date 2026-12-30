// Generated from the CloudFormation Registry resource schema. Do not edit.

import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceDeclaration,
  type ResourceEntity,
  ResourceGraphBuilder,
  ResourceInputJsonSchema,
  type ResourceKey,
  type ResourceLifecycleOptions,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import type { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const ResourceInputItems = Schema.Array(Schema.String).annotate({
  description:
    "A list of UTF-8 strings that specify the names of custom classifiers that are associated with the crawler.",
});

const SchemaChangePolicy = Schema.Struct({
  UpdateBehavior: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The update behavior when the crawler finds a changed schema. A value of LOG specifies that if a table or a partition already exists, and a change is detected, do not update it, only log that a change was detected. Add new tables and new partitions (including on existing tables). A value of UPDATE_IN_DATABASE specifies that if a table or partition already exists, and a change is detected, update it. Add new tables and partitions.",
    }),
  ),
  DeleteBehavior: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The deletion behavior when the crawler finds a deleted object. A value of LOG specifies that if a table or partition is found to no longer exist, do not delete it, only log that it was found to no longer exist. A value of DELETE_FROM_DATABASE specifies that if a table or partition is found to have been removed, delete it from the database. A value of DEPRECATE_IN_DATABASE specifies that if a table has been found to no longer exist, to add a property to the table that says 'DEPRECATED' and includes a timestamp with the time of deprecation.",
    }),
  ),
}).annotate({
  description:
    "The policy that specifies update and delete behaviors for the crawler. The policy tells the crawler what to do in the event that it detects a change in a table that already exists in the customer's database at the time of the crawl. The SchemaChangePolicy does not affect whether or how new tables and partitions are added. New tables and partitions are always created regardless of the SchemaChangePolicy on a crawler. The SchemaChangePolicy consists of two components, UpdateBehavior and DeleteBehavior.",
  identifier: "SchemaChangePolicy",
});

const RecrawlPolicy = Schema.Struct({
  RecrawlBehavior: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Specifies whether to crawl the entire dataset again or to crawl only folders that were added since the last crawler run. A value of CRAWL_EVERYTHING specifies crawling the entire dataset again. A value of CRAWL_NEW_FOLDERS_ONLY specifies crawling only folders that were added since the last crawler run. A value of CRAWL_EVENT_MODE specifies crawling only the changes identified by Amazon S3 events.",
    }),
  ),
}).annotate({
  description:
    "When crawling an Amazon S3 data source after the first crawl is complete, specifies whether to crawl the entire dataset again or to crawl only folders that were added since the last crawler run. For more information, see Incremental Crawls in AWS Glue in the developer guide.",
  identifier: "RecrawlPolicy",
});

const ResourceInputItems_1 = Schema.Array(Schema.String).annotate({
  description: "A list of glob patterns used to exclude from the crawl.",
});

const S3Target = Schema.Struct({
  ConnectionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of a connection which allows a job or crawler to access data in Amazon S3 within an Amazon Virtual Private Cloud environment (Amazon VPC).",
    }),
  ),
  Path: Schema.optionalKey(
    Schema.Union([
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
        description: "The path to the Amazon S3 target.",
      }),
    ]),
  ),
  SampleSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Sets the number of files in each leaf folder to be crawled when crawling sample files in a dataset. If not set, all the files are crawled. A valid value is an integer between 1 and 249.",
    }).check(Schema.isInt()),
  ),
  Exclusions: Schema.optionalKey(ResourceInputItems_1),
  DlqEventQueueArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("sqs"),
            resource: Schema.Literal("queue"),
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
          "A valid Amazon dead-letter SQS ARN. For example, arn:aws:sqs:region:account:deadLetterQueue.",
      }),
    ]),
  ),
  EventQueueArn: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("sqs"),
            resource: Schema.Literal("queue"),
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
          "A valid Amazon SQS ARN. For example, arn:aws:sqs:region:account:sqs.",
      }),
    ]),
  ),
}).annotate({
  description:
    "Specifies a data store in Amazon Simple Storage Service (Amazon S3).",
  identifier: "S3Target",
});

const ResourceInputItems_2 = Schema.Array(Schema.String).annotate({
  description: "A list of the tables to be synchronized.",
});

const CatalogTarget = Schema.Struct({
  ConnectionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the connection for an Amazon S3-backed Data Catalog table to be a target of the crawl when using a Catalog connection type paired with a NETWORK Connection type.",
    }),
  ),
  DatabaseName: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("glue"),
            resource: Schema.Literal("database"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["Id"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The name of the database to be synchronized.",
      }),
    ]),
  ),
  DlqEventQueueArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A valid Amazon dead-letter SQS ARN. For example, arn:aws:sqs:region:account:deadLetterQueue.",
    }),
  ),
  Tables: Schema.optionalKey(ResourceInputItems_2),
  EventQueueArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A valid Amazon SQS ARN. For example, arn:aws:sqs:region:account:sqs.",
    }),
  ),
}).annotate({
  description: "Specifies an AWS Glue Data Catalog target.",
  identifier: "CatalogTarget",
});

const DeltaTarget = Schema.Struct({
  ConnectionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the connection to use to connect to the Delta table target.",
    }),
  ),
  CreateNativeDeltaTable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether the crawler will create native tables, to allow integration with query engines that support querying of the Delta transaction log directly.",
    }),
  ),
  WriteManifest: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to write the manifest files to the Delta table path.",
    }),
  ),
  DeltaTables: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "A list of the Amazon S3 paths to the Delta tables.",
      }),
    ).annotate({ description: "" }),
  ),
}).annotate({
  description:
    "Specifies a Delta data store to crawl one or more Delta tables.",
  identifier: "DeltaTarget",
});

const ResourceInputItems_3 = Schema.Array(DeltaTarget).annotate({
  description: "Specifies an array of Delta data store targets.",
});

const MongoDBTarget = Schema.Struct({
  ConnectionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the connection to use to connect to the Amazon DocumentDB or MongoDB target.",
    }),
  ),
  Path: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The path of the Amazon DocumentDB or MongoDB target (database/collection).",
    }),
  ),
}).annotate({
  description: "Specifies an Amazon DocumentDB or MongoDB data store to crawl.",
  identifier: "MongoDBTarget",
});

const ResourceInputItems_4 = Schema.Array(MongoDBTarget).annotate({
  description: "A list of Mongo DB targets.",
});

const JdbcTarget = Schema.Struct({
  ConnectionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the connection to use to connect to the JDBC target.",
    }),
  ),
  Path: Schema.optionalKey(
    Schema.String.annotate({ description: "The path of the JDBC target." }),
  ),
  Exclusions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "A list of glob patterns used to exclude from the crawl. For more information, see Catalog Tables with a Crawler.",
    }),
  ),
  EnableAdditionalMetadata: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "Specify a value of RAWTYPES or COMMENTS to enable additional metadata in table responses. RAWTYPES provides the native-level datatype. COMMENTS provides comments associated with a column or table in the database.\n\nIf you do not need additional metadata, keep the field empty.",
    }),
  ),
}).annotate({
  description: "Specifies a JDBC data store to crawl.",
  identifier: "JdbcTarget",
});

const ResourceInputItems_5 = Schema.Array(JdbcTarget).annotate({
  description: "Specifies JDBC targets.",
});

const DynamoDBTarget = Schema.Struct({
  Path: Schema.optionalKey(
    Schema.Union([
      Schema.Union([
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("dynamodb"),
            resource: Schema.Literal("table"),
          }),
          {
            value: null,
            outputs: [
              {
                source: ["TableName"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.annotate({
        description: "The name of the DynamoDB table to crawl.",
      }),
    ]),
  ),
  ScanAll: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to scan all the records, or to sample rows from the table. Scanning all the records can take a long time when the table is not a high throughput table. A value of true means to scan all records, while a value of false means to sample the records. If no value is specified, the value defaults to true.",
    }),
  ),
  ScanRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The percentage of the configured read capacity units to use by the AWS Glue crawler. Read capacity units is a term defined by DynamoDB, and is a numeric value that acts as rate limiter for the number of reads that can be performed on that table per second.\n\nThe valid values are null or a value between 0.1 to 1.5. A null value is used when user does not provide a value, and defaults to 0.5 of the configured Read Capacity Unit (for provisioned tables), or 0.25 of the max configured Read Capacity Unit (for tables using on-demand mode).",
    }).check(Schema.isFinite()),
  ),
}).annotate({
  description: "Specifies an Amazon DynamoDB table to crawl.",
  identifier: "DynamoDBTarget",
});

const IcebergTarget = Schema.Struct({
  ConnectionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the connection to use to connect to the Iceberg target.",
    }),
  ),
  Paths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "One or more Amazon S3 paths that contains Iceberg metadata folders as s3://bucket/prefix .",
    }),
  ),
  Exclusions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "A list of global patterns used to exclude from the crawl.",
    }),
  ),
  MaximumTraversalDepth: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum depth of Amazon S3 paths that the crawler can traverse to discover the Iceberg metadata folder in your Amazon S3 path. Used to limit the crawler run time.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description: "Specifies Apache Iceberg data store targets.",
  identifier: "IcebergTarget",
});

const ResourceInputItems_6 = Schema.Array(IcebergTarget).annotate({
  description: "Specifies Apache Iceberg data store targets.",
});

const HudiTarget = Schema.Struct({
  ConnectionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the connection to use to connect to the Hudi target.",
    }),
  ),
  Paths: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description:
        "One or more Amazon S3 paths that contains Hudi metadata folders as s3://bucket/prefix .",
    }),
  ),
  Exclusions: Schema.optionalKey(
    Schema.Array(Schema.String).annotate({
      description: "A list of global patterns used to exclude from the crawl.",
    }),
  ),
  MaximumTraversalDepth: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum depth of Amazon S3 paths that the crawler can traverse to discover the Hudi metadata folder in your Amazon S3 path. Used to limit the crawler run time.",
    }).check(Schema.isInt()),
  ),
}).annotate({
  description: "Specifies Apache Hudi data store targets.",
  identifier: "HudiTarget",
});

const ResourceInputItems_7 = Schema.Array(HudiTarget).annotate({
  description: "Specifies Apache Hudi data store targets.",
});

const Targets = Schema.Struct({
  S3Targets: Schema.optionalKey(
    Schema.Array(S3Target).annotate({
      description:
        "Specifies Amazon Simple Storage Service (Amazon S3) targets.",
    }),
  ),
  CatalogTargets: Schema.optionalKey(
    Schema.Array(CatalogTarget).annotate({
      description: "Specifies AWS Glue Data Catalog targets.",
    }),
  ),
  DeltaTargets: Schema.optionalKey(ResourceInputItems_3),
  MongoDBTargets: Schema.optionalKey(ResourceInputItems_4),
  JdbcTargets: Schema.optionalKey(ResourceInputItems_5),
  DynamoDBTargets: Schema.optionalKey(
    Schema.Array(DynamoDBTarget).annotate({
      description: "Specifies Amazon DynamoDB targets.",
    }),
  ),
  IcebergTargets: Schema.optionalKey(ResourceInputItems_6),
  HudiTargets: Schema.optionalKey(ResourceInputItems_7),
}).annotate({
  description: "Specifies data stores to crawl.",
  identifier: "Targets",
});

const LakeFormationConfiguration = Schema.Struct({
  UseLakeFormationCredentials: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Specifies whether to use AWS Lake Formation credentials for the crawler instead of the IAM role credentials.",
    }),
  ),
  AccountId: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Required for cross account crawls. For same account crawls as the target data, this can be left as null.",
    }),
  ),
}).annotate({
  description:
    "Specifies AWS Lake Formation configuration settings for the crawler",
  identifier: "LakeFormationConfiguration",
});

const Schedule = Schema.Struct({
  ScheduleExpression: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A cron expression used to specify the schedule. For more information, see Time-Based Schedules for Jobs and Crawlers. For example, to run something every day at 12:15 UTC, specify cron(15 12 * * ? *).",
    }),
  ),
}).annotate({
  description:
    "A scheduling object using a cron statement to schedule an event.",
  identifier: "Schedule",
});

const S3Target_1 = Schema.Struct({
  ConnectionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of a connection which allows a job or crawler to access data in Amazon S3 within an Amazon Virtual Private Cloud environment (Amazon VPC).",
    }),
  ),
  Path: Schema.optionalKey(
    Schema.String.annotate({
      description: "The path to the Amazon S3 target.",
    }),
  ),
  SampleSize: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "Sets the number of files in each leaf folder to be crawled when crawling sample files in a dataset. If not set, all the files are crawled. A valid value is an integer between 1 and 249.",
    }).check(Schema.isInt()),
  ),
  Exclusions: Schema.optionalKey(ResourceInputItems_1),
  DlqEventQueueArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A valid Amazon dead-letter SQS ARN. For example, arn:aws:sqs:region:account:deadLetterQueue.",
    }),
  ),
  EventQueueArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A valid Amazon SQS ARN. For example, arn:aws:sqs:region:account:sqs.",
    }),
  ),
}).annotate({
  description:
    "Specifies a data store in Amazon Simple Storage Service (Amazon S3).",
  identifier: "S3Target_1",
});

const CatalogTarget_1 = Schema.Struct({
  ConnectionName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the connection for an Amazon S3-backed Data Catalog table to be a target of the crawl when using a Catalog connection type paired with a NETWORK Connection type.",
    }),
  ),
  DatabaseName: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the database to be synchronized.",
    }),
  ),
  DlqEventQueueArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A valid Amazon dead-letter SQS ARN. For example, arn:aws:sqs:region:account:deadLetterQueue.",
    }),
  ),
  Tables: Schema.optionalKey(ResourceInputItems_2),
  EventQueueArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A valid Amazon SQS ARN. For example, arn:aws:sqs:region:account:sqs.",
    }),
  ),
}).annotate({
  description: "Specifies an AWS Glue Data Catalog target.",
  identifier: "CatalogTarget_1",
});

const DynamoDBTarget_1 = Schema.Struct({
  Path: Schema.optionalKey(
    Schema.String.annotate({
      description: "The name of the DynamoDB table to crawl.",
    }),
  ),
  ScanAll: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Indicates whether to scan all the records, or to sample rows from the table. Scanning all the records can take a long time when the table is not a high throughput table. A value of true means to scan all records, while a value of false means to sample the records. If no value is specified, the value defaults to true.",
    }),
  ),
  ScanRate: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The percentage of the configured read capacity units to use by the AWS Glue crawler. Read capacity units is a term defined by DynamoDB, and is a numeric value that acts as rate limiter for the number of reads that can be performed on that table per second.\n\nThe valid values are null or a value between 0.1 to 1.5. A null value is used when user does not provide a value, and defaults to 0.5 of the configured Read Capacity Unit (for provisioned tables), or 0.25 of the max configured Read Capacity Unit (for tables using on-demand mode).",
    }).check(Schema.isFinite()),
  ),
}).annotate({
  description: "Specifies an Amazon DynamoDB table to crawl.",
  identifier: "DynamoDBTarget_1",
});

const Targets_1 = Schema.Struct({
  S3Targets: Schema.optionalKey(
    Schema.Array(S3Target_1).annotate({
      description:
        "Specifies Amazon Simple Storage Service (Amazon S3) targets.",
    }),
  ),
  CatalogTargets: Schema.optionalKey(
    Schema.Array(CatalogTarget_1).annotate({
      description: "Specifies AWS Glue Data Catalog targets.",
    }),
  ),
  DeltaTargets: Schema.optionalKey(ResourceInputItems_3),
  MongoDBTargets: Schema.optionalKey(ResourceInputItems_4),
  JdbcTargets: Schema.optionalKey(ResourceInputItems_5),
  DynamoDBTargets: Schema.optionalKey(
    Schema.Array(DynamoDBTarget_1).annotate({
      description: "Specifies Amazon DynamoDB targets.",
    }),
  ),
  IcebergTargets: Schema.optionalKey(ResourceInputItems_6),
  HudiTargets: Schema.optionalKey(ResourceInputItems_7),
}).annotate({
  description: "Specifies data stores to crawl.",
  identifier: "Targets_1",
});

export type AWSCrawlerProps = typeof AWSCrawlerPropsSchema.Type;

export const AWSCrawlerResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "glue",
  resource: "crawler",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [["Name"]],
  },
  primaryIdentifier: ["/properties/Name"],
});

export const AWSCrawlerPropsSchema = annotateResourceSchema(
  Schema.Struct({
    Classifiers: Schema.optionalKey(ResourceInputItems),
    Description: Schema.optionalKey(
      Schema.String.annotate({ description: "A description of the crawler." }),
    ),
    SchemaChangePolicy: Schema.optionalKey(SchemaChangePolicy),
    Configuration: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "Crawler configuration information. This versioned JSON string allows users to specify aspects of a crawler's behavior.",
      }),
    ),
    RecrawlPolicy: Schema.optionalKey(RecrawlPolicy),
    DatabaseName: Schema.optionalKey(
      Schema.Union([
        Schema.Union([
          ResourceReferenceSchema(
            Schema.Struct({
              provider: Schema.Literal("aws"),
              service: Schema.Literal("glue"),
              resource: Schema.Literal("database"),
            }),
            {
              value: null,
              outputs: [
                {
                  source: ["Id"],
                  target: [],
                },
              ],
            },
          ).annotate({ expected: "ResourceEntity" }),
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
            "The name of the database in which the crawler's output is stored.",
        }),
      ]),
    ),
    Targets: Targets,
    CrawlerSecurityConfiguration: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The name of the SecurityConfiguration structure to be used by this crawler.",
      }),
    ),
    Name: Schema.optionalKey(
      Schema.String.annotate({ description: "The name of the crawler." }),
    ),
    Role: Schema.String.annotate({
      description:
        "The Amazon Resource Name (ARN) of an IAM role that's used to access customer resources, such as Amazon Simple Storage Service (Amazon S3) data.",
    }),
    LakeFormationConfiguration: Schema.optionalKey(LakeFormationConfiguration),
    Schedule: Schema.optionalKey(Schedule),
    TablePrefix: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The prefix added to the names of tables that are created.",
      }),
    ),
    Tags: Schema.optionalKey(
      Schema.Record(Schema.String, ResourceInputJsonSchema).annotate({
        description: "The tags to use with this crawler.",
      }),
    ),
  }),
  AWSCrawlerResourceSchema,
);

export type AWSCrawlerOutputs = typeof AWSCrawlerOutputsSchema.Type;

export const AWSCrawlerOutputsSchema = Schema.Struct({
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the crawler." }),
  ),
});

export type AWSCrawlerRequest = typeof AWSCrawlerRequestSchema.Type;

export const AWSCrawlerRequestSchema = Schema.Struct({
  Classifiers: Schema.optionalKey(ResourceInputItems),
  Description: Schema.optionalKey(
    Schema.String.annotate({ description: "A description of the crawler." }),
  ),
  SchemaChangePolicy: Schema.optionalKey(SchemaChangePolicy),
  Configuration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Crawler configuration information. This versioned JSON string allows users to specify aspects of a crawler's behavior.",
    }),
  ),
  RecrawlPolicy: Schema.optionalKey(RecrawlPolicy),
  DatabaseName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the database in which the crawler's output is stored.",
    }),
  ),
  Targets: Targets_1,
  CrawlerSecurityConfiguration: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The name of the SecurityConfiguration structure to be used by this crawler.",
    }),
  ),
  Name: Schema.optionalKey(
    Schema.String.annotate({ description: "The name of the crawler." }),
  ),
  Role: Schema.String.annotate({
    description:
      "The Amazon Resource Name (ARN) of an IAM role that's used to access customer resources, such as Amazon Simple Storage Service (Amazon S3) data.",
  }),
  LakeFormationConfiguration: Schema.optionalKey(LakeFormationConfiguration),
  Schedule: Schema.optionalKey(Schedule),
  TablePrefix: Schema.optionalKey(
    Schema.String.annotate({
      description: "The prefix added to the names of tables that are created.",
    }),
  ),
  Tags: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Json.annotate({ expected: "JSON value" }),
    ).annotate({ description: "The tags to use with this crawler." }),
  ),
});

/**
 * The AWSCrawlerRelationshipIssues constant lists ambiguous output choices.
 * Pass the raw AWS value for each listed field, or select a source
 * output in relationshipOverrides to enable resource references.
 */
export const AWSCrawlerRelationshipIssues = [
  {
    propertyPath: ["Role"],
    sourceType: "AWS::IAM::Role",
    sourceProperties: [["Arn"], ["RoleName"]],
    message:
      "Choose one of the permitted source properties before using a resource reference",
  },
];

/**
 * The AWSCrawlerResourceTypeSchema schema rejects a graph entry
 * for a different resource type. Its defaults supply the same type
 * when a caller creates a declaration from a key.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (tag)
 */
export const AWSCrawlerResourceTypeSchema = Schema.Struct({
  provider: Schema.tag("aws"),
  service: Schema.tag("glue"),
  resource: Schema.tag("crawler"),
});

/**
 * The AWSCrawlerResource class lets dependent declarations
 * refer to this resource before the provider assigns an ID.
 */
export class AWSCrawlerResource<
  Props = AWSCrawlerProps,
> extends ResourceDeclaration<typeof AWSCrawlerResourceTypeSchema.Type, Props> {
  /**
   * The Name getter reads the current applied value.
   * An absent value throws ResourceOutputResolutionMissing.
   */
  get Name() {
    return this.readOutput(
      "Name",
      Schema.requiredKey(AWSCrawlerOutputsSchema.fields.Name),
    );
  }
  /**
   * The output method lets a dependent request select a field
   * before apply can read its value from the current resource.
   */
  output<Name extends keyof typeof AWSCrawlerOutputsSchema.fields>(name: Name) {
    return this.outputReference(AWSCrawlerOutputsSchema.fields, name);
  }
}

/**
 * The createAWSCrawlerDeclaration function takes validated props.
 * Reading saved outputs requires the owning stack's binding.
 */
export function createAWSCrawlerDeclaration<Props>(
  source:
    | ResourceKey
    | ResourceEntity<typeof AWSCrawlerResourceTypeSchema.Type>,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSCrawlerResource<Props> {
  const fields = ResourceDeclaration.fields(
    () => AWSCrawlerResourceTypeSchema.make({}),
    source,
    props,
    binding,
  );
  return new AWSCrawlerResource(fields);
}

/**
 * The AWSCrawler function returns an entity that other resources
 * in this stack can reference. Invalid props fail before registration.
 *
 * @see refs/effect/packages/effect/src/Schema.ts (decodeEffect)
 */
export const AWSCrawler = Effect.fn("AWSCrawler")(function* (input: {
  logicalId: string;
  retainOnDelete?: boolean;
  lifecycle?: ResourceLifecycleOptions;
  props: AWSCrawlerProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const props = yield* Schema.decodeEffect(AWSCrawlerPropsSchema)(input.props);
  const declaration = yield* graph.resource({ logicalId: input.logicalId });
  const entity = yield* declaration.registerEntity(
    AWSCrawlerResourceTypeSchema,
    {
      propsSchema: AWSCrawlerPropsSchema,
      requestSchema: AWSCrawlerRequestSchema,
      outputsSchema: AWSCrawlerOutputsSchema,
      props,
      lifecycle: input.lifecycle,
      retainOnDelete: input.retainOnDelete,
    },
  );
  const resource: AWSCrawlerResource = createAWSCrawlerDeclaration(
    entity,
    props,
    declaration.outputs,
  );
  return resource;
});
