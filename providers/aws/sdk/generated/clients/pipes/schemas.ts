// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import * as Schema from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^smk:\\/\\/(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
      "u",
    ),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9-\\/*:_+=.@-]*$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^[^.]([a-zA-Z0-9\\-_.]+)$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(?!\\s*$).+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$", "u"),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "(?=[/\\.\\-_A-Za-z0-9]+)((?!aws\\.).*)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp("^\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*$", "u"),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(^arn:aws([a-z]|-)*:firehose:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):deliverystream\\/[a-zA-Z0-9_.-]{1,64})$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^(^arn:aws([a-z]|-)*:logs:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):log-group:[\\.\\-_/#A-Za-z0-9]{1,512}(:\\*)?)$",
      "u",
    ),
  ),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^subnet-[0-9a-z]*$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(new globalThis.RegExp("^sg-[0-9a-zA-Z]*$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[!#$%&'*+-.^_`|~0-9a-zA-Z]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[^\\x00-\\x1F\\x7F]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9](-*[a-zA-Z0-9])*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^subnet-[0-9a-z]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema.isPattern(
    new globalThis.RegExp(
      "^sg-[0-9a-zA-Z]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      "u",
    ),
  ),
);

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.String,
    resourceId: Schema.String,
    resourceType: Schema.String,
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.String,
    retryAfterSeconds: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }),
);

export type InternalException = typeof InternalException.Type;

export const NotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }),
);

export type NotFoundException = typeof NotFoundException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      message: Schema.String,
      resourceId: Schema.String,
      resourceType: Schema.String,
      serviceCode: Schema.String,
      quotaCode: Schema.String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.String,
    serviceCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    quotaCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    retryAfterSeconds: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const DeletePipeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
  }),
);

export type DeletePipeRequest = typeof DeletePipeRequest.Type;

export const DescribePipeRequest = DeletePipeRequest;

export type DescribePipeRequest = typeof DescribePipeRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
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
  Schema.Struct({
    resourceArn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
      schemaPattern_8,
    ),
    tagKeys: Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const RequestedPipeState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "RequestedPipeState" }),
);

export type RequestedPipeState = typeof RequestedPipeState.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.String.annotate({ format: "password" }).check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ).check(
    Schema.isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema.isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const PipeState = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "PipeState" }),
);

export type PipeState = typeof PipeState.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.String,
    message: Schema.String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const RequestedPipeStateDescribeResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.annotate({
      identifier: "RequestedPipeStateDescribeResponse",
    }),
  );

export type RequestedPipeStateDescribeResponse =
  typeof RequestedPipeStateDescribeResponse.Type;

export const PipeSourceSqsQueueParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      BatchSize: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      MaximumBatchingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(300).annotate({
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
    Schema.Struct({
      PartitionKey: Schema.String.annotate({ format: "password" }).check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    }).annotate({ identifier: "PipeTargetKinesisStreamParameters" }),
  );

export type PipeTargetKinesisStreamParameters =
  typeof PipeTargetKinesisStreamParameters.Type;

export const PipeTargetSqsQueueParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      MessageGroupId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.annotate({ format: "password" }).check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(100).annotate({
              expected: "a string with at most 100 code points",
            }),
          ),
        ),
      ),
      MessageDeduplicationId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.annotate({ format: "password" }).check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(100).annotate({
              expected: "a string with at most 100 code points",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "PipeTargetSqsQueueParameters" }),
);

export type PipeTargetSqsQueueParameters =
  typeof PipeTargetSqsQueueParameters.Type;

export const PipeTargetRedshiftDataParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      SecretManagerArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(1600).annotate({
              expected: "a string with at most 1600 code points",
            }),
            schemaPattern_16,
          ),
        ),
      ),
      Database: Schema.String.annotate({ format: "password" }).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
      DbUser: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.annotate({ format: "password" }).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
          ),
        ),
      ),
      StatementName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.annotate({ format: "password" }).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(500).annotate({
              expected: "a string with at most 500 code points",
            }),
          ),
        ),
      ),
      WithEvent: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
      ),
      Sqls: Schema.Array(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(100000).annotate({
            expected: "a string with at most 100000 code points",
          }),
        ),
      ).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(40).annotate({
          expected: "a value with a length of at most 40",
        }),
      ),
    }).annotate({ identifier: "PipeTargetRedshiftDataParameters" }),
  );

export type PipeTargetRedshiftDataParameters =
  typeof PipeTargetRedshiftDataParameters.Type;

export const PipeTargetEventBridgeEventBusParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      EndpointId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.annotate({ format: "password" }).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(50).annotate({
              expected: "a string with at most 50 code points",
            }),
            schemaPattern_17,
          ),
        ),
      ),
      DetailType: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.annotate({ format: "password" }).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(128).annotate({
              expected: "a string with at most 128 code points",
            }),
          ),
        ),
      ),
      Source: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.annotate({ format: "password" }).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(256).annotate({
              expected: "a string with at most 256 code points",
            }),
            schemaPattern_18,
          ),
        ),
      ),
      Resources: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(
            Schema.String.check(
              Schema.isMinLength(1).annotate({
                expected: "a value with a length of at least 1",
              }),
              Schema.isMaxCodePoints(1600).annotate({
                expected: "a string with at most 1600 code points",
              }),
              schemaPattern_15,
            ),
          ).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(10).annotate({
              expected: "a value with a length of at most 10",
            }),
          ),
        ),
      ),
      Time: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(256).annotate({
              expected: "a string with at most 256 code points",
            }),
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
    Schema.Struct({
      LogStreamName: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(256).annotate({
              expected: "a string with at most 256 code points",
            }),
          ),
        ),
      ),
      Timestamp: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(256).annotate({
              expected: "a string with at most 256 code points",
            }),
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
    Schema.Struct({
      DeliveryStreamArn: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
        schemaPattern_21,
      ),
    }).annotate({ identifier: "FirehoseLogDestinationParameters" }),
  );

export type FirehoseLogDestinationParameters =
  typeof FirehoseLogDestinationParameters.Type;

export const CloudwatchLogsLogDestinationParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      LogGroupArn: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
        schemaPattern_22,
      ),
    }).annotate({ identifier: "CloudwatchLogsLogDestinationParameters" }),
  );

export type CloudwatchLogsLogDestinationParameters =
  typeof CloudwatchLogsLogDestinationParameters.Type;

export const LogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "LogLevel" }),
);

export type LogLevel = typeof LogLevel.Type;

export const IncludeExecutionDataOption = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "IncludeExecutionDataOption" }),
);

export type IncludeExecutionDataOption = typeof IncludeExecutionDataOption.Type;

export const FirehoseLogDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DeliveryStreamArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
          schemaPattern_21,
        ),
      ),
    ),
  }).annotate({ identifier: "FirehoseLogDestination" }),
);

export type FirehoseLogDestination = typeof FirehoseLogDestination.Type;

export const CloudwatchLogsLogDestination = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      LogGroupArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(1600).annotate({
              expected: "a string with at most 1600 code points",
            }),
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
    Schema.Struct({
      BatchSize: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      MaximumBatchingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(300).annotate({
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
  Schema.Struct({
    Pattern: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(4096).annotate({
            expected: "a string with at most 4096 code points",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Filter" }),
);

export type Filter = typeof Filter.Type;

export const DeadLetterConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "DeadLetterConfig" }),
);

export type DeadLetterConfig = typeof DeadLetterConfig.Type;

export const OnPartialBatchItemFailureStreams =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.String.annotate({ identifier: "OnPartialBatchItemFailureStreams" }),
  );

export type OnPartialBatchItemFailureStreams =
  typeof OnPartialBatchItemFailureStreams.Type;

export const KinesisStreamStartPosition = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "KinesisStreamStartPosition" }),
);

export type KinesisStreamStartPosition = typeof KinesisStreamStartPosition.Type;

export const DynamoDBStreamStartPosition = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "DynamoDBStreamStartPosition" }),
);

export type DynamoDBStreamStartPosition =
  typeof DynamoDBStreamStartPosition.Type;

export const MQBrokerAccessCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        BasicAuth: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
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
  Schema.String.annotate({ identifier: "MSKStartPosition" }),
);

export type MSKStartPosition = typeof MSKStartPosition.Type;

export const MSKAccessCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema.Union(
    [
      Schema.Struct({
        SaslScram512Auth: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
          schemaPattern_13,
        ),
      }).annotate({ title: "SaslScram512Auth" }),
      Schema.Struct({
        ClientCertificateTlsAuth: Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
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
  () => Schema.String.annotate({ identifier: "SelfManagedKafkaStartPosition" }),
);

export type SelfManagedKafkaStartPosition =
  typeof SelfManagedKafkaStartPosition.Type;

export const SelfManagedKafkaAccessConfigurationCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Union(
      [
        Schema.Struct({
          BasicAuth: Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(1600).annotate({
              expected: "a string with at most 1600 code points",
            }),
            schemaPattern_13,
          ),
        }).annotate({ title: "BasicAuth" }),
        Schema.Struct({
          SaslScram512Auth: Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(1600).annotate({
              expected: "a string with at most 1600 code points",
            }),
            schemaPattern_13,
          ),
        }).annotate({ title: "SaslScram512Auth" }),
        Schema.Struct({
          SaslScram256Auth: Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(1600).annotate({
              expected: "a string with at most 1600 code points",
            }),
            schemaPattern_13,
          ),
        }).annotate({ title: "SaslScram256Auth" }),
        Schema.Struct({
          ClientCertificateTlsAuth: Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(1600).annotate({
              expected: "a string with at most 1600 code points",
            }),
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
    Schema.Struct({
      Subnets: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(
            Schema.String.annotate({ format: "password" }).check(
              Schema.isMinLength(1).annotate({
                expected: "a value with a length of at least 1",
              }),
              Schema.isMaxCodePoints(1024).annotate({
                expected: "a string with at most 1024 code points",
              }),
              schemaPattern_23,
            ),
          ).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxLength(16).annotate({
              expected: "a value with a length of at most 16",
            }),
          ),
        ),
      ),
      SecurityGroup: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(
            Schema.String.annotate({ format: "password" }).check(
              Schema.isMinLength(1).annotate({
                expected: "a value with a length of at least 1",
              }),
              Schema.isMaxCodePoints(1024).annotate({
                expected: "a string with at most 1024 code points",
              }),
              schemaPattern_24,
            ),
          ).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxLength(5).annotate({
              expected: "a value with a length of at most 5",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "SelfManagedKafkaAccessConfigurationVpc" }),
  );

export type SelfManagedKafkaAccessConfigurationVpc =
  typeof SelfManagedKafkaAccessConfigurationVpc.Type;

export const HeaderParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(
    Schema.String,
    Schema.String.annotate({ format: "password" }).check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
      schemaPattern_25,
    ),
  ).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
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
  Schema.Record(
    Schema.String,
    Schema.String.annotate({ format: "password" }).check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
      schemaPattern_27,
    ),
  ).check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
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
  Schema.String.annotate({ identifier: "PipeTargetInvocationType" }),
);

export type PipeTargetInvocationType = typeof PipeTargetInvocationType.Type;

export const LaunchType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "LaunchType" }),
);

export type LaunchType = typeof LaunchType.Type;

export const CapacityProviderStrategyItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      capacityProvider: Schema.String.annotate({ format: "password" }).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      ),
      weight: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      base: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ default: 0 }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(100000).annotate({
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
  Schema.String.annotate({ identifier: "PropagateTags" }),
);

export type PropagateTags = typeof PropagateTags.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Key: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
    Value: Schema.String.annotate({ format: "password" }).check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const BatchArrayProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Size: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(2).annotate({
            expected: "a value greater than or equal to 2",
          }),
          Schema.isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "BatchArrayProperties" }),
);

export type BatchArrayProperties = typeof BatchArrayProperties.Type;

export const BatchRetryStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Attempts: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "BatchRetryStrategy" }),
);

export type BatchRetryStrategy = typeof BatchRetryStrategy.Type;

export const BatchParametersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema.Record(Schema.String, Schema.String).check(
    Schema.isPropertyNames(Schema.String).annotate({
      identifier: "BatchParametersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type BatchParametersMap = typeof BatchParametersMap.Type;

export const SageMakerPipelineParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.annotate({ format: "password" }).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
      schemaPattern_29,
    ),
    Value: Schema.String.annotate({ format: "password" }).check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  }).annotate({ identifier: "SageMakerPipelineParameter" }),
);

export type SageMakerPipelineParameter = typeof SageMakerPipelineParameter.Type;

export const EpochTimeUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "EpochTimeUnit" }),
);

export type EpochTimeUnit = typeof EpochTimeUnit.Type;

export const TimeFieldType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "TimeFieldType" }),
);

export type TimeFieldType = typeof TimeFieldType.Type;

export const S3OutputFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "S3OutputFormat" }),
);

export type S3OutputFormat = typeof S3OutputFormat.Type;

export const PlacementConstraintType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "PlacementConstraintType" }),
);

export type PlacementConstraintType = typeof PlacementConstraintType.Type;

export const PlacementStrategyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "PlacementStrategyType" }),
);

export type PlacementStrategyType = typeof PlacementStrategyType.Type;

export const EcsEphemeralStorage = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    sizeInGiB: Schema.Number.check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
      Schema.isGreaterThanOrEqualTo(21).annotate({
        expected: "a value greater than or equal to 21",
      }),
      Schema.isLessThanOrEqualTo(200).annotate({
        expected: "a value less than or equal to 200",
      }),
    ),
  }).annotate({ identifier: "EcsEphemeralStorage" }),
);

export type EcsEphemeralStorage = typeof EcsEphemeralStorage.Type;

export const EcsInferenceAcceleratorOverride = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      deviceName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      deviceType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    }).annotate({ identifier: "EcsInferenceAcceleratorOverride" }),
);

export type EcsInferenceAcceleratorOverride =
  typeof EcsInferenceAcceleratorOverride.Type;

export const BatchEnvironmentVariable = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "BatchEnvironmentVariable" }),
);

export type BatchEnvironmentVariable = typeof BatchEnvironmentVariable.Type;

export const BatchJobDependencyType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "BatchJobDependencyType" }),
);

export type BatchJobDependencyType = typeof BatchJobDependencyType.Type;

export const DimensionValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "DimensionValueType" }),
);

export type DimensionValueType = typeof DimensionValueType.Type;

export const MeasureValueType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "MeasureValueType" }),
);

export type MeasureValueType = typeof MeasureValueType.Type;

export const AssignPublicIp = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "AssignPublicIp" }),
);

export type AssignPublicIp = typeof AssignPublicIp.Type;

export const EcsEnvironmentVariable = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  }).annotate({ identifier: "EcsEnvironmentVariable" }),
);

export type EcsEnvironmentVariable = typeof EcsEnvironmentVariable.Type;

export const BatchResourceRequirementType = /* @__PURE__ */ initializeSchema(
  () => Schema.String.annotate({ identifier: "BatchResourceRequirementType" }),
);

