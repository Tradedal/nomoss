// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
// Generated from the CloudFormation Registry resource schema. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.
import { Effect, Schema } from "effect";
import {
  annotateResourceSchema,
  ResourceEntity,
  ResourceGraphBuilder,
  type ResourceKey,
  ResourceOutput,
  ResourceOutputSchema,
  ResourceReferenceSchema,
  ResourceSchemaAnnotationSchema,
} from "nomoss/core";
import { ResourceOutputBinding } from "nomoss/core/resource/resourceOutputBinding";

const resourcePattern_1 = Schema.isPattern(
  new globalThis.RegExp(
    "^(?!\\s*$).+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);
const resourcePattern_2 = Schema.isPattern(
  new globalThis.RegExp(
    "^[!#$%&'*+-.^_`|~0-9a-zA-Z]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);
const resourcePattern_3 = Schema.isPattern(
  new globalThis.RegExp(
    "^[ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);
const resourcePattern_4 = Schema.isPattern(
  new globalThis.RegExp(
    "^[^\\x00-\\x1F\\x7F]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);
const resourcePattern_5 = Schema.isPattern(
  new globalThis.RegExp(
    "^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);
const resourcePattern_6 = Schema.isPattern(
  new globalThis.RegExp(
    "^(^arn:aws([a-z]|-)*:firehose:([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}):(\\d{12}):deliverystream\\/.+)$",
    "u",
  ),
);
const resourcePattern_7 = Schema.isPattern(
  new globalThis.RegExp(
    "^(^arn:aws([a-z]|-)*:logs:([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}):(\\d{12}):log-group:.+)$",
    "u",
  ),
);
const resourcePattern_8 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)$",
    "u",
  ),
);
const resourcePattern_9 = Schema.isPattern(
  new globalThis.RegExp(
    "^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}):(\\d{12}):secret:.+)$",
    "u",
  ),
);
const resourcePattern_10 = Schema.isPattern(
  new globalThis.RegExp("^[\\s\\S]*$", "u"),
);
const resourcePattern_11 = Schema.isPattern(
  new globalThis.RegExp("^[a-zA-Z0-9-\\/*:_+=.@-]*$", "u"),
);
const resourcePattern_12 = Schema.isPattern(
  new globalThis.RegExp("^[^.]([a-zA-Z0-9\\-_.]+)$", "u"),
);
const resourcePattern_13 = Schema.isPattern(
  new globalThis.RegExp("^subnet-[0-9a-z]*$", "u"),
);
const resourcePattern_14 = Schema.isPattern(
  new globalThis.RegExp("^sg-[0-9a-zA-Z]*$", "u"),
);
const resourcePattern_15 = Schema.isPattern(
  new globalThis.RegExp(
    "^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}$",
    "u",
  ),
);
const resourcePattern_16 = Schema.isPattern(new globalThis.RegExp(".+", "u"));
const resourcePattern_17 = Schema.isPattern(
  new globalThis.RegExp(
    "^subnet-[0-9a-z]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);
const resourcePattern_18 = Schema.isPattern(
  new globalThis.RegExp(
    "^sg-[0-9a-zA-Z]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);
const resourcePattern_19 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);
const resourcePattern_20 = Schema.isPattern(
  new globalThis.RegExp(
    "^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}):(\\d{12}):secret:.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);
const resourcePattern_21 = Schema.isPattern(
  new globalThis.RegExp(
    "^[a-zA-Z0-9](-*[a-zA-Z0-9])*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    "u",
  ),
);
const resourcePattern_22 = Schema.isPattern(
  new globalThis.RegExp("^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$", "u"),
);
const resourcePattern_23 = Schema.isPattern(
  new globalThis.RegExp(
    "(?=[/\\.\\-_A-Za-z0-9]+)((?!aws\\.).*)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)",
    "u",
  ),
);
const resourcePattern_24 = Schema.isPattern(
  new globalThis.RegExp("^\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*$", "u"),
);
const resourcePattern_25 = Schema.isPattern(
  new globalThis.RegExp("^\\$(\\.[\\w_-]+(\\[(\\d+|\\*)\\])*)*$", "u"),
);
const resourcePattern_26 = Schema.isPattern(new globalThis.RegExp("^.*$", "u"));
const resourcePattern_27 = Schema.isPattern(
  new globalThis.RegExp(
    "^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)$",
    "u",
  ),
);
const resourcePattern_28 = Schema.isPattern(
  new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
);
const resourcePattern_29 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z0-9+=,.@\\-_/]+$",
    "u",
  ),
);
const resourcePattern_30 = Schema.isPattern(
  new globalThis.RegExp(
    "^smk:\\/\\/(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)$",
    "u",
  ),
);
const resourcePattern_31 = Schema.isPattern(
  new globalThis.RegExp(
    "^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
    "u",
  ),
);
type RequestedPipeState = "RUNNING" | "STOPPED";
const RequestedPipeState = Schema.Literals(["RUNNING", "STOPPED"]).annotate({
  identifier: "RequestedPipeState",
});
type ResourceInputItems = globalThis.ReadonlyArray<string>;
const ResourceInputItems = Schema.Array(
  Schema.String.check(
    resourcePattern_1.annotate({
      expected:
        "a string matching the RegExp ^(?!\\s*$).+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    }),
  ),
);
interface HeaderParametersMap {
  readonly [x: string]: string | ResourceOutput<string>;
}
const HeaderParametersMap = Schema.Record(
  Schema.String.check(
    resourcePattern_2.annotate({
      expected:
        "a string matching the RegExp ^[!#$%&'*+-.^_`|~0-9a-zA-Z]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    }),
  ),
  Schema.Union([
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        resourcePattern_3.annotate({
          expected:
            "a string matching the RegExp ^[ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
        }),
      ),
    ResourceOutputSchema(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          resourcePattern_3.annotate({
            expected:
              "a string matching the RegExp ^[ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
          }),
        ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "HeaderParametersMap" });
interface QueryStringParametersMap {
  readonly [x: string]: string | ResourceOutput<string>;
}
const QueryStringParametersMap = Schema.Record(
  Schema.String.check(
    resourcePattern_4.annotate({
      expected:
        "a string matching the RegExp ^[^\\x00-\\x1F\\x7F]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    }),
  ),
  Schema.Union([
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        resourcePattern_5.annotate({
          expected:
            "a string matching the RegExp ^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
        }),
      ),
    ResourceOutputSchema(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          resourcePattern_5.annotate({
            expected:
              "a string matching the RegExp ^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
          }),
        ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "QueryStringParametersMap" });
interface PipeEnrichmentHttpParameters {
  readonly PathParameterValues?: ResourceInputItems;
  readonly HeaderParameters?: HeaderParametersMap;
  readonly QueryStringParameters?: QueryStringParametersMap;
}
const PipeEnrichmentHttpParameters = Schema.Struct({
  PathParameterValues: Schema.optionalKey(ResourceInputItems),
  HeaderParameters: Schema.optionalKey(HeaderParametersMap),
  QueryStringParameters: Schema.optionalKey(QueryStringParametersMap),
}).annotate({ identifier: "PipeEnrichmentHttpParameters" });
interface PipeEnrichmentParameters {
  readonly InputTemplate?: string;
  readonly HttpParameters?: PipeEnrichmentHttpParameters;
}
const PipeEnrichmentParameters = Schema.Struct({
  InputTemplate: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(8192).annotate({
        expected: "a string with at most 8192 code points",
      }),
    ),
  ),
  HttpParameters: Schema.optionalKey(PipeEnrichmentHttpParameters),
}).annotate({ identifier: "PipeEnrichmentParameters" });
type S3OutputFormat = "json" | "plain" | "w3c";
const S3OutputFormat = Schema.Literals(["json", "plain", "w3c"]).annotate({
  identifier: "S3OutputFormat",
});
interface S3LogDestination {
  readonly BucketName?: string;
  readonly Prefix?: string;
  readonly BucketOwner?: string;
  readonly OutputFormat?: S3OutputFormat;
}
const S3LogDestination = Schema.Struct({
  BucketName: Schema.optionalKey(Schema.String),
  Prefix: Schema.optionalKey(Schema.String),
  BucketOwner: Schema.optionalKey(Schema.String),
  OutputFormat: Schema.optionalKey(S3OutputFormat),
}).annotate({ identifier: "S3LogDestination" });
interface FirehoseLogDestination {
  readonly DeliveryStreamArn?: string;
}
const FirehoseLogDestination = Schema.Struct({
  DeliveryStreamArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        resourcePattern_6.annotate({
          expected:
            "a string matching the RegExp ^(^arn:aws([a-z]|-)*:firehose:([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}):(\\d{12}):deliverystream\\/.+)$",
        }),
      ),
  ),
}).annotate({ identifier: "FirehoseLogDestination" });
interface CloudwatchLogsLogDestination {
  readonly LogGroupArn?: string;
}
const CloudwatchLogsLogDestination = Schema.Struct({
  LogGroupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        resourcePattern_7.annotate({
          expected:
            "a string matching the RegExp ^(^arn:aws([a-z]|-)*:logs:([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}):(\\d{12}):log-group:.+)$",
        }),
      ),
  ),
}).annotate({ identifier: "CloudwatchLogsLogDestination" });
type LogLevel = "OFF" | "ERROR" | "INFO" | "TRACE";
const LogLevel = Schema.Literals(["OFF", "ERROR", "INFO", "TRACE"]).annotate({
  identifier: "LogLevel",
});
type IncludeExecutionDataOption = "ALL";
const IncludeExecutionDataOption = Schema.Literal("ALL").annotate({
  identifier: "IncludeExecutionDataOption",
});
interface PipeLogConfiguration {
  readonly S3LogDestination?: S3LogDestination;
  readonly FirehoseLogDestination?: FirehoseLogDestination;
  readonly CloudwatchLogsLogDestination?: CloudwatchLogsLogDestination;
  readonly Level?: LogLevel;
  readonly IncludeExecutionData?: globalThis.ReadonlyArray<IncludeExecutionDataOption>;
}
const PipeLogConfiguration = Schema.Struct({
  S3LogDestination: Schema.optionalKey(S3LogDestination),
  FirehoseLogDestination: Schema.optionalKey(FirehoseLogDestination),
  CloudwatchLogsLogDestination: Schema.optionalKey(
    CloudwatchLogsLogDestination,
  ),
  Level: Schema.optionalKey(LogLevel),
  IncludeExecutionData: Schema.optionalKey(
    Schema.Array(IncludeExecutionDataOption).check(
      Schema.isUnique().annotate({ expected: "an array with unique items" }),
    ),
  ),
}).annotate({ identifier: "PipeLogConfiguration" });
interface Filter {
  readonly Pattern?: string;
}
const Filter = Schema.Struct({
  Pattern: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(4096).annotate({
        expected: "a string with at most 4096 code points",
      }),
    ),
  ),
}).annotate({ identifier: "Filter" });
interface FilterCriteria {
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
}
const FilterCriteria = Schema.Struct({
  Filters: Schema.optionalKey(
    Schema.Array(Filter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
}).annotate({ identifier: "FilterCriteria" });
interface DeadLetterConfig {
  readonly Arn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sqs";
        readonly resource: "queue";
      }>
    | string;
}
const DeadLetterConfig = Schema.Struct({
  Arn: Schema.optionalKey(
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
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          resourcePattern_8.annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)$",
          }),
        ),
    ]),
  ),
}).annotate({ identifier: "DeadLetterConfig" });
type OnPartialBatchItemFailureStreams = "AUTOMATIC_BISECT";
const OnPartialBatchItemFailureStreams = Schema.Literal(
  "AUTOMATIC_BISECT",
).annotate({ identifier: "OnPartialBatchItemFailureStreams" });
type KinesisStreamStartPosition = "TRIM_HORIZON" | "LATEST" | "AT_TIMESTAMP";
const KinesisStreamStartPosition = Schema.Literals([
  "TRIM_HORIZON",
  "LATEST",
  "AT_TIMESTAMP",
]).annotate({ identifier: "KinesisStreamStartPosition" });
interface PipeSourceKinesisStreamParameters {
  readonly BatchSize?: number;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly OnPartialBatchItemFailure?: OnPartialBatchItemFailureStreams;
  readonly MaximumBatchingWindowInSeconds?: number;
  readonly MaximumRecordAgeInSeconds?: number;
  readonly MaximumRetryAttempts?: number;
  readonly ParallelizationFactor?: number;
  readonly StartingPosition: KinesisStreamStartPosition;
  readonly StartingPositionTimestamp?: string;
}
const PipeSourceKinesisStreamParameters = Schema.Struct({
  BatchSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  ),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig),
  OnPartialBatchItemFailure: Schema.optionalKey(
    OnPartialBatchItemFailureStreams,
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(300).annotate({
        expected: "a value less than or equal to 300",
      }),
    ),
  ),
  MaximumRecordAgeInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(-1).annotate({
        expected: "a value greater than or equal to -1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(604800).annotate({
        expected: "a value less than or equal to 604800",
      }),
    ),
  ),
  MaximumRetryAttempts: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(-1).annotate({
        expected: "a value greater than or equal to -1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  ),
  ParallelizationFactor: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  ),
  StartingPosition: KinesisStreamStartPosition,
  StartingPositionTimestamp: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "PipeSourceKinesisStreamParameters" });
