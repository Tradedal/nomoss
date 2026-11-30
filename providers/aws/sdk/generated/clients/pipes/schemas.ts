// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { optionalRestJsonMember } from "@nomoss/aws/http-operation";
import { Schema } from "effect";

export type RequestedPipeState = "RUNNING" | "STOPPED" | string;

export const RequestedPipeState = Schema.Union([
  Schema.Literal("RUNNING"),
  Schema.Literal("STOPPED"),
  Schema.String,
]).annotate({ identifier: "RequestedPipeState" });

export type Filter = { readonly Pattern?: string };

export const Filter = Schema.Struct({
  Pattern: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(4096).annotate({
            expected: "a string with at most 4096 code points",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "Filter" });

export type FilterCriteria = {
  readonly Filters?: globalThis.ReadonlyArray<Filter>;
};

export const FilterCriteria = Schema.Struct({
  Filters: Schema.optionalKey(
    optionalRestJsonMember(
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
  ),
}).annotate({ identifier: "FilterCriteria" });

export type DeadLetterConfig = { readonly Arn?: string };

export const DeadLetterConfig = Schema.Struct({
  Arn: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "DeadLetterConfig" });

export type OnPartialBatchItemFailureStreams = "AUTOMATIC_BISECT";

export const OnPartialBatchItemFailureStreams = Schema.Literal(
  "AUTOMATIC_BISECT",
).annotate({ identifier: "OnPartialBatchItemFailureStreams" });

export type KinesisStreamStartPosition =
  | "TRIM_HORIZON"
  | "LATEST"
  | "AT_TIMESTAMP"
  | string;

export const KinesisStreamStartPosition = Schema.Union([
  Schema.Literal("TRIM_HORIZON"),
  Schema.Literal("LATEST"),
  Schema.Literal("AT_TIMESTAMP"),
  Schema.String,
]).annotate({ identifier: "KinesisStreamStartPosition" });

export type PipeSourceKinesisStreamParameters = {
  readonly BatchSize?: number;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly OnPartialBatchItemFailure?: OnPartialBatchItemFailureStreams;
  readonly MaximumBatchingWindowInSeconds?: number;
  readonly MaximumRecordAgeInSeconds?: number;
  readonly MaximumRetryAttempts?: number;
  readonly ParallelizationFactor?: number;
  readonly StartingPosition: KinesisStreamStartPosition;
  readonly StartingPositionTimestamp?: number;
};

export const PipeSourceKinesisStreamParameters = Schema.Struct({
  BatchSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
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
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
  ),
  MaximumRecordAgeInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(604800).annotate({
          expected: "a value less than or equal to 604800",
        }),
      ),
    ),
  ),
  MaximumRetryAttempts: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  ),
  ParallelizationFactor: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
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
}).annotate({ identifier: "PipeSourceKinesisStreamParameters" });

export type DynamoDBStreamStartPosition = "TRIM_HORIZON" | "LATEST" | string;

export const DynamoDBStreamStartPosition = Schema.Union([
  Schema.Literal("TRIM_HORIZON"),
  Schema.Literal("LATEST"),
  Schema.String,
]).annotate({ identifier: "DynamoDBStreamStartPosition" });

export type PipeSourceDynamoDBStreamParameters = {
  readonly BatchSize?: number;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly OnPartialBatchItemFailure?: OnPartialBatchItemFailureStreams;
  readonly MaximumBatchingWindowInSeconds?: number;
  readonly MaximumRecordAgeInSeconds?: number;
  readonly MaximumRetryAttempts?: number;
  readonly ParallelizationFactor?: number;
  readonly StartingPosition: DynamoDBStreamStartPosition;
};

export const PipeSourceDynamoDBStreamParameters = Schema.Struct({
  BatchSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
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
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
  ),
  MaximumRecordAgeInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(604800).annotate({
          expected: "a value less than or equal to 604800",
        }),
      ),
    ),
  ),
  MaximumRetryAttempts: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  ),
  ParallelizationFactor: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
  ),
  StartingPosition: DynamoDBStreamStartPosition,
}).annotate({ identifier: "PipeSourceDynamoDBStreamParameters" });

export type PipeSourceSqsQueueParameters = {
  readonly BatchSize?: number;
  readonly MaximumBatchingWindowInSeconds?: number;
};

export const PipeSourceSqsQueueParameters = Schema.Struct({
  BatchSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "PipeSourceSqsQueueParameters" });

export type MQBrokerAccessCredentials = { readonly BasicAuth: string };

export const MQBrokerAccessCredentials = Schema.Union(
  [
    Schema.Struct({
      BasicAuth: Schema.String.check(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)$",
          }),
        ),
    }).annotate({ title: "BasicAuth" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "MQBrokerAccessCredentials" });

export type PipeSourceActiveMQBrokerParameters = {
  readonly Credentials: MQBrokerAccessCredentials;
  readonly QueueName: string;
  readonly BatchSize?: number;
  readonly MaximumBatchingWindowInSeconds?: number;
};

export const PipeSourceActiveMQBrokerParameters = Schema.Struct({
  Credentials: MQBrokerAccessCredentials,
  QueueName: Schema.String.annotate({ format: "password" })
    .check(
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
      Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\s\\S]*$",
      }),
    ),
  BatchSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "PipeSourceActiveMQBrokerParameters" });

export type PipeSourceRabbitMQBrokerParameters = {
  readonly Credentials: MQBrokerAccessCredentials;
  readonly QueueName: string;
  readonly VirtualHost?: string;
  readonly BatchSize?: number;
  readonly MaximumBatchingWindowInSeconds?: number;
};