export type BatchResourceRequirementType =
  typeof BatchResourceRequirementType.Type;

export const EcsEnvironmentFileType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "EcsEnvironmentFileType" }),
);

export type EcsEnvironmentFileType = typeof EcsEnvironmentFileType.Type;

export const EcsResourceRequirementType = /* @__PURE__ */ initializeSchema(() =>
  Schema.String.annotate({ identifier: "EcsResourceRequirementType" }),
);

export type EcsResourceRequirementType = typeof EcsResourceRequirementType.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    resourceArn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
      schemaPattern_8,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreatePipeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
          schemaPattern_8,
        ),
      ),
    ),
    Name: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    DesiredState: Schema.optionalKey(
      optionalRestJsonMember(RequestedPipeState),
    ),
    CurrentState: Schema.optionalKey(optionalRestJsonMember(PipeState)),
    CreationTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    LastModifiedTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }),
);

export type CreatePipeResponseContent = typeof CreatePipeResponseContent.Type;

export const ListPipesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    NamePrefix: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    DesiredState: Schema.optionalKey(
      optionalRestJsonMember(RequestedPipeState),
    ),
    CurrentState: Schema.optionalKey(optionalRestJsonMember(PipeState)),
    SourcePrefix: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        ),
      ),
    ),
    TargetPrefix: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        ),
      ),
    ),
    NextToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
    Limit: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
          Schema.isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema.isLessThanOrEqualTo(100).annotate({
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
  Schema.Struct({
    Name: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    Arn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
          schemaPattern_8,
        ),
      ),
    ),
    DesiredState: Schema.optionalKey(
      optionalRestJsonMember(RequestedPipeState),
    ),
    CurrentState: Schema.optionalKey(optionalRestJsonMember(PipeState)),
    StateReason: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
          schemaPattern_2,
        ),
      ),
    ),
    CreationTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    LastModifiedTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    Source: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
          schemaPattern_3,
        ),
      ),
    ),
    Target: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
          schemaPattern_5,
        ),
      ),
    ),
    Enrichment: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "Pipe" }),
);