interface DeadLetterConfig_1 {
  readonly Arn?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sqs";
        readonly resource: "queue";
      }>
    | string;
}
const DeadLetterConfig_1 = Schema.Struct({
  Arn: Schema.optionalKey(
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
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          resourcePattern_8.annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)$",
          }),
        ),
    ]),
  ),
}).annotate({ identifier: "DeadLetterConfig_1" });
type DynamoDBStreamStartPosition = "TRIM_HORIZON" | "LATEST";
const DynamoDBStreamStartPosition = Schema.Literals([
  "TRIM_HORIZON",
  "LATEST",
]).annotate({ identifier: "DynamoDBStreamStartPosition" });
interface PipeSourceDynamoDBStreamParameters {
  readonly BatchSize?: number;
  readonly DeadLetterConfig?: DeadLetterConfig_1;
  readonly OnPartialBatchItemFailure?: OnPartialBatchItemFailureStreams;
  readonly MaximumBatchingWindowInSeconds?: number;
  readonly MaximumRecordAgeInSeconds?: number;
  readonly MaximumRetryAttempts?: number;
  readonly ParallelizationFactor?: number;
  readonly StartingPosition: DynamoDBStreamStartPosition;
}
const PipeSourceDynamoDBStreamParameters = Schema.Struct({
  BatchSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  ),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig_1),
  OnPartialBatchItemFailure: Schema.optionalKey(
    OnPartialBatchItemFailureStreams,
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(300).annotate({
        expected: "a value less than or equal to 300",
      }),
    ),
  ),
  MaximumRecordAgeInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(-1).annotate({
        expected: "a value greater than or equal to -1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(604800).annotate({
        expected: "a value less than or equal to 604800",
      }),
    ),
  ),
  MaximumRetryAttempts: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(-1).annotate({
        expected: "a value greater than or equal to -1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  ),
  ParallelizationFactor: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  ),
  StartingPosition: DynamoDBStreamStartPosition,
}).annotate({ identifier: "PipeSourceDynamoDBStreamParameters" });
interface PipeSourceSqsQueueParameters {
  readonly BatchSize?: number;
  readonly MaximumBatchingWindowInSeconds?: number;
}
const PipeSourceSqsQueueParameters = Schema.Struct({
  BatchSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(300).annotate({
        expected: "a value less than or equal to 300",
      }),
    ),
  ),
}).annotate({ identifier: "PipeSourceSqsQueueParameters" });
interface MQBrokerAccessCredentials {
  readonly BasicAuth: string;
}
const MQBrokerAccessCredentials = Schema.Union(
  [
    Schema.Struct({
      BasicAuth: Schema.String.annotate({
        description:
          "Optional SecretManager ARN which stores the database credentials",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          resourcePattern_9.annotate({
            expected:
              "a string matching the RegExp ^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}):(\\d{12}):secret:.+)$",
          }),
        ),
    }).annotate({ title: "BasicAuth" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "MQBrokerAccessCredentials" });
interface PipeSourceActiveMQBrokerParameters {
  readonly Credentials: MQBrokerAccessCredentials;
  readonly QueueName: string;
  readonly BatchSize?: number;
  readonly MaximumBatchingWindowInSeconds?: number;
}
const PipeSourceActiveMQBrokerParameters = Schema.Struct({
  Credentials: MQBrokerAccessCredentials,
  QueueName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
    )
    .check(
      resourcePattern_10.annotate({
        expected: "a string matching the RegExp ^[\\s\\S]*$",
      }),
    ),
  BatchSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(300).annotate({
        expected: "a value less than or equal to 300",
      }),
    ),
  ),
}).annotate({ identifier: "PipeSourceActiveMQBrokerParameters" });
interface PipeSourceRabbitMQBrokerParameters {
  readonly Credentials: MQBrokerAccessCredentials;
  readonly QueueName: string;
  readonly VirtualHost?: string;
  readonly BatchSize?: number;
  readonly MaximumBatchingWindowInSeconds?: number;
}
const PipeSourceRabbitMQBrokerParameters = Schema.Struct({
  Credentials: MQBrokerAccessCredentials,
  QueueName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1000).annotate({
        expected: "a string with at most 1000 code points",
      }),
    )
    .check(
      resourcePattern_10.annotate({
        expected: "a string matching the RegExp ^[\\s\\S]*$",
      }),
    ),
  VirtualHost: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        resourcePattern_11.annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-\\/*:_+=.@-]*$",
        }),
      ),
  ),
  BatchSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(300).annotate({
        expected: "a value less than or equal to 300",
      }),
    ),
  ),
}).annotate({ identifier: "PipeSourceRabbitMQBrokerParameters" });
type MSKStartPosition = "TRIM_HORIZON" | "LATEST";
const MSKStartPosition = Schema.Literals(["TRIM_HORIZON", "LATEST"]).annotate({
  identifier: "MSKStartPosition",
});
type MSKAccessCredentials =
  | {
      readonly SaslScram512Auth: string;
    }
  | {
      readonly ClientCertificateTlsAuth: string;
    };
const MSKAccessCredentials = Schema.Union(
  [
    Schema.Struct({
      SaslScram512Auth: Schema.String.annotate({
        description:
          "Optional SecretManager ARN which stores the database credentials",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          resourcePattern_9.annotate({
            expected:
              "a string matching the RegExp ^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}):(\\d{12}):secret:.+)$",
          }),
        ),
    }).annotate({ title: "SaslScram512Auth" }),
    Schema.Struct({
      ClientCertificateTlsAuth: Schema.String.annotate({
        description:
          "Optional SecretManager ARN which stores the database credentials",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          resourcePattern_9.annotate({
            expected:
              "a string matching the RegExp ^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}):(\\d{12}):secret:.+)$",
          }),
        ),
    }).annotate({ title: "ClientCertificateTlsAuth" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "MSKAccessCredentials" });
interface PipeSourceManagedStreamingKafkaParameters {
  readonly TopicName: string;
  readonly StartingPosition?: MSKStartPosition;
  readonly BatchSize?: number;
  readonly MaximumBatchingWindowInSeconds?: number;
  readonly ConsumerGroupID?: string;
  readonly Credentials?: MSKAccessCredentials;
}
const PipeSourceManagedStreamingKafkaParameters = Schema.Struct({
  TopicName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(249).annotate({
        expected: "a string with at most 249 code points",
      }),
    )
    .check(
      resourcePattern_12.annotate({
        expected: "a string matching the RegExp ^[^.]([a-zA-Z0-9\\-_.]+)$",
      }),
    ),
  StartingPosition: Schema.optionalKey(MSKStartPosition),
  BatchSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(300).annotate({
        expected: "a value less than or equal to 300",
      }),
    ),
  ),
  ConsumerGroupID: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        resourcePattern_11.annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-\\/*:_+=.@-]*$",
        }),
      ),
  ),
  Credentials: Schema.optionalKey(MSKAccessCredentials),
}).annotate({ identifier: "PipeSourceManagedStreamingKafkaParameters" });
type SelfManagedKafkaStartPosition = "TRIM_HORIZON" | "LATEST";
const SelfManagedKafkaStartPosition = Schema.Literals([
  "TRIM_HORIZON",
  "LATEST",
]).annotate({ identifier: "SelfManagedKafkaStartPosition" });
type SelfManagedKafkaAccessConfigurationCredentials =
  | {
      readonly BasicAuth: string;
    }
  | {
      readonly SaslScram512Auth: string;
    }
  | {
      readonly SaslScram256Auth: string;
    }
  | {
      readonly ClientCertificateTlsAuth: string;
    };
const SelfManagedKafkaAccessConfigurationCredentials = Schema.Union(
  [
    Schema.Struct({
      BasicAuth: Schema.String.annotate({
        description:
          "Optional SecretManager ARN which stores the database credentials",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          resourcePattern_9.annotate({
            expected:
              "a string matching the RegExp ^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}):(\\d{12}):secret:.+)$",
          }),
        ),
    }).annotate({ title: "BasicAuth" }),
    Schema.Struct({
      SaslScram512Auth: Schema.String.annotate({
        description:
          "Optional SecretManager ARN which stores the database credentials",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          resourcePattern_9.annotate({
            expected:
              "a string matching the RegExp ^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}):(\\d{12}):secret:.+)$",
          }),
        ),
    }).annotate({ title: "SaslScram512Auth" }),
    Schema.Struct({
      SaslScram256Auth: Schema.String.annotate({
        description:
          "Optional SecretManager ARN which stores the database credentials",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          resourcePattern_9.annotate({
            expected:
              "a string matching the RegExp ^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}):(\\d{12}):secret:.+)$",
          }),
        ),
    }).annotate({ title: "SaslScram256Auth" }),
    Schema.Struct({
      ClientCertificateTlsAuth: Schema.String.annotate({
        description:
          "Optional SecretManager ARN which stores the database credentials",
      })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          resourcePattern_9.annotate({
            expected:
              "a string matching the RegExp ^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}):(\\d{12}):secret:.+)$",
          }),
        ),
    }).annotate({ title: "ClientCertificateTlsAuth" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "SelfManagedKafkaAccessConfigurationCredentials" });
interface SelfManagedKafkaAccessConfigurationVpc {
  readonly Subnets?: globalThis.ReadonlyArray<string>;
  readonly SecurityGroup?: globalThis.ReadonlyArray<string>;
}
const SelfManagedKafkaAccessConfigurationVpc = Schema.Struct({
  Subnets: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          resourcePattern_13.annotate({
            expected: "a string matching the RegExp ^subnet-[0-9a-z]*$",
          }),
        ),
    )
      .annotate({ description: "List of SubnetId." })
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(16).annotate({
          expected: "a value with a length of at most 16",
        }),
      ),
  ),
  SecurityGroup: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          resourcePattern_14.annotate({
            expected: "a string matching the RegExp ^sg-[0-9a-zA-Z]*$",
          }),
        ),
    )
      .annotate({ description: "List of SecurityGroupId." })
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
}).annotate({ identifier: "SelfManagedKafkaAccessConfigurationVpc" });
interface PipeSourceSelfManagedKafkaParameters {
  readonly TopicName: string;
  readonly StartingPosition?: SelfManagedKafkaStartPosition;
  readonly AdditionalBootstrapServers?: globalThis.ReadonlyArray<string>;
  readonly BatchSize?: number;
  readonly MaximumBatchingWindowInSeconds?: number;
  readonly ConsumerGroupID?: string;
  readonly Credentials?: SelfManagedKafkaAccessConfigurationCredentials;
  readonly ServerRootCaCertificate?: string;
  readonly Vpc?: SelfManagedKafkaAccessConfigurationVpc;
}
const PipeSourceSelfManagedKafkaParameters = Schema.Struct({
  TopicName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(249).annotate({
        expected: "a string with at most 249 code points",
      }),
    )
    .check(
      resourcePattern_12.annotate({
        expected: "a string matching the RegExp ^[^.]([a-zA-Z0-9\\-_.]+)$",
      }),
    ),
  StartingPosition: Schema.optionalKey(SelfManagedKafkaStartPosition),
  AdditionalBootstrapServers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(300).annotate({
            expected: "a string with at most 300 code points",
          }),
        )
        .check(
          resourcePattern_15.annotate({
            expected:
              "a string matching the RegExp ^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(2).annotate({
          expected: "a value with a length of at most 2",
        }),
      ),
  ),
  BatchSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(300).annotate({
        expected: "a value less than or equal to 300",
      }),
    ),
  ),
  ConsumerGroupID: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(200).annotate({
          expected: "a string with at most 200 code points",
        }),
      )
      .check(
        resourcePattern_11.annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9-\\/*:_+=.@-]*$",
        }),
      ),
  ),
  Credentials: Schema.optionalKey(
    SelfManagedKafkaAccessConfigurationCredentials,
  ),
  ServerRootCaCertificate: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional SecretManager ARN which stores the database credentials",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        resourcePattern_9.annotate({
          expected:
            "a string matching the RegExp ^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}):(\\d{12}):secret:.+)$",
        }),
      ),
  ),
  Vpc: Schema.optionalKey(SelfManagedKafkaAccessConfigurationVpc),
}).annotate({ identifier: "PipeSourceSelfManagedKafkaParameters" });
interface PipeSourceParameters {
  readonly FilterCriteria?: FilterCriteria;
  readonly KinesisStreamParameters?: PipeSourceKinesisStreamParameters;
  readonly DynamoDBStreamParameters?: PipeSourceDynamoDBStreamParameters;
  readonly SqsQueueParameters?: PipeSourceSqsQueueParameters;
  readonly ActiveMQBrokerParameters?: PipeSourceActiveMQBrokerParameters;
  readonly RabbitMQBrokerParameters?: PipeSourceRabbitMQBrokerParameters;
  readonly ManagedStreamingKafkaParameters?: PipeSourceManagedStreamingKafkaParameters;
  readonly SelfManagedKafkaParameters?: PipeSourceSelfManagedKafkaParameters;
}
const PipeSourceParameters = Schema.Struct({
  FilterCriteria: Schema.optionalKey(FilterCriteria),
  KinesisStreamParameters: Schema.optionalKey(
    PipeSourceKinesisStreamParameters,
  ),
  DynamoDBStreamParameters: Schema.optionalKey(
    PipeSourceDynamoDBStreamParameters,
  ),
  SqsQueueParameters: Schema.optionalKey(PipeSourceSqsQueueParameters),
  ActiveMQBrokerParameters: Schema.optionalKey(
    PipeSourceActiveMQBrokerParameters,
  ),
  RabbitMQBrokerParameters: Schema.optionalKey(
    PipeSourceRabbitMQBrokerParameters,
  ),
  ManagedStreamingKafkaParameters: Schema.optionalKey(
    PipeSourceManagedStreamingKafkaParameters,
  ),
  SelfManagedKafkaParameters: Schema.optionalKey(
    PipeSourceSelfManagedKafkaParameters,
  ),
}).annotate({ identifier: "PipeSourceParameters" });
interface TagMap {
  readonly [x: string]: string | ResourceOutput<string>;
}
const TagMap = Schema.Record(
  Schema.String.check(
    resourcePattern_16.annotate({
      expected: "a string matching the RegExp .+",
    }),
  ),
  Schema.Union([
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
    ResourceOutputSchema(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
)
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
  )
  .check(
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
      identifier: "TagMap",
    }),
  );
type PipeTargetInvocationType = "REQUEST_RESPONSE" | "FIRE_AND_FORGET";
const PipeTargetInvocationType = Schema.Literals([
  "REQUEST_RESPONSE",
  "FIRE_AND_FORGET",
]).annotate({ identifier: "PipeTargetInvocationType" });
interface PipeTargetLambdaFunctionParameters {
  readonly InvocationType?: PipeTargetInvocationType;
}
const PipeTargetLambdaFunctionParameters = Schema.Struct({
  InvocationType: Schema.optionalKey(PipeTargetInvocationType),
}).annotate({ identifier: "PipeTargetLambdaFunctionParameters" });
interface PipeTargetStateMachineParameters {
  readonly InvocationType?: PipeTargetInvocationType;
}
const PipeTargetStateMachineParameters = Schema.Struct({
  InvocationType: Schema.optionalKey(PipeTargetInvocationType),
}).annotate({ identifier: "PipeTargetStateMachineParameters" });
interface PipeTargetKinesisStreamParameters {
  readonly PartitionKey: string;
}
const PipeTargetKinesisStreamParameters = Schema.Struct({
  PartitionKey: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "PipeTargetKinesisStreamParameters" });
type LaunchType = "EC2" | "FARGATE" | "EXTERNAL";
const LaunchType = Schema.Literals(["EC2", "FARGATE", "EXTERNAL"]).annotate({
  identifier: "LaunchType",
});
type AssignPublicIp = "ENABLED" | "DISABLED";
const AssignPublicIp = Schema.Literals(["ENABLED", "DISABLED"]).annotate({
  identifier: "AssignPublicIp",
});
interface AwsVpcConfiguration {
  readonly Subnets: globalThis.ReadonlyArray<string>;
  readonly SecurityGroups?: globalThis.ReadonlyArray<string>;
  readonly AssignPublicIp?: AssignPublicIp;
}
const AwsVpcConfiguration = Schema.Struct({
  Subnets: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
      )
      .check(
        resourcePattern_17.annotate({
          expected:
            "a string matching the RegExp ^subnet-[0-9a-z]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(16).annotate({
        expected: "a value with a length of at most 16",
      }),
    ),
  SecurityGroups: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        )
        .check(
          resourcePattern_18.annotate({
            expected:
              "a string matching the RegExp ^sg-[0-9a-zA-Z]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  AssignPublicIp: Schema.optionalKey(AssignPublicIp),
}).annotate({ identifier: "AwsVpcConfiguration" });
interface NetworkConfiguration {
  readonly AwsvpcConfiguration?: AwsVpcConfiguration;
}
const NetworkConfiguration = Schema.Struct({
  AwsvpcConfiguration: Schema.optionalKey(AwsVpcConfiguration),
}).annotate({ identifier: "NetworkConfiguration" });
interface CapacityProviderStrategyItem {
  readonly CapacityProvider: string;
  readonly Weight?: number;
  readonly Base?: number;
}
const CapacityProviderStrategyItem = Schema.Struct({
  CapacityProvider: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  Weight: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(1000).annotate({
        expected: "a value less than or equal to 1000",
      }),
    ),
  ),
  Base: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(100000).annotate({
        expected: "a value less than or equal to 100000",
      }),
    ),
  ),
}).annotate({ identifier: "CapacityProviderStrategyItem" });
type PlacementConstraintType = "distinctInstance" | "memberOf";
const PlacementConstraintType = Schema.Literals([
  "distinctInstance",
  "memberOf",
]).annotate({ identifier: "PlacementConstraintType" });
interface PlacementConstraint {
  readonly Type?: PlacementConstraintType;
  readonly Expression?: string;
}
const PlacementConstraint = Schema.Struct({
  Type: Schema.optionalKey(PlacementConstraintType),
  Expression: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2000).annotate({
        expected: "a string with at most 2000 code points",
      }),
    ),
  ),
}).annotate({ identifier: "PlacementConstraint" });
type PlacementStrategyType = "random" | "spread" | "binpack";
const PlacementStrategyType = Schema.Literals([
  "random",
  "spread",
  "binpack",
]).annotate({ identifier: "PlacementStrategyType" });
interface PlacementStrategy {
  readonly Type?: PlacementStrategyType;
  readonly Field?: string;
}
const PlacementStrategy = Schema.Struct({
  Type: Schema.optionalKey(PlacementStrategyType),
  Field: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
}).annotate({ identifier: "PlacementStrategy" });
type PropagateTags = "TASK_DEFINITION";
const PropagateTags = Schema.Literal("TASK_DEFINITION").annotate({
  identifier: "PropagateTags",
});
interface EcsEnvironmentVariable {
  readonly Name?: string;
  readonly Value?: string;
}
const EcsEnvironmentVariable = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EcsEnvironmentVariable" });
type EcsEnvironmentFileType = "s3";
const EcsEnvironmentFileType = Schema.Literal("s3").annotate({
  identifier: "EcsEnvironmentFileType",
});
interface EcsEnvironmentFile {
  readonly Type: EcsEnvironmentFileType;
  readonly Value: string;
}
const EcsEnvironmentFile = Schema.Struct({
  Type: EcsEnvironmentFileType,
  Value: Schema.String,
}).annotate({ identifier: "EcsEnvironmentFile" });
type EcsResourceRequirementType = "GPU" | "InferenceAccelerator";
const EcsResourceRequirementType = Schema.Literals([
  "GPU",
  "InferenceAccelerator",
]).annotate({ identifier: "EcsResourceRequirementType" });
interface EcsResourceRequirement {
  readonly Type: EcsResourceRequirementType;
  readonly Value: string;
}
const EcsResourceRequirement = Schema.Struct({
  Type: EcsResourceRequirementType,
  Value: Schema.String,
}).annotate({ identifier: "EcsResourceRequirement" });
interface EcsContainerOverride {
  readonly Command?: globalThis.ReadonlyArray<string>;
  readonly Cpu?: number;
  readonly Environment?: globalThis.ReadonlyArray<EcsEnvironmentVariable>;
  readonly EnvironmentFiles?: globalThis.ReadonlyArray<EcsEnvironmentFile>;
  readonly Memory?: number;
  readonly MemoryReservation?: number;
  readonly Name?: string;
  readonly ResourceRequirements?: globalThis.ReadonlyArray<EcsResourceRequirement>;
}
const EcsContainerOverride = Schema.Struct({
  Command: Schema.optionalKey(Schema.Array(Schema.String)),
  Cpu: Schema.optionalKey(Schema.Int),
  Environment: Schema.optionalKey(Schema.Array(EcsEnvironmentVariable)),
  EnvironmentFiles: Schema.optionalKey(Schema.Array(EcsEnvironmentFile)),
  Memory: Schema.optionalKey(Schema.Int),
  MemoryReservation: Schema.optionalKey(Schema.Int),
  Name: Schema.optionalKey(Schema.String),
  ResourceRequirements: Schema.optionalKey(
    Schema.Array(EcsResourceRequirement),
  ),
}).annotate({ identifier: "EcsContainerOverride" });
interface EcsEphemeralStorage {
  readonly SizeInGiB: number;
}
const EcsEphemeralStorage = Schema.Struct({
  SizeInGiB: Schema.Int.check(
    Schema.isGreaterThanOrEqualTo(21).annotate({
      expected: "a value greater than or equal to 21",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(200).annotate({
      expected: "a value less than or equal to 200",
    }),
  ),
}).annotate({ identifier: "EcsEphemeralStorage" });
interface EcsInferenceAcceleratorOverride {
  readonly DeviceName?: string;
  readonly DeviceType?: string;
}
const EcsInferenceAcceleratorOverride = Schema.Struct({
  DeviceName: Schema.optionalKey(Schema.String),
  DeviceType: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "EcsInferenceAcceleratorOverride" });
interface EcsTaskOverride {
  readonly ContainerOverrides?: globalThis.ReadonlyArray<EcsContainerOverride>;
  readonly Cpu?: string;
  readonly EphemeralStorage?: EcsEphemeralStorage;
  readonly ExecutionRoleArn?: string;
  readonly InferenceAcceleratorOverrides?: globalThis.ReadonlyArray<EcsInferenceAcceleratorOverride>;
  readonly Memory?: string;
  readonly TaskRoleArn?: string;
}
const EcsTaskOverride = Schema.Struct({
  ContainerOverrides: Schema.optionalKey(Schema.Array(EcsContainerOverride)),
  Cpu: Schema.optionalKey(Schema.String),
  EphemeralStorage: Schema.optionalKey(EcsEphemeralStorage),
  ExecutionRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        resourcePattern_19.annotate({
          expected:
            "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
        }),
      ),
  ),
  InferenceAcceleratorOverrides: Schema.optionalKey(
    Schema.Array(EcsInferenceAcceleratorOverride),
  ),
  Memory: Schema.optionalKey(Schema.String),
  TaskRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        resourcePattern_19.annotate({
          expected:
            "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
        }),
      ),
  ),
}).annotate({ identifier: "EcsTaskOverride" });
interface Tag {
  readonly Key: string;
  readonly Value: string;
}
const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  Value: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "Tag" });
interface PipeTargetEcsTaskParameters {
  readonly TaskDefinitionArn: string;
  readonly TaskCount?: number;
  readonly LaunchType?: LaunchType;
  readonly NetworkConfiguration?: NetworkConfiguration;
  readonly PlatformVersion?: string;
  readonly Group?: string;
  readonly CapacityProviderStrategy?: globalThis.ReadonlyArray<CapacityProviderStrategyItem>;
  readonly EnableECSManagedTags?: boolean;
  readonly EnableExecuteCommand?: boolean;
  readonly PlacementConstraints?: globalThis.ReadonlyArray<PlacementConstraint>;
  readonly PlacementStrategy?: globalThis.ReadonlyArray<PlacementStrategy>;
  readonly PropagateTags?: PropagateTags;
  readonly ReferenceId?: string;
  readonly Overrides?: EcsTaskOverride;
  readonly Tags?: globalThis.ReadonlyArray<Tag>;
}
const PipeTargetEcsTaskParameters = Schema.Struct({
  TaskDefinitionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      resourcePattern_19.annotate({
        expected:
          "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      }),
    ),
  TaskCount: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  ),
  LaunchType: Schema.optionalKey(LaunchType),
  NetworkConfiguration: Schema.optionalKey(NetworkConfiguration),
  PlatformVersion: Schema.optionalKey(Schema.String),
  Group: Schema.optionalKey(Schema.String),
  CapacityProviderStrategy: Schema.optionalKey(
    Schema.Array(CapacityProviderStrategyItem)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(6).annotate({
          expected: "a value with a length of at most 6",
        }),
      ),
  ),
  EnableECSManagedTags: Schema.optionalKey(Schema.Boolean),
  EnableExecuteCommand: Schema.optionalKey(Schema.Boolean),
  PlacementConstraints: Schema.optionalKey(
    Schema.Array(PlacementConstraint)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  PlacementStrategy: Schema.optionalKey(
    Schema.Array(PlacementStrategy)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(5).annotate({
          expected: "a value with a length of at most 5",
        }),
      ),
  ),
  PropagateTags: Schema.optionalKey(PropagateTags),
  ReferenceId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  ),
  Overrides: Schema.optionalKey(EcsTaskOverride),
  Tags: Schema.optionalKey(Schema.Array(Tag)),
}).annotate({ identifier: "PipeTargetEcsTaskParameters" });
interface BatchArrayProperties {
  readonly Size?: number;
}
const BatchArrayProperties = Schema.Struct({
  Size: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(2).annotate({
        expected: "a value greater than or equal to 2",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  ),
}).annotate({ identifier: "BatchArrayProperties" });
interface BatchRetryStrategy {
  readonly Attempts?: number;
}
const BatchRetryStrategy = Schema.Struct({
  Attempts: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  ),
}).annotate({ identifier: "BatchRetryStrategy" });
interface BatchEnvironmentVariable {
  readonly Name?: string;
  readonly Value?: string;
}
const BatchEnvironmentVariable = Schema.Struct({
  Name: Schema.optionalKey(Schema.String),
  Value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "BatchEnvironmentVariable" });
type BatchResourceRequirementType = "GPU" | "MEMORY" | "VCPU";
const BatchResourceRequirementType = Schema.Literals([
  "GPU",
  "MEMORY",
  "VCPU",
]).annotate({ identifier: "BatchResourceRequirementType" });
interface BatchResourceRequirement {
  readonly Type: BatchResourceRequirementType;
  readonly Value: string;
}
const BatchResourceRequirement = Schema.Struct({
  Type: BatchResourceRequirementType,
  Value: Schema.String,
}).annotate({ identifier: "BatchResourceRequirement" });
interface BatchContainerOverrides {
  readonly Command?: globalThis.ReadonlyArray<string>;
  readonly Environment?: globalThis.ReadonlyArray<BatchEnvironmentVariable>;
  readonly InstanceType?: string;
  readonly ResourceRequirements?: globalThis.ReadonlyArray<BatchResourceRequirement>;
}
const BatchContainerOverrides = Schema.Struct({
  Command: Schema.optionalKey(Schema.Array(Schema.String)),
  Environment: Schema.optionalKey(Schema.Array(BatchEnvironmentVariable)),
  InstanceType: Schema.optionalKey(Schema.String),
  ResourceRequirements: Schema.optionalKey(
    Schema.Array(BatchResourceRequirement),
  ),
}).annotate({ identifier: "BatchContainerOverrides" });
type BatchJobDependencyType = "N_TO_N" | "SEQUENTIAL";
const BatchJobDependencyType = Schema.Literals([
  "N_TO_N",
  "SEQUENTIAL",
]).annotate({ identifier: "BatchJobDependencyType" });
interface BatchJobDependency {
  readonly JobId?: string;
  readonly Type?: BatchJobDependencyType;
}
const BatchJobDependency = Schema.Struct({
  JobId: Schema.optionalKey(Schema.String),
  Type: Schema.optionalKey(BatchJobDependencyType),
}).annotate({ identifier: "BatchJobDependency" });
type ResourceInputItems_1 = globalThis.ReadonlyArray<BatchJobDependency>;
const ResourceInputItems_1 = Schema.Array(BatchJobDependency)
  .check(
    Schema.isMinLength(0).annotate({
      expected: "a value with a length of at least 0",
    }),
  )
  .check(
    Schema.isMaxLength(20).annotate({
      expected: "a value with a length of at most 20",
    }),
  );
interface BatchParametersMap {
  readonly [x: string]: string | ResourceOutput<string>;
}
const BatchParametersMap = Schema.Record(
  Schema.String.check(
    resourcePattern_16.annotate({
      expected: "a string matching the RegExp .+",
    }),
  ),
  Schema.Union([
    Schema.String,
    ResourceOutputSchema(Schema.String).annotate({
      expected: "ResourceOutput",
    }),
  ]),
).annotate({ identifier: "BatchParametersMap" });
interface PipeTargetBatchJobParameters {
  readonly JobDefinition: string;
  readonly JobName: string;
  readonly ArrayProperties?: BatchArrayProperties;
  readonly RetryStrategy?: BatchRetryStrategy;
  readonly ContainerOverrides?: BatchContainerOverrides;
  readonly DependsOn?: ResourceInputItems_1;
  readonly Parameters?: BatchParametersMap;
}
const PipeTargetBatchJobParameters = Schema.Struct({
  JobDefinition: Schema.String,
  JobName: Schema.String,
  ArrayProperties: Schema.optionalKey(BatchArrayProperties),
  RetryStrategy: Schema.optionalKey(BatchRetryStrategy),
  ContainerOverrides: Schema.optionalKey(BatchContainerOverrides),
  DependsOn: Schema.optionalKey(ResourceInputItems_1),
  Parameters: Schema.optionalKey(BatchParametersMap),
}).annotate({ identifier: "PipeTargetBatchJobParameters" });
interface PipeTargetSqsQueueParameters {
  readonly MessageGroupId?: string;
  readonly MessageDeduplicationId?: string;
}
const PipeTargetSqsQueueParameters = Schema.Struct({
  MessageGroupId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
  MessageDeduplicationId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(100).annotate({
        expected: "a string with at most 100 code points",
      }),
    ),
  ),
}).annotate({ identifier: "PipeTargetSqsQueueParameters" });
type ResourceInputItems_2 = globalThis.ReadonlyArray<string>;
const ResourceInputItems_2 = Schema.Array(
  Schema.String.check(
    resourcePattern_1.annotate({
      expected:
        "a string matching the RegExp ^(?!\\s*$).+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    }),
  ),
);
interface HeaderParametersMap_1 {
  readonly [x: string]: string | ResourceOutput<string>;
}
const HeaderParametersMap_1 = Schema.Record(
  Schema.String.check(
    resourcePattern_2.annotate({
      expected:
        "a string matching the RegExp ^[!#$%&'*+-.^_`|~0-9a-zA-Z]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    }),
  ),
  Schema.Union([
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        resourcePattern_3.annotate({
          expected:
            "a string matching the RegExp ^[ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
        }),
      ),
    ResourceOutputSchema(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          resourcePattern_3.annotate({
            expected:
              "a string matching the RegExp ^[ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
          }),
        ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "HeaderParametersMap_1" });
interface QueryStringParametersMap_1 {
  readonly [x: string]: string | ResourceOutput<string>;
}
const QueryStringParametersMap_1 = Schema.Record(
  Schema.String.check(
    resourcePattern_4.annotate({
      expected:
        "a string matching the RegExp ^[^\\x00-\\x1F\\x7F]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    }),
  ),
  Schema.Union([
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        resourcePattern_5.annotate({
          expected:
            "a string matching the RegExp ^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
        }),
      ),
    ResourceOutputSchema(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          resourcePattern_5.annotate({
            expected:
              "a string matching the RegExp ^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
          }),
        ),
    ).annotate({ expected: "ResourceOutput" }),
  ]),
).annotate({ identifier: "QueryStringParametersMap_1" });
interface PipeTargetHttpParameters {
  readonly PathParameterValues?: ResourceInputItems_2;
  readonly HeaderParameters?: HeaderParametersMap_1;
  readonly QueryStringParameters?: QueryStringParametersMap_1;
}
const PipeTargetHttpParameters = Schema.Struct({
  PathParameterValues: Schema.optionalKey(ResourceInputItems_2),
  HeaderParameters: Schema.optionalKey(HeaderParametersMap_1),
  QueryStringParameters: Schema.optionalKey(QueryStringParametersMap_1),
}).annotate({ identifier: "PipeTargetHttpParameters" });
interface PipeTargetRedshiftDataParameters {
  readonly SecretManagerArn?: string;
  readonly Database: string;
  readonly DbUser?: string;
  readonly StatementName?: string;
  readonly WithEvent?: boolean;
  readonly Sqls: globalThis.ReadonlyArray<string>;
}
const PipeTargetRedshiftDataParameters = Schema.Struct({
  SecretManagerArn: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "Optional SecretManager ARN which stores the database credentials",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        resourcePattern_20.annotate({
          expected:
            "a string matching the RegExp ^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1}):(\\d{12}):secret:.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
        }),
      ),
  ),
  Database: Schema.String.annotate({ description: "Redshift Database" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  DbUser: Schema.optionalKey(
    Schema.String.annotate({ description: "Database user name" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
  ),
  StatementName: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "A name for Redshift DataAPI statement which can be used as filter of ListStatement.",
    })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(500).annotate({
          expected: "a string with at most 500 code points",
        }),
      ),
  ),
  WithEvent: Schema.optionalKey(Schema.Boolean),
  Sqls: Schema.Array(
    Schema.String.annotate({ description: "A single Redshift SQL" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(100000).annotate({
          expected: "a string with at most 100000 code points",
        }),
      ),
  )
    .annotate({ description: "A list of SQLs." })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(40).annotate({
        expected: "a value with a length of at most 40",
      }),
    ),
}).annotate({ identifier: "PipeTargetRedshiftDataParameters" });
interface SageMakerPipelineParameter {
  readonly Name: string;
  readonly Value: string;
}
const SageMakerPipelineParameter = Schema.Struct({
  Name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    )
    .check(
      resourcePattern_21.annotate({
        expected:
          "a string matching the RegExp ^[a-zA-Z0-9](-*[a-zA-Z0-9])*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      }),
    ),
  Value: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
}).annotate({ identifier: "SageMakerPipelineParameter" });
interface PipeTargetSageMakerPipelineParameters {
  readonly PipelineParameterList?: globalThis.ReadonlyArray<SageMakerPipelineParameter>;
}
const PipeTargetSageMakerPipelineParameters = Schema.Struct({
  PipelineParameterList: Schema.optionalKey(
    Schema.Array(SageMakerPipelineParameter)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(200).annotate({
          expected: "a value with a length of at most 200",
        }),
      ),
  ),
}).annotate({ identifier: "PipeTargetSageMakerPipelineParameters" });
interface PipeTargetEventBridgeEventBusParameters {
  readonly EndpointId?: string;
  readonly DetailType?: string;
  readonly Source?: string;
  readonly Resources?: globalThis.ReadonlyArray<string>;
  readonly Time?: string;
}
const PipeTargetEventBridgeEventBusParameters = Schema.Struct({
  EndpointId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(50).annotate({
          expected: "a string with at most 50 code points",
        }),
      )
      .check(
        resourcePattern_22.annotate({
          expected:
            "a string matching the RegExp ^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$",
        }),
      ),
  ),
  DetailType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  ),
  Source: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        resourcePattern_23.annotate({
          expected:
            "a string matching the RegExp (?=[/\\.\\-_A-Za-z0-9]+)((?!aws\\.).*)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)",
        }),
      ),
  ),
  Resources: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          resourcePattern_19.annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  Time: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        resourcePattern_24.annotate({
          expected:
            "a string matching the RegExp ^\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*$",
        }),
      ),
  ),
}).annotate({ identifier: "PipeTargetEventBridgeEventBusParameters" });
interface PipeTargetCloudWatchLogsParameters {
  readonly LogStreamName?: string;
  readonly Timestamp?: string;
}
const PipeTargetCloudWatchLogsParameters = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  Timestamp: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        resourcePattern_25.annotate({
          expected:
            "a string matching the RegExp ^\\$(\\.[\\w_-]+(\\[(\\d+|\\*)\\])*)*$",
        }),
      ),
  ),
}).annotate({ identifier: "PipeTargetCloudWatchLogsParameters" });
type EpochTimeUnit =
  | "MILLISECONDS"
  | "SECONDS"
  | "MICROSECONDS"
  | "NANOSECONDS";
const EpochTimeUnit = Schema.Literals([
  "MILLISECONDS",
  "SECONDS",
  "MICROSECONDS",
  "NANOSECONDS",
]).annotate({ identifier: "EpochTimeUnit" });
type TimeFieldType = "EPOCH" | "TIMESTAMP_FORMAT";
const TimeFieldType = Schema.Literals(["EPOCH", "TIMESTAMP_FORMAT"]).annotate({
  identifier: "TimeFieldType",
});
type DimensionValueType = "VARCHAR";
const DimensionValueType = Schema.Literal("VARCHAR").annotate({
  identifier: "DimensionValueType",
});
interface DimensionMapping {
  readonly DimensionValue: string;
  readonly DimensionValueType: DimensionValueType;
  readonly DimensionName: string;
}
const DimensionMapping = Schema.Struct({
  DimensionValue: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  DimensionValueType: DimensionValueType,
  DimensionName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "DimensionMapping" });
type MeasureValueType =
  | "DOUBLE"
  | "BIGINT"
  | "VARCHAR"
  | "BOOLEAN"
  | "TIMESTAMP";
const MeasureValueType = Schema.Literals([
  "DOUBLE",
  "BIGINT",
  "VARCHAR",
  "BOOLEAN",
  "TIMESTAMP",
]).annotate({ identifier: "MeasureValueType" });
interface SingleMeasureMapping {
  readonly MeasureValue: string;
  readonly MeasureValueType: MeasureValueType;
  readonly MeasureName: string;
}
const SingleMeasureMapping = Schema.Struct({
  MeasureValue: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  MeasureValueType: MeasureValueType,
  MeasureName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
}).annotate({ identifier: "SingleMeasureMapping" });
interface MultiMeasureAttributeMapping {
  readonly MeasureValue: string;
  readonly MeasureValueType: MeasureValueType;
  readonly MultiMeasureAttributeName: string;
}
const MultiMeasureAttributeMapping = Schema.Struct({
  MeasureValue: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
  MeasureValueType: MeasureValueType,
  MultiMeasureAttributeName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
}).annotate({ identifier: "MultiMeasureAttributeMapping" });
interface MultiMeasureMapping {
  readonly MultiMeasureName: string;
  readonly MultiMeasureAttributeMappings: globalThis.ReadonlyArray<MultiMeasureAttributeMapping>;
}
const MultiMeasureMapping = Schema.Struct({
  MultiMeasureName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  MultiMeasureAttributeMappings: Schema.Array(MultiMeasureAttributeMapping)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(256).annotate({
        expected: "a value with a length of at most 256",
      }),
    ),
}).annotate({ identifier: "MultiMeasureMapping" });
interface PipeTargetTimestreamParameters {
  readonly TimeValue: string;
  readonly EpochTimeUnit?: EpochTimeUnit;
  readonly TimeFieldType?: TimeFieldType;
  readonly TimestampFormat?: string;
  readonly VersionValue: string;
  readonly DimensionMappings: globalThis.ReadonlyArray<DimensionMapping>;
  readonly SingleMeasureMappings?: globalThis.ReadonlyArray<SingleMeasureMapping>;
  readonly MultiMeasureMappings?: globalThis.ReadonlyArray<MultiMeasureMapping>;
}
const PipeTargetTimestreamParameters = Schema.Struct({
  TimeValue: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  EpochTimeUnit: Schema.optionalKey(EpochTimeUnit),
  TimeFieldType: Schema.optionalKey(TimeFieldType),
  TimestampFormat: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
  VersionValue: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  DimensionMappings: Schema.Array(DimensionMapping)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(128).annotate({
        expected: "a value with a length of at most 128",
      }),
    ),
  SingleMeasureMappings: Schema.optionalKey(
    Schema.Array(SingleMeasureMapping)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(8192).annotate({
          expected: "a value with a length of at most 8192",
        }),
      ),
  ),
  MultiMeasureMappings: Schema.optionalKey(
    Schema.Array(MultiMeasureMapping)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(1024).annotate({
          expected: "a value with a length of at most 1024",
        }),
      ),
  ),
}).annotate({ identifier: "PipeTargetTimestreamParameters" });
interface PipeTargetParameters {
  readonly InputTemplate?: string;
  readonly LambdaFunctionParameters?: PipeTargetLambdaFunctionParameters;
  readonly StepFunctionStateMachineParameters?: PipeTargetStateMachineParameters;
  readonly KinesisStreamParameters?: PipeTargetKinesisStreamParameters;
  readonly EcsTaskParameters?: PipeTargetEcsTaskParameters;
  readonly BatchJobParameters?: PipeTargetBatchJobParameters;
  readonly SqsQueueParameters?: PipeTargetSqsQueueParameters;
  readonly HttpParameters?: PipeTargetHttpParameters;
  readonly RedshiftDataParameters?: PipeTargetRedshiftDataParameters;
  readonly SageMakerPipelineParameters?: PipeTargetSageMakerPipelineParameters;
  readonly EventBridgeEventBusParameters?: PipeTargetEventBridgeEventBusParameters;
  readonly CloudWatchLogsParameters?: PipeTargetCloudWatchLogsParameters;
  readonly TimestreamParameters?: PipeTargetTimestreamParameters;
}
const PipeTargetParameters = Schema.Struct({
  InputTemplate: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(8192).annotate({
        expected: "a string with at most 8192 code points",
      }),
    ),
  ),
  LambdaFunctionParameters: Schema.optionalKey(
    PipeTargetLambdaFunctionParameters,
  ),
  StepFunctionStateMachineParameters: Schema.optionalKey(
    PipeTargetStateMachineParameters,
  ),
  KinesisStreamParameters: Schema.optionalKey(
    PipeTargetKinesisStreamParameters,
  ),
  EcsTaskParameters: Schema.optionalKey(PipeTargetEcsTaskParameters),
  BatchJobParameters: Schema.optionalKey(PipeTargetBatchJobParameters),
  SqsQueueParameters: Schema.optionalKey(PipeTargetSqsQueueParameters),
  HttpParameters: Schema.optionalKey(PipeTargetHttpParameters),
  RedshiftDataParameters: Schema.optionalKey(PipeTargetRedshiftDataParameters),
  SageMakerPipelineParameters: Schema.optionalKey(
    PipeTargetSageMakerPipelineParameters,
  ),
  EventBridgeEventBusParameters: Schema.optionalKey(
    PipeTargetEventBridgeEventBusParameters,
  ),
  CloudWatchLogsParameters: Schema.optionalKey(
    PipeTargetCloudWatchLogsParameters,
  ),
  TimestreamParameters: Schema.optionalKey(PipeTargetTimestreamParameters),
}).annotate({ identifier: "PipeTargetParameters" });
type PipeState =
  | "RUNNING"
  | "STOPPED"
  | "CREATING"
  | "UPDATING"
  | "DELETING"
  | "STARTING"
  | "STOPPING"
  | "CREATE_FAILED"
  | "UPDATE_FAILED"
  | "START_FAILED"
  | "STOP_FAILED"
  | "DELETE_FAILED"
  | "CREATE_ROLLBACK_FAILED"
  | "DELETE_ROLLBACK_FAILED"
  | "UPDATE_ROLLBACK_FAILED";
const PipeState = Schema.Literals([
  "RUNNING",
  "STOPPED",
  "CREATING",
  "UPDATING",
  "DELETING",
  "STARTING",
  "STOPPING",
  "CREATE_FAILED",
  "UPDATE_FAILED",
  "START_FAILED",
  "STOP_FAILED",
  "DELETE_FAILED",
  "CREATE_ROLLBACK_FAILED",
  "DELETE_ROLLBACK_FAILED",
  "UPDATE_ROLLBACK_FAILED",
]).annotate({ identifier: "PipeState" });
interface HeaderParametersMap_2 {
  readonly [x: string]: string;
}
const HeaderParametersMap_2 = Schema.Record(
  Schema.String.check(
    resourcePattern_2.annotate({
      expected:
        "a string matching the RegExp ^[!#$%&'*+-.^_`|~0-9a-zA-Z]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    }),
  ),
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      resourcePattern_3.annotate({
        expected:
          "a string matching the RegExp ^[ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      }),
    ),
).annotate({ identifier: "HeaderParametersMap_2" });
interface QueryStringParametersMap_2 {
  readonly [x: string]: string;
}
const QueryStringParametersMap_2 = Schema.Record(
  Schema.String.check(
    resourcePattern_4.annotate({
      expected:
        "a string matching the RegExp ^[^\\x00-\\x1F\\x7F]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
    }),
  ),
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      resourcePattern_5.annotate({
        expected:
          "a string matching the RegExp ^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      }),
    ),
).annotate({ identifier: "QueryStringParametersMap_2" });
interface PipeEnrichmentHttpParameters_1 {
  readonly PathParameterValues?: ResourceInputItems;
  readonly HeaderParameters?: HeaderParametersMap_2;
  readonly QueryStringParameters?: QueryStringParametersMap_2;
}
const PipeEnrichmentHttpParameters_1 = Schema.Struct({
  PathParameterValues: Schema.optionalKey(ResourceInputItems),
  HeaderParameters: Schema.optionalKey(HeaderParametersMap_2),
  QueryStringParameters: Schema.optionalKey(QueryStringParametersMap_2),
}).annotate({ identifier: "PipeEnrichmentHttpParameters_1" });
interface PipeEnrichmentParameters_1 {
  readonly InputTemplate?: string;
  readonly HttpParameters?: PipeEnrichmentHttpParameters_1;
}
const PipeEnrichmentParameters_1 = Schema.Struct({
  InputTemplate: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(8192).annotate({
        expected: "a string with at most 8192 code points",
      }),
    ),
  ),
  HttpParameters: Schema.optionalKey(PipeEnrichmentHttpParameters_1),
}).annotate({ identifier: "PipeEnrichmentParameters_1" });
interface DeadLetterConfig_2 {
  readonly Arn?: string;
}
const DeadLetterConfig_2 = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        resourcePattern_8.annotate({
          expected:
            "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)$",
        }),
      ),
  ),
}).annotate({ identifier: "DeadLetterConfig_2" });
interface PipeSourceKinesisStreamParameters_1 {
  readonly BatchSize?: number;
  readonly DeadLetterConfig?: DeadLetterConfig_2;
  readonly OnPartialBatchItemFailure?: OnPartialBatchItemFailureStreams;
  readonly MaximumBatchingWindowInSeconds?: number;
  readonly MaximumRecordAgeInSeconds?: number;
  readonly MaximumRetryAttempts?: number;
  readonly ParallelizationFactor?: number;
  readonly StartingPosition: KinesisStreamStartPosition;
  readonly StartingPositionTimestamp?: string;
}
const PipeSourceKinesisStreamParameters_1 = Schema.Struct({
  BatchSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  ),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig_2),
  OnPartialBatchItemFailure: Schema.optionalKey(
    OnPartialBatchItemFailureStreams,
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(300).annotate({
        expected: "a value less than or equal to 300",
      }),
    ),
  ),
  MaximumRecordAgeInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(-1).annotate({
        expected: "a value greater than or equal to -1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(604800).annotate({
        expected: "a value less than or equal to 604800",
      }),
    ),
  ),
  MaximumRetryAttempts: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(-1).annotate({
        expected: "a value greater than or equal to -1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  ),
  ParallelizationFactor: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  ),
  StartingPosition: KinesisStreamStartPosition,
  StartingPositionTimestamp: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
}).annotate({ identifier: "PipeSourceKinesisStreamParameters_1" });
interface PipeSourceDynamoDBStreamParameters_1 {
  readonly BatchSize?: number;
  readonly DeadLetterConfig?: DeadLetterConfig_2;
  readonly OnPartialBatchItemFailure?: OnPartialBatchItemFailureStreams;
  readonly MaximumBatchingWindowInSeconds?: number;
  readonly MaximumRecordAgeInSeconds?: number;
  readonly MaximumRetryAttempts?: number;
  readonly ParallelizationFactor?: number;
  readonly StartingPosition: DynamoDBStreamStartPosition;
}
const PipeSourceDynamoDBStreamParameters_1 = Schema.Struct({
  BatchSize: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  ),
  DeadLetterConfig: Schema.optionalKey(DeadLetterConfig_2),
  OnPartialBatchItemFailure: Schema.optionalKey(
    OnPartialBatchItemFailureStreams,
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(300).annotate({
        expected: "a value less than or equal to 300",
      }),
    ),
  ),
  MaximumRecordAgeInSeconds: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(-1).annotate({
        expected: "a value greater than or equal to -1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(604800).annotate({
        expected: "a value less than or equal to 604800",
      }),
    ),
  ),
  MaximumRetryAttempts: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(-1).annotate({
        expected: "a value greater than or equal to -1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  ),
  ParallelizationFactor: Schema.optionalKey(
    Schema.Int.check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ).check(
      Schema.isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  ),
  StartingPosition: DynamoDBStreamStartPosition,
}).annotate({ identifier: "PipeSourceDynamoDBStreamParameters_1" });
interface PipeSourceParameters_1 {
  readonly FilterCriteria?: FilterCriteria;
  readonly KinesisStreamParameters?: PipeSourceKinesisStreamParameters_1;
  readonly DynamoDBStreamParameters?: PipeSourceDynamoDBStreamParameters_1;
  readonly SqsQueueParameters?: PipeSourceSqsQueueParameters;
  readonly ActiveMQBrokerParameters?: PipeSourceActiveMQBrokerParameters;
  readonly RabbitMQBrokerParameters?: PipeSourceRabbitMQBrokerParameters;
  readonly ManagedStreamingKafkaParameters?: PipeSourceManagedStreamingKafkaParameters;
  readonly SelfManagedKafkaParameters?: PipeSourceSelfManagedKafkaParameters;
}
const PipeSourceParameters_1 = Schema.Struct({
  FilterCriteria: Schema.optionalKey(FilterCriteria),
  KinesisStreamParameters: Schema.optionalKey(
    PipeSourceKinesisStreamParameters_1,
  ),
  DynamoDBStreamParameters: Schema.optionalKey(
    PipeSourceDynamoDBStreamParameters_1,
  ),
  SqsQueueParameters: Schema.optionalKey(PipeSourceSqsQueueParameters),
  ActiveMQBrokerParameters: Schema.optionalKey(
    PipeSourceActiveMQBrokerParameters,
  ),
  RabbitMQBrokerParameters: Schema.optionalKey(
    PipeSourceRabbitMQBrokerParameters,
  ),
  ManagedStreamingKafkaParameters: Schema.optionalKey(
    PipeSourceManagedStreamingKafkaParameters,
  ),
  SelfManagedKafkaParameters: Schema.optionalKey(
    PipeSourceSelfManagedKafkaParameters,
  ),
}).annotate({ identifier: "PipeSourceParameters_1" });
interface TagMap_1 {
  readonly [x: string]: string;
}
const TagMap_1 = Schema.Record(
  Schema.String.check(
    resourcePattern_16.annotate({
      expected: "a string matching the RegExp .+",
    }),
  ),
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
)
  .check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
  )
  .check(
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
      identifier: "TagMap_1",
    }),
  );
interface BatchParametersMap_1 {
  readonly [x: string]: string;
}
const BatchParametersMap_1 = Schema.Record(
  Schema.String.check(
    resourcePattern_16.annotate({
      expected: "a string matching the RegExp .+",
    }),
  ),
  Schema.String,
).annotate({ identifier: "BatchParametersMap_1" });
interface PipeTargetBatchJobParameters_1 {
  readonly JobDefinition: string;
  readonly JobName: string;
  readonly ArrayProperties?: BatchArrayProperties;
  readonly RetryStrategy?: BatchRetryStrategy;
  readonly ContainerOverrides?: BatchContainerOverrides;
  readonly DependsOn?: ResourceInputItems_1;
  readonly Parameters?: BatchParametersMap_1;
}
const PipeTargetBatchJobParameters_1 = Schema.Struct({
  JobDefinition: Schema.String,
  JobName: Schema.String,
  ArrayProperties: Schema.optionalKey(BatchArrayProperties),
  RetryStrategy: Schema.optionalKey(BatchRetryStrategy),
  ContainerOverrides: Schema.optionalKey(BatchContainerOverrides),
  DependsOn: Schema.optionalKey(ResourceInputItems_1),
  Parameters: Schema.optionalKey(BatchParametersMap_1),
}).annotate({ identifier: "PipeTargetBatchJobParameters_1" });
interface PipeTargetHttpParameters_1 {
  readonly PathParameterValues?: ResourceInputItems_2;
  readonly HeaderParameters?: HeaderParametersMap_2;
  readonly QueryStringParameters?: QueryStringParametersMap_2;
}
const PipeTargetHttpParameters_1 = Schema.Struct({
  PathParameterValues: Schema.optionalKey(ResourceInputItems_2),
  HeaderParameters: Schema.optionalKey(HeaderParametersMap_2),
  QueryStringParameters: Schema.optionalKey(QueryStringParametersMap_2),
}).annotate({ identifier: "PipeTargetHttpParameters_1" });
interface PipeTargetParameters_1 {
  readonly InputTemplate?: string;
  readonly LambdaFunctionParameters?: PipeTargetLambdaFunctionParameters;
  readonly StepFunctionStateMachineParameters?: PipeTargetStateMachineParameters;
  readonly KinesisStreamParameters?: PipeTargetKinesisStreamParameters;
  readonly EcsTaskParameters?: PipeTargetEcsTaskParameters;
  readonly BatchJobParameters?: PipeTargetBatchJobParameters_1;
  readonly SqsQueueParameters?: PipeTargetSqsQueueParameters;
  readonly HttpParameters?: PipeTargetHttpParameters_1;
  readonly RedshiftDataParameters?: PipeTargetRedshiftDataParameters;
  readonly SageMakerPipelineParameters?: PipeTargetSageMakerPipelineParameters;
  readonly EventBridgeEventBusParameters?: PipeTargetEventBridgeEventBusParameters;
  readonly CloudWatchLogsParameters?: PipeTargetCloudWatchLogsParameters;
  readonly TimestreamParameters?: PipeTargetTimestreamParameters;
}
const PipeTargetParameters_1 = Schema.Struct({
  InputTemplate: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(8192).annotate({
        expected: "a string with at most 8192 code points",
      }),
    ),
  ),
  LambdaFunctionParameters: Schema.optionalKey(
    PipeTargetLambdaFunctionParameters,
  ),
  StepFunctionStateMachineParameters: Schema.optionalKey(
    PipeTargetStateMachineParameters,
  ),
  KinesisStreamParameters: Schema.optionalKey(
    PipeTargetKinesisStreamParameters,
  ),
  EcsTaskParameters: Schema.optionalKey(PipeTargetEcsTaskParameters),
  BatchJobParameters: Schema.optionalKey(PipeTargetBatchJobParameters_1),
  SqsQueueParameters: Schema.optionalKey(PipeTargetSqsQueueParameters),
  HttpParameters: Schema.optionalKey(PipeTargetHttpParameters_1),
  RedshiftDataParameters: Schema.optionalKey(PipeTargetRedshiftDataParameters),
  SageMakerPipelineParameters: Schema.optionalKey(
    PipeTargetSageMakerPipelineParameters,
  ),
  EventBridgeEventBusParameters: Schema.optionalKey(
    PipeTargetEventBridgeEventBusParameters,
  ),
  CloudWatchLogsParameters: Schema.optionalKey(
    PipeTargetCloudWatchLogsParameters,
  ),
  TimestreamParameters: Schema.optionalKey(PipeTargetTimestreamParameters),
}).annotate({ identifier: "PipeTargetParameters_1" });
export interface AWSPipeProps {
  readonly Description?: string;
  readonly DesiredState?: RequestedPipeState;
  readonly Enrichment?:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | string;
  readonly EnrichmentParameters?: PipeEnrichmentParameters;
  readonly KmsKeyIdentifier?: string;
  readonly LogConfiguration?: PipeLogConfiguration;
  readonly Name?: string;
  readonly RoleArn:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "iam";
        readonly resource: "role";
      }>
    | string;
  readonly Source:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sqs";
        readonly resource: "queue";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "dynamodb";
        readonly resource: "table";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "kinesis";
        readonly resource: "stream";
      }>
    | string;
  readonly SourceParameters?: PipeSourceParameters;
  readonly Tags?: TagMap;
  readonly Target:
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "logs";
        readonly resource: "loggroup";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "alias";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "lambda";
        readonly resource: "function";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "stepfunctions";
        readonly resource: "statemachine";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "events";
        readonly resource: "eventbus";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sqs";
        readonly resource: "queue";
      }>
    | ResourceEntity<{
        readonly provider: "aws";
        readonly service: "sns";
        readonly resource: "topic";
      }>
    | string;
  readonly TargetParameters?: PipeTargetParameters;
}
export const AWSPipeResourceSchema = ResourceSchemaAnnotationSchema.make({
  provider: "aws",
  service: "pipes",
  resource: "pipe",
  operation: "create",
  stateSecretOutputKeys: [],
  replacement: {
    order: "createBeforeDestroy",
    properties: [
      ["Name"],
      ["Source"],
      ["SourceParameters", "DynamoDBStreamParameters", "StartingPosition"],
      ["SourceParameters", "KinesisStreamParameters", "StartingPosition"],
      [
        "SourceParameters",
        "KinesisStreamParameters",
        "StartingPositionTimestamp",
      ],
      ["SourceParameters", "ActiveMQBrokerParameters", "QueueName"],
      ["SourceParameters", "RabbitMQBrokerParameters", "QueueName"],
      ["SourceParameters", "RabbitMQBrokerParameters", "VirtualHost"],
      ["SourceParameters", "ManagedStreamingKafkaParameters", "TopicName"],
      [
        "SourceParameters",
        "ManagedStreamingKafkaParameters",
        "StartingPosition",
      ],
      [
        "SourceParameters",
        "ManagedStreamingKafkaParameters",
        "ConsumerGroupID",
      ],
      ["SourceParameters", "SelfManagedKafkaParameters", "TopicName"],
      ["SourceParameters", "SelfManagedKafkaParameters", "StartingPosition"],
      [
        "SourceParameters",
        "SelfManagedKafkaParameters",
        "AdditionalBootstrapServers",
      ],
      ["SourceParameters", "SelfManagedKafkaParameters", "ConsumerGroupID"],
    ],
  },
  primaryIdentifier: ["/properties/Name"],
});
export const AWSPipePropsSchema = annotateResourceSchema(
  Schema.Struct({
    Description: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          resourcePattern_26.annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
    DesiredState: Schema.optionalKey(RequestedPipeState),
    Enrichment: Schema.optionalKey(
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
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
          .check(
            Schema.isMaxCodePoints(1600).annotate({
              expected: "a string with at most 1600 code points",
            }),
          )
          .check(
            resourcePattern_27.annotate({
              expected:
                "a string matching the RegExp ^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)$",
            }),
          ),
      ]),
    ),
    EnrichmentParameters: Schema.optionalKey(PipeEnrichmentParameters),
    KmsKeyIdentifier: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
    ),
    LogConfiguration: Schema.optionalKey(PipeLogConfiguration),
    Name: Schema.optionalKey(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
        )
        .check(
          resourcePattern_28.annotate({
            expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
          }),
        ),
    ),
    RoleArn: Schema.Union([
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
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          resourcePattern_29.annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z0-9+=,.@\\-_/]+$",
          }),
        ),
    ]),
    Source: Schema.Union([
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
                source: ["StreamArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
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
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          resourcePattern_30.annotate({
            expected:
              "a string matching the RegExp ^smk:\\/\\/(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)$",
          }),
        ),
    ]),
    SourceParameters: Schema.optionalKey(PipeSourceParameters),
    Tags: Schema.optionalKey(TagMap),
    Target: Schema.Union([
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
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("lambda"),
            resource: Schema.Literal("alias"),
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
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("stepfunctions"),
            resource: Schema.Literal("statemachine"),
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
        ResourceReferenceSchema(
          Schema.Struct({
            provider: Schema.Literal("aws"),
            service: Schema.Literal("events"),
            resource: Schema.Literal("eventbus"),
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
                source: ["TopicArn"],
                target: [],
              },
            ],
          },
        ).annotate({ expected: "ResourceEntity" }),
      ]),
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          resourcePattern_8.annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)$",
          }),
        ),
    ]),
    TargetParameters: Schema.optionalKey(PipeTargetParameters),
  }),
  AWSPipeResourceSchema,
);
export interface AWSPipeOutputs {
  readonly Arn?: string;
  readonly CreationTime?: string;
  readonly CurrentState?: PipeState;
  readonly LastModifiedTime?: string;
  readonly StateReason?: string;
  readonly Name?: string;
}
export const AWSPipeOutputsSchema = Schema.Struct({
  Arn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        resourcePattern_31.annotate({
          expected:
            "a string matching the RegExp ^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
        }),
      ),
  ),
  CreationTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  CurrentState: Schema.optionalKey(PipeState),
  LastModifiedTime: Schema.optionalKey(
    Schema.String.annotate({ format: "date-time" }),
  ),
  StateReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        resourcePattern_26.annotate({
          expected: "a string matching the RegExp ^.*$",
        }),
      ),
  ),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        resourcePattern_28.annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
});
export interface AWSPipeRequest {
  readonly Description?: string;
  readonly DesiredState?: RequestedPipeState;
  readonly Enrichment?: string;
  readonly EnrichmentParameters?: PipeEnrichmentParameters_1;
  readonly KmsKeyIdentifier?: string;
  readonly LogConfiguration?: PipeLogConfiguration;
  readonly Name?: string;
  readonly RoleArn: string;
  readonly Source: string;
  readonly SourceParameters?: PipeSourceParameters_1;
  readonly Tags?: TagMap_1;
  readonly Target: string;
  readonly TargetParameters?: PipeTargetParameters_1;
}
export const AWSPipeRequestSchema = Schema.Struct({
  Description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        resourcePattern_26.annotate({
          expected: "a string matching the RegExp ^.*$",
        }),
      ),
  ),
  DesiredState: Schema.optionalKey(RequestedPipeState),
  Enrichment: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      )
      .check(
        resourcePattern_27.annotate({
          expected:
            "a string matching the RegExp ^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)$",
        }),
      ),
  ),
  EnrichmentParameters: Schema.optionalKey(PipeEnrichmentParameters_1),
  KmsKeyIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  LogConfiguration: Schema.optionalKey(PipeLogConfiguration),
  Name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      )
      .check(
        resourcePattern_28.annotate({
          expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
        }),
      ),
  ),
  RoleArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      resourcePattern_29.annotate({
        expected:
          "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z0-9+=,.@\\-_/]+$",
      }),
    ),
  Source: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      resourcePattern_30.annotate({
        expected:
          "a string matching the RegExp ^smk:\\/\\/(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)$",
      }),
    ),
  SourceParameters: Schema.optionalKey(PipeSourceParameters_1),
  Tags: Schema.optionalKey(TagMap_1),
  Target: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      resourcePattern_8.annotate({
        expected:
          "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2}((-gov)|(-iso([a-z]?)))?-[a-z]+-\\d{1})?:(\\d{12})?:(.+)$",
      }),
    ),
  TargetParameters: Schema.optionalKey(PipeTargetParameters_1),
});
/**
 * The AWSPipeRelationshipIssues array lists inputs that can use several outputs
 * from one source type. Each input retains its provider value until a reviewed
 * mapping chooses an output.
 */
