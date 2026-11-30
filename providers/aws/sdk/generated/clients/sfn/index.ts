// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { Schema } from "effect";
import { HttpApiSchema } from "effect/http-api";

export type StateMachineType = "STANDARD" | "EXPRESS";

export const StateMachineType = Schema.Literals([
  "STANDARD",
  "EXPRESS",
]).annotate({ identifier: "StateMachineType" });

export type LogLevel = "ALL" | "ERROR" | "FATAL" | "OFF";

export const LogLevel = Schema.Literals([
  "ALL",
  "ERROR",
  "FATAL",
  "OFF",
]).annotate({ identifier: "LogLevel" });

export type CloudWatchLogsLogGroup = { readonly logGroupArn?: string };

export const CloudWatchLogsLogGroup = Schema.Struct({
  logGroupArn: Schema.optionalKey(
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
}).annotate({ identifier: "CloudWatchLogsLogGroup" });

export type LogDestination = {
  readonly cloudWatchLogsLogGroup?: CloudWatchLogsLogGroup;
};

export const LogDestination = Schema.Struct({
  cloudWatchLogsLogGroup: Schema.optionalKey(CloudWatchLogsLogGroup),
}).annotate({ identifier: "LogDestination" });

export type LoggingConfiguration = {
  readonly level?: LogLevel;
  readonly includeExecutionData?: boolean;
  readonly destinations?: globalThis.ReadonlyArray<LogDestination>;
};

export const LoggingConfiguration = Schema.Struct({
  level: Schema.optionalKey(LogLevel),
  includeExecutionData: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  destinations: Schema.optionalKey(Schema.Array(LogDestination)),
}).annotate({ identifier: "LoggingConfiguration" });

export type Tag = { readonly key?: string; readonly value?: string };

export const Tag = Schema.Struct({
  key: Schema.optionalKey(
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
  value: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(256).annotate({
        expected: "a string with at most 256 code points",
      }),
    ),
  ),
}).annotate({ identifier: "Tag" });

export type TracingConfiguration = { readonly enabled?: boolean };

export const TracingConfiguration = Schema.Struct({
  enabled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "TracingConfiguration" });

export type EncryptionType = "AWS_OWNED_KEY" | "CUSTOMER_MANAGED_KMS_KEY";

export const EncryptionType = Schema.Literals([
  "AWS_OWNED_KEY",
  "CUSTOMER_MANAGED_KMS_KEY",
]).annotate({ identifier: "EncryptionType" });

export type EncryptionConfiguration = {
  readonly kmsKeyId?: string;
  readonly kmsDataKeyReusePeriodSeconds?: number;
  readonly type: EncryptionType;
};

export const EncryptionConfiguration = Schema.Struct({
  kmsKeyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    ),
  ),
  kmsDataKeyReusePeriodSeconds: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(900).annotate({
          expected: "a value less than or equal to 900",
        }),
      ),
  ),
  type: EncryptionType,
}).annotate({ identifier: "EncryptionConfiguration" });

export type ValidationExceptionReason =
  | "API_DOES_NOT_SUPPORT_LABELED_ARNS"
  | "MISSING_REQUIRED_PARAMETER"
  | "CANNOT_UPDATE_COMPLETED_MAP_RUN"
  | "INVALID_ROUTING_CONFIGURATION";

export const ValidationExceptionReason = Schema.Literals([
  "API_DOES_NOT_SUPPORT_LABELED_ARNS",
  "MISSING_REQUIRED_PARAMETER",
  "CANNOT_UPDATE_COMPLETED_MAP_RUN",
  "INVALID_ROUTING_CONFIGURATION",
]).annotate({ identifier: "ValidationExceptionReason" });

export type IncludedData = "ALL_DATA" | "METADATA_ONLY";

export const IncludedData = Schema.Literals([
  "ALL_DATA",
  "METADATA_ONLY",
]).annotate({ identifier: "IncludedData" });

export type StateMachineStatus = "ACTIVE" | "DELETING";

export const StateMachineStatus = Schema.Literals([
  "ACTIVE",
  "DELETING",
]).annotate({ identifier: "StateMachineStatus" });

export type VariableReferences = {
  readonly [x: string]: globalThis.ReadonlyArray<string>;
};