export type Pipe = typeof Pipe.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    fieldList: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const DeletePipeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Arn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
          schemaPattern_8,
        ),
      ),
    ),
    Name: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(64).annotate({
            expected: "a string with at most 64 code points",
          }),
          schemaPattern,
        ),
      ),
    ),
    DesiredState: Schema.optionalKey(
      optionalRestJsonMember(RequestedPipeStateDescribeResponse),
    ),
    CurrentState: Schema.optionalKey(optionalRestJsonMember(PipeState)),
    CreationTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    LastModifiedTime: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.annotate({ format: "double" }).check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
  }),
);

export type DeletePipeResponseContent = typeof DeletePipeResponseContent.Type;

export const FilterCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Filters: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(Filter).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "FilterCriteria" }),
);

export type FilterCriteria = typeof FilterCriteria.Type;

export const UpdatePipeSourceKinesisStreamParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BatchSize: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      DeadLetterConfig: Schema.optionalKey(
        optionalRestJsonMember(DeadLetterConfig),
      ),
      OnPartialBatchItemFailure: Schema.optionalKey(
        optionalRestJsonMember(OnPartialBatchItemFailureStreams),
      ),
      MaximumBatchingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      MaximumRecordAgeInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            Schema.isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      MaximumRetryAttempts: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      ParallelizationFactor: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10).annotate({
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
    Schema.Struct({
      BatchSize: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      DeadLetterConfig: Schema.optionalKey(
        optionalRestJsonMember(DeadLetterConfig),
      ),
      OnPartialBatchItemFailure: Schema.optionalKey(
        optionalRestJsonMember(OnPartialBatchItemFailureStreams),
      ),
      MaximumBatchingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      MaximumRecordAgeInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            Schema.isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      MaximumRetryAttempts: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      ParallelizationFactor: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10).annotate({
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
    Schema.Struct({
      BatchSize: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      DeadLetterConfig: Schema.optionalKey(
        optionalRestJsonMember(DeadLetterConfig),
      ),
      OnPartialBatchItemFailure: Schema.optionalKey(
        optionalRestJsonMember(OnPartialBatchItemFailureStreams),
      ),
      MaximumBatchingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      MaximumRecordAgeInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            Schema.isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      MaximumRetryAttempts: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      ParallelizationFactor: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      StartingPosition: KinesisStreamStartPosition,
      StartingPositionTimestamp: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
    }).annotate({ identifier: "PipeSourceKinesisStreamParameters" }),
  );

export type PipeSourceKinesisStreamParameters =
  typeof PipeSourceKinesisStreamParameters.Type;

export const PipeSourceDynamoDBStreamParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BatchSize: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      DeadLetterConfig: Schema.optionalKey(
        optionalRestJsonMember(DeadLetterConfig),
      ),
      OnPartialBatchItemFailure: Schema.optionalKey(
        optionalRestJsonMember(OnPartialBatchItemFailureStreams),
      ),
      MaximumBatchingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      MaximumRecordAgeInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            Schema.isLessThanOrEqualTo(604800).annotate({
              expected: "a value less than or equal to 604800",
            }),
          ),
        ),
      ),
      MaximumRetryAttempts: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(-1).annotate({
              expected: "a value greater than or equal to -1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      ParallelizationFactor: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10).annotate({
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
    Schema.Struct({
      Credentials: MQBrokerAccessCredentials,
      QueueName: Schema.String.annotate({ format: "password" }).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
        schemaPattern_9,
      ),
      BatchSize: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      MaximumBatchingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(300).annotate({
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
    Schema.Struct({
      Credentials: MQBrokerAccessCredentials,
      QueueName: Schema.String.annotate({ format: "password" }).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(1000).annotate({
          expected: "a string with at most 1000 code points",
        }),
        schemaPattern_9,
      ),
      VirtualHost: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.annotate({ format: "password" }).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(200).annotate({
              expected: "a string with at most 200 code points",
            }),
            schemaPattern_10,
          ),
        ),
      ),
      BatchSize: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      MaximumBatchingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(300).annotate({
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
    Schema.Struct({
      Credentials: MQBrokerAccessCredentials,
      BatchSize: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      MaximumBatchingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(300).annotate({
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
    Schema.Struct({
      Credentials: MQBrokerAccessCredentials,
      BatchSize: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      MaximumBatchingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(300).annotate({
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
    Schema.Struct({
      TopicName: Schema.String.annotate({ format: "password" }).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(249).annotate({
          expected: "a string with at most 249 code points",
        }),
        schemaPattern_11,
      ),
      StartingPosition: Schema.optionalKey(
        optionalRestJsonMember(MSKStartPosition),
      ),
      BatchSize: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      MaximumBatchingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      ConsumerGroupID: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.annotate({ format: "password" }).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(200).annotate({
              expected: "a string with at most 200 code points",
            }),
            schemaPattern_10,
          ),
        ),
      ),
      Credentials: Schema.optionalKey(
        optionalRestJsonMember(MSKAccessCredentials),
      ),
    }).annotate({ identifier: "PipeSourceManagedStreamingKafkaParameters" }),
  );

export type PipeSourceManagedStreamingKafkaParameters =
  typeof PipeSourceManagedStreamingKafkaParameters.Type;

export const UpdatePipeSourceManagedStreamingKafkaParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BatchSize: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      Credentials: Schema.optionalKey(
        optionalRestJsonMember(MSKAccessCredentials),
      ),
      MaximumBatchingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(300).annotate({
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
    Schema.Struct({
      TopicName: Schema.String.annotate({ format: "password" }).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(249).annotate({
          expected: "a string with at most 249 code points",
        }),
        schemaPattern_11,
      ),
      StartingPosition: Schema.optionalKey(
        optionalRestJsonMember(SelfManagedKafkaStartPosition),
      ),
      AdditionalBootstrapServers: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(
            Schema.String.annotate({ format: "password" }).check(
              Schema.isMinLength(1).annotate({
                expected: "a value with a length of at least 1",
              }),
              Schema.isMaxCodePoints(300).annotate({
                expected: "a string with at most 300 code points",
              }),
              schemaPattern_12,
            ),
          ).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(2).annotate({
              expected: "a value with a length of at most 2",
            }),
          ),
        ),
      ),
      BatchSize: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      MaximumBatchingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      ConsumerGroupID: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.annotate({ format: "password" }).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(200).annotate({
              expected: "a string with at most 200 code points",
            }),
            schemaPattern_10,
          ),
        ),
      ),
      Credentials: Schema.optionalKey(
        optionalRestJsonMember(SelfManagedKafkaAccessConfigurationCredentials),
      ),
      ServerRootCaCertificate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(1600).annotate({
              expected: "a string with at most 1600 code points",
            }),
            schemaPattern_13,
          ),
        ),
      ),
      Vpc: Schema.optionalKey(
        optionalRestJsonMember(SelfManagedKafkaAccessConfigurationVpc),
      ),
    }).annotate({ identifier: "PipeSourceSelfManagedKafkaParameters" }),
  );