export const PipeSourceRabbitMQBrokerParameters = Schema.Struct({
  Credentials: MQBrokerAccessCredentials,
  QueueName: Schema.String.annotate({ format: "password" })
    .check(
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
      Schema.isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\s\\S]*$",
      }),
    ),
  VirtualHost: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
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
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9-\\/*:_+=.@-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9-\\/*:_+=.@-]*$",
          }),
        ),
    ),
  ),
  BatchSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "PipeSourceRabbitMQBrokerParameters" });

export type MSKStartPosition = "TRIM_HORIZON" | "LATEST" | string;

export const MSKStartPosition = Schema.Union([
  Schema.Literal("TRIM_HORIZON"),
  Schema.Literal("LATEST"),
  Schema.String,
]).annotate({ identifier: "MSKStartPosition" });

export type MSKAccessCredentials =
  | { readonly SaslScram512Auth: string }
  | { readonly ClientCertificateTlsAuth: string };

export const MSKAccessCredentials = Schema.Union(
  [
    Schema.Struct({
      SaslScram512Auth: Schema.String.check(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)$",
          }),
        ),
    }).annotate({ title: "SaslScram512Auth" }),
    Schema.Struct({
      ClientCertificateTlsAuth: Schema.String.check(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)$",
          }),
        ),
    }).annotate({ title: "ClientCertificateTlsAuth" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "MSKAccessCredentials" });

export type PipeSourceManagedStreamingKafkaParameters = {
  readonly TopicName: string;
  readonly StartingPosition?: MSKStartPosition;
  readonly BatchSize?: number;
  readonly MaximumBatchingWindowInSeconds?: number;
  readonly ConsumerGroupID?: string;
  readonly Credentials?: MSKAccessCredentials;
};

export const PipeSourceManagedStreamingKafkaParameters = Schema.Struct({
  TopicName: Schema.String.annotate({ format: "password" })
    .check(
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
      Schema.isPattern(
        new globalThis.RegExp("^[^.]([a-zA-Z0-9\\-_.]+)$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[^.]([a-zA-Z0-9\\-_.]+)$",
      }),
    ),
  StartingPosition: Schema.optionalKey(
    optionalRestJsonMember(MSKStartPosition),
  ),
  BatchSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
  ),
  ConsumerGroupID: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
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
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9-\\/*:_+=.@-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9-\\/*:_+=.@-]*$",
          }),
        ),
    ),
  ),
  Credentials: Schema.optionalKey(optionalRestJsonMember(MSKAccessCredentials)),
}).annotate({ identifier: "PipeSourceManagedStreamingKafkaParameters" });

export type SelfManagedKafkaStartPosition = "TRIM_HORIZON" | "LATEST" | string;

export const SelfManagedKafkaStartPosition = Schema.Union([
  Schema.Literal("TRIM_HORIZON"),
  Schema.Literal("LATEST"),
  Schema.String,
]).annotate({ identifier: "SelfManagedKafkaStartPosition" });

export type SelfManagedKafkaAccessConfigurationCredentials =
  | { readonly BasicAuth: string }
  | { readonly SaslScram512Auth: string }
  | { readonly SaslScram256Auth: string }
  | { readonly ClientCertificateTlsAuth: string };

export const SelfManagedKafkaAccessConfigurationCredentials = Schema.Union(
  [
    Schema.Struct({
      BasicAuth: Schema.String.check(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)$",
          }),
        ),
    }).annotate({ title: "BasicAuth" }),
    Schema.Struct({
      SaslScram512Auth: Schema.String.check(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)$",
          }),
        ),
    }).annotate({ title: "SaslScram512Auth" }),
    Schema.Struct({
      SaslScram256Auth: Schema.String.check(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)$",
          }),
        ),
    }).annotate({ title: "SaslScram256Auth" }),
    Schema.Struct({
      ClientCertificateTlsAuth: Schema.String.check(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)$",
          }),
        ),
    }).annotate({ title: "ClientCertificateTlsAuth" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "SelfManagedKafkaAccessConfigurationCredentials" });

export type SelfManagedKafkaAccessConfigurationVpc = {
  readonly Subnets?: globalThis.ReadonlyArray<string>;
  readonly SecurityGroup?: globalThis.ReadonlyArray<string>;
};

export const SelfManagedKafkaAccessConfigurationVpc = Schema.Struct({
  Subnets: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
        Schema.String.annotate({ format: "password" })
          .check(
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
            Schema.isPattern(
              new globalThis.RegExp("^subnet-[0-9a-z]*$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^subnet-[0-9a-z]*$",
            }),
          ),
      )
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxLength(16).annotate({
            expected: "a value with a length of at most 16",
          }),
        ),
    ),
  ),
  SecurityGroup: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
        Schema.String.annotate({ format: "password" })
          .check(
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
            Schema.isPattern(
              new globalThis.RegExp("^sg-[0-9a-zA-Z]*$", "u"),
            ).annotate({
              expected: "a string matching the RegExp ^sg-[0-9a-zA-Z]*$",
            }),
          ),
      )
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxLength(5).annotate({
            expected: "a value with a length of at most 5",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "SelfManagedKafkaAccessConfigurationVpc" });

export type PipeSourceSelfManagedKafkaParameters = {
  readonly TopicName: string;
  readonly StartingPosition?: SelfManagedKafkaStartPosition;
  readonly AdditionalBootstrapServers?: globalThis.ReadonlyArray<string>;
  readonly BatchSize?: number;
  readonly MaximumBatchingWindowInSeconds?: number;
  readonly ConsumerGroupID?: string;
  readonly Credentials?: SelfManagedKafkaAccessConfigurationCredentials;
  readonly ServerRootCaCertificate?: string;
  readonly Vpc?: SelfManagedKafkaAccessConfigurationVpc;
};

export const PipeSourceSelfManagedKafkaParameters = Schema.Struct({
  TopicName: Schema.String.annotate({ format: "password" })
    .check(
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
      Schema.isPattern(
        new globalThis.RegExp("^[^.]([a-zA-Z0-9\\-_.]+)$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[^.]([a-zA-Z0-9\\-_.]+)$",
      }),
    ),
  StartingPosition: Schema.optionalKey(
    optionalRestJsonMember(SelfManagedKafkaStartPosition),
  ),
  AdditionalBootstrapServers: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
        Schema.String.annotate({ format: "password" })
          .check(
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
            Schema.isPattern(
              new globalThis.RegExp(
                "^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}$",
                "u",
              ),
            ).annotate({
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
  ),
  BatchSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
  ),
  ConsumerGroupID: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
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
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9-\\/*:_+=.@-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9-\\/*:_+=.@-]*$",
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
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)$",
          }),
        ),
    ),
  ),
  Vpc: Schema.optionalKey(
    optionalRestJsonMember(SelfManagedKafkaAccessConfigurationVpc),
  ),
}).annotate({ identifier: "PipeSourceSelfManagedKafkaParameters" });

export type PipeSourceParameters = {
  readonly FilterCriteria?: FilterCriteria;
  readonly KinesisStreamParameters?: PipeSourceKinesisStreamParameters;
  readonly DynamoDBStreamParameters?: PipeSourceDynamoDBStreamParameters;
  readonly SqsQueueParameters?: PipeSourceSqsQueueParameters;
  readonly ActiveMQBrokerParameters?: PipeSourceActiveMQBrokerParameters;
  readonly RabbitMQBrokerParameters?: PipeSourceRabbitMQBrokerParameters;
  readonly ManagedStreamingKafkaParameters?: PipeSourceManagedStreamingKafkaParameters;
  readonly SelfManagedKafkaParameters?: PipeSourceSelfManagedKafkaParameters;
};

export const PipeSourceParameters = Schema.Struct({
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
}).annotate({ identifier: "PipeSourceParameters" });

export type HeaderParametersMap = { readonly [x: string]: string };

export const HeaderParametersMap = Schema.Record(
  Schema.String,
  Schema.String.annotate({ format: "password" })
    .check(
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
      Schema.isPattern(
        new globalThis.RegExp(
          "^[ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[ \\t]*[\\x20-\\x7E]+([ \\t]+[\\x20-\\x7E]+)*[ \\t]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      }),
    ),
).check(
  Schema.isPropertyNames(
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
        Schema.isPattern(
          new globalThis.RegExp(
            "^[!#$%&'*+-.^_`|~0-9a-zA-Z]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[!#$%&'*+-.^_`|~0-9a-zA-Z]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
        }),
      ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "HeaderParametersMap",
  }),
);

export type QueryStringParametersMap = { readonly [x: string]: string };

export const QueryStringParametersMap = Schema.Record(
  Schema.String,
  Schema.String.annotate({ format: "password" })
    .check(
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
      Schema.isPattern(
        new globalThis.RegExp(
          "^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[^\\x00-\\x09\\x0B\\x0C\\x0E-\\x1F\\x7F]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      }),
    ),
).check(
  Schema.isPropertyNames(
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
        Schema.isPattern(
          new globalThis.RegExp(
            "^[^\\x00-\\x1F\\x7F]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^[^\\x00-\\x1F\\x7F]+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
        }),
      ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "QueryStringParametersMap",
  }),
);

export type PipeEnrichmentHttpParameters = {
  readonly PathParameterValues?: globalThis.ReadonlyArray<string>;
  readonly HeaderParameters?: HeaderParametersMap;
  readonly QueryStringParameters?: QueryStringParametersMap;
};

export const PipeEnrichmentHttpParameters = Schema.Struct({
  PathParameterValues: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(?!\\s*$).+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(?!\\s*$).+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
          }),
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
}).annotate({ identifier: "PipeEnrichmentHttpParameters" });

export type PipeEnrichmentParameters = {
  readonly InputTemplate?: string;
  readonly HttpParameters?: PipeEnrichmentHttpParameters;
};

export const PipeEnrichmentParameters = Schema.Struct({
  InputTemplate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(8192).annotate({
            expected: "a string with at most 8192 code points",
          }),
        ),
    ),
  ),
  HttpParameters: Schema.optionalKey(
    optionalRestJsonMember(PipeEnrichmentHttpParameters),
  ),
}).annotate({ identifier: "PipeEnrichmentParameters" });

export type PipeTargetInvocationType =
  | "REQUEST_RESPONSE"
  | "FIRE_AND_FORGET"
  | string;

export const PipeTargetInvocationType = Schema.Union([
  Schema.Literal("REQUEST_RESPONSE"),
  Schema.Literal("FIRE_AND_FORGET"),
  Schema.String,
]).annotate({ identifier: "PipeTargetInvocationType" });

export type PipeTargetLambdaFunctionParameters = {
  readonly InvocationType?: PipeTargetInvocationType;
};

export const PipeTargetLambdaFunctionParameters = Schema.Struct({
  InvocationType: Schema.optionalKey(
    optionalRestJsonMember(PipeTargetInvocationType),
  ),
}).annotate({ identifier: "PipeTargetLambdaFunctionParameters" });

export type PipeTargetStateMachineParameters = {
  readonly InvocationType?: PipeTargetInvocationType;
};

export const PipeTargetStateMachineParameters = Schema.Struct({
  InvocationType: Schema.optionalKey(
    optionalRestJsonMember(PipeTargetInvocationType),
  ),
}).annotate({ identifier: "PipeTargetStateMachineParameters" });

export type PipeTargetKinesisStreamParameters = {
  readonly PartitionKey: string;
};

export const PipeTargetKinesisStreamParameters = Schema.Struct({
  PartitionKey: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
}).annotate({ identifier: "PipeTargetKinesisStreamParameters" });

export type LaunchType = "EC2" | "FARGATE" | "EXTERNAL" | string;

export const LaunchType = Schema.Union([
  Schema.Literal("EC2"),
  Schema.Literal("FARGATE"),
  Schema.Literal("EXTERNAL"),
  Schema.String,
]).annotate({ identifier: "LaunchType" });

export type AssignPublicIp = "ENABLED" | "DISABLED" | string;

export const AssignPublicIp = Schema.Union([
  Schema.Literal("ENABLED"),
  Schema.Literal("DISABLED"),
  Schema.String,
]).annotate({ identifier: "AssignPublicIp" });

export type AwsVpcConfiguration = {
  readonly Subnets: globalThis.ReadonlyArray<string>;
  readonly SecurityGroups?: globalThis.ReadonlyArray<string>;
  readonly AssignPublicIp?: AssignPublicIp;
};

export const AwsVpcConfiguration = Schema.Struct({
  Subnets: Schema.Array(
    Schema.String.annotate({ format: "password" })
      .check(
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
        Schema.isPattern(
          new globalThis.RegExp(
            "^subnet-[0-9a-z]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
            "u",
          ),
        ).annotate({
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
    optionalRestJsonMember(
      Schema.Array(
        Schema.String.annotate({ format: "password" })
          .check(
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
            Schema.isPattern(
              new globalThis.RegExp(
                "^sg-[0-9a-zA-Z]*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
                "u",
              ),
            ).annotate({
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
  ),
  AssignPublicIp: Schema.optionalKey(optionalRestJsonMember(AssignPublicIp)),
}).annotate({ identifier: "AwsVpcConfiguration" });

export type NetworkConfiguration = {
  readonly awsvpcConfiguration?: AwsVpcConfiguration;
};

export const NetworkConfiguration = Schema.Struct({
  awsvpcConfiguration: Schema.optionalKey(
    optionalRestJsonMember(AwsVpcConfiguration),
  ),
}).annotate({ identifier: "NetworkConfiguration" });

export type CapacityProviderStrategyItem = {
  readonly capacityProvider: string;
  readonly weight?: number;
  readonly base?: number;
};

export const CapacityProviderStrategyItem = Schema.Struct({
  capacityProvider: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  weight: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
    ),
  ),
  base: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Number.annotate({ default: 0 })
        .check(Schema.isFinite().annotate({ expected: "a finite number" }))
        .check(
          Schema.isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        )
        .check(
          Schema.isLessThanOrEqualTo(100000).annotate({
            expected: "a value less than or equal to 100000",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "CapacityProviderStrategyItem" });

export type PlacementConstraintType = "distinctInstance" | "memberOf" | string;

export const PlacementConstraintType = Schema.Union([
  Schema.Literal("distinctInstance"),
  Schema.Literal("memberOf"),
  Schema.String,
]).annotate({ identifier: "PlacementConstraintType" });

export type PlacementConstraint = {
  readonly type?: PlacementConstraintType;
  readonly expression?: string;
};

export const PlacementConstraint = Schema.Struct({
  type: Schema.optionalKey(optionalRestJsonMember(PlacementConstraintType)),
  expression: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(2000).annotate({
            expected: "a string with at most 2000 code points",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "PlacementConstraint" });

export type PlacementStrategyType = "random" | "spread" | "binpack" | string;

export const PlacementStrategyType = Schema.Union([
  Schema.Literal("random"),
  Schema.Literal("spread"),
  Schema.Literal("binpack"),
  Schema.String,
]).annotate({ identifier: "PlacementStrategyType" });

export type PlacementStrategy = {
  readonly type?: PlacementStrategyType;
  readonly field?: string;
};

export const PlacementStrategy = Schema.Struct({
  type: Schema.optionalKey(optionalRestJsonMember(PlacementStrategyType)),
  field: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "PlacementStrategy" });

export type PropagateTags = "TASK_DEFINITION";

export const PropagateTags = Schema.Literal("TASK_DEFINITION").annotate({
  identifier: "PropagateTags",
});

export type EcsEnvironmentVariable = {
  readonly name?: string;
  readonly value?: string;
};

export const EcsEnvironmentVariable = Schema.Struct({
  name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "EcsEnvironmentVariable" });

export type EcsEnvironmentFileType = "s3";

export const EcsEnvironmentFileType = Schema.Literal("s3").annotate({
  identifier: "EcsEnvironmentFileType",
});

export type EcsEnvironmentFile = {
  readonly type: EcsEnvironmentFileType;
  readonly value: string;
};

export const EcsEnvironmentFile = Schema.Struct({
  type: EcsEnvironmentFileType,
  value: Schema.String,
}).annotate({ identifier: "EcsEnvironmentFile" });

export type EcsResourceRequirementType =
  | "GPU"
  | "InferenceAccelerator"
  | string;

export const EcsResourceRequirementType = Schema.Union([
  Schema.Literal("GPU"),
  Schema.Literal("InferenceAccelerator"),
  Schema.String,
]).annotate({ identifier: "EcsResourceRequirementType" });

export type EcsResourceRequirement = {
  readonly type: EcsResourceRequirementType;
  readonly value: string;
};

export const EcsResourceRequirement = Schema.Struct({
  type: EcsResourceRequirementType,
  value: Schema.String,
}).annotate({ identifier: "EcsResourceRequirement" });

export type EcsContainerOverride = {
  readonly Command?: globalThis.ReadonlyArray<string>;
  readonly Cpu?: number;
  readonly Environment?: globalThis.ReadonlyArray<EcsEnvironmentVariable>;
  readonly EnvironmentFiles?: globalThis.ReadonlyArray<EcsEnvironmentFile>;
  readonly Memory?: number;
  readonly MemoryReservation?: number;
  readonly Name?: string;
  readonly ResourceRequirements?: globalThis.ReadonlyArray<EcsResourceRequirement>;
};

export const EcsContainerOverride = Schema.Struct({
  Command: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(Schema.String)),
  ),
  Cpu: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  Environment: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(EcsEnvironmentVariable)),
  ),
  EnvironmentFiles: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(EcsEnvironmentFile)),
  ),
  Memory: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  MemoryReservation: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
  Name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  ResourceRequirements: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(EcsResourceRequirement)),
  ),
}).annotate({ identifier: "EcsContainerOverride" });

export type EcsEphemeralStorage = { readonly sizeInGiB: number };

export const EcsEphemeralStorage = Schema.Struct({
  sizeInGiB: Schema.Finite.check(
    Schema.isGreaterThanOrEqualTo(21).annotate({
      expected: "a value greater than or equal to 21",
    }),
  ).check(
    Schema.isLessThanOrEqualTo(200).annotate({
      expected: "a value less than or equal to 200",
    }),
  ),
}).annotate({ identifier: "EcsEphemeralStorage" });

export type EcsInferenceAcceleratorOverride = {
  readonly deviceName?: string;
  readonly deviceType?: string;
};

export const EcsInferenceAcceleratorOverride = Schema.Struct({
  deviceName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  deviceType: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "EcsInferenceAcceleratorOverride" });

export type EcsTaskOverride = {
  readonly ContainerOverrides?: globalThis.ReadonlyArray<EcsContainerOverride>;
  readonly Cpu?: string;
  readonly EphemeralStorage?: EcsEphemeralStorage;
  readonly ExecutionRoleArn?: string;
  readonly InferenceAcceleratorOverrides?: globalThis.ReadonlyArray<EcsInferenceAcceleratorOverride>;
  readonly Memory?: string;
  readonly TaskRoleArn?: string;
};

export const EcsTaskOverride = Schema.Struct({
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
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
          }),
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
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "EcsTaskOverride" });

export type Tag = { readonly Key: string; readonly Value: string };

export const Tag = Schema.Struct({
  Key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  Value: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
}).annotate({ identifier: "Tag" });

export type PipeTargetEcsTaskParameters = {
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
};

export const PipeTargetEcsTaskParameters = Schema.Struct({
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
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      }),
    ),
  TaskCount: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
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
  PlatformVersion: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Group: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  CapacityProviderStrategy: Schema.optionalKey(
    optionalRestJsonMember(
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
  ),
  EnableECSManagedTags: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  EnableExecuteCommand: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  PlacementConstraints: Schema.optionalKey(
    optionalRestJsonMember(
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
  ),
  PlacementStrategy: Schema.optionalKey(
    optionalRestJsonMember(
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
  ),
  PropagateTags: Schema.optionalKey(optionalRestJsonMember(PropagateTags)),
  ReferenceId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(1024).annotate({
            expected: "a string with at most 1024 code points",
          }),
        ),
    ),
  ),
  Overrides: Schema.optionalKey(optionalRestJsonMember(EcsTaskOverride)),
  Tags: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Tag))),
}).annotate({ identifier: "PipeTargetEcsTaskParameters" });

export type BatchArrayProperties = { readonly Size?: number };

export const BatchArrayProperties = Schema.Struct({
  Size: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(2).annotate({
          expected: "a value greater than or equal to 2",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "BatchArrayProperties" });

export type BatchRetryStrategy = { readonly Attempts?: number };

export const BatchRetryStrategy = Schema.Struct({
  Attempts: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "BatchRetryStrategy" });

export type BatchEnvironmentVariable = {
  readonly Name?: string;
  readonly Value?: string;
};

export const BatchEnvironmentVariable = Schema.Struct({
  Name: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Value: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
}).annotate({ identifier: "BatchEnvironmentVariable" });

export type BatchResourceRequirementType = "GPU" | "MEMORY" | "VCPU" | string;

export const BatchResourceRequirementType = Schema.Union([
  Schema.Literal("GPU"),
  Schema.Literal("MEMORY"),
  Schema.Literal("VCPU"),
  Schema.String,
]).annotate({ identifier: "BatchResourceRequirementType" });

export type BatchResourceRequirement = {
  readonly Type: BatchResourceRequirementType;
  readonly Value: string;
};

export const BatchResourceRequirement = Schema.Struct({
  Type: BatchResourceRequirementType,
  Value: Schema.String,
}).annotate({ identifier: "BatchResourceRequirement" });

export type BatchContainerOverrides = {
  readonly Command?: globalThis.ReadonlyArray<string>;
  readonly Environment?: globalThis.ReadonlyArray<BatchEnvironmentVariable>;
  readonly InstanceType?: string;
  readonly ResourceRequirements?: globalThis.ReadonlyArray<BatchResourceRequirement>;
};

export const BatchContainerOverrides = Schema.Struct({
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
}).annotate({ identifier: "BatchContainerOverrides" });

export type BatchJobDependencyType = "N_TO_N" | "SEQUENTIAL" | string;

export const BatchJobDependencyType = Schema.Union([
  Schema.Literal("N_TO_N"),
  Schema.Literal("SEQUENTIAL"),
  Schema.String,
]).annotate({ identifier: "BatchJobDependencyType" });

export type BatchJobDependency = {
  readonly JobId?: string;
  readonly Type?: BatchJobDependencyType;
};

export const BatchJobDependency = Schema.Struct({
  JobId: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Type: Schema.optionalKey(optionalRestJsonMember(BatchJobDependencyType)),
}).annotate({ identifier: "BatchJobDependency" });

export type BatchParametersMap = { readonly [x: string]: string };

export const BatchParametersMap = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "BatchParametersMap",
  }),
);

export type PipeTargetBatchJobParameters = {
  readonly JobDefinition: string;
  readonly JobName: string;
  readonly ArrayProperties?: BatchArrayProperties;
  readonly RetryStrategy?: BatchRetryStrategy;
  readonly ContainerOverrides?: BatchContainerOverrides;
  readonly DependsOn?: globalThis.ReadonlyArray<BatchJobDependency>;
  readonly Parameters?: BatchParametersMap;
};

export const PipeTargetBatchJobParameters = Schema.Struct({
  JobDefinition: Schema.String,
  JobName: Schema.String,
  ArrayProperties: Schema.optionalKey(
    optionalRestJsonMember(BatchArrayProperties),
  ),
  RetryStrategy: Schema.optionalKey(optionalRestJsonMember(BatchRetryStrategy)),
  ContainerOverrides: Schema.optionalKey(
    optionalRestJsonMember(BatchContainerOverrides),
  ),
  DependsOn: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(BatchJobDependency)
        .check(
          Schema.isMinLength(0).annotate({
            expected: "a value with a length of at least 0",
          }),
        )
        .check(
          Schema.isMaxLength(20).annotate({
            expected: "a value with a length of at most 20",
          }),
        ),
    ),
  ),
  Parameters: Schema.optionalKey(optionalRestJsonMember(BatchParametersMap)),
}).annotate({ identifier: "PipeTargetBatchJobParameters" });

export type PipeTargetSqsQueueParameters = {
  readonly MessageGroupId?: string;
  readonly MessageDeduplicationId?: string;
};

export const PipeTargetSqsQueueParameters = Schema.Struct({
  MessageGroupId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
        ),
    ),
  ),
  MessageDeduplicationId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
        .check(
          Schema.isMaxCodePoints(100).annotate({
            expected: "a string with at most 100 code points",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "PipeTargetSqsQueueParameters" });

export type PipeTargetHttpParameters = {
  readonly PathParameterValues?: globalThis.ReadonlyArray<string>;
  readonly HeaderParameters?: HeaderParametersMap;
  readonly QueryStringParameters?: QueryStringParametersMap;
};

export const PipeTargetHttpParameters = Schema.Struct({
  PathParameterValues: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Array(
        Schema.String.annotate({ format: "password" }).check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(?!\\s*$).+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(?!\\s*$).+|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
          }),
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
}).annotate({ identifier: "PipeTargetHttpParameters" });

export type PipeTargetRedshiftDataParameters = {
  readonly SecretManagerArn?: string;
  readonly Database: string;
  readonly DbUser?: string;
  readonly StatementName?: string;
  readonly WithEvent?: boolean;
  readonly Sqls: globalThis.ReadonlyArray<string>;
};

export const PipeTargetRedshiftDataParameters = Schema.Struct({
  SecretManagerArn: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
          }),
        ),
    ),
  ),
  Database: Schema.String.annotate({ format: "password" })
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
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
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
  ),
  StatementName: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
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
  ),
  WithEvent: Schema.optionalKey(
    optionalRestJsonMember(Schema.Boolean.annotate({ default: false })),
  ),
  Sqls: Schema.Array(
    Schema.String.annotate({ format: "password" })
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

export type SageMakerPipelineParameter = {
  readonly Name: string;
  readonly Value: string;
};

export const SageMakerPipelineParameter = Schema.Struct({
  Name: Schema.String.annotate({ format: "password" })
    .check(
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
      Schema.isPattern(
        new globalThis.RegExp(
          "^[a-zA-Z0-9](-*[a-zA-Z0-9])*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^[a-zA-Z0-9](-*[a-zA-Z0-9])*|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
      }),
    ),
  Value: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
    .check(
      Schema.isMaxCodePoints(1024).annotate({
        expected: "a string with at most 1024 code points",
      }),
    ),
}).annotate({ identifier: "SageMakerPipelineParameter" });

export type PipeTargetSageMakerPipelineParameters = {
  readonly PipelineParameterList?: globalThis.ReadonlyArray<SageMakerPipelineParameter>;
};

export const PipeTargetSageMakerPipelineParameters = Schema.Struct({
  PipelineParameterList: Schema.optionalKey(
    optionalRestJsonMember(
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
  ),
}).annotate({ identifier: "PipeTargetSageMakerPipelineParameters" });

export type PipeTargetEventBridgeEventBusParameters = {
  readonly EndpointId?: string;
  readonly DetailType?: string;
  readonly Source?: string;
  readonly Resources?: globalThis.ReadonlyArray<string>;
  readonly Time?: string;
};

export const PipeTargetEventBridgeEventBusParameters = Schema.Struct({
  EndpointId: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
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
          Schema.isPattern(
            new globalThis.RegExp("^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^[A-Za-z0-9\\-]+[\\.][A-Za-z0-9\\-]+$",
          }),
        ),
    ),
  ),
  DetailType: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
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
  ),
  Source: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "(?=[/\\.\\-_A-Za-z0-9]+)((?!aws\\.).*)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp (?=[/\\.\\-_A-Za-z0-9]+)((?!aws\\.).*)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)",
          }),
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
        )
          .check(
            Schema.isMaxCodePoints(1600).annotate({
              expected: "a string with at most 1600 code points",
            }),
          )
          .check(
            Schema.isPattern(
              new globalThis.RegExp(
                "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
                "u",
              ),
            ).annotate({
              expected:
                "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)|(\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*)$",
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
  ),
  Time: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "PipeTargetEventBridgeEventBusParameters" });

export type PipeTargetCloudWatchLogsParameters = {
  readonly LogStreamName?: string;
  readonly Timestamp?: string;
};

export const PipeTargetCloudWatchLogsParameters = Schema.Struct({
  LogStreamName: Schema.optionalKey(
    optionalRestJsonMember(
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
  ),
  Timestamp: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^\\$(\\.[\\w/_-]+(\\[(\\d+|\\*)\\])*)*$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "PipeTargetCloudWatchLogsParameters" });

export type EpochTimeUnit =
  | "MILLISECONDS"
  | "SECONDS"
  | "MICROSECONDS"
  | "NANOSECONDS"
  | string;

export const EpochTimeUnit = Schema.Union([
  Schema.Literal("MILLISECONDS"),
  Schema.Literal("SECONDS"),
  Schema.Literal("MICROSECONDS"),
  Schema.Literal("NANOSECONDS"),
  Schema.String,
]).annotate({ identifier: "EpochTimeUnit" });

export type TimeFieldType = "EPOCH" | "TIMESTAMP_FORMAT" | string;

export const TimeFieldType = Schema.Union([
  Schema.Literal("EPOCH"),
  Schema.Literal("TIMESTAMP_FORMAT"),
  Schema.String,
]).annotate({ identifier: "TimeFieldType" });

export type DimensionValueType = "VARCHAR";

export const DimensionValueType = Schema.Literal("VARCHAR").annotate({
  identifier: "DimensionValueType",
});

export type DimensionMapping = {
  readonly DimensionValue: string;
  readonly DimensionValueType: DimensionValueType;
  readonly DimensionName: string;
};

export const DimensionMapping = Schema.Struct({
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

export type MeasureValueType =
  | "DOUBLE"
  | "BIGINT"
  | "VARCHAR"
  | "BOOLEAN"
  | "TIMESTAMP"
  | string;

export const MeasureValueType = Schema.Union([
  Schema.Literal("DOUBLE"),
  Schema.Literal("BIGINT"),
  Schema.Literal("VARCHAR"),
  Schema.Literal("BOOLEAN"),
  Schema.Literal("TIMESTAMP"),
  Schema.String,
]).annotate({ identifier: "MeasureValueType" });

export type SingleMeasureMapping = {
  readonly MeasureValue: string;
  readonly MeasureValueType: MeasureValueType;
  readonly MeasureName: string;
};

export const SingleMeasureMapping = Schema.Struct({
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

export type MultiMeasureAttributeMapping = {
  readonly MeasureValue: string;
  readonly MeasureValueType: MeasureValueType;
  readonly MultiMeasureAttributeName: string;
};

export const MultiMeasureAttributeMapping = Schema.Struct({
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

export type MultiMeasureMapping = {
  readonly MultiMeasureName: string;
  readonly MultiMeasureAttributeMappings: globalThis.ReadonlyArray<MultiMeasureAttributeMapping>;
};

export const MultiMeasureMapping = Schema.Struct({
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

export type PipeTargetTimestreamParameters = {
  readonly TimeValue: string;
  readonly EpochTimeUnit?: EpochTimeUnit;
  readonly TimeFieldType?: TimeFieldType;
  readonly TimestampFormat?: string;
  readonly VersionValue: string;
  readonly DimensionMappings: globalThis.ReadonlyArray<DimensionMapping>;
  readonly SingleMeasureMappings?: globalThis.ReadonlyArray<SingleMeasureMapping>;
  readonly MultiMeasureMappings?: globalThis.ReadonlyArray<MultiMeasureMapping>;
};

export const PipeTargetTimestreamParameters = Schema.Struct({
  TimeValue: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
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
      ).check(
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
    optionalRestJsonMember(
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
  ),
  MultiMeasureMappings: Schema.optionalKey(
    optionalRestJsonMember(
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
  ),
}).annotate({ identifier: "PipeTargetTimestreamParameters" });

export type PipeTargetParameters = {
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
};

export const PipeTargetParameters = Schema.Struct({
  InputTemplate: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinCodePoints(0).annotate({
            expected: "a string with at least 0 code points",
          }),
        )
        .check(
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
}).annotate({ identifier: "PipeTargetParameters" });

export type TagMap = { readonly [x: string]: string };

export const TagMap = Schema.Record(
  Schema.String,
  Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
    .check(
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
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "TagMap",
    }),
  );

export type S3OutputFormat = "json" | "plain" | "w3c" | string;

export const S3OutputFormat = Schema.Union([
  Schema.Literal("json"),
  Schema.Literal("plain"),
  Schema.Literal("w3c"),
  Schema.String,
]).annotate({ identifier: "S3OutputFormat" });

export type S3LogDestinationParameters = {
  readonly BucketName: string;
  readonly BucketOwner: string;
  readonly OutputFormat?: S3OutputFormat;
  readonly Prefix?: string;
};

export const S3LogDestinationParameters = Schema.Struct({
  BucketName: Schema.String.check(
    Schema.isMinCodePoints(3).annotate({
      expected: "a string with at least 3 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(63).annotate({
      expected: "a string with at most 63 code points",
    }),
  ),
  BucketOwner: Schema.String.check(
    Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
      expected: "a string matching the RegExp ^\\d{12}$",
    }),
  ),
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
}).annotate({ identifier: "S3LogDestinationParameters" });

export type FirehoseLogDestinationParameters = {
  readonly DeliveryStreamArn: string;
};

export const FirehoseLogDestinationParameters = Schema.Struct({
  DeliveryStreamArn: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp(
          "^(^arn:aws([a-z]|-)*:firehose:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):deliverystream\\/[a-zA-Z0-9_.-]{1,64})$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^arn:aws([a-z]|-)*:firehose:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):deliverystream\\/[a-zA-Z0-9_.-]{1,64})$",
      }),
    ),
}).annotate({ identifier: "FirehoseLogDestinationParameters" });

export type CloudwatchLogsLogDestinationParameters = {
  readonly LogGroupArn: string;
};

export const CloudwatchLogsLogDestinationParameters = Schema.Struct({
  LogGroupArn: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp(
          "^(^arn:aws([a-z]|-)*:logs:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):log-group:[\\.\\-_/#A-Za-z0-9]{1,512}(:\\*)?)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^(^arn:aws([a-z]|-)*:logs:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):log-group:[\\.\\-_/#A-Za-z0-9]{1,512}(:\\*)?)$",
      }),
    ),
}).annotate({ identifier: "CloudwatchLogsLogDestinationParameters" });

export type LogLevel = "OFF" | "ERROR" | "INFO" | "TRACE" | string;

export const LogLevel = Schema.Union([
  Schema.Literal("OFF"),
  Schema.Literal("ERROR"),
  Schema.Literal("INFO"),
  Schema.Literal("TRACE"),
  Schema.String,
]).annotate({ identifier: "LogLevel" });

export type IncludeExecutionDataOption = "ALL";

export const IncludeExecutionDataOption = Schema.Literal("ALL").annotate({
  identifier: "IncludeExecutionDataOption",
});

export type PipeLogConfigurationParameters = {
  readonly S3LogDestination?: S3LogDestinationParameters;
  readonly FirehoseLogDestination?: FirehoseLogDestinationParameters;
  readonly CloudwatchLogsLogDestination?: CloudwatchLogsLogDestinationParameters;
  readonly Level: LogLevel;
  readonly IncludeExecutionData?: globalThis.ReadonlyArray<IncludeExecutionDataOption>;
};

export const PipeLogConfigurationParameters = Schema.Struct({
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
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
  ),
}).annotate({ identifier: "PipeLogConfigurationParameters" });

export type PipeState =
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
  | "UPDATE_ROLLBACK_FAILED"
  | string;

export const PipeState = Schema.Union([
  Schema.Literal("RUNNING"),
  Schema.Literal("STOPPED"),
  Schema.Literal("CREATING"),
  Schema.Literal("UPDATING"),
  Schema.Literal("DELETING"),
  Schema.Literal("STARTING"),
  Schema.Literal("STOPPING"),
  Schema.Literal("CREATE_FAILED"),
  Schema.Literal("UPDATE_FAILED"),
  Schema.Literal("START_FAILED"),
  Schema.Literal("STOP_FAILED"),
  Schema.Literal("DELETE_FAILED"),
  Schema.Literal("CREATE_ROLLBACK_FAILED"),
  Schema.Literal("DELETE_ROLLBACK_FAILED"),
  Schema.Literal("UPDATE_ROLLBACK_FAILED"),
  Schema.String,
]).annotate({ identifier: "PipeState" });

export type ValidationExceptionField = {
  readonly name: string;
  readonly message: string;
};

export const ValidationExceptionField = Schema.Struct({
  name: Schema.String,
  message: Schema.String,
}).annotate({ identifier: "ValidationExceptionField" });

export type RequestedPipeStateDescribeResponse =
  | "RUNNING"
  | "STOPPED"
  | "DELETED"
  | string;

export const RequestedPipeStateDescribeResponse = Schema.Union([
  Schema.Literal("RUNNING"),
  Schema.Literal("STOPPED"),
  Schema.Literal("DELETED"),
  Schema.String,
]).annotate({ identifier: "RequestedPipeStateDescribeResponse" });

export type S3LogDestination = {
  readonly BucketName?: string;
  readonly Prefix?: string;
  readonly BucketOwner?: string;
  readonly OutputFormat?: S3OutputFormat;
};

export const S3LogDestination = Schema.Struct({
  BucketName: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  Prefix: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  BucketOwner: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  OutputFormat: Schema.optionalKey(optionalRestJsonMember(S3OutputFormat)),
}).annotate({ identifier: "S3LogDestination" });

export type FirehoseLogDestination = { readonly DeliveryStreamArn?: string };

export const FirehoseLogDestination = Schema.Struct({
  DeliveryStreamArn: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^(^arn:aws([a-z]|-)*:firehose:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):deliverystream\\/[a-zA-Z0-9_.-]{1,64})$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(^arn:aws([a-z]|-)*:firehose:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):deliverystream\\/[a-zA-Z0-9_.-]{1,64})$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "FirehoseLogDestination" });

export type CloudwatchLogsLogDestination = { readonly LogGroupArn?: string };

export const CloudwatchLogsLogDestination = Schema.Struct({
  LogGroupArn: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^(^arn:aws([a-z]|-)*:logs:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):log-group:[\\.\\-_/#A-Za-z0-9]{1,512}(:\\*)?)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(^arn:aws([a-z]|-)*:logs:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):log-group:[\\.\\-_/#A-Za-z0-9]{1,512}(:\\*)?)$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "CloudwatchLogsLogDestination" });

export type PipeLogConfiguration = {
  readonly S3LogDestination?: S3LogDestination;
  readonly FirehoseLogDestination?: FirehoseLogDestination;
  readonly CloudwatchLogsLogDestination?: CloudwatchLogsLogDestination;
  readonly Level?: LogLevel;
  readonly IncludeExecutionData?: globalThis.ReadonlyArray<IncludeExecutionDataOption>;
};

export const PipeLogConfiguration = Schema.Struct({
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
        Schema.isUnique().annotate({ expected: "an array with unique items" }),
      ),
    ),
  ),
}).annotate({ identifier: "PipeLogConfiguration" });

export type Pipe = {
  readonly Name?: string;
  readonly Arn?: string;
  readonly DesiredState?: RequestedPipeState;
  readonly CurrentState?: PipeState;
  readonly StateReason?: string;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
  readonly Source?: string;
  readonly Target?: string;
  readonly Enrichment?: string;
};

export const Pipe = Schema.Struct({
  Name: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
          }),
        ),
    ),
  ),
  Arn: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
          }),
        ),
    ),
  ),
  DesiredState: Schema.optionalKey(optionalRestJsonMember(RequestedPipeState)),
  CurrentState: Schema.optionalKey(optionalRestJsonMember(PipeState)),
  StateReason: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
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
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^smk:\\/\\/(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^smk:\\/\\/(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
          }),
        ),
    ),
  ),
  Target: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
          }),
        ),
    ),
  ),
  Enrichment: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
          }),
        ),
    ),
  ),
}).annotate({ identifier: "Pipe" });

export type UpdatePipeSourceKinesisStreamParameters = {
  readonly BatchSize?: number;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly OnPartialBatchItemFailure?: OnPartialBatchItemFailureStreams;
  readonly MaximumBatchingWindowInSeconds?: number;
  readonly MaximumRecordAgeInSeconds?: number;
  readonly MaximumRetryAttempts?: number;
  readonly ParallelizationFactor?: number;
};

export const UpdatePipeSourceKinesisStreamParameters = Schema.Struct({
  BatchSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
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
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
  ),
  MaximumRecordAgeInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(604800).annotate({
          expected: "a value less than or equal to 604800",
        }),
      ),
    ),
  ),
  MaximumRetryAttempts: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  ),
  ParallelizationFactor: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "UpdatePipeSourceKinesisStreamParameters" });

export type UpdatePipeSourceDynamoDBStreamParameters = {
  readonly BatchSize?: number;
  readonly DeadLetterConfig?: DeadLetterConfig;
  readonly OnPartialBatchItemFailure?: OnPartialBatchItemFailureStreams;
  readonly MaximumBatchingWindowInSeconds?: number;
  readonly MaximumRecordAgeInSeconds?: number;
  readonly MaximumRetryAttempts?: number;
  readonly ParallelizationFactor?: number;
};

export const UpdatePipeSourceDynamoDBStreamParameters = Schema.Struct({
  BatchSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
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
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
  ),
  MaximumRecordAgeInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(604800).annotate({
          expected: "a value less than or equal to 604800",
        }),
      ),
    ),
  ),
  MaximumRetryAttempts: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(-1).annotate({
          expected: "a value greater than or equal to -1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  ),
  ParallelizationFactor: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "UpdatePipeSourceDynamoDBStreamParameters" });

export type UpdatePipeSourceSqsQueueParameters = {
  readonly BatchSize?: number;
  readonly MaximumBatchingWindowInSeconds?: number;
};

export const UpdatePipeSourceSqsQueueParameters = Schema.Struct({
  BatchSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "UpdatePipeSourceSqsQueueParameters" });

export type UpdatePipeSourceActiveMQBrokerParameters = {
  readonly Credentials: MQBrokerAccessCredentials;
  readonly BatchSize?: number;
  readonly MaximumBatchingWindowInSeconds?: number;
};

export const UpdatePipeSourceActiveMQBrokerParameters = Schema.Struct({
  Credentials: MQBrokerAccessCredentials,
  BatchSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "UpdatePipeSourceActiveMQBrokerParameters" });

export type UpdatePipeSourceRabbitMQBrokerParameters = {
  readonly Credentials: MQBrokerAccessCredentials;
  readonly BatchSize?: number;
  readonly MaximumBatchingWindowInSeconds?: number;
};

export const UpdatePipeSourceRabbitMQBrokerParameters = Schema.Struct({
  Credentials: MQBrokerAccessCredentials,
  BatchSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "UpdatePipeSourceRabbitMQBrokerParameters" });

export type UpdatePipeSourceManagedStreamingKafkaParameters = {
  readonly BatchSize?: number;
  readonly Credentials?: MSKAccessCredentials;
  readonly MaximumBatchingWindowInSeconds?: number;
};

export const UpdatePipeSourceManagedStreamingKafkaParameters = Schema.Struct({
  BatchSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  ),
  Credentials: Schema.optionalKey(optionalRestJsonMember(MSKAccessCredentials)),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(300).annotate({
          expected: "a value less than or equal to 300",
        }),
      ),
    ),
  ),
}).annotate({ identifier: "UpdatePipeSourceManagedStreamingKafkaParameters" });

export type UpdatePipeSourceSelfManagedKafkaParameters = {
  readonly BatchSize?: number;
  readonly MaximumBatchingWindowInSeconds?: number;
  readonly Credentials?: SelfManagedKafkaAccessConfigurationCredentials;
  readonly ServerRootCaCertificate?: string;
  readonly Vpc?: SelfManagedKafkaAccessConfigurationVpc;
};

export const UpdatePipeSourceSelfManagedKafkaParameters = Schema.Struct({
  BatchSize: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
    ),
  ),
  MaximumBatchingWindowInSeconds: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ).check(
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
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^(^arn:aws([a-z]|-)*:secretsmanager:([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?):(\\d{12}):secret:.+)$",
          }),
        ),
    ),
  ),
  Vpc: Schema.optionalKey(
    optionalRestJsonMember(SelfManagedKafkaAccessConfigurationVpc),
  ),
}).annotate({ identifier: "UpdatePipeSourceSelfManagedKafkaParameters" });

export type UpdatePipeSourceParameters = {
  readonly FilterCriteria?: FilterCriteria;
  readonly KinesisStreamParameters?: UpdatePipeSourceKinesisStreamParameters;
  readonly DynamoDBStreamParameters?: UpdatePipeSourceDynamoDBStreamParameters;
  readonly SqsQueueParameters?: UpdatePipeSourceSqsQueueParameters;
  readonly ActiveMQBrokerParameters?: UpdatePipeSourceActiveMQBrokerParameters;
  readonly RabbitMQBrokerParameters?: UpdatePipeSourceRabbitMQBrokerParameters;
  readonly ManagedStreamingKafkaParameters?: UpdatePipeSourceManagedStreamingKafkaParameters;
  readonly SelfManagedKafkaParameters?: UpdatePipeSourceSelfManagedKafkaParameters;
};

export const UpdatePipeSourceParameters = Schema.Struct({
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
}).annotate({ identifier: "UpdatePipeSourceParameters" });

export type CreatePipeRequest = {
  readonly Name: string;
  readonly Description?: string;
  readonly DesiredState?: RequestedPipeState;
  readonly Source: string;
  readonly SourceParameters?: PipeSourceParameters;
  readonly Enrichment?: string;
  readonly EnrichmentParameters?: PipeEnrichmentParameters;
  readonly Target: string;
  readonly TargetParameters?: PipeTargetParameters;
  readonly RoleArn: string;
  readonly Tags?: TagMap;
  readonly LogConfiguration?: PipeLogConfigurationParameters;
  readonly KmsKeyIdentifier?: string;
};

export const CreatePipeRequest = Schema.Struct({
  Name: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  Description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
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
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  DesiredState: Schema.optionalKey(optionalRestJsonMember(RequestedPipeState)),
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
      Schema.isPattern(
        new globalThis.RegExp(
          "^smk:\\/\\/(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^smk:\\/\\/(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
      }),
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
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
          }),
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
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
      }),
    ),
  TargetParameters: Schema.optionalKey(
    optionalRestJsonMember(PipeTargetParameters),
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
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z0-9+=,.@\\-_/]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z0-9+=,.@\\-_/]+$",
      }),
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
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-/:]*$",
          }),
        ),
    ),
  ),
});

export type CreatePipeResponseContent = {
  readonly Arn?: string;
  readonly Name?: string;
  readonly DesiredState?: RequestedPipeState;
  readonly CurrentState?: PipeState;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
};

export const CreatePipeResponseContent = Schema.Struct({
  Arn: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
          }),
        ),
    ),
  ),
  Name: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
          }),
        ),
    ),
  ),
  DesiredState: Schema.optionalKey(optionalRestJsonMember(RequestedPipeState)),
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
});

export type ConflictException = {
  readonly message: string;
  readonly resourceId: string;
  readonly resourceType: string;
};

export const ConflictException = Schema.Struct({
  message: Schema.String,
  resourceId: Schema.String,
  resourceType: Schema.String,
});

export type InternalException = {
  readonly message: string;
  readonly retryAfterSeconds?: number;
};

export const InternalException = Schema.Struct({
  message: Schema.String,
  retryAfterSeconds: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type NotFoundException = { readonly message?: string };

export const NotFoundException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
});

export type ServiceQuotaExceededException = {
  readonly message: string;
  readonly resourceId: string;
  readonly resourceType: string;
  readonly serviceCode: string;
  readonly quotaCode: string;
};

export const ServiceQuotaExceededException = Schema.Struct({
  message: Schema.String,
  resourceId: Schema.String,
  resourceType: Schema.String,
  serviceCode: Schema.String,
  quotaCode: Schema.String,
});

export type ThrottlingException = {
  readonly message: string;
  readonly serviceCode?: string;
  readonly quotaCode?: string;
  readonly retryAfterSeconds?: number;
};

export const ThrottlingException = Schema.Struct({
  message: Schema.String,
  serviceCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  quotaCode: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  retryAfterSeconds: Schema.optionalKey(optionalRestJsonMember(Schema.Finite)),
});

export type ValidationException = {
  readonly message?: string;
  readonly fieldList?: globalThis.ReadonlyArray<ValidationExceptionField>;
};

export const ValidationException = Schema.Struct({
  message: Schema.optionalKey(optionalRestJsonMember(Schema.String)),
  fieldList: Schema.optionalKey(
    optionalRestJsonMember(Schema.Array(ValidationExceptionField)),
  ),
});

export type DeletePipeRequest = { readonly Name: string };

export const DeletePipeRequest = Schema.Struct({
  Name: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
});

export type DeletePipeResponseContent = {
  readonly Arn?: string;
  readonly Name?: string;
  readonly DesiredState?: RequestedPipeStateDescribeResponse;
  readonly CurrentState?: PipeState;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
};

export const DeletePipeResponseContent = Schema.Struct({
  Arn: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
          }),
        ),
    ),
  ),
  Name: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
          }),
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
});

export type DescribePipeRequest = { readonly Name: string };

export const DescribePipeRequest = Schema.Struct({
  Name: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
});

export type DescribePipeResponseContent = {
  readonly Arn?: string;
  readonly Name?: string;
  readonly Description?: string;
  readonly DesiredState?: RequestedPipeStateDescribeResponse;
  readonly CurrentState?: PipeState;
  readonly StateReason?: string;
  readonly Source?: string;
  readonly SourceParameters?: PipeSourceParameters;
  readonly Enrichment?: string;
  readonly EnrichmentParameters?: PipeEnrichmentParameters;
  readonly Target?: string;
  readonly TargetParameters?: PipeTargetParameters;
  readonly RoleArn?: string;
  readonly Tags?: TagMap;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
  readonly LogConfiguration?: PipeLogConfiguration;
  readonly KmsKeyIdentifier?: string;
};

export const DescribePipeResponseContent = Schema.Struct({
  Arn: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
          }),
        ),
    ),
  ),
  Name: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
          }),
        ),
    ),
  ),
  Description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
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
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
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
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  Source: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^smk:\\/\\/(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^smk:\\/\\/(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9]):[0-9]{1,5}|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
          }),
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
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
          }),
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
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
          }),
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
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z0-9+=,.@\\-_/]+$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z0-9+=,.@\\-_/]+$",
          }),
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
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-/:]*$",
          }),
        ),
    ),
  ),
});

export type ListPipesRequest = {
  readonly NamePrefix?: string;
  readonly DesiredState?: RequestedPipeState;
  readonly CurrentState?: PipeState;
  readonly SourcePrefix?: string;
  readonly TargetPrefix?: string;
  readonly NextToken?: string;
  readonly Limit?: number;
};

export const ListPipesRequest = Schema.Struct({
  NamePrefix: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
          }),
        ),
    ),
  ),
  DesiredState: Schema.optionalKey(optionalRestJsonMember(RequestedPipeState)),
  CurrentState: Schema.optionalKey(optionalRestJsonMember(PipeState)),
  SourcePrefix: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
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
      ).check(
        Schema.isMaxCodePoints(1600).annotate({
          expected: "a string with at most 1600 code points",
        }),
      ),
    ),
  ),
  NextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
    ),
  ),
  Limit: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.Finite.check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      ).check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
    ),
  ),
});

export type ListPipesResponseContent = {
  readonly Pipes?: globalThis.ReadonlyArray<Pipe>;
  readonly NextToken?: string;
};

export const ListPipesResponseContent = Schema.Struct({
  Pipes: Schema.optionalKey(optionalRestJsonMember(Schema.Array(Pipe))),
  NextToken: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
          Schema.isMinLength(1).annotate({
            expected: "a value with a length of at least 1",
          }),
        )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        ),
    ),
  ),
});

export type ListTagsForResourceRequest = { readonly resourceArn: string };

export const ListTagsForResourceRequest = Schema.Struct({
  resourceArn: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
      }),
    ),
});

export type ListTagsForResourceResponseContent = { readonly tags?: TagMap };

export const ListTagsForResourceResponseContent = Schema.Struct({
  tags: Schema.optionalKey(optionalRestJsonMember(TagMap)),
});

export type StartPipeRequest = { readonly Name: string };

export const StartPipeRequest = Schema.Struct({
  Name: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
});

export type StartPipeResponseContent = {
  readonly Arn?: string;
  readonly Name?: string;
  readonly DesiredState?: RequestedPipeState;
  readonly CurrentState?: PipeState;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
};

export const StartPipeResponseContent = Schema.Struct({
  Arn: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
          }),
        ),
    ),
  ),
  Name: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
          }),
        ),
    ),
  ),
  DesiredState: Schema.optionalKey(optionalRestJsonMember(RequestedPipeState)),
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
});

export type StopPipeRequest = { readonly Name: string };

export const StopPipeRequest = Schema.Struct({
  Name: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
});

export type StopPipeResponseContent = {
  readonly Arn?: string;
  readonly Name?: string;
  readonly DesiredState?: RequestedPipeState;
  readonly CurrentState?: PipeState;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
};

export const StopPipeResponseContent = Schema.Struct({
  Arn: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
          }),
        ),
    ),
  ),
  Name: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
          }),
        ),
    ),
  ),
  DesiredState: Schema.optionalKey(optionalRestJsonMember(RequestedPipeState)),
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
});

export type TagResourceRequest = {
  readonly resourceArn: string;
  readonly tags: TagMap;
};

export const TagResourceRequest = Schema.Struct({
  resourceArn: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
      }),
    ),
  tags: TagMap,
});

export type UntagResourceRequest = {
  readonly resourceArn: string;
  readonly tagKeys: globalThis.ReadonlyArray<string>;
};

export const UntagResourceRequest = Schema.Struct({
  resourceArn: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
      }),
    ),
  tagKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    ),
  )
    .check(
      Schema.isMinLength(0).annotate({
        expected: "a value with a length of at least 0",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
});

export type UpdatePipeRequest = {
  readonly Name: string;
  readonly Description?: string;
  readonly DesiredState?: RequestedPipeState;
  readonly SourceParameters?: UpdatePipeSourceParameters;
  readonly Enrichment?: string;
  readonly EnrichmentParameters?: PipeEnrichmentParameters;
  readonly Target?: string;
  readonly TargetParameters?: PipeTargetParameters;
  readonly RoleArn: string;
  readonly LogConfiguration?: PipeLogConfigurationParameters;
  readonly KmsKeyIdentifier?: string;
};

export const UpdatePipeRequest = Schema.Struct({
  Name: Schema.String.check(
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
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
      }),
    ),
  Description: Schema.optionalKey(
    optionalRestJsonMember(
      Schema.String.annotate({ format: "password" })
        .check(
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
          Schema.isPattern(new globalThis.RegExp("^.*$", "u")).annotate({
            expected: "a string matching the RegExp ^.*$",
          }),
        ),
    ),
  ),
  DesiredState: Schema.optionalKey(optionalRestJsonMember(RequestedPipeState)),
  SourceParameters: Schema.optionalKey(
    optionalRestJsonMember(UpdatePipeSourceParameters),
  ),
  Enrichment: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^$|arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
          }),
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
      )
        .check(
          Schema.isMaxCodePoints(1600).annotate({
            expected: "a string with at most 1600 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:(aws[a-zA-Z0-9-]*):([a-zA-Z0-9\\-]+):([a-z]{2,4}((-gov)|(-de)|(-iso([a-z]?)))?-[a-z]+(-\\d{1})?)?:(\\d{12})?:(.+)$",
          }),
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
  )
    .check(
      Schema.isMaxCodePoints(1600).annotate({
        expected: "a string with at most 1600 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp(
          "^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z0-9+=,.@\\-_/]+$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^arn:(aws[a-zA-Z-]*)?:iam::\\d{12}:role\\/?[a-zA-Z0-9+=,.@\\-_/]+$",
      }),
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
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[a-zA-Z0-9_\\-/:]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[a-zA-Z0-9_\\-/:]*$",
          }),
        ),
    ),
  ),
});

export type UpdatePipeResponseContent = {
  readonly Arn?: string;
  readonly Name?: string;
  readonly DesiredState?: RequestedPipeState;
  readonly CurrentState?: PipeState;
  readonly CreationTime?: number;
  readonly LastModifiedTime?: number;
};

export const UpdatePipeResponseContent = Schema.Struct({
  Arn: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp(
              "^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^arn:aws([a-z]|-)*:([a-zA-Z0-9\\-]+):([a-z]|\\d|-)*:([0-9]{12})?:(.+)$",
          }),
        ),
    ),
  ),
  Name: Schema.optionalKey(
    optionalRestJsonMember(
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
          Schema.isPattern(
            new globalThis.RegExp("^[\\.\\-_A-Za-z0-9]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\.\\-_A-Za-z0-9]+$",
          }),
        ),
    ),
  ),
  DesiredState: Schema.optionalKey(optionalRestJsonMember(RequestedPipeState)),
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
});