export const VariableReferences = Schema.Record(
  Schema.String,
  Schema.Array(Schema.String.annotate({ format: "password" })),
)
  .annotate({ format: "password" })
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(80).annotate({
          expected: "a string with at most 80 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "VariableReferences",
    }),
  );

export type KmsKeyState =
  | "DISABLED"
  | "PENDING_DELETION"
  | "PENDING_IMPORT"
  | "UNAVAILABLE"
  | "CREATING";

export const KmsKeyState = Schema.Literals([
  "DISABLED",
  "PENDING_DELETION",
  "PENDING_IMPORT",
  "UNAVAILABLE",
  "CREATING",
]).annotate({ identifier: "KmsKeyState" });

export type CreateStateMachineInput = {
  readonly name: string;
  readonly definition: string;
  readonly roleArn: string;
  readonly type?: StateMachineType;
  readonly loggingConfiguration?: LoggingConfiguration;
  readonly tags?: globalThis.ReadonlyArray<Tag>;
  readonly tracingConfiguration?: TracingConfiguration;
  readonly publish?: boolean;
  readonly versionDescription?: string;
  readonly encryptionConfiguration?: EncryptionConfiguration;
};

export const CreateStateMachineInput = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  definition: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(1048576).annotate({
        expected: "a string with at most 1048576 code points",
      }),
    ),
  roleArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  type: Schema.optionalKey(StateMachineType),
  loggingConfiguration: Schema.optionalKey(LoggingConfiguration),
  tags: Schema.optionalKey(Schema.Array(Tag)),
  tracingConfiguration: Schema.optionalKey(TracingConfiguration),
  publish: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  versionDescription: Schema.optionalKey(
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
  ),
  encryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
});

export type CreateStateMachineOutput = {
  readonly stateMachineArn: string;
  readonly creationDate: number;
  readonly stateMachineVersionArn?: string;
};

export const CreateStateMachineOutput = Schema.Struct({
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  creationDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  stateMachineVersionArn: Schema.optionalKey(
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
});

export type InvalidArn = { readonly message?: string };

export const InvalidArn = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidDefinition = { readonly message?: string };

export const InvalidDefinition = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidEncryptionConfiguration = { readonly message?: string };

export const InvalidEncryptionConfiguration = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidLoggingConfiguration = { readonly message?: string };

export const InvalidLoggingConfiguration = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidName = { readonly message?: string };

export const InvalidName = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidTracingConfiguration = { readonly message?: string };

export const InvalidTracingConfiguration = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type KmsAccessDeniedException = { readonly message?: string };

export const KmsAccessDeniedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type KmsThrottlingException = { readonly message?: string };

export const KmsThrottlingException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StateMachineAlreadyExists = { readonly message?: string };

export const StateMachineAlreadyExists = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StateMachineDeleting = { readonly message?: string };

export const StateMachineDeleting = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StateMachineLimitExceeded = { readonly message?: string };

export const StateMachineLimitExceeded = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StateMachineTypeNotSupported = { readonly message?: string };

export const StateMachineTypeNotSupported = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type TooManyTags = {
  readonly message?: string;
  readonly resourceName?: string;
};

export const TooManyTags = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  resourceName: Schema.optionalKey(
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
});

export type ValidationException = {
  readonly message?: string;
  readonly reason?: ValidationExceptionReason;
};

export const ValidationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  reason: Schema.optionalKey(ValidationExceptionReason),
});

export type ConflictException = { readonly message?: string };

export const ConflictException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type DeleteStateMachineInput = { readonly stateMachineArn: string };

export const DeleteStateMachineInput = Schema.Struct({
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
});

export type DescribeStateMachineInput = {
  readonly stateMachineArn: string;
  readonly includedData?: IncludedData;
};

export const DescribeStateMachineInput = Schema.Struct({
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  includedData: Schema.optionalKey(IncludedData),
});