export type PipeSourceSelfManagedKafkaParameters =
  typeof PipeSourceSelfManagedKafkaParameters.Type;

export const UpdatePipeSourceSelfManagedKafkaParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      BatchSize: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema.isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      MaximumBatchingWindowInSeconds: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema.isLessThanOrEqualTo(300).annotate({
              expected: "a value less than or equal to 300",
            }),
          ),
        ),
      ),
      Credentials: Schema.optionalKey(
        optionalRestJsonMember(SelfManagedKafkaAccessConfigurationCredentials),
      ),
      ServerRootCaCertificate: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(1600).annotate({
              expected: "a string with at most 1600 code points",
            }),
            schemaPattern_13,
          ),
        ),
      ),
      Vpc: Schema.optionalKey(
        optionalRestJsonMember(SelfManagedKafkaAccessConfigurationVpc),
      ),
    }).annotate({ identifier: "UpdatePipeSourceSelfManagedKafkaParameters" }),
  );

export type UpdatePipeSourceSelfManagedKafkaParameters =
  typeof UpdatePipeSourceSelfManagedKafkaParameters.Type;

export const PipeEnrichmentHttpParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      PathParameterValues: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(
            Schema.String.annotate({ format: "password" }).check(
              schemaPattern_14,
            ),
          ),
        ),
      ),
      HeaderParameters: Schema.optionalKey(
        optionalRestJsonMember(HeaderParametersMap),
      ),
      QueryStringParameters: Schema.optionalKey(
        optionalRestJsonMember(QueryStringParametersMap),
      ),
    }).annotate({ identifier: "PipeEnrichmentHttpParameters" }),
);