export const AWSPipeRelationshipIssues = [];
export const AWSPipeResourceTypeSchema = Schema.Struct({
  provider: Schema.Literal("aws"),
  service: Schema.Literal("pipes"),
  resource: Schema.Literal("pipe"),
});
/**
 * The AWSPipeResource class retains its owning stack across declarations.
 * Applied output properties are ordinary values maintained by the lifecycle.
 */
export class AWSPipeResource<Props = AWSPipeProps> extends ResourceEntity<{
  readonly provider: "aws";
  readonly service: "pipes";
  readonly resource: "pipe";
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
        service: "pipes",
        resource: "pipe",
      },
    });
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Arn(): Required<AWSPipeOutputs>["Arn"] {
    const value: Required<AWSPipeOutputs>["Arn"] = ResourceOutputBinding.value(
      this.binding,
      this.key,
      "Arn",
      Schema.requiredKey(AWSPipeOutputsSchema.fields.Arn),
    );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get CreationTime(): Required<AWSPipeOutputs>["CreationTime"] {
    const value: Required<AWSPipeOutputs>["CreationTime"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "CreationTime",
        Schema.requiredKey(AWSPipeOutputsSchema.fields.CreationTime),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get CurrentState(): Required<AWSPipeOutputs>["CurrentState"] {
    const value: Required<AWSPipeOutputs>["CurrentState"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "CurrentState",
        Schema.requiredKey(AWSPipeOutputsSchema.fields.CurrentState),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get LastModifiedTime(): Required<AWSPipeOutputs>["LastModifiedTime"] {
    const value: Required<AWSPipeOutputs>["LastModifiedTime"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "LastModifiedTime",
        Schema.requiredKey(AWSPipeOutputsSchema.fields.LastModifiedTime),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get StateReason(): Required<AWSPipeOutputs>["StateReason"] {
    const value: Required<AWSPipeOutputs>["StateReason"] =
      ResourceOutputBinding.value(
        this.binding,
        this.key,
        "StateReason",
        Schema.requiredKey(AWSPipeOutputsSchema.fields.StateReason),
      );
    return value;
  }
  /**
   * Successful lifecycle writes update this value for declarations owned by the stack.
   * Reading an unavailable value throws ResourceOutputResolutionMissing.
   */
  get Name(): Required<AWSPipeOutputs>["Name"] {
    const value: Required<AWSPipeOutputs>["Name"] = ResourceOutputBinding.value(
      this.binding,
      this.key,
      "Name",
      Schema.requiredKey(AWSPipeOutputsSchema.fields.Name),
    );
    return value;
  }
  /**
   * Pass this reference as a dependent resource input during declaration. Apply reads the selected field from the current instance, including after replacement.
   * @see refs/effect/packages/effect/src/SchemaAST.ts (toType)
   */
  output<Name extends keyof typeof AWSPipeOutputsSchema.fields>(name: Name) {
    return new ResourceOutput(
      this.key,
      name,
      Schema.toType(AWSPipeOutputsSchema.fields[name]),
    );
  }
}
/**
 * Callers must validate properties before constructing the declaration.
 * Compatible resources can depend on it before apply supplies provider values.
 * Reading applied outputs requires a binding to the owning stack.
 */
export function createAWSPipeDeclaration<Props>(
  key: ResourceKey,
  props: Props,
  binding?: ResourceOutputBinding,
): AWSPipeResource<Props> {
  const resource: AWSPipeResource<Props> = new AWSPipeResource<Props>(
    key,
    props,
    binding,
  );
  return resource;
}
/**
 * The AWSPipe resource factory registers a validated declaration in the
 * stack graph. Its outputs become available after apply saves the resource.
 */
export const AWSPipe = Effect.fn("AWSPipe")(function* (input: {
  logicalId: string;
  props: AWSPipeProps;
}) {
  const graph = yield* ResourceGraphBuilder;
  const key: ResourceKey = { logicalId: input.logicalId };
  const declaration = yield* graph.resource(key);
  const props = yield* Schema.decodeEffect(AWSPipePropsSchema)(input.props);
  yield* declaration.registerEntity(AWSPipeResourceTypeSchema, {
    propsSchema: AWSPipePropsSchema,
    requestSchema: AWSPipeRequestSchema,
    outputsSchema: AWSPipeOutputsSchema,
    props,
  });
  const resource: AWSPipeResource = createAWSPipeDeclaration(
    key,
    props,
    declaration.outputs,
  );
  return resource;
});