export type DescribeStateMachineOutput = {
  readonly stateMachineArn: string;
  readonly name: string;
  readonly status?: StateMachineStatus;
  readonly definition: string;
  readonly roleArn: string;
  readonly type: StateMachineType;
  readonly creationDate: number;
  readonly loggingConfiguration?: LoggingConfiguration;
  readonly tracingConfiguration?: TracingConfiguration;
  readonly label?: string;
  readonly revisionId?: string;
  readonly description?: string;
  readonly encryptionConfiguration?: EncryptionConfiguration;
  readonly variableReferences?: VariableReferences;
};

export const DescribeStateMachineOutput = Schema.Struct({
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(80).annotate({
      expected: "a string with at most 80 code points",
    }),
  ),
  status: Schema.optionalKey(StateMachineStatus),
  definition: Schema.String.annotate({ format: "password" })
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxCodePoints(1048576).annotate({
        expected: "a string with at most 1048576 code points",
      }),
    ),
  roleArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  type: StateMachineType,
  creationDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  loggingConfiguration: Schema.optionalKey(LoggingConfiguration),
  tracingConfiguration: Schema.optionalKey(TracingConfiguration),
  label: Schema.optionalKey(Schema.String),
  revisionId: Schema.optionalKey(Schema.String),
  description: Schema.optionalKey(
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
  ),
  encryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
  variableReferences: Schema.optionalKey(VariableReferences),
});

export type KmsInvalidStateException = {
  readonly kmsKeyState?: KmsKeyState;
  readonly message?: string;
};

export const KmsInvalidStateException = Schema.Struct({
  kmsKeyState: Schema.optionalKey(KmsKeyState),
  message: Schema.optionalKey(Schema.String),
});

export type StateMachineDoesNotExist = { readonly message?: string };

export const StateMachineDoesNotExist = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type StartExecutionInput = {
  readonly stateMachineArn: string;
  readonly name?: string;
  readonly input?: string;
  readonly traceHeader?: string;
};

export const StartExecutionInput = Schema.Struct({
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(80).annotate({
        expected: "a string with at most 80 code points",
      }),
    ),
  ),
  input: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
      .check(
        Schema.isMaxCodePoints(262144).annotate({
          expected: "a string with at most 262144 code points",
        }),
      ),
  ),
  traceHeader: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\p{ASCII}*$", "u")).annotate({
          expected: "a string matching the RegExp ^\\p{ASCII}*$",
        }),
      ),
  ),
});

export type StartExecutionOutput = {
  readonly executionArn: string;
  readonly startDate: number;
};

export const StartExecutionOutput = Schema.Struct({
  executionArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  startDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
});

export type ExecutionAlreadyExists = { readonly message?: string };

export const ExecutionAlreadyExists = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ExecutionLimitExceeded = { readonly message?: string };

export const ExecutionLimitExceeded = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InvalidExecutionInput = { readonly message?: string };

export const InvalidExecutionInput = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type UpdateStateMachineInput = {
  readonly stateMachineArn: string;
  readonly definition?: string;
  readonly roleArn?: string;
  readonly loggingConfiguration?: LoggingConfiguration;
  readonly tracingConfiguration?: TracingConfiguration;
  readonly publish?: boolean;
  readonly versionDescription?: string;
  readonly encryptionConfiguration?: EncryptionConfiguration;
};

export const UpdateStateMachineInput = Schema.Struct({
  stateMachineArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  definition: Schema.optionalKey(
    Schema.String.annotate({ format: "password" })
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxCodePoints(1048576).annotate({
          expected: "a string with at most 1048576 code points",
        }),
      ),
  ),
  roleArn: Schema.optionalKey(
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
  loggingConfiguration: Schema.optionalKey(LoggingConfiguration),
  tracingConfiguration: Schema.optionalKey(TracingConfiguration),
  publish: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  versionDescription: Schema.optionalKey(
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
  ),
  encryptionConfiguration: Schema.optionalKey(EncryptionConfiguration),
});

export type UpdateStateMachineOutput = {
  readonly updateDate: number;
  readonly revisionId?: string;
  readonly stateMachineVersionArn?: string;
};