export type PipeEnrichmentHttpParameters =
  typeof PipeEnrichmentHttpParameters.Type;

export const PipeTargetHttpParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    PathParameterValues: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.String.annotate({ format: "password" }).check(
            schemaPattern_14,
          ),
        ),
      ),
    ),
    HeaderParameters: Schema.optionalKey(
      optionalRestJsonMember(HeaderParametersMap),
    ),
    QueryStringParameters: Schema.optionalKey(
      optionalRestJsonMember(QueryStringParametersMap),
    ),
  }).annotate({ identifier: "PipeTargetHttpParameters" }),
);

export type PipeTargetHttpParameters = typeof PipeTargetHttpParameters.Type;

export const PipeTargetLambdaFunctionParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InvocationType: Schema.optionalKey(
        optionalRestJsonMember(PipeTargetInvocationType),
      ),
    }).annotate({ identifier: "PipeTargetLambdaFunctionParameters" }),
  );

export type PipeTargetLambdaFunctionParameters =
  typeof PipeTargetLambdaFunctionParameters.Type;

export const PipeTargetStateMachineParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      InvocationType: Schema.optionalKey(
        optionalRestJsonMember(PipeTargetInvocationType),
      ),
    }).annotate({ identifier: "PipeTargetStateMachineParameters" }),
  );

export type PipeTargetStateMachineParameters =
  typeof PipeTargetStateMachineParameters.Type;

export const PipeTargetSageMakerPipelineParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema.Struct({
      PipelineParameterList: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(SageMakerPipelineParameter).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(200).annotate({
              expected: "a value with a length of at most 200",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "PipeTargetSageMakerPipelineParameters" }),
  );

export type PipeTargetSageMakerPipelineParameters =
  typeof PipeTargetSageMakerPipelineParameters.Type;

export const S3LogDestinationParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BucketName: Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
      Schema.isMaxCodePoints(63).annotate({
        expected: "a string with at most 63 code points",
      }),
    ),
    BucketOwner: Schema.String.check(schemaPattern_20),
    OutputFormat: Schema.optionalKey(optionalRestJsonMember(S3OutputFormat)),
    Prefix: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMaxCodePoints(256).annotate({
            expected: "a string with at most 256 code points",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "S3LogDestinationParameters" }),
);

export type S3LogDestinationParameters = typeof S3LogDestinationParameters.Type;

export const S3LogDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    BucketName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Prefix: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    BucketOwner: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    OutputFormat: Schema.optionalKey(optionalRestJsonMember(S3OutputFormat)),
  }).annotate({ identifier: "S3LogDestination" }),
);

export type S3LogDestination = typeof S3LogDestination.Type;

export const PlacementConstraint = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(optionalRestJsonMember(PlacementConstraintType)),
    expression: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "PlacementConstraint" }),
);

export type PlacementConstraint = typeof PlacementConstraint.Type;

export const PlacementStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: Schema.optionalKey(optionalRestJsonMember(PlacementStrategyType)),
    field: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "PlacementStrategy" }),
);

export type PlacementStrategy = typeof PlacementStrategy.Type;

export const BatchJobDependency = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    JobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    Type: Schema.optionalKey(optionalRestJsonMember(BatchJobDependencyType)),
  }).annotate({ identifier: "BatchJobDependency" }),
);

export type BatchJobDependency = typeof BatchJobDependency.Type;

export const DimensionMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    DimensionValue: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    DimensionValueType: DimensionValueType,
    DimensionName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  }).annotate({ identifier: "DimensionMapping" }),
);

export type DimensionMapping = typeof DimensionMapping.Type;

export const SingleMeasureMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MeasureValue: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
    MeasureValueType: MeasureValueType,
    MeasureName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
  }).annotate({ identifier: "SingleMeasureMapping" }),
);

export type SingleMeasureMapping = typeof SingleMeasureMapping.Type;

export const MultiMeasureAttributeMapping = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      MeasureValue: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      ),
      MeasureValueType: MeasureValueType,
      MultiMeasureAttributeName: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    }).annotate({ identifier: "MultiMeasureAttributeMapping" }),
);

