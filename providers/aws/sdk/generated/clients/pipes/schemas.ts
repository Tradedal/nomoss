// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMaxProperties,
  isMinCodePoints,
  isMinLength,
  isMinProperties,
  isPattern,
  isPropertyNames,
  isUnique,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^smk:\\/\\/(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-\\/*:_+=.@-]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[^.]([a-zA-Z0-9\\-_.]+)$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(?!\\s*$).+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$", "u"),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "(?=[/\\.\\-_A-Za-z0-9]+)((?!aws\\.).*)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*$", "u"),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(^arn:aws([a-z]|-)*:firehose:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):deliverystream\\/[a-zA-Z0-9_.-]{1,64})$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(^arn:aws([a-z]|-)*:logs:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):log-group:[\\.\\-_/#A-Za-z0-9]{1,512}(:\\*)?)$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[0-9a-z]*$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-[0-9a-zA-Z]*$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[!#$%&'*+-.^_`|~0-9a-zA-Z]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[^\\x00-\\x1F\\x7F]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9](-*[a-zA-Z0-9])*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^subnet-[0-9a-z]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^sg-[0-9a-zA-Z]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalException = typeof InternalException.Type;

export const NotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type NotFoundException = typeof NotFoundException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      resourceId: Schema_String,
      resourceType: Schema_String,
      serviceCode: Schema_String,
      quotaCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    serviceCode: optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const DeletePipeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
  }),
);

export type DeletePipeRequest = typeof DeletePipeRequest.Type;

export const DescribePipeRequest = DeletePipeRequest;

export type DescribePipeRequest = typeof DescribePipeRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1600),
      schemaPattern_8,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const StartPipeRequest = DeletePipeRequest;

export type StartPipeRequest = typeof StartPipeRequest.Type;

export const StopPipeRequest = DeletePipeRequest;

export type StopPipeRequest = typeof StopPipeRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1600),
      schemaPattern_8,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(0), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const RequestedPipeState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RequestedPipeState" }),
);

export type RequestedPipeState = typeof RequestedPipeState.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
    ),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const PipeState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PipeState" }),
);

export type PipeState = typeof PipeState.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const RequestedPipeStateDescribeResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "RequestedPipeStateDescribeResponse",
    }),
  );

export type RequestedPipeStateDescribeResponse =
  typeof RequestedPipeStateDescribeResponse.Type;

export const ReadTagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
    ),
  ).check(
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "ReadTagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ReadTagMap = typeof ReadTagMap.Type;

export const PipeSourceSqsQueueParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      BatchSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      MaximumBatchingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "PipeSourceSqsQueueParameters" }),
);

export type PipeSourceSqsQueueParameters =
  typeof PipeSourceSqsQueueParameters.Type;

export const PipeTargetKinesisStreamParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PartitionKey: Schema_String.annotate({ format: "password" }).check(
        isMinCodePoints(0),
        isMaxCodePoints(256),
      ),
    }).annotate({ identifier: "PipeTargetKinesisStreamParameters" }),
  );

export type PipeTargetKinesisStreamParameters =
  typeof PipeTargetKinesisStreamParameters.Type;

export const PipeTargetSqsQueueParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MessageGroupId: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(100),
          ),
        ),
      ),
      MessageDeduplicationId: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(100),
          ),
        ),
      ),
    }).annotate({ identifier: "PipeTargetSqsQueueParameters" }),
);

export type PipeTargetSqsQueueParameters =
  typeof PipeTargetSqsQueueParameters.Type;

export const PipeTargetRedshiftDataParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      SecretManagerArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1600),
            schemaPattern_16,
          ),
        ),
      ),
      Database: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(64),
      ),
      DbUser: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(128),
          ),
        ),
      ),
      StatementName: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(500),
          ),
        ),
      ),
      WithEvent: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      Sqls: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(100000),
        ),
      ).check(isMinLength(1), isMaxLength(40)),
    }).annotate({ identifier: "PipeTargetRedshiftDataParameters" }),
  );

export type PipeTargetRedshiftDataParameters =
  typeof PipeTargetRedshiftDataParameters.Type;

export const PipeTargetEventBridgeEventBusParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      EndpointId: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(50),
            schemaPattern_17,
          ),
        ),
      ),
      DetailType: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(128),
          ),
        ),
      ),
      Source: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_18,
          ),
        ),
      ),
      Resources: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(1600),
              schemaPattern_15,
            ),
          ).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      Time: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_19,
          ),
        ),
      ),
    }).annotate({ identifier: "PipeTargetEventBridgeEventBusParameters" }),
  );

export type PipeTargetEventBridgeEventBusParameters =
  typeof PipeTargetEventBridgeEventBusParameters.Type;

export const PipeTargetCloudWatchLogsParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LogStreamName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      Timestamp: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_19,
          ),
        ),
      ),
    }).annotate({ identifier: "PipeTargetCloudWatchLogsParameters" }),
  );

export type PipeTargetCloudWatchLogsParameters =
  typeof PipeTargetCloudWatchLogsParameters.Type;

export const FirehoseLogDestinationParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      DeliveryStreamArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1600),
        schemaPattern_21,
      ),
    }).annotate({ identifier: "FirehoseLogDestinationParameters" }),
  );

export type FirehoseLogDestinationParameters =
  typeof FirehoseLogDestinationParameters.Type;

export const CloudwatchLogsLogDestinationParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      LogGroupArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1600),
        schemaPattern_22,
      ),
    }).annotate({ identifier: "CloudwatchLogsLogDestinationParameters" }),
  );

export type CloudwatchLogsLogDestinationParameters =
  typeof CloudwatchLogsLogDestinationParameters.Type;

export const LogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogLevel" }),
);

export type LogLevel = typeof LogLevel.Type;

export const IncludeExecutionDataOption = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IncludeExecutionDataOption" }),
);

export type IncludeExecutionDataOption = typeof IncludeExecutionDataOption.Type;

export const FirehoseLogDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DeliveryStreamArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1600),
          schemaPattern_21,
        ),
      ),
    ),
  }).annotate({ identifier: "FirehoseLogDestination" }),
);

export type FirehoseLogDestination = typeof FirehoseLogDestination.Type;

export const CloudwatchLogsLogDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      LogGroupArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1600),
            schemaPattern_22,
          ),
        ),
      ),
    }).annotate({ identifier: "CloudwatchLogsLogDestination" }),
);

export type CloudwatchLogsLogDestination =
  typeof CloudwatchLogsLogDestination.Type;

export const UpdatePipeSourceSqsQueueParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BatchSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      MaximumBatchingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "UpdatePipeSourceSqsQueueParameters" }),
  );

export type UpdatePipeSourceSqsQueueParameters =
  typeof UpdatePipeSourceSqsQueueParameters.Type;

export const Filter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Pattern: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(4096),
        ),
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const DeadLetterConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1600),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "DeadLetterConfig" }),
);

export type DeadLetterConfig = typeof DeadLetterConfig.Type;

export const OnPartialBatchItemFailureStreams =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "OnPartialBatchItemFailureStreams" }),
  );

export type OnPartialBatchItemFailureStreams =
  typeof OnPartialBatchItemFailureStreams.Type;

export const KinesisStreamStartPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "KinesisStreamStartPosition" }),
);

export type KinesisStreamStartPosition = typeof KinesisStreamStartPosition.Type;

export const DynamoDBStreamStartPosition = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "DynamoDBStreamStartPosition" }),
);

export type DynamoDBStreamStartPosition =
  typeof DynamoDBStreamStartPosition.Type;

export const MQBrokerAccessCredentials = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        BasicAuth: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1600),
          schemaPattern_13,
        ),
      }).annotate({ title: "BasicAuth" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MQBrokerAccessCredentials" }),
);

export type MQBrokerAccessCredentials = typeof MQBrokerAccessCredentials.Type;

export const MSKStartPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MSKStartPosition" }),
);

export type MSKStartPosition = typeof MSKStartPosition.Type;

export const MSKAccessCredentials = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        SaslScram512Auth: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1600),
          schemaPattern_13,
        ),
      }).annotate({ title: "SaslScram512Auth" }),
      Struct({
        ClientCertificateTlsAuth: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1600),
          schemaPattern_13,
        ),
      }).annotate({ title: "ClientCertificateTlsAuth" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "MSKAccessCredentials" }),
);

export type MSKAccessCredentials = typeof MSKAccessCredentials.Type;

export const SelfManagedKafkaStartPosition = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SelfManagedKafkaStartPosition" }),
);

export type SelfManagedKafkaStartPosition =
  typeof SelfManagedKafkaStartPosition.Type;

export const SelfManagedKafkaAccessConfigurationCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          BasicAuth: Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1600),
            schemaPattern_13,
          ),
        }).annotate({ title: "BasicAuth" }),
        Struct({
          SaslScram512Auth: Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1600),
            schemaPattern_13,
          ),
        }).annotate({ title: "SaslScram512Auth" }),
        Struct({
          SaslScram256Auth: Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1600),
            schemaPattern_13,
          ),
        }).annotate({ title: "SaslScram256Auth" }),
        Struct({
          ClientCertificateTlsAuth: Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1600),
            schemaPattern_13,
          ),
        }).annotate({ title: "ClientCertificateTlsAuth" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({
      identifier: "SelfManagedKafkaAccessConfigurationCredentials",
    }),
  );

export type SelfManagedKafkaAccessConfigurationCredentials =
  typeof SelfManagedKafkaAccessConfigurationCredentials.Type;

export const SelfManagedKafkaAccessConfigurationVpc =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Subnets: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              isMinLength(1),
              isMaxCodePoints(1024),
              schemaPattern_23,
            ),
          ).check(isMinLength(1), isMaxLength(16)),
        ),
      ),
      SecurityGroup: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              isMinLength(1),
              isMaxCodePoints(1024),
              schemaPattern_24,
            ),
          ).check(isMinLength(1), isMaxLength(5)),
        ),
      ),
    }).annotate({ identifier: "SelfManagedKafkaAccessConfigurationVpc" }),
  );

export type SelfManagedKafkaAccessConfigurationVpc =
  typeof SelfManagedKafkaAccessConfigurationVpc.Type;

export const HeaderParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(0),
      isMaxCodePoints(512),
      schemaPattern_25,
    ),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(512),
        schemaPattern_26,
      ),
    ).annotate({
      identifier: "HeaderParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type HeaderParametersMap = typeof HeaderParametersMap.Type;

export const QueryStringParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(0),
      isMaxCodePoints(512),
      schemaPattern_27,
    ),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinCodePoints(0),
        isMaxCodePoints(512),
        schemaPattern_28,
      ),
    ).annotate({
      identifier: "QueryStringParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type QueryStringParametersMap = typeof QueryStringParametersMap.Type;

export const PipeTargetInvocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PipeTargetInvocationType" }),
);

export type PipeTargetInvocationType = typeof PipeTargetInvocationType.Type;

export const LaunchType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LaunchType" }),
);

export type LaunchType = typeof LaunchType.Type;

export const CapacityProviderStrategyItem = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      capacityProvider: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(255),
      ),
      weight: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      base: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(100000).annotate({
              expected: "a value less than or equal to 100000",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "CapacityProviderStrategyItem" }),
);

export type CapacityProviderStrategyItem =
  typeof CapacityProviderStrategyItem.Type;

export const PropagateTags = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PropagateTags" }),
);

export type PropagateTags = typeof PropagateTags.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Key: Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    Value: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const BatchArrayProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Size: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "BatchArrayProperties" }),
);

export type BatchArrayProperties = typeof BatchArrayProperties.Type;

export const BatchRetryStrategy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Attempts: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "BatchRetryStrategy" }),
);

export type BatchRetryStrategy = typeof BatchRetryStrategy.Type;

export const BatchParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "BatchParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type BatchParametersMap = typeof BatchParametersMap.Type;

export const SageMakerPipelineParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.annotate({ format: "password" }).check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_29,
    ),
    Value: Schema_String.annotate({ format: "password" }).check(
      isMinCodePoints(0),
      isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "SageMakerPipelineParameter" }),
);

export type SageMakerPipelineParameter = typeof SageMakerPipelineParameter.Type;

export const EpochTimeUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EpochTimeUnit" }),
);

export type EpochTimeUnit = typeof EpochTimeUnit.Type;

export const TimeFieldType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TimeFieldType" }),
);

export type TimeFieldType = typeof TimeFieldType.Type;

export const S3OutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "S3OutputFormat" }),
);

export type S3OutputFormat = typeof S3OutputFormat.Type;

export const PlacementConstraintType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PlacementConstraintType" }),
);

export type PlacementConstraintType = typeof PlacementConstraintType.Type;

export const PlacementStrategyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PlacementStrategyType" }),
);

export type PlacementStrategyType = typeof PlacementStrategyType.Type;

export const EcsEphemeralStorage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sizeInGiB: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(21).annotate({
        expected: "a value greater than or equal to 21",
      }),
      isLessThanOrEqualTo(200).annotate({
        expected: "a value less than or equal to 200",
      }),
    ),
  }).annotate({ identifier: "EcsEphemeralStorage" }),
);

export type EcsEphemeralStorage = typeof EcsEphemeralStorage.Type;

export const EcsInferenceAcceleratorOverride = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      deviceName: optionalKey(optionalRestJsonMember(Schema_String)),
      deviceType: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "EcsInferenceAcceleratorOverride" }),
);

export type EcsInferenceAcceleratorOverride =
  typeof EcsInferenceAcceleratorOverride.Type;

export const BatchEnvironmentVariable = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(optionalRestJsonMember(Schema_String)),
    Value: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "BatchEnvironmentVariable" }),
);

export type BatchEnvironmentVariable = typeof BatchEnvironmentVariable.Type;

export const BatchJobDependencyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BatchJobDependencyType" }),
);

export type BatchJobDependencyType = typeof BatchJobDependencyType.Type;

export const DimensionValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DimensionValueType" }),
);

export type DimensionValueType = typeof DimensionValueType.Type;

export const MeasureValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MeasureValueType" }),
);

export type MeasureValueType = typeof MeasureValueType.Type;

export const AssignPublicIp = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssignPublicIp" }),
);

export type AssignPublicIp = typeof AssignPublicIp.Type;

export const EcsEnvironmentVariable = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    value: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EcsEnvironmentVariable" }),
);

export type EcsEnvironmentVariable = typeof EcsEnvironmentVariable.Type;

export const BatchResourceRequirementType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "BatchResourceRequirementType" }),
);

export type BatchResourceRequirementType =
  typeof BatchResourceRequirementType.Type;

export const EcsEnvironmentFileType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EcsEnvironmentFileType" }),
);

export type EcsEnvironmentFileType = typeof EcsEnvironmentFileType.Type;

export const EcsResourceRequirementType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EcsResourceRequirementType" }),
);

export type EcsResourceRequirementType = typeof EcsResourceRequirementType.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1600),
      schemaPattern_8,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreatePipeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1600),
          schemaPattern_8,
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    DesiredState: optionalKey(optionalRestJsonMember(RequestedPipeState)),
    CurrentState: optionalKey(optionalRestJsonMember(PipeState)),
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type CreatePipeResponseContent = typeof CreatePipeResponseContent.Type;

export const ListPipesRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    NamePrefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    DesiredState: optionalKey(optionalRestJsonMember(RequestedPipeState)),
    CurrentState: optionalKey(optionalRestJsonMember(PipeState)),
    SourcePrefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1600)),
      ),
    ),
    TargetPrefix: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1600)),
      ),
    ),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(2048),
        ),
      ),
    ),
    Limit: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListPipesRequest = typeof ListPipesRequest.Type;

export const StartPipeResponseContent = CreatePipeResponseContent;

export type StartPipeResponseContent = typeof StartPipeResponseContent.Type;

export const StopPipeResponseContent = CreatePipeResponseContent;

export type StopPipeResponseContent = typeof StopPipeResponseContent.Type;

export const UpdatePipeResponseContent = CreatePipeResponseContent;

export type UpdatePipeResponseContent = typeof UpdatePipeResponseContent.Type;

export const Pipe = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1600),
          schemaPattern_8,
        ),
      ),
    ),
    DesiredState: optionalKey(optionalRestJsonMember(RequestedPipeState)),
    CurrentState: optionalKey(optionalRestJsonMember(PipeState)),
    StateReason: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Source: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1600),
          schemaPattern_3,
        ),
      ),
    ),
    Target: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1600),
          schemaPattern_5,
        ),
      ),
    ),
    Enrichment: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1600),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "Pipe" }),
);

export type Pipe = typeof Pipe.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
    fieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const DeletePipeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1600),
          schemaPattern_8,
        ),
      ),
    ),
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(64), schemaPattern),
      ),
    ),
    DesiredState: optionalKey(
      optionalRestJsonMember(RequestedPipeStateDescribeResponse),
    ),
    CurrentState: optionalKey(optionalRestJsonMember(PipeState)),
    CreationTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastModifiedTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type DeletePipeResponseContent = typeof DeletePipeResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(ReadTagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const FilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Filters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Filter).check(isMinLength(0), isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "FilterCriteria" }),
);

export type FilterCriteria = typeof FilterCriteria.Type;

export const UpdatePipeSourceKinesisStreamParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BatchSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      DeadLetterConfig: optionalKey(optionalRestJsonMember(DeadLetterConfig)),
      OnPartialBatchItemFailure: optionalKey(
        optionalRestJsonMember(OnPartialBatchItemFailureStreams),
      ),
      MaximumBatchingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      MaximumRecordAgeInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      MaximumRetryAttempts: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      ParallelizationFactor: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "UpdatePipeSourceKinesisStreamParameters" }),
  );

export type UpdatePipeSourceKinesisStreamParameters =
  typeof UpdatePipeSourceKinesisStreamParameters.Type;

export const UpdatePipeSourceDynamoDBStreamParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BatchSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      DeadLetterConfig: optionalKey(optionalRestJsonMember(DeadLetterConfig)),
      OnPartialBatchItemFailure: optionalKey(
        optionalRestJsonMember(OnPartialBatchItemFailureStreams),
      ),
      MaximumBatchingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      MaximumRecordAgeInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      MaximumRetryAttempts: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      ParallelizationFactor: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "UpdatePipeSourceDynamoDBStreamParameters" }),
  );

export type UpdatePipeSourceDynamoDBStreamParameters =
  typeof UpdatePipeSourceDynamoDBStreamParameters.Type;

export const PipeSourceKinesisStreamParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BatchSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      DeadLetterConfig: optionalKey(optionalRestJsonMember(DeadLetterConfig)),
      OnPartialBatchItemFailure: optionalKey(
        optionalRestJsonMember(OnPartialBatchItemFailureStreams),
      ),
      MaximumBatchingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      MaximumRecordAgeInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      MaximumRetryAttempts: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      ParallelizationFactor: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      StartingPosition: KinesisStreamStartPosition,
      StartingPositionTimestamp: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "PipeSourceKinesisStreamParameters" }),
  );

export type PipeSourceKinesisStreamParameters =
  typeof PipeSourceKinesisStreamParameters.Type;

export const PipeSourceDynamoDBStreamParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BatchSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      DeadLetterConfig: optionalKey(optionalRestJsonMember(DeadLetterConfig)),
      OnPartialBatchItemFailure: optionalKey(
        optionalRestJsonMember(OnPartialBatchItemFailureStreams),
      ),
      MaximumBatchingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      MaximumRecordAgeInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      MaximumRetryAttempts: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      ParallelizationFactor: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      StartingPosition: DynamoDBStreamStartPosition,
    }).annotate({ identifier: "PipeSourceDynamoDBStreamParameters" }),
  );

export type PipeSourceDynamoDBStreamParameters =
  typeof PipeSourceDynamoDBStreamParameters.Type;

export const PipeSourceActiveMQBrokerParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Credentials: MQBrokerAccessCredentials,
      QueueName: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(1000),
        schemaPattern_9,
      ),
      BatchSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      MaximumBatchingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "PipeSourceActiveMQBrokerParameters" }),
  );

export type PipeSourceActiveMQBrokerParameters =
  typeof PipeSourceActiveMQBrokerParameters.Type;

export const PipeSourceRabbitMQBrokerParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Credentials: MQBrokerAccessCredentials,
      QueueName: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(1000),
        schemaPattern_9,
      ),
      VirtualHost: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
            schemaPattern_10,
          ),
        ),
      ),
      BatchSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      MaximumBatchingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "PipeSourceRabbitMQBrokerParameters" }),
  );

export type PipeSourceRabbitMQBrokerParameters =
  typeof PipeSourceRabbitMQBrokerParameters.Type;

export const UpdatePipeSourceActiveMQBrokerParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Credentials: MQBrokerAccessCredentials,
      BatchSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      MaximumBatchingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "UpdatePipeSourceActiveMQBrokerParameters" }),
  );

export type UpdatePipeSourceActiveMQBrokerParameters =
  typeof UpdatePipeSourceActiveMQBrokerParameters.Type;

export const UpdatePipeSourceRabbitMQBrokerParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Credentials: MQBrokerAccessCredentials,
      BatchSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      MaximumBatchingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "UpdatePipeSourceRabbitMQBrokerParameters" }),
  );

export type UpdatePipeSourceRabbitMQBrokerParameters =
  typeof UpdatePipeSourceRabbitMQBrokerParameters.Type;

export const PipeSourceManagedStreamingKafkaParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TopicName: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(249),
        schemaPattern_11,
      ),
      StartingPosition: optionalKey(optionalRestJsonMember(MSKStartPosition)),
      BatchSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      MaximumBatchingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      ConsumerGroupID: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
            schemaPattern_10,
          ),
        ),
      ),
      Credentials: optionalKey(optionalRestJsonMember(MSKAccessCredentials)),
    }).annotate({ identifier: "PipeSourceManagedStreamingKafkaParameters" }),
  );

export type PipeSourceManagedStreamingKafkaParameters =
  typeof PipeSourceManagedStreamingKafkaParameters.Type;

export const UpdatePipeSourceManagedStreamingKafkaParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BatchSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      Credentials: optionalKey(optionalRestJsonMember(MSKAccessCredentials)),
      MaximumBatchingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
    }).annotate({
      identifier: "UpdatePipeSourceManagedStreamingKafkaParameters",
    }),
  );

export type UpdatePipeSourceManagedStreamingKafkaParameters =
  typeof UpdatePipeSourceManagedStreamingKafkaParameters.Type;

export const PipeSourceSelfManagedKafkaParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      TopicName: Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(249),
        schemaPattern_11,
      ),
      StartingPosition: optionalKey(
        optionalRestJsonMember(SelfManagedKafkaStartPosition),
      ),
      AdditionalBootstrapServers: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              isMinLength(1),
              isMaxCodePoints(300),
              schemaPattern_12,
            ),
          ).check(isMinLength(0), isMaxLength(2)),
        ),
      ),
      BatchSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      MaximumBatchingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      ConsumerGroupID: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(200),
            schemaPattern_10,
          ),
        ),
      ),
      Credentials: optionalKey(
        optionalRestJsonMember(SelfManagedKafkaAccessConfigurationCredentials),
      ),
      ServerRootCaCertificate: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1600),
            schemaPattern_13,
          ),
        ),
      ),
      Vpc: optionalKey(
        optionalRestJsonMember(SelfManagedKafkaAccessConfigurationVpc),
      ),
    }).annotate({ identifier: "PipeSourceSelfManagedKafkaParameters" }),
  );

export type PipeSourceSelfManagedKafkaParameters =
  typeof PipeSourceSelfManagedKafkaParameters.Type;

export const UpdatePipeSourceSelfManagedKafkaParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      BatchSize: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      MaximumBatchingWindowInSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      Credentials: optionalKey(
        optionalRestJsonMember(SelfManagedKafkaAccessConfigurationCredentials),
      ),
      ServerRootCaCertificate: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1600),
            schemaPattern_13,
          ),
        ),
      ),
      Vpc: optionalKey(
        optionalRestJsonMember(SelfManagedKafkaAccessConfigurationVpc),
      ),
    }).annotate({ identifier: "UpdatePipeSourceSelfManagedKafkaParameters" }),
  );

export type UpdatePipeSourceSelfManagedKafkaParameters =
  typeof UpdatePipeSourceSelfManagedKafkaParameters.Type;

export const PipeEnrichmentHttpParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PathParameterValues: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              schemaPattern_14,
            ),
          ),
        ),
      ),
      HeaderParameters: optionalKey(
        optionalRestJsonMember(HeaderParametersMap),
      ),
      QueryStringParameters: optionalKey(
        optionalRestJsonMember(QueryStringParametersMap),
      ),
    }).annotate({ identifier: "PipeEnrichmentHttpParameters" }),
);

export type PipeEnrichmentHttpParameters =
  typeof PipeEnrichmentHttpParameters.Type;

export const PipeTargetHttpParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PathParameterValues: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            schemaPattern_14,
          ),
        ),
      ),
    ),
    HeaderParameters: optionalKey(optionalRestJsonMember(HeaderParametersMap)),
    QueryStringParameters: optionalKey(
      optionalRestJsonMember(QueryStringParametersMap),
    ),
  }).annotate({ identifier: "PipeTargetHttpParameters" }),
);

export type PipeTargetHttpParameters = typeof PipeTargetHttpParameters.Type;

export const PipeTargetLambdaFunctionParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InvocationType: optionalKey(
        optionalRestJsonMember(PipeTargetInvocationType),
      ),
    }).annotate({ identifier: "PipeTargetLambdaFunctionParameters" }),
  );

export type PipeTargetLambdaFunctionParameters =
  typeof PipeTargetLambdaFunctionParameters.Type;

export const PipeTargetStateMachineParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      InvocationType: optionalKey(
        optionalRestJsonMember(PipeTargetInvocationType),
      ),
    }).annotate({ identifier: "PipeTargetStateMachineParameters" }),
  );

export type PipeTargetStateMachineParameters =
  typeof PipeTargetStateMachineParameters.Type;

export const PipeTargetSageMakerPipelineParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PipelineParameterList: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SageMakerPipelineParameter).check(
            isMinLength(0),
            isMaxLength(200),
          ),
        ),
      ),
    }).annotate({ identifier: "PipeTargetSageMakerPipelineParameters" }),
  );

export type PipeTargetSageMakerPipelineParameters =
  typeof PipeTargetSageMakerPipelineParameters.Type;

export const S3LogDestinationParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BucketName: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
    BucketOwner: Schema_String.check(schemaPattern_20),
    OutputFormat: optionalKey(optionalRestJsonMember(S3OutputFormat)),
    Prefix: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(256))),
    ),
  }).annotate({ identifier: "S3LogDestinationParameters" }),
);

export type S3LogDestinationParameters = typeof S3LogDestinationParameters.Type;

export const S3LogDestination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BucketName: optionalKey(optionalRestJsonMember(Schema_String)),
    Prefix: optionalKey(optionalRestJsonMember(Schema_String)),
    BucketOwner: optionalKey(optionalRestJsonMember(Schema_String)),
    OutputFormat: optionalKey(optionalRestJsonMember(S3OutputFormat)),
  }).annotate({ identifier: "S3LogDestination" }),
);

export type S3LogDestination = typeof S3LogDestination.Type;

export const PlacementConstraint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(PlacementConstraintType)),
    expression: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(2000),
        ),
      ),
    ),
  }).annotate({ identifier: "PlacementConstraint" }),
);

export type PlacementConstraint = typeof PlacementConstraint.Type;

export const PlacementStrategy = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: optionalKey(optionalRestJsonMember(PlacementStrategyType)),
    field: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(255),
        ),
      ),
    ),
  }).annotate({ identifier: "PlacementStrategy" }),
);

export type PlacementStrategy = typeof PlacementStrategy.Type;

export const BatchJobDependency = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JobId: optionalKey(optionalRestJsonMember(Schema_String)),
    Type: optionalKey(optionalRestJsonMember(BatchJobDependencyType)),
  }).annotate({ identifier: "BatchJobDependency" }),
);

export type BatchJobDependency = typeof BatchJobDependency.Type;

export const DimensionMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DimensionValue: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    DimensionValueType: DimensionValueType,
    DimensionName: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
  }).annotate({ identifier: "DimensionMapping" }),
);

export type DimensionMapping = typeof DimensionMapping.Type;

export const SingleMeasureMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MeasureValue: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    MeasureValueType: MeasureValueType,
    MeasureName: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
  }).annotate({ identifier: "SingleMeasureMapping" }),
);

export type SingleMeasureMapping = typeof SingleMeasureMapping.Type;

export const MultiMeasureAttributeMapping = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MeasureValue: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      MeasureValueType: MeasureValueType,
      MultiMeasureAttributeName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
      ),
    }).annotate({ identifier: "MultiMeasureAttributeMapping" }),
);

export type MultiMeasureAttributeMapping =
  typeof MultiMeasureAttributeMapping.Type;

export const AwsVpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Subnets: Schema_Array(
      Schema_String.annotate({ format: "password" }).check(
        isMinLength(1),
        isMaxCodePoints(1024),
        schemaPattern_30,
      ),
    ).check(isMinLength(0), isMaxLength(16)),
    SecurityGroups: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_31,
          ),
        ).check(isMinLength(0), isMaxLength(5)),
      ),
    ),
    AssignPublicIp: optionalKey(optionalRestJsonMember(AssignPublicIp)),
  }).annotate({ identifier: "AwsVpcConfiguration" }),
);

export type AwsVpcConfiguration = typeof AwsVpcConfiguration.Type;

export const BatchResourceRequirement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Type: BatchResourceRequirementType,
    Value: Schema_String,
  }).annotate({ identifier: "BatchResourceRequirement" }),
);

export type BatchResourceRequirement = typeof BatchResourceRequirement.Type;

export const EcsEnvironmentFile = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: EcsEnvironmentFileType,
    value: Schema_String,
  }).annotate({ identifier: "EcsEnvironmentFile" }),
);

export type EcsEnvironmentFile = typeof EcsEnvironmentFile.Type;

export const EcsResourceRequirement = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: EcsResourceRequirementType,
    value: Schema_String,
  }).annotate({ identifier: "EcsResourceRequirement" }),
);

export type EcsResourceRequirement = typeof EcsResourceRequirement.Type;

export const ListPipesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Pipes: optionalKey(optionalRestJsonMember(Schema_Array(Pipe))),
    NextToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinLength(1),
          isMaxCodePoints(2048),
        ),
      ),
    ),
  }),
);

export type ListPipesResponseContent = typeof ListPipesResponseContent.Type;

export const PipeSourceParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FilterCriteria: optionalKey(optionalRestJsonMember(FilterCriteria)),
    KinesisStreamParameters: optionalKey(
      optionalRestJsonMember(PipeSourceKinesisStreamParameters),
    ),
    DynamoDBStreamParameters: optionalKey(
      optionalRestJsonMember(PipeSourceDynamoDBStreamParameters),
    ),
    SqsQueueParameters: optionalKey(
      optionalRestJsonMember(PipeSourceSqsQueueParameters),
    ),
    ActiveMQBrokerParameters: optionalKey(
      optionalRestJsonMember(PipeSourceActiveMQBrokerParameters),
    ),
    RabbitMQBrokerParameters: optionalKey(
      optionalRestJsonMember(PipeSourceRabbitMQBrokerParameters),
    ),
    ManagedStreamingKafkaParameters: optionalKey(
      optionalRestJsonMember(PipeSourceManagedStreamingKafkaParameters),
    ),
    SelfManagedKafkaParameters: optionalKey(
      optionalRestJsonMember(PipeSourceSelfManagedKafkaParameters),
    ),
  }).annotate({ identifier: "PipeSourceParameters" }),
);

export type PipeSourceParameters = typeof PipeSourceParameters.Type;

export const UpdatePipeSourceParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FilterCriteria: optionalKey(optionalRestJsonMember(FilterCriteria)),
    KinesisStreamParameters: optionalKey(
      optionalRestJsonMember(UpdatePipeSourceKinesisStreamParameters),
    ),
    DynamoDBStreamParameters: optionalKey(
      optionalRestJsonMember(UpdatePipeSourceDynamoDBStreamParameters),
    ),
    SqsQueueParameters: optionalKey(
      optionalRestJsonMember(UpdatePipeSourceSqsQueueParameters),
    ),
    ActiveMQBrokerParameters: optionalKey(
      optionalRestJsonMember(UpdatePipeSourceActiveMQBrokerParameters),
    ),
    RabbitMQBrokerParameters: optionalKey(
      optionalRestJsonMember(UpdatePipeSourceRabbitMQBrokerParameters),
    ),
    ManagedStreamingKafkaParameters: optionalKey(
      optionalRestJsonMember(UpdatePipeSourceManagedStreamingKafkaParameters),
    ),
    SelfManagedKafkaParameters: optionalKey(
      optionalRestJsonMember(UpdatePipeSourceSelfManagedKafkaParameters),
    ),
  }).annotate({ identifier: "UpdatePipeSourceParameters" }),
);

export type UpdatePipeSourceParameters = typeof UpdatePipeSourceParameters.Type;

export const PipeEnrichmentParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InputTemplate: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(8192),
        ),
      ),
    ),
    HttpParameters: optionalKey(
      optionalRestJsonMember(PipeEnrichmentHttpParameters),
    ),
  }).annotate({ identifier: "PipeEnrichmentParameters" }),
);

export type PipeEnrichmentParameters = typeof PipeEnrichmentParameters.Type;

export const PipeLogConfigurationParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      S3LogDestination: optionalKey(
        optionalRestJsonMember(S3LogDestinationParameters),
      ),
      FirehoseLogDestination: optionalKey(
        optionalRestJsonMember(FirehoseLogDestinationParameters),
      ),
      CloudwatchLogsLogDestination: optionalKey(
        optionalRestJsonMember(CloudwatchLogsLogDestinationParameters),
      ),
      Level: LogLevel,
      IncludeExecutionData: optionalKey(
        optionalRestJsonMember(
          Schema_Array(IncludeExecutionDataOption).check(
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
    }).annotate({ identifier: "PipeLogConfigurationParameters" }),
);

export type PipeLogConfigurationParameters =
  typeof PipeLogConfigurationParameters.Type;

export const PipeLogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3LogDestination: optionalKey(optionalRestJsonMember(S3LogDestination)),
    FirehoseLogDestination: optionalKey(
      optionalRestJsonMember(FirehoseLogDestination),
    ),
    CloudwatchLogsLogDestination: optionalKey(
      optionalRestJsonMember(CloudwatchLogsLogDestination),
    ),
    Level: optionalKey(optionalRestJsonMember(LogLevel)),
    IncludeExecutionData: optionalKey(
      optionalRestJsonMember(
        Schema_Array(IncludeExecutionDataOption).check(
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }).annotate({ identifier: "PipeLogConfiguration" }),
);

export type PipeLogConfiguration = typeof PipeLogConfiguration.Type;

export const MultiMeasureMapping = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MultiMeasureName: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
    MultiMeasureAttributeMappings: Schema_Array(
      MultiMeasureAttributeMapping,
    ).check(isMinLength(1), isMaxLength(256)),
  }).annotate({ identifier: "MultiMeasureMapping" }),
);

export type MultiMeasureMapping = typeof MultiMeasureMapping.Type;

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    awsvpcConfiguration: optionalKey(
      optionalRestJsonMember(AwsVpcConfiguration),
    ),
  }).annotate({ identifier: "NetworkConfiguration" }),
);

export type NetworkConfiguration = typeof NetworkConfiguration.Type;

export const BatchContainerOverrides = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Command: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    Environment: optionalKey(
      optionalRestJsonMember(Schema_Array(BatchEnvironmentVariable)),
    ),
    InstanceType: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceRequirements: optionalKey(
      optionalRestJsonMember(Schema_Array(BatchResourceRequirement)),
    ),
  }).annotate({ identifier: "BatchContainerOverrides" }),
);

export type BatchContainerOverrides = typeof BatchContainerOverrides.Type;

export const EcsContainerOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Command: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
    Cpu: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Environment: optionalKey(
      optionalRestJsonMember(Schema_Array(EcsEnvironmentVariable)),
    ),
    EnvironmentFiles: optionalKey(
      optionalRestJsonMember(Schema_Array(EcsEnvironmentFile)),
    ),
    Memory: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    MemoryReservation: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Name: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceRequirements: optionalKey(
      optionalRestJsonMember(Schema_Array(EcsResourceRequirement)),
    ),
  }).annotate({ identifier: "EcsContainerOverride" }),
);

export type EcsContainerOverride = typeof EcsContainerOverride.Type;

export const PipeTargetTimestreamParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TimeValue: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      EpochTimeUnit: optionalKey(optionalRestJsonMember(EpochTimeUnit)),
      TimeFieldType: optionalKey(optionalRestJsonMember(TimeFieldType)),
      TimestampFormat: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
        ),
      ),
      VersionValue: Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      DimensionMappings: Schema_Array(DimensionMapping).check(
        isMinLength(1),
        isMaxLength(128),
      ),
      SingleMeasureMappings: optionalKey(
        optionalRestJsonMember(
          Schema_Array(SingleMeasureMapping).check(
            isMinLength(0),
            isMaxLength(8192),
          ),
        ),
      ),
      MultiMeasureMappings: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MultiMeasureMapping).check(
            isMinLength(0),
            isMaxLength(1024),
          ),
        ),
      ),
    }).annotate({ identifier: "PipeTargetTimestreamParameters" }),
);

export type PipeTargetTimestreamParameters =
  typeof PipeTargetTimestreamParameters.Type;

export const PipeTargetBatchJobParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      JobDefinition: Schema_String,
      JobName: Schema_String,
      ArrayProperties: optionalKey(
        optionalRestJsonMember(BatchArrayProperties),
      ),
      RetryStrategy: optionalKey(optionalRestJsonMember(BatchRetryStrategy)),
      ContainerOverrides: optionalKey(
        optionalRestJsonMember(BatchContainerOverrides),
      ),
      DependsOn: optionalKey(
        optionalRestJsonMember(
          Schema_Array(BatchJobDependency).check(
            isMinLength(0),
            isMaxLength(20),
          ),
        ),
      ),
      Parameters: optionalKey(optionalRestJsonMember(BatchParametersMap)),
    }).annotate({ identifier: "PipeTargetBatchJobParameters" }),
);

export type PipeTargetBatchJobParameters =
  typeof PipeTargetBatchJobParameters.Type;

export const EcsTaskOverride = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ContainerOverrides: optionalKey(
      optionalRestJsonMember(Schema_Array(EcsContainerOverride)),
    ),
    Cpu: optionalKey(optionalRestJsonMember(Schema_String)),
    EphemeralStorage: optionalKey(optionalRestJsonMember(EcsEphemeralStorage)),
    ExecutionRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1600),
          schemaPattern_15,
        ),
      ),
    ),
    InferenceAcceleratorOverrides: optionalKey(
      optionalRestJsonMember(Schema_Array(EcsInferenceAcceleratorOverride)),
    ),
    Memory: optionalKey(optionalRestJsonMember(Schema_String)),
    TaskRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1600),
          schemaPattern_15,
        ),
      ),
    ),
  }).annotate({ identifier: "EcsTaskOverride" }),
);

export type EcsTaskOverride = typeof EcsTaskOverride.Type;

export const PipeTargetEcsTaskParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      TaskDefinitionArn: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(1600),
        schemaPattern_15,
      ),
      TaskCount: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      LaunchType: optionalKey(optionalRestJsonMember(LaunchType)),
      NetworkConfiguration: optionalKey(
        optionalRestJsonMember(NetworkConfiguration),
      ),
      PlatformVersion: optionalKey(optionalRestJsonMember(Schema_String)),
      Group: optionalKey(optionalRestJsonMember(Schema_String)),
      CapacityProviderStrategy: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CapacityProviderStrategyItem).check(
            isMinLength(0),
            isMaxLength(6),
          ),
        ),
      ),
      EnableECSManagedTags: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      EnableExecuteCommand: optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      PlacementConstraints: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PlacementConstraint).check(
            isMinLength(0),
            isMaxLength(10),
          ),
        ),
      ),
      PlacementStrategy: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PlacementStrategy).check(isMinLength(0), isMaxLength(5)),
        ),
      ),
      PropagateTags: optionalKey(optionalRestJsonMember(PropagateTags)),
      ReferenceId: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(1024),
          ),
        ),
      ),
      Overrides: optionalKey(optionalRestJsonMember(EcsTaskOverride)),
      Tags: optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }).annotate({ identifier: "PipeTargetEcsTaskParameters" }),
);

export type PipeTargetEcsTaskParameters =
  typeof PipeTargetEcsTaskParameters.Type;

export const PipeTargetParameters = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    InputTemplate: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(8192),
        ),
      ),
    ),
    LambdaFunctionParameters: optionalKey(
      optionalRestJsonMember(PipeTargetLambdaFunctionParameters),
    ),
    StepFunctionStateMachineParameters: optionalKey(
      optionalRestJsonMember(PipeTargetStateMachineParameters),
    ),
    KinesisStreamParameters: optionalKey(
      optionalRestJsonMember(PipeTargetKinesisStreamParameters),
    ),
    EcsTaskParameters: optionalKey(
      optionalRestJsonMember(PipeTargetEcsTaskParameters),
    ),
    BatchJobParameters: optionalKey(
      optionalRestJsonMember(PipeTargetBatchJobParameters),
    ),
    SqsQueueParameters: optionalKey(
      optionalRestJsonMember(PipeTargetSqsQueueParameters),
    ),
    HttpParameters: optionalKey(
      optionalRestJsonMember(PipeTargetHttpParameters),
    ),
    RedshiftDataParameters: optionalKey(
      optionalRestJsonMember(PipeTargetRedshiftDataParameters),
    ),
    SageMakerPipelineParameters: optionalKey(
      optionalRestJsonMember(PipeTargetSageMakerPipelineParameters),
    ),
    EventBridgeEventBusParameters: optionalKey(
      optionalRestJsonMember(PipeTargetEventBridgeEventBusParameters),
    ),
    CloudWatchLogsParameters: optionalKey(
      optionalRestJsonMember(PipeTargetCloudWatchLogsParameters),
    ),
    TimestreamParameters: optionalKey(
      optionalRestJsonMember(PipeTargetTimestreamParameters),
    ),
  }).annotate({ identifier: "PipeTargetParameters" }),
);

export type PipeTargetParameters = typeof PipeTargetParameters.Type;

export const CreatePipeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    DesiredState: optionalKey(optionalRestJsonMember(RequestedPipeState)),
    Source: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1600),
      schemaPattern_3,
    ),
    SourceParameters: optionalKey(optionalRestJsonMember(PipeSourceParameters)),
    Enrichment: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1600),
          schemaPattern_4,
        ),
      ),
    ),
    EnrichmentParameters: optionalKey(
      optionalRestJsonMember(PipeEnrichmentParameters),
    ),
    Target: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1600),
      schemaPattern_5,
    ),
    TargetParameters: optionalKey(optionalRestJsonMember(PipeTargetParameters)),
    RoleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1600),
      schemaPattern_6,
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    LogConfiguration: optionalKey(
      optionalRestJsonMember(PipeLogConfigurationParameters),
    ),
    KmsKeyIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type CreatePipeRequest = typeof CreatePipeRequest.Type;

export const DescribePipeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1600),
            schemaPattern_8,
          ),
        ),
      ),
      Name: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            isMinCodePoints(0),
            isMaxCodePoints(512),
            schemaPattern_2,
          ),
        ),
      ),
      DesiredState: optionalKey(
        optionalRestJsonMember(RequestedPipeStateDescribeResponse),
      ),
      CurrentState: optionalKey(optionalRestJsonMember(PipeState)),
      StateReason: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(512),
            schemaPattern_2,
          ),
        ),
      ),
      Source: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1600),
            schemaPattern_3,
          ),
        ),
      ),
      SourceParameters: optionalKey(
        optionalRestJsonMember(PipeSourceParameters),
      ),
      Enrichment: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(1600),
            schemaPattern_4,
          ),
        ),
      ),
      EnrichmentParameters: optionalKey(
        optionalRestJsonMember(PipeEnrichmentParameters),
      ),
      Target: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1600),
            schemaPattern_5,
          ),
        ),
      ),
      TargetParameters: optionalKey(
        optionalRestJsonMember(PipeTargetParameters),
      ),
      RoleArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1600),
            schemaPattern_6,
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(ReadTagMap)),
      CreationTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastModifiedTime: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LogConfiguration: optionalKey(
        optionalRestJsonMember(PipeLogConfiguration),
      ),
      KmsKeyIdentifier: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type DescribePipeResponseContent =
  typeof DescribePipeResponseContent.Type;

export const UpdatePipeRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(64),
      schemaPattern,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          isMinCodePoints(0),
          isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    DesiredState: optionalKey(optionalRestJsonMember(RequestedPipeState)),
    SourceParameters: optionalKey(
      optionalRestJsonMember(UpdatePipeSourceParameters),
    ),
    Enrichment: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1600),
          schemaPattern_4,
        ),
      ),
    ),
    EnrichmentParameters: optionalKey(
      optionalRestJsonMember(PipeEnrichmentParameters),
    ),
    Target: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1600),
          schemaPattern_5,
        ),
      ),
    ),
    TargetParameters: optionalKey(optionalRestJsonMember(PipeTargetParameters)),
    RoleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1600),
      schemaPattern_6,
    ),
    LogConfiguration: optionalKey(
      optionalRestJsonMember(PipeLogConfigurationParameters),
    ),
    KmsKeyIdentifier: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type UpdatePipeRequest = typeof UpdatePipeRequest.Type;