export const UpdateStateMachineOutput = Schema.Struct({
  updateDate: Schema.Number.annotate({ format: "double" }).check(
    Schema.isFinite().annotate({ expected: "a finite number" }),
  ),
  revisionId: Schema.optionalKey(Schema.String),
  stateMachineVersionArn: Schema.optionalKey(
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
});

export type MissingRequiredParameter = { readonly message?: string };

export const MissingRequiredParameter = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ServiceQuotaExceededException = { readonly message?: string };

export const ServiceQuotaExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export const stepFunctionsService: AwsServiceDefinition = {
  service: "com.amazonaws.sfn#AWSStepFunctions",
  version: "2016-11-23",
  protocol: "awsJson1_0",
  signingName: "states",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://states.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://states.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://states.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://states.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://states.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://states.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "us-gov-east-1", "aws-us-gov-global"],
        url: "https://states-fips.{region}.amazonaws.com",
      },
      {
        locations: ["us-gov-west-1"],
        url: "https://states.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://states-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://states-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://states-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://states-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://states-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://states.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://states-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://states.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://states.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://states.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://states.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://states.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://states-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://states-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://states-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://states-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://states-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://states-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
};

const stepFunctionsErrors = {
  InvalidArn: {
    name: "InvalidArn",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidArn,
  },
  InvalidDefinition: {
    name: "InvalidDefinition",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidDefinition,
  },
  InvalidEncryptionConfiguration: {
    name: "InvalidEncryptionConfiguration",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidEncryptionConfiguration,
  },
  InvalidLoggingConfiguration: {
    name: "InvalidLoggingConfiguration",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidLoggingConfiguration,
  },
  InvalidName: {
    name: "InvalidName",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidName,
  },
  InvalidTracingConfiguration: {
    name: "InvalidTracingConfiguration",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidTracingConfiguration,
  },
  KmsAccessDeniedException: {
    name: "KmsAccessDeniedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsAccessDeniedException,
  },
  KmsThrottlingException: {
    name: "KmsThrottlingException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsThrottlingException,
  },
  StateMachineAlreadyExists: {
    name: "StateMachineAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: StateMachineAlreadyExists,
  },
  StateMachineDeleting: {
    name: "StateMachineDeleting",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: StateMachineDeleting,
  },
  StateMachineLimitExceeded: {
    name: "StateMachineLimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: StateMachineLimitExceeded,
  },
  StateMachineTypeNotSupported: {
    name: "StateMachineTypeNotSupported",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: StateMachineTypeNotSupported,
  },
  TooManyTags: {
    name: "TooManyTags",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TooManyTags,
  },
  ValidationException: {
    name: "ValidationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ValidationException,
  },
  ConflictException: {
    name: "ConflictException",
    fault: "client",
    httpStatus: 409,
    retryable: null,
    schema: ConflictException,
  },
  KmsInvalidStateException: {
    name: "KmsInvalidStateException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsInvalidStateException,
  },
  StateMachineDoesNotExist: {
    name: "StateMachineDoesNotExist",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: StateMachineDoesNotExist,
  },
  ExecutionAlreadyExists: {
    name: "ExecutionAlreadyExists",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExecutionAlreadyExists,
  },
  ExecutionLimitExceeded: {
    name: "ExecutionLimitExceeded",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExecutionLimitExceeded,
  },
  InvalidExecutionInput: {
    name: "InvalidExecutionInput",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidExecutionInput,
  },
  MissingRequiredParameter: {
    name: "MissingRequiredParameter",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: MissingRequiredParameter,
  },
  ServiceQuotaExceededException: {
    name: "ServiceQuotaExceededException",
    fault: "client",
    httpStatus: 402,
    retryable: null,
    schema: ServiceQuotaExceededException,
  },
};

const createStateMachineOperation = {
  name: "CreateStateMachine",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.CreateStateMachine",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateStateMachineInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: CreateStateMachineInput,
  output: CreateStateMachineOutput,
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.InvalidDefinition,
    stepFunctionsErrors.InvalidEncryptionConfiguration,
    stepFunctionsErrors.InvalidLoggingConfiguration,
    stepFunctionsErrors.InvalidName,
    stepFunctionsErrors.InvalidTracingConfiguration,
    stepFunctionsErrors.KmsAccessDeniedException,
    stepFunctionsErrors.KmsThrottlingException,
    stepFunctionsErrors.StateMachineAlreadyExists,
    stepFunctionsErrors.StateMachineDeleting,
    stepFunctionsErrors.StateMachineLimitExceeded,
    stepFunctionsErrors.StateMachineTypeNotSupported,
    stepFunctionsErrors.TooManyTags,
    stepFunctionsErrors.ValidationException,
    stepFunctionsErrors.ConflictException,
  ],
} as const;