export type MultiMeasureAttributeMapping =
  typeof MultiMeasureAttributeMapping.Type;

export const AwsVpcConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Subnets: Schema.Array(
      Schema.String.annotate({ format: "password" }).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(1024).annotate({
          expected: "a string with at most 1024 code points",
        }),
        schemaPattern_30,
      ),
    ).check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
      Schema.isMaxLength(16).annotate({
        expected: "a value with a length of at most 16",
      }),
    ),
    SecurityGroups: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(
          Schema.String.annotate({ format: "password" }).check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
            schemaPattern_31,
          ),
        ).check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
      ),
    ),
    AssignPublicIp: Schema.optionalKey(optionalRestJsonMember(AssignPublicIp)),
  }).annotate({ identifier: "AwsVpcConfiguration" }),
);

export type AwsVpcConfiguration = typeof AwsVpcConfiguration.Type;

export const BatchResourceRequirement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Type: BatchResourceRequirementType,
    Value: Schema.String,
  }).annotate({ identifier: "BatchResourceRequirement" }),
);

export type BatchResourceRequirement = typeof BatchResourceRequirement.Type;

export const EcsEnvironmentFile = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: EcsEnvironmentFileType,
    value: Schema.String,
  }).annotate({ identifier: "EcsEnvironmentFile" }),
);

export type EcsEnvironmentFile = typeof EcsEnvironmentFile.Type;

export const EcsResourceRequirement = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    type: EcsResourceRequirementType,
    value: Schema.String,
  }).annotate({ identifier: "EcsResourceRequirement" }),
);

export type EcsResourceRequirement = typeof EcsResourceRequirement.Type;

export const ListPipesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Pipes: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Pipe))),
    NextToken: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
      ),
    ),
  }),
);

export type ListPipesResponseContent = typeof ListPipesResponseContent.Type;

export const PipeSourceParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FilterCriteria: Schema.optionalKey(optionalRestJsonMember(FilterCriteria)),
    KinesisStreamParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeSourceKinesisStreamParameters),
    ),
    DynamoDBStreamParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeSourceDynamoDBStreamParameters),
    ),
    SqsQueueParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeSourceSqsQueueParameters),
    ),
    ActiveMQBrokerParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeSourceActiveMQBrokerParameters),
    ),
    RabbitMQBrokerParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeSourceRabbitMQBrokerParameters),
    ),
    ManagedStreamingKafkaParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeSourceManagedStreamingKafkaParameters),
    ),
    SelfManagedKafkaParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeSourceSelfManagedKafkaParameters),
    ),
  }).annotate({ identifier: "PipeSourceParameters" }),
);

export type PipeSourceParameters = typeof PipeSourceParameters.Type;

export const UpdatePipeSourceParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    FilterCriteria: Schema.optionalKey(optionalRestJsonMember(FilterCriteria)),
    KinesisStreamParameters: Schema.optionalKey(
      optionalRestJsonMember(UpdatePipeSourceKinesisStreamParameters),
    ),
    DynamoDBStreamParameters: Schema.optionalKey(
      optionalRestJsonMember(UpdatePipeSourceDynamoDBStreamParameters),
    ),
    SqsQueueParameters: Schema.optionalKey(
      optionalRestJsonMember(UpdatePipeSourceSqsQueueParameters),
    ),
    ActiveMQBrokerParameters: Schema.optionalKey(
      optionalRestJsonMember(UpdatePipeSourceActiveMQBrokerParameters),
    ),
    RabbitMQBrokerParameters: Schema.optionalKey(
      optionalRestJsonMember(UpdatePipeSourceRabbitMQBrokerParameters),
    ),
    ManagedStreamingKafkaParameters: Schema.optionalKey(
      optionalRestJsonMember(UpdatePipeSourceManagedStreamingKafkaParameters),
    ),
    SelfManagedKafkaParameters: Schema.optionalKey(
      optionalRestJsonMember(UpdatePipeSourceSelfManagedKafkaParameters),
    ),
  }).annotate({ identifier: "UpdatePipeSourceParameters" }),
);

export type UpdatePipeSourceParameters = typeof UpdatePipeSourceParameters.Type;

export const PipeEnrichmentParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InputTemplate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(8192).annotate({
            expected: "a string with at most 8192 code points",
          }),
        ),
      ),
    ),
    HttpParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeEnrichmentHttpParameters),
    ),
  }).annotate({ identifier: "PipeEnrichmentParameters" }),
);

export type PipeEnrichmentParameters = typeof PipeEnrichmentParameters.Type;

export const PipeLogConfigurationParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      S3LogDestination: Schema.optionalKey(
        optionalRestJsonMember(S3LogDestinationParameters),
      ),
      FirehoseLogDestination: Schema.optionalKey(
        optionalRestJsonMember(FirehoseLogDestinationParameters),
      ),
      CloudwatchLogsLogDestination: Schema.optionalKey(
        optionalRestJsonMember(CloudwatchLogsLogDestinationParameters),
      ),
      Level: LogLevel,
      IncludeExecutionData: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(IncludeExecutionDataOption).check(
            Schema.isUnique().annotate({
              expected: "an array with unique items",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "PipeLogConfigurationParameters" }),
);

export type PipeLogConfigurationParameters =
  typeof PipeLogConfigurationParameters.Type;

export const PipeLogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    S3LogDestination: Schema.optionalKey(
      optionalRestJsonMember(S3LogDestination),
    ),
    FirehoseLogDestination: Schema.optionalKey(
      optionalRestJsonMember(FirehoseLogDestination),
    ),
    CloudwatchLogsLogDestination: Schema.optionalKey(
      optionalRestJsonMember(CloudwatchLogsLogDestination),
    ),
    Level: Schema.optionalKey(optionalRestJsonMember(LogLevel)),
    IncludeExecutionData: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Array(IncludeExecutionDataOption).check(
          Schema.isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "PipeLogConfiguration" }),
);

export type PipeLogConfiguration = typeof PipeLogConfiguration.Type;