const deleteStateMachineOperation = {
  name: "DeleteStateMachine",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.DeleteStateMachine",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteStateMachineInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DeleteStateMachineInput,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.ValidationException,
  ],
} as const;

const describeStateMachineOperation = {
  name: "DescribeStateMachine",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.DescribeStateMachine",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeStateMachineInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: DescribeStateMachineInput,
  output: DescribeStateMachineOutput,
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.KmsAccessDeniedException,
    stepFunctionsErrors.KmsInvalidStateException,
    stepFunctionsErrors.KmsThrottlingException,
    stepFunctionsErrors.StateMachineDoesNotExist,
  ],
} as const;

const startExecutionOperation = {
  name: "StartExecution",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.StartExecution",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartExecutionInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: StartExecutionInput,
  output: StartExecutionOutput,
  errors: [
    stepFunctionsErrors.ExecutionAlreadyExists,
    stepFunctionsErrors.ExecutionLimitExceeded,
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.InvalidExecutionInput,
    stepFunctionsErrors.InvalidName,
    stepFunctionsErrors.KmsAccessDeniedException,
    stepFunctionsErrors.KmsInvalidStateException,
    stepFunctionsErrors.KmsThrottlingException,
    stepFunctionsErrors.StateMachineDeleting,
    stepFunctionsErrors.StateMachineDoesNotExist,
    stepFunctionsErrors.ValidationException,
  ],
} as const;

const updateStateMachineOperation = {
  name: "UpdateStateMachine",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AWSStepFunctions.UpdateStateMachine",
    "content-type": "application/x-amz-json-1.0",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateStateMachineInput.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.0",
      }),
    ),
  },
  input: UpdateStateMachineInput,
  output: UpdateStateMachineOutput,
  errors: [
    stepFunctionsErrors.InvalidArn,
    stepFunctionsErrors.InvalidDefinition,
    stepFunctionsErrors.InvalidEncryptionConfiguration,
    stepFunctionsErrors.InvalidLoggingConfiguration,
    stepFunctionsErrors.InvalidTracingConfiguration,
    stepFunctionsErrors.KmsAccessDeniedException,
    stepFunctionsErrors.KmsThrottlingException,
    stepFunctionsErrors.MissingRequiredParameter,
    stepFunctionsErrors.StateMachineDeleting,
    stepFunctionsErrors.StateMachineDoesNotExist,
    stepFunctionsErrors.ValidationException,
    stepFunctionsErrors.ServiceQuotaExceededException,
    stepFunctionsErrors.ConflictException,
  ],
} as const;

/** The makeStepFunctionsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeStepFunctionsClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(stepFunctionsService);
  return {
    /** Creates a state machine. A state machine consists of a collection of states that can do work (Task states), determine to which states to transition next (Choice states), stop an execution with an error (Fail states), and so on. State machines are specified using a JSON-based, structured language. For more information, see Amazon States Language in the Step Functions User Guide. */
    createStateMachine: bindOperation(createStateMachineOperation),
    /** Deletes a state machine. This is an asynchronous operation. It sets the state machine's status to DELETING and begins the deletion process. A state machine is deleted only when all its executions are completed. On the next state transition, the state machine's executions are terminated. Success means AWS accepted the request. */
    deleteStateMachine: bindOperation(deleteStateMachineOperation),
    /** Provides information about a state machine's definition, its IAM role Amazon Resource Name (ARN), and configuration. */
    describeStateMachine: bindOperation(describeStateMachineOperation),
    /** Starts a state machine execution. */
    startExecution: bindOperation(startExecutionOperation),
    /** Updates an existing state machine by modifying its definition, roleArn, loggingConfiguration, or EncryptionConfiguration. Running executions will continue to use the previous definition and roleArn. You must include at least one of definition or roleArn or you will receive a MissingRequiredParameter error. */
    updateStateMachine: bindOperation(updateStateMachineOperation),
  };
});