export const MultiMeasureMapping = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    MultiMeasureName: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
    MultiMeasureAttributeMappings: Schema.Array(
      MultiMeasureAttributeMapping,
    ).check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxLength(256).annotate({
        expected: "a value with a length of at most 256",
      }),
    ),
  }).annotate({ identifier: "MultiMeasureMapping" }),
);

export type MultiMeasureMapping = typeof MultiMeasureMapping.Type;

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    awsvpcConfiguration: Schema.optionalKey(
      optionalRestJsonMember(AwsVpcConfiguration),
    ),
  }).annotate({ identifier: "NetworkConfiguration" }),
);

export type NetworkConfiguration = typeof NetworkConfiguration.Type;

export const BatchContainerOverrides = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Command: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    Environment: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(BatchEnvironmentVariable)),
    ),
    InstanceType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ResourceRequirements: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(BatchResourceRequirement)),
    ),
  }).annotate({ identifier: "BatchContainerOverrides" }),
);

export type BatchContainerOverrides = typeof BatchContainerOverrides.Type;

export const EcsContainerOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Command: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(Schema.String)),
    ),
    Cpu: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    Environment: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(EcsEnvironmentVariable)),
    ),
    EnvironmentFiles: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(EcsEnvironmentFile)),
    ),
    Memory: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    MemoryReservation: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.Number.check(
          Schema.isFinite().annotate({ expected: "a finite number" }),
        ),
      ),
    ),
    Name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    ResourceRequirements: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(EcsResourceRequirement)),
    ),
  }).annotate({ identifier: "EcsContainerOverride" }),
);

export type EcsContainerOverride = typeof EcsContainerOverride.Type;

export const PipeTargetTimestreamParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TimeValue: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
      EpochTimeUnit: Schema.optionalKey(optionalRestJsonMember(EpochTimeUnit)),
      TimeFieldType: Schema.optionalKey(optionalRestJsonMember(TimeFieldType)),
      TimestampFormat: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(256).annotate({
              expected: "a string with at most 256 code points",
            }),
          ),
        ),
      ),
      VersionValue: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
      DimensionMappings: Schema.Array(DimensionMapping).check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxLength(128).annotate({
          expected: "a value with a length of at most 128",
        }),
      ),
      SingleMeasureMappings: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(SingleMeasureMapping).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(8192).annotate({
              expected: "a value with a length of at most 8192",
            }),
          ),
        ),
      ),
      MultiMeasureMappings: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(MultiMeasureMapping).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(1024).annotate({
              expected: "a value with a length of at most 1024",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "PipeTargetTimestreamParameters" }),
);

export type PipeTargetTimestreamParameters =
  typeof PipeTargetTimestreamParameters.Type;

export const PipeTargetBatchJobParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      JobDefinition: Schema.String,
      JobName: Schema.String,
      ArrayProperties: Schema.optionalKey(
        optionalRestJsonMember(BatchArrayProperties),
      ),
      RetryStrategy: Schema.optionalKey(
        optionalRestJsonMember(BatchRetryStrategy),
      ),
      ContainerOverrides: Schema.optionalKey(
        optionalRestJsonMember(BatchContainerOverrides),
      ),
      DependsOn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(BatchJobDependency).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(20).annotate({
              expected: "a value with a length of at most 20",
            }),
          ),
        ),
      ),
      Parameters: Schema.optionalKey(
        optionalRestJsonMember(BatchParametersMap),
      ),
    }).annotate({ identifier: "PipeTargetBatchJobParameters" }),
);

export type PipeTargetBatchJobParameters =
  typeof PipeTargetBatchJobParameters.Type;

export const EcsTaskOverride = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    ContainerOverrides: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(EcsContainerOverride)),
    ),
    Cpu: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    EphemeralStorage: Schema.optionalKey(
      optionalRestJsonMember(EcsEphemeralStorage),
    ),
    ExecutionRoleArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
          schemaPattern_15,
        ),
      ),
    ),
    InferenceAcceleratorOverrides: Schema.optionalKey(
      optionalRestJsonMember(Schema.Array(EcsInferenceAcceleratorOverride)),
    ),
    Memory: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
    TaskRoleArn: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
          schemaPattern_15,
        ),
      ),
    ),
  }).annotate({ identifier: "EcsTaskOverride" }),
);

export type EcsTaskOverride = typeof EcsTaskOverride.Type;

export const PipeTargetEcsTaskParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      TaskDefinitionArn: Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
        schemaPattern_15,
      ),
      TaskCount: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
            Schema.isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      LaunchType: Schema.optionalKey(optionalRestJsonMember(LaunchType)),
      NetworkConfiguration: Schema.optionalKey(
        optionalRestJsonMember(NetworkConfiguration),
      ),
      PlatformVersion: Schema.optionalKey(
        optionalRestJsonMember(Schema.String),
      ),
      Group: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
      CapacityProviderStrategy: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(CapacityProviderStrategyItem).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(6).annotate({
              expected: "a value with a length of at most 6",
            }),
          ),
        ),
      ),
      EnableECSManagedTags: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
      ),
      EnableExecuteCommand: Schema.optionalKey(
        optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
      ),
      PlacementConstraints: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(PlacementConstraint).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(10).annotate({
              expected: "a value with a length of at most 10",
            }),
          ),
        ),
      ),
      PlacementStrategy: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Array(PlacementStrategy).check(
            Schema.isMinLength(0).annotate({
              expected: "a value with a length of at least 0",
            }),
            Schema.isMaxLength(5).annotate({
              expected: "a value with a length of at most 5",
            }),
          ),
        ),
      ),
      PropagateTags: Schema.optionalKey(optionalRestJsonMember(PropagateTags)),
      ReferenceId: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.annotate({ format: "password" }).check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(1024).annotate({
              expected: "a string with at most 1024 code points",
            }),
          ),
        ),
      ),
      Overrides: Schema.optionalKey(optionalRestJsonMember(EcsTaskOverride)),
      Tags: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Tag))),
    }).annotate({ identifier: "PipeTargetEcsTaskParameters" }),
);

export type PipeTargetEcsTaskParameters =
  typeof PipeTargetEcsTaskParameters.Type;

export const PipeTargetParameters = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    InputTemplate: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(8192).annotate({
            expected: "a string with at most 8192 code points",
          }),
        ),
      ),
    ),
    LambdaFunctionParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeTargetLambdaFunctionParameters),
    ),
    StepFunctionStateMachineParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeTargetStateMachineParameters),
    ),
    KinesisStreamParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeTargetKinesisStreamParameters),
    ),
    EcsTaskParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeTargetEcsTaskParameters),
    ),
    BatchJobParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeTargetBatchJobParameters),
    ),
    SqsQueueParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeTargetSqsQueueParameters),
    ),
    HttpParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeTargetHttpParameters),
    ),
    RedshiftDataParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeTargetRedshiftDataParameters),
    ),
    SageMakerPipelineParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeTargetSageMakerPipelineParameters),
    ),
    EventBridgeEventBusParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeTargetEventBridgeEventBusParameters),
    ),
    CloudWatchLogsParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeTargetCloudWatchLogsParameters),
    ),
    TimestreamParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeTargetTimestreamParameters),
    ),
  }).annotate({ identifier: "PipeTargetParameters" }),
);

export type PipeTargetParameters = typeof PipeTargetParameters.Type;

export const CreatePipeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    Description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
          schemaPattern_2,
        ),
      ),
    ),
    DesiredState: Schema.optionalKey(
      optionalRestJsonMember(RequestedPipeState),
    ),
    Source: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
      schemaPattern_3,
    ),
    SourceParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeSourceParameters),
    ),
    Enrichment: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
          schemaPattern_4,
        ),
      ),
    ),
    EnrichmentParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeEnrichmentParameters),
    ),
    Target: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
      schemaPattern_5,
    ),
    TargetParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeTargetParameters),
    ),
    RoleArn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
      schemaPattern_6,
    ),
    Tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
    LogConfiguration: Schema.optionalKey(
      optionalRestJsonMember(PipeLogConfigurationParameters),
    ),
    KmsKeyIdentifier: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type CreatePipeRequest = typeof CreatePipeRequest.Type;

export const DescribePipeResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema.Struct({
      Arn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(1600).annotate({
              expected: "a string with at most 1600 code points",
            }),
            schemaPattern_8,
          ),
        ),
      ),
      Name: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(64).annotate({
              expected: "a string with at most 64 code points",
            }),
            schemaPattern,
          ),
        ),
      ),
      Description: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.annotate({ format: "password" }).check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(512).annotate({
              expected: "a string with at most 512 code points",
            }),
            schemaPattern_2,
          ),
        ),
      ),
      DesiredState: Schema.optionalKey(
        optionalRestJsonMember(RequestedPipeStateDescribeResponse),
      ),
      CurrentState: Schema.optionalKey(optionalRestJsonMember(PipeState)),
      StateReason: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(512).annotate({
              expected: "a string with at most 512 code points",
            }),
            schemaPattern_2,
          ),
        ),
      ),
      Source: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(1600).annotate({
              expected: "a string with at most 1600 code points",
            }),
            schemaPattern_3,
          ),
        ),
      ),
      SourceParameters: Schema.optionalKey(
        optionalRestJsonMember(PipeSourceParameters),
      ),
      Enrichment: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(1600).annotate({
              expected: "a string with at most 1600 code points",
            }),
            schemaPattern_4,
          ),
        ),
      ),
      EnrichmentParameters: Schema.optionalKey(
        optionalRestJsonMember(PipeEnrichmentParameters),
      ),
      Target: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(1600).annotate({
              expected: "a string with at most 1600 code points",
            }),
            schemaPattern_5,
          ),
        ),
      ),
      TargetParameters: Schema.optionalKey(
        optionalRestJsonMember(PipeTargetParameters),
      ),
      RoleArn: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinLength(1).annotate({
              expected: "a value with a length of at least 1",
            }),
            Schema.isMaxCodePoints(1600).annotate({
              expected: "a string with at most 1600 code points",
            }),
            schemaPattern_6,
          ),
        ),
      ),
      Tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
      CreationTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      LastModifiedTime: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.Number.annotate({ format: "double" }).check(
            Schema.isFinite().annotate({ expected: "a finite number" }),
          ),
        ),
      ),
      LogConfiguration: Schema.optionalKey(
        optionalRestJsonMember(PipeLogConfiguration),
      ),
      KmsKeyIdentifier: Schema.optionalKey(
        optionalRestJsonMember(
          Schema.String.check(
            Schema.isMinCodePoints(0).annotate({
              expected: "a string with at least 0 code points",
            }),
            Schema.isMaxCodePoints(2048).annotate({
              expected: "a string with at most 2048 code points",
            }),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type DescribePipeResponseContent =
  typeof DescribePipeResponseContent.Type;

export const UpdatePipeRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema.Struct({
    Name: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
      schemaPattern,
    ),
    Description: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
          schemaPattern_2,
        ),
      ),
    ),
    DesiredState: Schema.optionalKey(
      optionalRestJsonMember(RequestedPipeState),
    ),
    SourceParameters: Schema.optionalKey(
      optionalRestJsonMember(UpdatePipeSourceParameters),
    ),
    Enrichment: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
          schemaPattern_4,
        ),
      ),
    ),
    EnrichmentParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeEnrichmentParameters),
    ),
    Target: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
          schemaPattern_5,
        ),
      ),
    ),
    TargetParameters: Schema.optionalKey(
      optionalRestJsonMember(PipeTargetParameters),
    ),
    RoleArn: Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
      schemaPattern_6,
    ),
    LogConfiguration: Schema.optionalKey(
      optionalRestJsonMember(PipeLogConfigurationParameters),
    ),
    KmsKeyIdentifier: Schema.optionalKey(
      optionalRestJsonMember(
        Schema.String.check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type UpdatePipeRequest = typeof UpdatePipeRequest.Type;
