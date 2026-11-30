// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Preserve Effect's generated regular expressions.

import { Schema } from "effect";

export type DataSource = { readonly name: string; readonly type?: string };

export const DataSource = Schema.Struct({
  name: Schema.String,
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DataSource" });

export type ImportStatistics = { readonly bytesImported?: number };

export const ImportStatistics = Schema.Struct({
  bytesImported: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "ImportStatistics" });

export type ImportStatus = "IN_PROGRESS" | "CANCELLED" | "COMPLETED" | "FAILED";

export const ImportStatus = Schema.Literals([
  "IN_PROGRESS",
  "CANCELLED",
  "COMPLETED",
  "FAILED",
]).annotate({ identifier: "ImportStatus" });

export type S3DeliveryConfiguration = {
  readonly suffixPath?: string;
  readonly enableHiveCompatiblePath?: boolean;
};

export const S3DeliveryConfiguration = Schema.Struct({
  suffixPath: Schema.optionalKey(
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
  enableHiveCompatiblePath: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "S3DeliveryConfiguration" });

export type Tags = { readonly [x: string]: string };

export const Tags = Schema.Record(
  Schema.String,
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
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$",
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
      )
        .check(
          Schema.isMaxCodePoints(128).annotate({
            expected: "a string with at most 128 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$", "u"),
          ).annotate({
            expected:
              "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$",
          }),
        ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "Tags",
    }),
  );

export type DeliveryDestinationType = "S3" | "CWL" | "FH" | "XRAY";

export const DeliveryDestinationType = Schema.Literals([
  "S3",
  "CWL",
  "FH",
  "XRAY",
]).annotate({ identifier: "DeliveryDestinationType" });

export type Delivery = {
  readonly id?: string;
  readonly arn?: string;
  readonly deliverySourceName?: string;
  readonly deliveryDestinationArn?: string;
  readonly deliveryDestinationType?: DeliveryDestinationType;
  readonly recordFields?: globalThis.ReadonlyArray<string>;
  readonly fieldDelimiter?: string;
  readonly s3DeliveryConfiguration?: S3DeliveryConfiguration;
  readonly tags?: Tags;
};

export const Delivery = Schema.Struct({
  id: Schema.optionalKey(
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
        Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z]+$", "u")).annotate(
          { expected: "a string matching the RegExp ^[0-9A-Za-z]+$" },
        ),
      ),
  ),
  arn: Schema.optionalKey(Schema.String),
  deliverySourceName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(60).annotate({
          expected: "a string with at most 60 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w-]*$",
        }),
      ),
  ),
  deliveryDestinationArn: Schema.optionalKey(Schema.String),
  deliveryDestinationType: Schema.optionalKey(DeliveryDestinationType),
  recordFields: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(128).annotate({
          expected: "a value with a length of at most 128",
        }),
      ),
  ),
  fieldDelimiter: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(5).annotate({
        expected: "a string with at most 5 code points",
      }),
    ),
  ),
  s3DeliveryConfiguration: Schema.optionalKey(S3DeliveryConfiguration),
  tags: Schema.optionalKey(Tags),
}).annotate({ identifier: "Delivery" });

export type ImportFilter = {
  readonly startEventTime?: number;
  readonly endEventTime?: number;
};

export const ImportFilter = Schema.Struct({
  startEventTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  endEventTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "ImportFilter" });

export type EvaluationFrequency =
  | "ONE_MIN"
  | "FIVE_MIN"
  | "TEN_MIN"
  | "FIFTEEN_MIN"
  | "THIRTY_MIN"
  | "ONE_HOUR";

export const EvaluationFrequency = Schema.Literals([
  "ONE_MIN",
  "FIVE_MIN",
  "TEN_MIN",
  "FIFTEEN_MIN",
  "THIRTY_MIN",
  "ONE_HOUR",
]).annotate({ identifier: "EvaluationFrequency" });

export type LogGroupClass = "STANDARD" | "INFREQUENT_ACCESS" | "DELIVERY";

export const LogGroupClass = Schema.Literals([
  "STANDARD",
  "INFREQUENT_ACCESS",
  "DELIVERY",
]).annotate({ identifier: "LogGroupClass" });

export type QueryLanguage = "CWLI" | "SQL" | "PPL";

export const QueryLanguage = Schema.Literals(["CWLI", "SQL", "PPL"]).annotate({
  identifier: "QueryLanguage",
});

export type S3Configuration = {
  readonly destinationIdentifier: string;
  readonly roleArn: string;
  readonly ownerAccountId?: string;
  readonly kmsKeyId?: string;
};

export const S3Configuration = Schema.Struct({
  destinationIdentifier: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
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
          "^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
          "u",
        ),
      ).annotate({
        expected:
          "a string matching the RegExp ^s3:\\/\\/[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9](\\/.*)?$",
      }),
    ),
  roleArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  ownerAccountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
  kmsKeyId: Schema.optionalKey(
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
}).annotate({ identifier: "S3Configuration" });

export type LookupTableConfiguration = {
  readonly tableName: string;
  readonly roleArn: string;
  readonly description?: string;
  readonly kmsKeyId?: string;
  readonly tags?: Tags;
};

export const LookupTableConfiguration = Schema.Struct({
  tableName: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_]+$",
      }),
    ),
  roleArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  description: Schema.optionalKey(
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
  kmsKeyId: Schema.optionalKey(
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
  tags: Schema.optionalKey(Tags),
}).annotate({ identifier: "LookupTableConfiguration" });

export type DestinationConfiguration = {
  readonly s3Configuration?: S3Configuration;
  readonly lookupTableConfiguration?: LookupTableConfiguration;
};

export const DestinationConfiguration = Schema.Struct({
  s3Configuration: Schema.optionalKey(S3Configuration),
  lookupTableConfiguration: Schema.optionalKey(LookupTableConfiguration),
}).annotate({ identifier: "DestinationConfiguration" });

export type ScheduledQueryState = "ENABLED" | "DISABLED";

export const ScheduledQueryState = Schema.Literals([
  "ENABLED",
  "DISABLED",
]).annotate({ identifier: "ScheduledQueryState" });

export type PolicyType =
  | "DATA_PROTECTION_POLICY"
  | "SUBSCRIPTION_FILTER_POLICY"
  | "FIELD_INDEX_POLICY"
  | "TRANSFORMER_POLICY"
  | "METRIC_EXTRACTION_POLICY"
  | "RETENTION_POLICY";

export const PolicyType = Schema.Literals([
  "DATA_PROTECTION_POLICY",
  "SUBSCRIPTION_FILTER_POLICY",
  "FIELD_INDEX_POLICY",
  "TRANSFORMER_POLICY",
  "METRIC_EXTRACTION_POLICY",
  "RETENTION_POLICY",
]).annotate({ identifier: "PolicyType" });

export type LogGroupImpact = {
  readonly logGroupName?: string;
  readonly currentRetention?: string;
  readonly proposedRetention?: string;
  readonly storedBytes?: number;
};

export const LogGroupImpact = Schema.Struct({
  logGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  currentRetention: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    ),
  ),
  proposedRetention: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(12).annotate({
        expected: "a string with at most 12 code points",
      }),
    ),
  ),
  storedBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "LogGroupImpact" });

export type DryRunResult = {
  readonly totalMatchedLogGroups?: number;
  readonly increasedRetentionLogGroupCount?: number;
  readonly decreasedRetentionLogGroupCount?: number;
  readonly unchangedRetentionLogGroupCount?: number;
  readonly failedAnalysisCount?: number;
  readonly topLogGroupsImpacted?: globalThis.ReadonlyArray<LogGroupImpact>;
};

export const DryRunResult = Schema.Struct({
  totalMatchedLogGroups: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  increasedRetentionLogGroupCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  decreasedRetentionLogGroupCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  unchangedRetentionLogGroupCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  failedAnalysisCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  topLogGroupsImpacted: Schema.optionalKey(Schema.Array(LogGroupImpact)),
}).annotate({ identifier: "DryRunResult" });

export type Scope = "ALL";

export const Scope = Schema.Literal("ALL").annotate({ identifier: "Scope" });

export type AccountPolicy = {
  readonly policyName?: string;
  readonly policyDocument?: string;
  readonly lastUpdatedTime?: number;
  readonly policyType?: PolicyType;
  readonly scope?: Scope;
  readonly selectionCriteria?: string;
  readonly accountId?: string;
};

export const AccountPolicy = Schema.Struct({
  policyName: Schema.optionalKey(Schema.String),
  policyDocument: Schema.optionalKey(Schema.String),
  lastUpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  policyType: Schema.optionalKey(PolicyType),
  scope: Schema.optionalKey(Scope),
  selectionCriteria: Schema.optionalKey(Schema.String),
  accountId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(12).annotate({
        expected: "a string with at least 12 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(12).annotate({
          expected: "a string with at most 12 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\d{12}$",
        }),
      ),
  ),
}).annotate({ identifier: "AccountPolicy" });

export type ConfigurationTemplateDeliveryConfigValues = {
  readonly recordFields?: globalThis.ReadonlyArray<string>;
  readonly fieldDelimiter?: string;
  readonly s3DeliveryConfiguration?: S3DeliveryConfiguration;
};

export const ConfigurationTemplateDeliveryConfigValues = Schema.Struct({
  recordFields: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(128).annotate({
          expected: "a value with a length of at most 128",
        }),
      ),
  ),
  fieldDelimiter: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(5).annotate({
        expected: "a string with at most 5 code points",
      }),
    ),
  ),
  s3DeliveryConfiguration: Schema.optionalKey(S3DeliveryConfiguration),
}).annotate({ identifier: "ConfigurationTemplateDeliveryConfigValues" });

export type RecordField = {
  readonly name?: string;
  readonly mandatory?: boolean;
};

export const RecordField = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  mandatory: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "RecordField" });

export type OutputFormat = "json" | "plain" | "w3c" | "raw" | "parquet";

export const OutputFormat = Schema.Literals([
  "json",
  "plain",
  "w3c",
  "raw",
  "parquet",
]).annotate({ identifier: "OutputFormat" });

export type DeliverySourceConfigurationSchemaValueType =
  | "string"
  | "boolean"
  | "int"
  | "double"
  | "long";

export const DeliverySourceConfigurationSchemaValueType = Schema.Literals([
  "string",
  "boolean",
  "int",
  "double",
  "long",
]).annotate({ identifier: "DeliverySourceConfigurationSchemaValueType" });

export type DeliverySourceConfigurationSchema = {
  readonly keyName: string;
  readonly valueType: DeliverySourceConfigurationSchemaValueType;
  readonly defaultValue: string;
  readonly supportedValues?: globalThis.ReadonlyArray<string>;
  readonly minValue?: number;
  readonly maxValue?: number;
};

export const DeliverySourceConfigurationSchema = Schema.Struct({
  keyName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  valueType: DeliverySourceConfigurationSchemaValueType,
  defaultValue: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  supportedValues: Schema.optionalKey(
    Schema.Array(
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
  minValue: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  maxValue: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "DeliverySourceConfigurationSchema" });

export type S3TablesIntegration = {
  readonly datasourceName?: string;
  readonly datasourceType?: string;
};

export const S3TablesIntegration = Schema.Struct({
  datasourceName: Schema.optionalKey(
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
  datasourceType: Schema.optionalKey(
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
}).annotate({ identifier: "S3TablesIntegration" });

export type ConfigurationTemplate = {
  readonly service?: string;
  readonly logType?: string;
  readonly resourceType?: string;
  readonly deliveryDestinationType?: DeliveryDestinationType;
  readonly defaultDeliveryConfigValues?: ConfigurationTemplateDeliveryConfigValues;
  readonly allowedFields?: globalThis.ReadonlyArray<RecordField>;
  readonly allowedOutputFormats?: globalThis.ReadonlyArray<OutputFormat>;
  readonly allowedActionForAllowVendedLogsDeliveryForResource?: string;
  readonly allowedFieldDelimiters?: globalThis.ReadonlyArray<string>;
  readonly allowedSuffixPathFields?: globalThis.ReadonlyArray<string>;
  readonly deliverySourceConfiguration?: globalThis.ReadonlyArray<DeliverySourceConfigurationSchema>;
  readonly s3TablesIntegration?: S3TablesIntegration;
};

export const ConfigurationTemplate = Schema.Struct({
  service: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w_-]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w_-]*$",
        }),
      ),
  ),
  logType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]*$",
        }),
      ),
  ),
  resourceType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w_-]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w_-]*$",
        }),
      ),
  ),
  deliveryDestinationType: Schema.optionalKey(DeliveryDestinationType),
  defaultDeliveryConfigValues: Schema.optionalKey(
    ConfigurationTemplateDeliveryConfigValues,
  ),
  allowedFields: Schema.optionalKey(Schema.Array(RecordField)),
  allowedOutputFormats: Schema.optionalKey(Schema.Array(OutputFormat)),
  allowedActionForAllowVendedLogsDeliveryForResource: Schema.optionalKey(
    Schema.String,
  ),
  allowedFieldDelimiters: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      ).check(
        Schema.isMaxCodePoints(5).annotate({
          expected: "a string with at most 5 code points",
        }),
      ),
    ),
  ),
  allowedSuffixPathFields: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(128).annotate({
          expected: "a value with a length of at most 128",
        }),
      ),
  ),
  deliverySourceConfiguration: Schema.optionalKey(
    Schema.Array(DeliverySourceConfigurationSchema),
  ),
  s3TablesIntegration: Schema.optionalKey(S3TablesIntegration),
}).annotate({ identifier: "ConfigurationTemplate" });

export type DeliveryDestinationConfiguration = {
  readonly destinationResourceArn: string;
};

export const DeliveryDestinationConfiguration = Schema.Struct({
  destinationResourceArn: Schema.String,
}).annotate({ identifier: "DeliveryDestinationConfiguration" });

export type DeliveryDestination = {
  readonly name?: string;
  readonly arn?: string;
  readonly deliveryDestinationType?: DeliveryDestinationType;
  readonly outputFormat?: OutputFormat;
  readonly deliveryDestinationConfiguration?: DeliveryDestinationConfiguration;
  readonly roleArn?: string;
  readonly tags?: Tags;
};

export const DeliveryDestination = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(60).annotate({
          expected: "a string with at most 60 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w-]*$",
        }),
      ),
  ),
  arn: Schema.optionalKey(Schema.String),
  deliveryDestinationType: Schema.optionalKey(DeliveryDestinationType),
  outputFormat: Schema.optionalKey(OutputFormat),
  deliveryDestinationConfiguration: Schema.optionalKey(
    DeliveryDestinationConfiguration,
  ),
  roleArn: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Tags),
}).annotate({ identifier: "DeliveryDestination" });

export type DeliverySourceConfiguration = { readonly [x: string]: string };

export const DeliverySourceConfiguration = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "DeliverySourceConfiguration",
  }),
);

export type DeliverySourceStatus = "ACTIVE" | "INACTIVE";

export const DeliverySourceStatus = Schema.Literals([
  "ACTIVE",
  "INACTIVE",
]).annotate({ identifier: "DeliverySourceStatus" });

export type DeliverySourceStatusReason = "RESOURCE_DELETED";

export const DeliverySourceStatusReason = Schema.Literal(
  "RESOURCE_DELETED",
).annotate({ identifier: "DeliverySourceStatusReason" });

export type DeliverySource = {
  readonly name?: string;
  readonly arn?: string;
  readonly resourceArns?: globalThis.ReadonlyArray<string>;
  readonly service?: string;
  readonly logType?: string;
  readonly tags?: Tags;
  readonly deliverySourceConfiguration?: DeliverySourceConfiguration;
  readonly status?: DeliverySourceStatus;
  readonly statusReason?: DeliverySourceStatusReason;
};

export const DeliverySource = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(60).annotate({
          expected: "a string with at most 60 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w-]*$",
        }),
      ),
  ),
  arn: Schema.optionalKey(Schema.String),
  resourceArns: Schema.optionalKey(Schema.Array(Schema.String)),
  service: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w_-]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w_-]*$",
        }),
      ),
  ),
  logType: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w]*$",
        }),
      ),
  ),
  tags: Schema.optionalKey(Tags),
  deliverySourceConfiguration: Schema.optionalKey(DeliverySourceConfiguration),
  status: Schema.optionalKey(DeliverySourceStatus),
  statusReason: Schema.optionalKey(DeliverySourceStatusReason),
}).annotate({ identifier: "DeliverySource" });

export type Destination = {
  readonly destinationName?: string;
  readonly targetArn?: string;
  readonly roleArn?: string;
  readonly accessPolicy?: string;
  readonly arn?: string;
  readonly creationTime?: number;
};

export const Destination = Schema.Struct({
  destinationName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[^:*]*$",
        }),
      ),
  ),
  targetArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  roleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  accessPolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  arn: Schema.optionalKey(Schema.String),
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "Destination" });

export type ExportTaskStatusCode =
  | "CANCELLED"
  | "COMPLETED"
  | "FAILED"
  | "PENDING"
  | "PENDING_CANCEL"
  | "RUNNING";

export const ExportTaskStatusCode = Schema.Literals([
  "CANCELLED",
  "COMPLETED",
  "FAILED",
  "PENDING",
  "PENDING_CANCEL",
  "RUNNING",
]).annotate({ identifier: "ExportTaskStatusCode" });

export type ExportTaskStatus = {
  readonly code?: ExportTaskStatusCode;
  readonly message?: string;
};

export const ExportTaskStatus = Schema.Struct({
  code: Schema.optionalKey(ExportTaskStatusCode),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ExportTaskStatus" });

export type ExportTaskExecutionInfo = {
  readonly creationTime?: number;
  readonly completionTime?: number;
};

export const ExportTaskExecutionInfo = Schema.Struct({
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  completionTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "ExportTaskExecutionInfo" });

export type ExportTask = {
  readonly taskId?: string;
  readonly taskName?: string;
  readonly logGroupName?: string;
  readonly from?: number;
  readonly to?: number;
  readonly destination?: string;
  readonly destinationPrefix?: string;
  readonly status?: ExportTaskStatus;
  readonly executionInfo?: ExportTaskExecutionInfo;
};

export const ExportTask = Schema.Struct({
  taskId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  taskName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  logGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  from: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  to: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  destination: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  destinationPrefix: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(ExportTaskStatus),
  executionInfo: Schema.optionalKey(ExportTaskExecutionInfo),
}).annotate({ identifier: "ExportTask" });

export type IndexCategory = "DEFAULT" | "CUSTOM" | "AUTO" | "INACTIVE";

export const IndexCategory = Schema.Literals([
  "DEFAULT",
  "CUSTOM",
  "AUTO",
  "INACTIVE",
]).annotate({ identifier: "IndexCategory" });

export type IndexType = "FACET" | "FIELD_INDEX";

export const IndexType = Schema.Literals(["FACET", "FIELD_INDEX"]).annotate({
  identifier: "IndexType",
});

export type FieldIndex = {
  readonly logGroupIdentifier?: string;
  readonly fieldIndexName?: string;
  readonly lastScanTime?: number;
  readonly firstEventTime?: number;
  readonly lastEventTime?: number;
  readonly type?: IndexType;
  readonly indexCategory?: IndexCategory;
};

export const FieldIndex = Schema.Struct({
  logGroupIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
        }),
      ),
  ),
  fieldIndexName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  lastScanTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  firstEventTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  lastEventTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  type: Schema.optionalKey(IndexType),
  indexCategory: Schema.optionalKey(IndexCategory),
}).annotate({ identifier: "FieldIndex" });

export type ImportBatch = {
  readonly batchId: string;
  readonly status: ImportStatus;
  readonly errorMessage?: string;
};

export const ImportBatch = Schema.Struct({
  batchId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  status: ImportStatus,
  errorMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ImportBatch" });

export type Import = {
  readonly importId?: string;
  readonly importSourceArn?: string;
  readonly importStatus?: ImportStatus;
  readonly importDestinationArn?: string;
  readonly importStatistics?: ImportStatistics;
  readonly importFilter?: ImportFilter;
  readonly creationTime?: number;
  readonly lastUpdatedTime?: number;
  readonly errorMessage?: string;
};

export const Import = Schema.Struct({
  importId: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\-a-zA-Z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\-a-zA-Z0-9]+$",
        }),
      ),
  ),
  importSourceArn: Schema.optionalKey(Schema.String),
  importStatus: Schema.optionalKey(ImportStatus),
  importDestinationArn: Schema.optionalKey(Schema.String),
  importStatistics: Schema.optionalKey(ImportStatistics),
  importFilter: Schema.optionalKey(ImportFilter),
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  lastUpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  errorMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "Import" });

export type IndexSource = "ACCOUNT" | "LOG_GROUP";

export const IndexSource = Schema.Literals(["ACCOUNT", "LOG_GROUP"]).annotate({
  identifier: "IndexSource",
});

export type IndexPolicy = {
  readonly logGroupIdentifier?: string;
  readonly lastUpdateTime?: number;
  readonly policyDocument?: string;
  readonly policyName?: string;
  readonly source?: IndexSource;
};

export const IndexPolicy = Schema.Struct({
  logGroupIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
        }),
      ),
  ),
  lastUpdateTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  policyDocument: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(51200).annotate({
        expected: "a string with at most 51200 code points",
      }),
    ),
  ),
  policyName: Schema.optionalKey(Schema.String),
  source: Schema.optionalKey(IndexSource),
}).annotate({ identifier: "IndexPolicy" });

export type DataProtectionStatus =
  | "ACTIVATED"
  | "DELETED"
  | "ARCHIVED"
  | "DISABLED";

export const DataProtectionStatus = Schema.Literals([
  "ACTIVATED",
  "DELETED",
  "ARCHIVED",
  "DISABLED",
]).annotate({ identifier: "DataProtectionStatus" });

export type InheritedProperty = "ACCOUNT_DATA_PROTECTION";

export const InheritedProperty = Schema.Literal(
  "ACCOUNT_DATA_PROTECTION",
).annotate({ identifier: "InheritedProperty" });

export type LogGroup = {
  readonly logGroupName?: string;
  readonly creationTime?: number;
  readonly retentionInDays?: number;
  readonly metricFilterCount?: number;
  readonly arn?: string;
  readonly storedBytes?: number;
  readonly kmsKeyId?: string;
  readonly dataProtectionStatus?: DataProtectionStatus;
  readonly inheritedProperties?: globalThis.ReadonlyArray<InheritedProperty>;
  readonly logGroupClass?: LogGroupClass;
  readonly logGroupArn?: string;
  readonly deletionProtectionEnabled?: boolean;
  readonly bearerTokenAuthenticationEnabled?: boolean;
  readonly retentionPolicyName?: string;
};

export const LogGroup = Schema.Struct({
  logGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  retentionInDays: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  metricFilterCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  arn: Schema.optionalKey(Schema.String),
  storedBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  kmsKeyId: Schema.optionalKey(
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
  dataProtectionStatus: Schema.optionalKey(DataProtectionStatus),
  inheritedProperties: Schema.optionalKey(Schema.Array(InheritedProperty)),
  logGroupClass: Schema.optionalKey(LogGroupClass),
  logGroupArn: Schema.optionalKey(Schema.String),
  deletionProtectionEnabled: Schema.optionalKey(Schema.Boolean),
  bearerTokenAuthenticationEnabled: Schema.optionalKey(Schema.Boolean),
  retentionPolicyName: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "LogGroup" });

export type OrderBy = "LogStreamName" | "LastEventTime";

export const OrderBy = Schema.Literals([
  "LogStreamName",
  "LastEventTime",
]).annotate({ identifier: "OrderBy" });

export type LogStream = {
  readonly logStreamName?: string;
  readonly creationTime?: number;
  readonly firstEventTimestamp?: number;
  readonly lastEventTimestamp?: number;
  readonly lastIngestionTime?: number;
  readonly uploadSequenceToken?: string;
  readonly arn?: string;
  readonly storedBytes?: number;
};

export const LogStream = Schema.Struct({
  logStreamName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[^:*]*$",
        }),
      ),
  ),
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  firstEventTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  lastEventTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  lastIngestionTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  uploadSequenceToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  arn: Schema.optionalKey(Schema.String),
  storedBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "LogStream" });

export type LookupTable = {
  readonly lookupTableArn?: string;
  readonly lookupTableName?: string;
  readonly description?: string;
  readonly tableFields?: globalThis.ReadonlyArray<string>;
  readonly recordsCount?: number;
  readonly sizeBytes?: number;
  readonly lastUpdatedTime?: number;
  readonly kmsKeyId?: string;
};

export const LookupTable = Schema.Struct({
  lookupTableArn: Schema.optionalKey(Schema.String),
  lookupTableName: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_]+$",
        }),
      ),
  ),
  description: Schema.optionalKey(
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
  tableFields: Schema.optionalKey(Schema.Array(Schema.String)),
  recordsCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  sizeBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  lastUpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  kmsKeyId: Schema.optionalKey(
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
}).annotate({ identifier: "LookupTable" });

export type Dimensions = { readonly [x: string]: string };

export const Dimensions = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Dimensions",
  }),
);

export type StandardUnit =
  | "Seconds"
  | "Microseconds"
  | "Milliseconds"
  | "Bytes"
  | "Kilobytes"
  | "Megabytes"
  | "Gigabytes"
  | "Terabytes"
  | "Bits"
  | "Kilobits"
  | "Megabits"
  | "Gigabits"
  | "Terabits"
  | "Percent"
  | "Count"
  | "Bytes/Second"
  | "Kilobytes/Second"
  | "Megabytes/Second"
  | "Gigabytes/Second"
  | "Terabytes/Second"
  | "Bits/Second"
  | "Kilobits/Second"
  | "Megabits/Second"
  | "Gigabits/Second"
  | "Terabits/Second"
  | "Count/Second"
  | "None";

export const StandardUnit = Schema.Literals([
  "Seconds",
  "Microseconds",
  "Milliseconds",
  "Bytes",
  "Kilobytes",
  "Megabytes",
  "Gigabytes",
  "Terabytes",
  "Bits",
  "Kilobits",
  "Megabits",
  "Gigabits",
  "Terabits",
  "Percent",
  "Count",
  "Bytes/Second",
  "Kilobytes/Second",
  "Megabytes/Second",
  "Gigabytes/Second",
  "Terabytes/Second",
  "Bits/Second",
  "Kilobits/Second",
  "Megabits/Second",
  "Gigabits/Second",
  "Terabits/Second",
  "Count/Second",
  "None",
]).annotate({ identifier: "StandardUnit" });

export type MetricTransformation = {
  readonly metricName: string;
  readonly metricNamespace: string;
  readonly metricValue: string;
  readonly defaultValue?: number;
  readonly dimensions?: Dimensions;
  readonly unit?: StandardUnit;
};

export const MetricTransformation = Schema.Struct({
  metricName: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[^:*$]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[^:*$]*$",
      }),
    ),
  metricNamespace: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[^:*$]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[^:*$]*$",
      }),
    ),
  metricValue: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(100).annotate({
      expected: "a string with at most 100 code points",
    }),
  ),
  defaultValue: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  dimensions: Schema.optionalKey(Dimensions),
  unit: Schema.optionalKey(StandardUnit),
}).annotate({ identifier: "MetricTransformation" });

export type MetricFilter = {
  readonly filterName?: string;
  readonly filterPattern?: string;
  readonly metricTransformations?: globalThis.ReadonlyArray<MetricTransformation>;
  readonly creationTime?: number;
  readonly logGroupName?: string;
  readonly applyOnTransformedLogs?: boolean;
  readonly fieldSelectionCriteria?: string;
  readonly emitSystemFieldDimensions?: globalThis.ReadonlyArray<string>;
};

export const MetricFilter = Schema.Struct({
  filterName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[^:*]*$",
        }),
      ),
  ),
  filterPattern: Schema.optionalKey(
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
  metricTransformations: Schema.optionalKey(
    Schema.Array(MetricTransformation)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(1).annotate({
          expected: "a value with a length of at most 1",
        }),
      ),
  ),
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  logGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  applyOnTransformedLogs: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  fieldSelectionCriteria: Schema.optionalKey(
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
  emitSystemFieldDimensions: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "MetricFilter" });

export type QueryStatus =
  | "Scheduled"
  | "Running"
  | "Complete"
  | "Failed"
  | "Cancelled"
  | "Timeout"
  | "Unknown";

export const QueryStatus = Schema.Literals([
  "Scheduled",
  "Running",
  "Complete",
  "Failed",
  "Cancelled",
  "Timeout",
  "Unknown",
]).annotate({ identifier: "QueryStatus" });

export type QueryInfo = {
  readonly queryLanguage?: QueryLanguage;
  readonly queryId?: string;
  readonly queryString?: string;
  readonly status?: QueryStatus;
  readonly createTime?: number;
  readonly logGroupName?: string;
  readonly queryDuration?: number;
  readonly bytesScanned?: number;
  readonly userIdentity?: string;
};

export const QueryInfo = Schema.Struct({
  queryLanguage: Schema.optionalKey(QueryLanguage),
  queryId: Schema.optionalKey(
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
  queryString: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10000).annotate({
        expected: "a string with at most 10000 code points",
      }),
    ),
  ),
  status: Schema.optionalKey(QueryStatus),
  createTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  logGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  queryDuration: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  bytesScanned: Schema.optionalKey(
    Schema.Number.annotate({ format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  userIdentity: Schema.optionalKey(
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
}).annotate({ identifier: "QueryInfo" });

export type QueryParameter = {
  readonly name: string;
  readonly defaultValue?: string;
  readonly description?: string;
};

export const QueryParameter = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[a-zA-Z_][a-zA-Z0-9_]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z_][a-zA-Z0-9_]*$",
      }),
    ),
  defaultValue: Schema.optionalKey(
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
  description: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
}).annotate({ identifier: "QueryParameter" });

export type QueryDefinition = {
  readonly queryLanguage?: QueryLanguage;
  readonly queryDefinitionId?: string;
  readonly name?: string;
  readonly queryString?: string;
  readonly lastModified?: number;
  readonly logGroupNames?: globalThis.ReadonlyArray<string>;
  readonly parameters?: globalThis.ReadonlyArray<QueryParameter>;
};

export const QueryDefinition = Schema.Struct({
  queryLanguage: Schema.optionalKey(QueryLanguage),
  queryDefinitionId: Schema.optionalKey(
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
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  queryString: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(10000).annotate({
        expected: "a string with at most 10000 code points",
      }),
    ),
  ),
  lastModified: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  logGroupNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
          }),
        ),
    ),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(QueryParameter)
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
}).annotate({ identifier: "QueryDefinition" });

export type PolicyScope = "ACCOUNT" | "RESOURCE";

export const PolicyScope = Schema.Literals(["ACCOUNT", "RESOURCE"]).annotate({
  identifier: "PolicyScope",
});

export type ResourcePolicy = {
  readonly policyName?: string;
  readonly policyDocument?: string;
  readonly lastUpdatedTime?: number;
  readonly policyScope?: PolicyScope;
  readonly resourceArn?: string;
  readonly revisionId?: string;
};

export const ResourcePolicy = Schema.Struct({
  policyName: Schema.optionalKey(Schema.String),
  policyDocument: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(51200).annotate({
        expected: "a string with at most 51200 code points",
      }),
    ),
  ),
  lastUpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  policyScope: Schema.optionalKey(PolicyScope),
  resourceArn: Schema.optionalKey(Schema.String),
  revisionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
}).annotate({ identifier: "ResourcePolicy" });

export type Distribution = "Random" | "ByLogStream";

export const Distribution = Schema.Literals(["Random", "ByLogStream"]).annotate(
  { identifier: "Distribution" },
);

export type SubscriptionFilter = {
  readonly filterName?: string;
  readonly logGroupName?: string;
  readonly filterPattern?: string;
  readonly destinationArn?: string;
  readonly roleArn?: string;
  readonly distribution?: Distribution;
  readonly applyOnTransformedLogs?: boolean;
  readonly creationTime?: number;
  readonly fieldSelectionCriteria?: string;
  readonly emitSystemFields?: globalThis.ReadonlyArray<string>;
};

export const SubscriptionFilter = Schema.Struct({
  filterName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[^:*]*$",
        }),
      ),
  ),
  logGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  filterPattern: Schema.optionalKey(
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
  destinationArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  roleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  distribution: Schema.optionalKey(Distribution),
  applyOnTransformedLogs: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  fieldSelectionCriteria: Schema.optionalKey(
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
  emitSystemFields: Schema.optionalKey(Schema.Array(Schema.String)),
}).annotate({ identifier: "SubscriptionFilter" });

export type FilteredLogEvent = {
  readonly logStreamName?: string;
  readonly timestamp?: number;
  readonly message?: string;
  readonly ingestionTime?: number;
  readonly eventId?: string;
};

export const FilteredLogEvent = Schema.Struct({
  logStreamName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[^:*]*$",
        }),
      ),
  ),
  timestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  ingestionTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  eventId: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "FilteredLogEvent" });

export type SearchedLogStream = {
  readonly logStreamName?: string;
  readonly searchedCompletely?: boolean;
};

export const SearchedLogStream = Schema.Struct({
  logStreamName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[^:*]*$",
        }),
      ),
  ),
  searchedCompletely: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "SearchedLogStream" });

export type Policy = { readonly deliveryDestinationPolicy?: string };

export const Policy = Schema.Struct({
  deliveryDestinationPolicy: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(51200).annotate({
        expected: "a string with at most 51200 code points",
      }),
    ),
  ),
}).annotate({ identifier: "Policy" });

export type IntegrationType = "OPENSEARCH";

export const IntegrationType = Schema.Literal("OPENSEARCH").annotate({
  identifier: "IntegrationType",
});

export type IntegrationStatus = "PROVISIONING" | "ACTIVE" | "FAILED";

export const IntegrationStatus = Schema.Literals([
  "PROVISIONING",
  "ACTIVE",
  "FAILED",
]).annotate({ identifier: "IntegrationStatus" });

export type OpenSearchResourceStatusType = "ACTIVE" | "NOT_FOUND" | "ERROR";

export const OpenSearchResourceStatusType = Schema.Literals([
  "ACTIVE",
  "NOT_FOUND",
  "ERROR",
]).annotate({ identifier: "OpenSearchResourceStatusType" });

export type OpenSearchResourceStatus = {
  readonly status?: OpenSearchResourceStatusType;
  readonly statusMessage?: string;
};

export const OpenSearchResourceStatus = Schema.Struct({
  status: Schema.optionalKey(OpenSearchResourceStatusType),
  statusMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
}).annotate({ identifier: "OpenSearchResourceStatus" });

export type OpenSearchDataSource = {
  readonly dataSourceName?: string;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchDataSource = Schema.Struct({
  dataSourceName: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  status: Schema.optionalKey(OpenSearchResourceStatus),
}).annotate({ identifier: "OpenSearchDataSource" });

export type OpenSearchApplication = {
  readonly applicationEndpoint?: string;
  readonly applicationArn?: string;
  readonly applicationId?: string;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchApplication = Schema.Struct({
  applicationEndpoint: Schema.optionalKey(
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
        Schema.isPattern(
          new globalThis.RegExp(
            "^https:\\/\\/[\\.\\-_/#:A-Za-z0-9]+\\.com$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^https:\\/\\/[\\.\\-_/#:A-Za-z0-9]+\\.com$",
        }),
      ),
  ),
  applicationArn: Schema.optionalKey(Schema.String),
  applicationId: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  status: Schema.optionalKey(OpenSearchResourceStatus),
}).annotate({ identifier: "OpenSearchApplication" });

export type OpenSearchCollection = {
  readonly collectionEndpoint?: string;
  readonly collectionArn?: string;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchCollection = Schema.Struct({
  collectionEndpoint: Schema.optionalKey(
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
        Schema.isPattern(
          new globalThis.RegExp(
            "^https:\\/\\/[\\.\\-_/#:A-Za-z0-9]+\\.com$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^https:\\/\\/[\\.\\-_/#:A-Za-z0-9]+\\.com$",
        }),
      ),
  ),
  collectionArn: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(OpenSearchResourceStatus),
}).annotate({ identifier: "OpenSearchCollection" });

export type OpenSearchWorkspace = {
  readonly workspaceId?: string;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchWorkspace = Schema.Struct({
  workspaceId: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  status: Schema.optionalKey(OpenSearchResourceStatus),
}).annotate({ identifier: "OpenSearchWorkspace" });

export type OpenSearchEncryptionPolicy = {
  readonly policyName?: string;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchEncryptionPolicy = Schema.Struct({
  policyName: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  status: Schema.optionalKey(OpenSearchResourceStatus),
}).annotate({ identifier: "OpenSearchEncryptionPolicy" });

export type OpenSearchNetworkPolicy = {
  readonly policyName?: string;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchNetworkPolicy = Schema.Struct({
  policyName: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  status: Schema.optionalKey(OpenSearchResourceStatus),
}).annotate({ identifier: "OpenSearchNetworkPolicy" });

export type OpenSearchDataAccessPolicy = {
  readonly policyName?: string;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchDataAccessPolicy = Schema.Struct({
  policyName: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  status: Schema.optionalKey(OpenSearchResourceStatus),
}).annotate({ identifier: "OpenSearchDataAccessPolicy" });

export type OpenSearchLifecyclePolicy = {
  readonly policyName?: string;
  readonly status?: OpenSearchResourceStatus;
};

export const OpenSearchLifecyclePolicy = Schema.Struct({
  policyName: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  status: Schema.optionalKey(OpenSearchResourceStatus),
}).annotate({ identifier: "OpenSearchLifecyclePolicy" });

export type OpenSearchIntegrationDetails = {
  readonly dataSource?: OpenSearchDataSource;
  readonly application?: OpenSearchApplication;
  readonly collection?: OpenSearchCollection;
  readonly workspace?: OpenSearchWorkspace;
  readonly encryptionPolicy?: OpenSearchEncryptionPolicy;
  readonly networkPolicy?: OpenSearchNetworkPolicy;
  readonly accessPolicy?: OpenSearchDataAccessPolicy;
  readonly lifecyclePolicy?: OpenSearchLifecyclePolicy;
};

export const OpenSearchIntegrationDetails = Schema.Struct({
  dataSource: Schema.optionalKey(OpenSearchDataSource),
  application: Schema.optionalKey(OpenSearchApplication),
  collection: Schema.optionalKey(OpenSearchCollection),
  workspace: Schema.optionalKey(OpenSearchWorkspace),
  encryptionPolicy: Schema.optionalKey(OpenSearchEncryptionPolicy),
  networkPolicy: Schema.optionalKey(OpenSearchNetworkPolicy),
  accessPolicy: Schema.optionalKey(OpenSearchDataAccessPolicy),
  lifecyclePolicy: Schema.optionalKey(OpenSearchLifecyclePolicy),
}).annotate({ identifier: "OpenSearchIntegrationDetails" });

export type IntegrationDetails = {
  readonly openSearchIntegrationDetails: OpenSearchIntegrationDetails;
};

export const IntegrationDetails = Schema.Union(
  [
    Schema.Struct({
      openSearchIntegrationDetails: OpenSearchIntegrationDetails,
    }).annotate({ title: "openSearchIntegrationDetails" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "IntegrationDetails" });

export type AnomalyDetectorStatus =
  | "INITIALIZING"
  | "TRAINING"
  | "ANALYZING"
  | "FAILED"
  | "DELETED"
  | "PAUSED";

export const AnomalyDetectorStatus = Schema.Literals([
  "INITIALIZING",
  "TRAINING",
  "ANALYZING",
  "FAILED",
  "DELETED",
  "PAUSED",
]).annotate({ identifier: "AnomalyDetectorStatus" });

export type OutputLogEvent = {
  readonly timestamp?: number;
  readonly message?: string;
  readonly ingestionTime?: number;
};

export const OutputLogEvent = Schema.Struct({
  timestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  ingestionTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "OutputLogEvent" });

export type LogFieldType = {
  readonly type?: string;
  readonly element?: LogFieldType;
  readonly fields?: globalThis.ReadonlyArray<LogFieldsListItem>;
};

export const LogFieldType = Schema.Struct({
  type: Schema.optionalKey(Schema.String),
  element: Schema.optionalKey(
    Schema.suspend((): Schema.Codec<LogFieldType> => LogFieldType),
  ),
  fields: Schema.optionalKey(
    Schema.Array(
      Schema.suspend((): Schema.Codec<LogFieldsListItem> => LogFieldsListItem),
    ),
  ),
}).annotate({ identifier: "LogFieldType" });

export type LogFieldsListItem = {
  readonly logFieldName?: string;
  readonly logFieldType?: LogFieldType;
};

export const LogFieldsListItem = Schema.Struct({
  logFieldName: Schema.optionalKey(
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
  logFieldType: Schema.optionalKey(LogFieldType),
}).annotate({ identifier: "LogFieldsListItem" });

export type LogGroupField = {
  readonly name?: string;
  readonly percent?: number;
};

export const LogGroupField = Schema.Struct({
  name: Schema.optionalKey(Schema.String),
  percent: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
}).annotate({ identifier: "LogGroupField" });

export type FieldsData = { readonly data?: string };

export const FieldsData = Schema.Struct({
  data: Schema.optionalKey(Schema.String.annotate({ contentEncoding: "byte" })),
}).annotate({ identifier: "FieldsData" });

export type InternalStreamingException = { readonly message?: string };

export const InternalStreamingException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "InternalStreamingException" });

export type GetLogObjectResponseStream =
  | { readonly fields: FieldsData }
  | { readonly InternalStreamingException: InternalStreamingException };

export const GetLogObjectResponseStream = Schema.Union(
  [
    Schema.Struct({ fields: FieldsData }).annotate({ title: "fields" }),
    Schema.Struct({
      InternalStreamingException: InternalStreamingException,
    }).annotate({ title: "InternalStreamingException" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "GetLogObjectResponseStream" });

export type LogRecord = { readonly [x: string]: string };

export const LogRecord = Schema.Record(Schema.String, Schema.String).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "LogRecord",
  }),
);

export type ResultField = { readonly field?: string; readonly value?: string };

export const ResultField = Schema.Struct({
  field: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ResultField" });

export type QueryStatistics = {
  readonly recordsMatched?: number;
  readonly recordsScanned?: number;
  readonly estimatedRecordsSkipped?: number;
  readonly bytesScanned?: number;
  readonly estimatedBytesSkipped?: number;
  readonly logGroupsScanned?: number;
  readonly resultCount?: number;
};

export const QueryStatistics = Schema.Struct({
  recordsMatched: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  recordsScanned: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  estimatedRecordsSkipped: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  bytesScanned: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  estimatedBytesSkipped: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  logGroupsScanned: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
  resultCount: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "double" }).check(
      Schema.isFinite().annotate({ expected: "a finite number" }),
    ),
  ),
}).annotate({ identifier: "QueryStatistics" });

export type ScheduleType = "CUSTOMER_MANAGED" | "AWS_MANAGED";

export const ScheduleType = Schema.Literals([
  "CUSTOMER_MANAGED",
  "AWS_MANAGED",
]).annotate({ identifier: "ScheduleType" });

export type ExecutionStatus =
  | "Running"
  | "InvalidQuery"
  | "Complete"
  | "Failed"
  | "Timeout";

export const ExecutionStatus = Schema.Literals([
  "Running",
  "InvalidQuery",
  "Complete",
  "Failed",
  "Timeout",
]).annotate({ identifier: "ExecutionStatus" });

export type ScheduledQueryDestinationType = "S3" | "LOOKUP_TABLE";

export const ScheduledQueryDestinationType = Schema.Literals([
  "S3",
  "LOOKUP_TABLE",
]).annotate({ identifier: "ScheduledQueryDestinationType" });

export type ActionStatus =
  | "IN_PROGRESS"
  | "CLIENT_ERROR"
  | "FAILED"
  | "COMPLETE";

export const ActionStatus = Schema.Literals([
  "IN_PROGRESS",
  "CLIENT_ERROR",
  "FAILED",
  "COMPLETE",
]).annotate({ identifier: "ActionStatus" });

export type ScheduledQueryDestination = {
  readonly destinationType?: ScheduledQueryDestinationType;
  readonly destinationIdentifier?: string;
  readonly status?: ActionStatus;
  readonly processedIdentifier?: string;
  readonly errorMessage?: string;
};

export const ScheduledQueryDestination = Schema.Struct({
  destinationType: Schema.optionalKey(ScheduledQueryDestinationType),
  destinationIdentifier: Schema.optionalKey(Schema.String),
  status: Schema.optionalKey(ActionStatus),
  processedIdentifier: Schema.optionalKey(Schema.String),
  errorMessage: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "ScheduledQueryDestination" });

export type TriggerHistoryRecord = {
  readonly queryId?: string;
  readonly executionStatus?: ExecutionStatus;
  readonly triggeredTimestamp?: number;
  readonly errorMessage?: string;
  readonly destinations?: globalThis.ReadonlyArray<ScheduledQueryDestination>;
};

export const TriggerHistoryRecord = Schema.Struct({
  queryId: Schema.optionalKey(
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
  executionStatus: Schema.optionalKey(ExecutionStatus),
  triggeredTimestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  errorMessage: Schema.optionalKey(Schema.String),
  destinations: Schema.optionalKey(Schema.Array(ScheduledQueryDestination)),
}).annotate({ identifier: "TriggerHistoryRecord" });

export type StorageTier = "STANDARD" | "INTELLIGENT_TIERING";

export const StorageTier = Schema.Literals([
  "STANDARD",
  "INTELLIGENT_TIERING",
]).annotate({ identifier: "StorageTier" });

export type AddKeyEntry = {
  readonly key: string;
  readonly value: string;
  readonly overwriteIfExists?: boolean;
};

export const AddKeyEntry = Schema.Struct({
  key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  value: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  overwriteIfExists: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "AddKeyEntry" });

export type AddKeys = {
  readonly entries: globalThis.ReadonlyArray<AddKeyEntry>;
};

export const AddKeys = Schema.Struct({
  entries: Schema.Array(AddKeyEntry)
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
}).annotate({ identifier: "AddKeys" });

export type CopyValueEntry = {
  readonly source: string;
  readonly target: string;
  readonly overwriteIfExists?: boolean;
};

export const CopyValueEntry = Schema.Struct({
  source: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  target: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  overwriteIfExists: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "CopyValueEntry" });

export type CopyValue = {
  readonly entries: globalThis.ReadonlyArray<CopyValueEntry>;
};

export const CopyValue = Schema.Struct({
  entries: Schema.Array(CopyValueEntry)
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
}).annotate({ identifier: "CopyValue" });

export type CSV = {
  readonly quoteCharacter?: string;
  readonly delimiter?: string;
  readonly columns?: globalThis.ReadonlyArray<string>;
  readonly source?: string;
  readonly destination?: string;
};

export const CSV = Schema.Struct({
  quoteCharacter: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(1).annotate({
        expected: "a string with at most 1 code points",
      }),
    ),
  ),
  delimiter: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(2).annotate({
        expected: "a string with at most 2 code points",
      }),
    ),
  ),
  columns: Schema.optionalKey(
    Schema.Array(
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
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  source: Schema.optionalKey(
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
  destination: Schema.optionalKey(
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
}).annotate({ identifier: "CSV" });

export type DateTimeConverter = {
  readonly source: string;
  readonly target: string;
  readonly targetFormat?: string;
  readonly matchPatterns: globalThis.ReadonlyArray<string>;
  readonly sourceTimezone?: string;
  readonly targetTimezone?: string;
  readonly locale?: string;
};

export const DateTimeConverter = Schema.Struct({
  source: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  target: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  targetFormat: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(64).annotate({
        expected: "a string with at most 64 code points",
      }),
    ),
  ),
  matchPatterns: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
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
  sourceTimezone: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  targetTimezone: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  locale: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
}).annotate({ identifier: "DateTimeConverter" });

export type DeleteKeys = {
  readonly withKeys: globalThis.ReadonlyArray<string>;
};

export const DeleteKeys = Schema.Struct({
  withKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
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
}).annotate({ identifier: "DeleteKeys" });

export type Grok = { readonly source?: string; readonly match: string };

export const Grok = Schema.Struct({
  source: Schema.optionalKey(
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
  match: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  ),
}).annotate({ identifier: "Grok" });

export type FlattenedElement = "first" | "last";

export const FlattenedElement = Schema.Literals(["first", "last"]).annotate({
  identifier: "FlattenedElement",
});

export type ListToMap = {
  readonly source: string;
  readonly key: string;
  readonly valueKey?: string;
  readonly target?: string;
  readonly flatten?: boolean;
  readonly flattenedElement?: FlattenedElement;
};

export const ListToMap = Schema.Struct({
  source: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  valueKey: Schema.optionalKey(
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
  target: Schema.optionalKey(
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
  flatten: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  flattenedElement: Schema.optionalKey(FlattenedElement),
}).annotate({ identifier: "ListToMap" });

export type LowerCaseString = {
  readonly withKeys: globalThis.ReadonlyArray<string>;
};

export const LowerCaseString = Schema.Struct({
  withKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
}).annotate({ identifier: "LowerCaseString" });

export type MoveKeyEntry = {
  readonly source: string;
  readonly target: string;
  readonly overwriteIfExists?: boolean;
};

export const MoveKeyEntry = Schema.Struct({
  source: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  target: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  overwriteIfExists: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "MoveKeyEntry" });

export type MoveKeys = {
  readonly entries: globalThis.ReadonlyArray<MoveKeyEntry>;
};

export const MoveKeys = Schema.Struct({
  entries: Schema.Array(MoveKeyEntry)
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
}).annotate({ identifier: "MoveKeys" });

export type ParseCloudfront = { readonly source?: string };

export const ParseCloudfront = Schema.Struct({
  source: Schema.optionalKey(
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
}).annotate({ identifier: "ParseCloudfront" });

export type ParseJSON = {
  readonly source?: string;
  readonly destination?: string;
};

export const ParseJSON = Schema.Struct({
  source: Schema.optionalKey(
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
  destination: Schema.optionalKey(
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
}).annotate({ identifier: "ParseJSON" });

export type ParseKeyValue = {
  readonly source?: string;
  readonly destination?: string;
  readonly fieldDelimiter?: string;
  readonly keyValueDelimiter?: string;
  readonly keyPrefix?: string;
  readonly nonMatchValue?: string;
  readonly overwriteIfExists?: boolean;
};

export const ParseKeyValue = Schema.Struct({
  source: Schema.optionalKey(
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
  destination: Schema.optionalKey(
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
  fieldDelimiter: Schema.optionalKey(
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
  keyValueDelimiter: Schema.optionalKey(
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
  keyPrefix: Schema.optionalKey(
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
  nonMatchValue: Schema.optionalKey(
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
  overwriteIfExists: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "ParseKeyValue" });

export type ParseRoute53 = { readonly source?: string };

export const ParseRoute53 = Schema.Struct({
  source: Schema.optionalKey(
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
}).annotate({ identifier: "ParseRoute53" });

export type EventSource =
  | "CloudTrail"
  | "Route53Resolver"
  | "VPCFlow"
  | "EKSAudit"
  | "AWSWAF";

export const EventSource = Schema.Literals([
  "CloudTrail",
  "Route53Resolver",
  "VPCFlow",
  "EKSAudit",
  "AWSWAF",
]).annotate({ identifier: "EventSource" });

export type OCSFVersion = "V1.1" | "V1.5";

export const OCSFVersion = Schema.Literals(["V1.1", "V1.5"]).annotate({
  identifier: "OCSFVersion",
});

export type ParseToOCSF = {
  readonly source?: string;
  readonly eventSource: EventSource;
  readonly ocsfVersion: OCSFVersion;
  readonly mappingVersion?: string;
};

export const ParseToOCSF = Schema.Struct({
  source: Schema.optionalKey(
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
  eventSource: EventSource,
  ocsfVersion: OCSFVersion,
  mappingVersion: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(10).annotate({
          expected: "a string with at most 10 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^\\d+\\.\\d+(\\.\\d+)?$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^\\d+\\.\\d+(\\.\\d+)?$",
        }),
      ),
  ),
}).annotate({ identifier: "ParseToOCSF" });

export type ParsePostgres = { readonly source?: string };

export const ParsePostgres = Schema.Struct({
  source: Schema.optionalKey(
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
}).annotate({ identifier: "ParsePostgres" });

export type ParseVPC = { readonly source?: string };

export const ParseVPC = Schema.Struct({
  source: Schema.optionalKey(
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
}).annotate({ identifier: "ParseVPC" });

export type ParseWAF = { readonly source?: string };

export const ParseWAF = Schema.Struct({
  source: Schema.optionalKey(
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
}).annotate({ identifier: "ParseWAF" });

export type RenameKeyEntry = {
  readonly key: string;
  readonly renameTo: string;
  readonly overwriteIfExists?: boolean;
};

export const RenameKeyEntry = Schema.Struct({
  key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  renameTo: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  overwriteIfExists: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
}).annotate({ identifier: "RenameKeyEntry" });

export type RenameKeys = {
  readonly entries: globalThis.ReadonlyArray<RenameKeyEntry>;
};

export const RenameKeys = Schema.Struct({
  entries: Schema.Array(RenameKeyEntry)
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
}).annotate({ identifier: "RenameKeys" });

export type SplitStringEntry = {
  readonly source: string;
  readonly delimiter: string;
};

export const SplitStringEntry = Schema.Struct({
  source: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  delimiter: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
}).annotate({ identifier: "SplitStringEntry" });

export type SplitString = {
  readonly entries: globalThis.ReadonlyArray<SplitStringEntry>;
};

export const SplitString = Schema.Struct({
  entries: Schema.Array(SplitStringEntry)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
}).annotate({ identifier: "SplitString" });

export type SubstituteStringEntry = {
  readonly source: string;
  readonly from: string;
  readonly to: string;
};

export const SubstituteStringEntry = Schema.Struct({
  source: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  from: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  to: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
}).annotate({ identifier: "SubstituteStringEntry" });

export type SubstituteString = {
  readonly entries: globalThis.ReadonlyArray<SubstituteStringEntry>;
};

export const SubstituteString = Schema.Struct({
  entries: Schema.Array(SubstituteStringEntry)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
}).annotate({ identifier: "SubstituteString" });

export type TrimString = {
  readonly withKeys: globalThis.ReadonlyArray<string>;
};

export const TrimString = Schema.Struct({
  withKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
}).annotate({ identifier: "TrimString" });

export type Type = "boolean" | "integer" | "double" | "string";

export const Type = Schema.Literals([
  "boolean",
  "integer",
  "double",
  "string",
]).annotate({ identifier: "Type" });

export type TypeConverterEntry = { readonly key: string; readonly type: Type };

export const TypeConverterEntry = Schema.Struct({
  key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(128).annotate({
      expected: "a string with at most 128 code points",
    }),
  ),
  type: Type,
}).annotate({ identifier: "TypeConverterEntry" });

export type TypeConverter = {
  readonly entries: globalThis.ReadonlyArray<TypeConverterEntry>;
};

export const TypeConverter = Schema.Struct({
  entries: Schema.Array(TypeConverterEntry)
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
}).annotate({ identifier: "TypeConverter" });

export type UpperCaseString = {
  readonly withKeys: globalThis.ReadonlyArray<string>;
};

export const UpperCaseString = Schema.Struct({
  withKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
}).annotate({ identifier: "UpperCaseString" });

export type Processor = {
  readonly addKeys?: AddKeys;
  readonly copyValue?: CopyValue;
  readonly csv?: CSV;
  readonly dateTimeConverter?: DateTimeConverter;
  readonly deleteKeys?: DeleteKeys;
  readonly grok?: Grok;
  readonly listToMap?: ListToMap;
  readonly lowerCaseString?: LowerCaseString;
  readonly moveKeys?: MoveKeys;
  readonly parseCloudfront?: ParseCloudfront;
  readonly parseJSON?: ParseJSON;
  readonly parseKeyValue?: ParseKeyValue;
  readonly parseRoute53?: ParseRoute53;
  readonly parseToOCSF?: ParseToOCSF;
  readonly parsePostgres?: ParsePostgres;
  readonly parseVPC?: ParseVPC;
  readonly parseWAF?: ParseWAF;
  readonly renameKeys?: RenameKeys;
  readonly splitString?: SplitString;
  readonly substituteString?: SubstituteString;
  readonly trimString?: TrimString;
  readonly typeConverter?: TypeConverter;
  readonly upperCaseString?: UpperCaseString;
};

export const Processor = Schema.Struct({
  addKeys: Schema.optionalKey(AddKeys),
  copyValue: Schema.optionalKey(CopyValue),
  csv: Schema.optionalKey(CSV),
  dateTimeConverter: Schema.optionalKey(DateTimeConverter),
  deleteKeys: Schema.optionalKey(DeleteKeys),
  grok: Schema.optionalKey(Grok),
  listToMap: Schema.optionalKey(ListToMap),
  lowerCaseString: Schema.optionalKey(LowerCaseString),
  moveKeys: Schema.optionalKey(MoveKeys),
  parseCloudfront: Schema.optionalKey(ParseCloudfront),
  parseJSON: Schema.optionalKey(ParseJSON),
  parseKeyValue: Schema.optionalKey(ParseKeyValue),
  parseRoute53: Schema.optionalKey(ParseRoute53),
  parseToOCSF: Schema.optionalKey(ParseToOCSF),
  parsePostgres: Schema.optionalKey(ParsePostgres),
  parseVPC: Schema.optionalKey(ParseVPC),
  parseWAF: Schema.optionalKey(ParseWAF),
  renameKeys: Schema.optionalKey(RenameKeys),
  splitString: Schema.optionalKey(SplitString),
  substituteString: Schema.optionalKey(SubstituteString),
  trimString: Schema.optionalKey(TrimString),
  typeConverter: Schema.optionalKey(TypeConverter),
  upperCaseString: Schema.optionalKey(UpperCaseString),
}).annotate({ identifier: "Processor" });

export type DataSourceFilter = {
  readonly name: string;
  readonly type?: string;
};

export const DataSourceFilter = Schema.Struct({
  name: Schema.String,
  type: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "DataSourceFilter" });

export type ListAggregateLogGroupSummariesGroupBy =
  | "DATA_SOURCE_NAME_TYPE_AND_FORMAT"
  | "DATA_SOURCE_NAME_AND_TYPE";

export const ListAggregateLogGroupSummariesGroupBy = Schema.Literals([
  "DATA_SOURCE_NAME_TYPE_AND_FORMAT",
  "DATA_SOURCE_NAME_AND_TYPE",
]).annotate({ identifier: "ListAggregateLogGroupSummariesGroupBy" });

export type GroupingIdentifier = {
  readonly key?: string;
  readonly value?: string;
};

export const GroupingIdentifier = Schema.Struct({
  key: Schema.optionalKey(Schema.String),
  value: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "GroupingIdentifier" });

export type AggregateLogGroupSummary = {
  readonly logGroupCount?: number;
  readonly groupingIdentifiers?: globalThis.ReadonlyArray<GroupingIdentifier>;
};

export const AggregateLogGroupSummary = Schema.Struct({
  logGroupCount: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  groupingIdentifiers: Schema.optionalKey(Schema.Array(GroupingIdentifier)),
}).annotate({ identifier: "AggregateLogGroupSummary" });

export type SuppressionState = "SUPPRESSED" | "UNSUPPRESSED";

export const SuppressionState = Schema.Literals([
  "SUPPRESSED",
  "UNSUPPRESSED",
]).annotate({ identifier: "SuppressionState" });

export type State = "Active" | "Suppressed" | "Baseline";

export const State = Schema.Literals([
  "Active",
  "Suppressed",
  "Baseline",
]).annotate({ identifier: "State" });

export type Histogram = { readonly [x: string]: number };

export const Histogram = Schema.Record(
  Schema.String,
  Schema.Number.annotate({ default: 0, format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Histogram",
  }),
);

export type LogEvent = {
  readonly timestamp?: number;
  readonly message?: string;
};

export const LogEvent = Schema.Struct({
  timestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
}).annotate({ identifier: "LogEvent" });

export type Enumerations = { readonly [x: string]: number };

export const Enumerations = Schema.Record(
  Schema.String,
  Schema.Number.annotate({ default: 0, format: "int64" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
).check(
  Schema.isPropertyNames(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ).annotate({
    expected: "an object with property names matching the schema",
    identifier: "Enumerations",
  }),
);

export type PatternToken = {
  readonly dynamicTokenPosition?: number;
  readonly isDynamic?: boolean;
  readonly tokenString?: string;
  readonly enumerations?: Enumerations;
  readonly inferredTokenName?: string;
};

export const PatternToken = Schema.Struct({
  dynamicTokenPosition: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  isDynamic: Schema.optionalKey(Schema.Boolean),
  tokenString: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  enumerations: Schema.optionalKey(Enumerations),
  inferredTokenName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
}).annotate({ identifier: "PatternToken" });

export type Anomaly = {
  readonly anomalyId: string;
  readonly patternId: string;
  readonly anomalyDetectorArn: string;
  readonly patternString: string;
  readonly patternRegex?: string;
  readonly priority?: string;
  readonly firstSeen: number;
  readonly lastSeen: number;
  readonly description: string;
  readonly active: boolean;
  readonly state: State;
  readonly histogram: Histogram;
  readonly logSamples: globalThis.ReadonlyArray<LogEvent>;
  readonly patternTokens: globalThis.ReadonlyArray<PatternToken>;
  readonly logGroupArnList: globalThis.ReadonlyArray<string>;
  readonly suppressed?: boolean;
  readonly suppressedDate?: number;
  readonly suppressedUntil?: number;
  readonly isPatternLevelSuppression?: boolean;
};

export const Anomaly = Schema.Struct({
  anomalyId: Schema.String.check(
    Schema.isMinCodePoints(36).annotate({
      expected: "a string with at least 36 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(36).annotate({
      expected: "a string with at most 36 code points",
    }),
  ),
  patternId: Schema.String.check(
    Schema.isMinCodePoints(32).annotate({
      expected: "a string with at least 32 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(32).annotate({
      expected: "a string with at most 32 code points",
    }),
  ),
  anomalyDetectorArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isPattern(new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u")).annotate({
      expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
    }),
  ),
  patternString: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  patternRegex: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  priority: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  firstSeen: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  lastSeen: Schema.Number.annotate({ default: 0, format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  description: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  active: Schema.Boolean,
  state: State,
  histogram: Histogram,
  logSamples: Schema.Array(LogEvent),
  patternTokens: Schema.Array(PatternToken),
  logGroupArnList: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
        }),
      ),
  ),
  suppressed: Schema.optionalKey(Schema.Boolean),
  suppressedDate: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  suppressedUntil: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  isPatternLevelSuppression: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: "Anomaly" });

export type IntegrationSummary = {
  readonly integrationName?: string;
  readonly integrationType?: IntegrationType;
  readonly integrationStatus?: IntegrationStatus;
};

export const IntegrationSummary = Schema.Struct({
  integrationName: Schema.optionalKey(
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
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  integrationType: Schema.optionalKey(IntegrationType),
  integrationStatus: Schema.optionalKey(IntegrationStatus),
}).annotate({ identifier: "IntegrationSummary" });

export type AnomalyDetector = {
  readonly anomalyDetectorArn?: string;
  readonly detectorName?: string;
  readonly logGroupArnList?: globalThis.ReadonlyArray<string>;
  readonly evaluationFrequency?: EvaluationFrequency;
  readonly filterPattern?: string;
  readonly anomalyDetectorStatus?: AnomalyDetectorStatus;
  readonly kmsKeyId?: string;
  readonly creationTimeStamp?: number;
  readonly lastModifiedTimeStamp?: number;
  readonly anomalyVisibilityTime?: number;
};

export const AnomalyDetector = Schema.Struct({
  anomalyDetectorArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
      }),
    ),
  ),
  detectorName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  logGroupArnList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
          }),
        ),
    ),
  ),
  evaluationFrequency: Schema.optionalKey(EvaluationFrequency),
  filterPattern: Schema.optionalKey(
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
  anomalyDetectorStatus: Schema.optionalKey(AnomalyDetectorStatus),
  kmsKeyId: Schema.optionalKey(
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
  creationTimeStamp: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  lastModifiedTimeStamp: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  anomalyVisibilityTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(90).annotate({
          expected: "a value less than or equal to 90",
        }),
      ),
  ),
}).annotate({ identifier: "AnomalyDetector" });

export type TagFilter = {
  readonly key: string;
  readonly values?: globalThis.ReadonlyArray<string>;
};

export const TagFilter = Schema.Struct({
  key: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(128).annotate({
        expected: "a string with at most 128 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$", "u"),
      ).annotate({
        expected:
          "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$",
      }),
    ),
  values: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(0).annotate({
          expected: "a string with at least 0 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(259).annotate({
            expected: "a string with at most 259 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp(
              "^!?\\*?([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)\\*?$",
              "u",
            ),
          ).annotate({
            expected:
              "a string matching the RegExp ^!?\\*?([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)\\*?$",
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
}).annotate({ identifier: "TagFilter" });

export type LogGroupSummary = {
  readonly logGroupName?: string;
  readonly logGroupArn?: string;
  readonly logGroupClass?: LogGroupClass;
};

export const LogGroupSummary = Schema.Struct({
  logGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  logGroupArn: Schema.optionalKey(Schema.String),
  logGroupClass: Schema.optionalKey(LogGroupClass),
}).annotate({ identifier: "LogGroupSummary" });

export type ScheduledQuerySummary = {
  readonly scheduledQueryArn?: string;
  readonly name?: string;
  readonly state?: ScheduledQueryState;
  readonly scheduleType?: ScheduleType;
  readonly lastTriggeredTime?: number;
  readonly lastExecutionStatus?: ExecutionStatus;
  readonly scheduleExpression?: string;
  readonly timezone?: string;
  readonly destinationConfiguration?: DestinationConfiguration;
  readonly creationTime?: number;
  readonly lastUpdatedTime?: number;
};

export const ScheduledQuerySummary = Schema.Struct({
  scheduledQueryArn: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(300).annotate({
        expected: "a string with at most 300 code points",
      }),
    ),
  ),
  state: Schema.optionalKey(ScheduledQueryState),
  scheduleType: Schema.optionalKey(ScheduleType),
  lastTriggeredTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  lastExecutionStatus: Schema.optionalKey(ExecutionStatus),
  scheduleExpression: Schema.optionalKey(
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
  timezone: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  destinationConfiguration: Schema.optionalKey(DestinationConfiguration),
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  lastUpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "ScheduledQuerySummary" });

export type S3TableIntegrationSourceStatus =
  | "ACTIVE"
  | "UNHEALTHY"
  | "FAILED"
  | "DATA_SOURCE_DELETE_IN_PROGRESS";

export const S3TableIntegrationSourceStatus = Schema.Literals([
  "ACTIVE",
  "UNHEALTHY",
  "FAILED",
  "DATA_SOURCE_DELETE_IN_PROGRESS",
]).annotate({ identifier: "S3TableIntegrationSourceStatus" });

export type S3TableIntegrationSource = {
  readonly identifier?: string;
  readonly dataSource?: DataSource;
  readonly status?: S3TableIntegrationSourceStatus;
  readonly statusReason?: string;
  readonly createdTimeStamp?: number;
  readonly parentSourceIdentifier?: string;
};

export const S3TableIntegrationSource = Schema.Struct({
  identifier: Schema.optionalKey(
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
  dataSource: Schema.optionalKey(DataSource),
  status: Schema.optionalKey(S3TableIntegrationSourceStatus),
  statusReason: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  createdTimeStamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  parentSourceIdentifier: Schema.optionalKey(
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
}).annotate({ identifier: "S3TableIntegrationSource" });

export type SyslogSourceType = "VPCE";

export const SyslogSourceType = Schema.Literal("VPCE").annotate({
  identifier: "SyslogSourceType",
});

export type SyslogConfiguration = {
  readonly logGroupArn?: string;
  readonly sourceType?: SyslogSourceType;
  readonly vpcEndpointId?: string;
  readonly createdAt?: number;
};

export const SyslogConfiguration = Schema.Struct({
  logGroupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
        }),
      ),
  ),
  sourceType: Schema.optionalKey(SyslogSourceType),
  vpcEndpointId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^vpce-[0-9a-f]{1,64}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^vpce-[0-9a-f]{1,64}$",
      }),
    ),
  ),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "SyslogConfiguration" });

export type OpenSearchResourceConfig = {
  readonly kmsKeyArn?: string;
  readonly dataSourceRoleArn: string;
  readonly dashboardViewerPrincipals: globalThis.ReadonlyArray<string>;
  readonly applicationArn?: string;
  readonly retentionDays: number;
};

export const OpenSearchResourceConfig = Schema.Struct({
  kmsKeyArn: Schema.optionalKey(Schema.String),
  dataSourceRoleArn: Schema.String,
  dashboardViewerPrincipals: Schema.Array(Schema.String),
  applicationArn: Schema.optionalKey(Schema.String),
  retentionDays: Schema.Number.annotate({ format: "int32" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    )
    .check(
      Schema.isLessThanOrEqualTo(30).annotate({
        expected: "a value less than or equal to 30",
      }),
    ),
}).annotate({ identifier: "OpenSearchResourceConfig" });

export type ResourceConfig = {
  readonly openSearchResourceConfig: OpenSearchResourceConfig;
};

export const ResourceConfig = Schema.Union(
  [
    Schema.Struct({
      openSearchResourceConfig: OpenSearchResourceConfig,
    }).annotate({ title: "openSearchResourceConfig" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "ResourceConfig" });

export type InputLogEvent = {
  readonly timestamp: number;
  readonly message: string;
};

export const InputLogEvent = Schema.Struct({
  timestamp: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  message: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
}).annotate({ identifier: "InputLogEvent" });

export type EntityKeyAttributes = { readonly [x: string]: string };

export const EntityKeyAttributes = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  ),
)
  .check(
    Schema.isMinProperties(2).annotate({
      expected: "a value with at least 2 entries",
    }),
  )
  .check(
    Schema.isMaxProperties(4).annotate({
      expected: "a value with at most 4 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(32).annotate({
          expected: "a string with at most 32 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "EntityKeyAttributes",
    }),
  );

export type EntityAttributes = { readonly [x: string]: string };

export const EntityAttributes = Schema.Record(
  Schema.String,
  Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  ),
)
  .check(
    Schema.isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
  )
  .check(
    Schema.isMaxProperties(10).annotate({
      expected: "a value with at most 10 entries",
    }),
  )
  .check(
    Schema.isPropertyNames(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(256).annotate({
          expected: "a string with at most 256 code points",
        }),
      ),
    ).annotate({
      expected: "an object with property names matching the schema",
      identifier: "EntityAttributes",
    }),
  );

export type Entity = {
  readonly keyAttributes?: EntityKeyAttributes;
  readonly attributes?: EntityAttributes;
};

export const Entity = Schema.Struct({
  keyAttributes: Schema.optionalKey(EntityKeyAttributes),
  attributes: Schema.optionalKey(EntityAttributes),
}).annotate({ identifier: "Entity" });

export type RejectedLogEventsInfo = {
  readonly tooNewLogEventStartIndex?: number;
  readonly tooOldLogEventEndIndex?: number;
  readonly expiredLogEventEndIndex?: number;
};

export const RejectedLogEventsInfo = Schema.Struct({
  tooNewLogEventStartIndex: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  tooOldLogEventEndIndex: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  expiredLogEventEndIndex: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "RejectedLogEventsInfo" });

export type EntityRejectionErrorType =
  | "InvalidEntity"
  | "InvalidTypeValue"
  | "InvalidKeyAttributes"
  | "InvalidAttributes"
  | "EntitySizeTooLarge"
  | "UnsupportedLogGroupType"
  | "MissingRequiredFields";

export const EntityRejectionErrorType = Schema.Literals([
  "InvalidEntity",
  "InvalidTypeValue",
  "InvalidKeyAttributes",
  "InvalidAttributes",
  "EntitySizeTooLarge",
  "UnsupportedLogGroupType",
  "MissingRequiredFields",
]).annotate({ identifier: "EntityRejectionErrorType" });

export type RejectedEntityInfo = {
  readonly errorType: EntityRejectionErrorType;
};

export const RejectedEntityInfo = Schema.Struct({
  errorType: EntityRejectionErrorType,
}).annotate({ identifier: "RejectedEntityInfo" });

export type LiveTailSessionStart = {
  readonly requestId?: string;
  readonly sessionId?: string;
  readonly logGroupIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly logStreamNames?: globalThis.ReadonlyArray<string>;
  readonly logStreamNamePrefixes?: globalThis.ReadonlyArray<string>;
  readonly logEventFilterPattern?: string;
};

export const LiveTailSessionStart = Schema.Struct({
  requestId: Schema.optionalKey(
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
  sessionId: Schema.optionalKey(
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
  logGroupIdentifiers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  logStreamNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
            expected: "a string matching the RegExp ^[^:*]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  logStreamNamePrefixes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
            expected: "a string matching the RegExp ^[^:*]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  logEventFilterPattern: Schema.optionalKey(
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
}).annotate({ identifier: "LiveTailSessionStart" });

export type LiveTailSessionMetadata = { readonly sampled?: boolean };

export const LiveTailSessionMetadata = Schema.Struct({
  sampled: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
}).annotate({ identifier: "LiveTailSessionMetadata" });

export type LiveTailSessionLogEvent = {
  readonly logStreamName?: string;
  readonly logGroupIdentifier?: string;
  readonly message?: string;
  readonly timestamp?: number;
  readonly ingestionTime?: number;
};

export const LiveTailSessionLogEvent = Schema.Struct({
  logStreamName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[^:*]*$",
        }),
      ),
  ),
  logGroupIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
        }),
      ),
  ),
  message: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  timestamp: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  ingestionTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
}).annotate({ identifier: "LiveTailSessionLogEvent" });

export type LiveTailSessionUpdate = {
  readonly sessionMetadata?: LiveTailSessionMetadata;
  readonly sessionResults?: globalThis.ReadonlyArray<LiveTailSessionLogEvent>;
};

export const LiveTailSessionUpdate = Schema.Struct({
  sessionMetadata: Schema.optionalKey(LiveTailSessionMetadata),
  sessionResults: Schema.optionalKey(Schema.Array(LiveTailSessionLogEvent)),
}).annotate({ identifier: "LiveTailSessionUpdate" });

export type SessionTimeoutException = { readonly message?: string };

export const SessionTimeoutException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SessionTimeoutException" });

export type SessionStreamingException = { readonly message?: string };

export const SessionStreamingException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "SessionStreamingException" });

export type StartLiveTailResponseStream =
  | { readonly sessionStart: LiveTailSessionStart }
  | { readonly sessionUpdate: LiveTailSessionUpdate }
  | { readonly SessionTimeoutException: SessionTimeoutException }
  | { readonly SessionStreamingException: SessionStreamingException };

export const StartLiveTailResponseStream = Schema.Union(
  [
    Schema.Struct({ sessionStart: LiveTailSessionStart }).annotate({
      title: "sessionStart",
    }),
    Schema.Struct({ sessionUpdate: LiveTailSessionUpdate }).annotate({
      title: "sessionUpdate",
    }),
    Schema.Struct({
      SessionTimeoutException: SessionTimeoutException,
    }).annotate({ title: "SessionTimeoutException" }),
    Schema.Struct({
      SessionStreamingException: SessionStreamingException,
    }).annotate({ title: "SessionStreamingException" }),
  ],
  { mode: "oneOf" },
).annotate({ identifier: "StartLiveTailResponseStream" });

export type QueryCompileErrorLocation = {
  readonly startCharOffset?: number;
  readonly endCharOffset?: number;
};

export const QueryCompileErrorLocation = Schema.Struct({
  startCharOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  endCharOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
}).annotate({ identifier: "QueryCompileErrorLocation" });

export type QueryCompileError = {
  readonly location?: QueryCompileErrorLocation;
  readonly message?: string;
};

export const QueryCompileError = Schema.Struct({
  location: Schema.optionalKey(QueryCompileErrorLocation),
  message: Schema.optionalKey(Schema.String),
}).annotate({ identifier: "QueryCompileError" });

export type ExtractedValues = { readonly [x: string]: string };

export const ExtractedValues = Schema.Record(
  Schema.String,
  Schema.String,
).check(
  Schema.isPropertyNames(Schema.String).annotate({
    expected: "an object with property names matching the schema",
    identifier: "ExtractedValues",
  }),
);

export type MetricFilterMatchRecord = {
  readonly eventNumber?: number;
  readonly eventMessage?: string;
  readonly extractedValues?: ExtractedValues;
};

export const MetricFilterMatchRecord = Schema.Struct({
  eventNumber: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  eventMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  extractedValues: Schema.optionalKey(ExtractedValues),
}).annotate({ identifier: "MetricFilterMatchRecord" });

export type TransformedLogRecord = {
  readonly eventNumber?: number;
  readonly eventMessage?: string;
  readonly transformedEventMessage?: string;
};

export const TransformedLogRecord = Schema.Struct({
  eventNumber: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  eventMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  transformedEventMessage: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
}).annotate({ identifier: "TransformedLogRecord" });

export type SuppressionType = "LIMITED" | "INFINITE";

export const SuppressionType = Schema.Literals([
  "LIMITED",
  "INFINITE",
]).annotate({ identifier: "SuppressionType" });

export type SuppressionUnit = "SECONDS" | "MINUTES" | "HOURS";

export const SuppressionUnit = Schema.Literals([
  "SECONDS",
  "MINUTES",
  "HOURS",
]).annotate({ identifier: "SuppressionUnit" });

export type SuppressionPeriod = {
  readonly value?: number;
  readonly suppressionUnit?: SuppressionUnit;
};

export const SuppressionPeriod = Schema.Struct({
  value: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  suppressionUnit: Schema.optionalKey(SuppressionUnit),
}).annotate({ identifier: "SuppressionPeriod" });

export type AssociateKmsKeyRequest = {
  readonly logGroupName?: string;
  readonly kmsKeyId: string;
  readonly resourceIdentifier?: string;
};

export const AssociateKmsKeyRequest = Schema.Struct({
  logGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  kmsKeyId: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  resourceIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=/:,.@\\-\\*]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=/:,.@\\-\\*]*$",
        }),
      ),
  ),
});

export type InvalidParameterException = { readonly message?: string };

export const InvalidParameterException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type OperationAbortedException = { readonly message?: string };

export const OperationAbortedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ResourceNotFoundException = { readonly message?: string };

export const ResourceNotFoundException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ServiceUnavailableException = { readonly message?: string };

export const ServiceUnavailableException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type AssociateSourceToS3TableIntegrationRequest = {
  readonly integrationArn: string;
  readonly dataSource: DataSource;
};

export const AssociateSourceToS3TableIntegrationRequest = Schema.Struct({
  integrationArn: Schema.String,
  dataSource: DataSource,
});

export type AssociateSourceToS3TableIntegrationResponse = {
  readonly identifier?: string;
};

export const AssociateSourceToS3TableIntegrationResponse = Schema.Struct({
  identifier: Schema.optionalKey(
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
});

export type AccessDeniedException = { readonly message?: string };

export const AccessDeniedException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ThrottlingException = { readonly message?: string };

export const ThrottlingException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ValidationException = { readonly message?: string };

export const ValidationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type InternalServerException = { readonly message?: string };

export const InternalServerException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CancelExportTaskRequest = { readonly taskId: string };

export const CancelExportTaskRequest = Schema.Struct({
  taskId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  ),
});

export type InvalidOperationException = { readonly message?: string };

export const InvalidOperationException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CancelImportTaskRequest = { readonly importId: string };

export const CancelImportTaskRequest = Schema.Struct({
  importId: Schema.String.check(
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
        new globalThis.RegExp("^[\\-a-zA-Z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\-a-zA-Z0-9]+$",
      }),
    ),
});

export type CancelImportTaskResponse = {
  readonly importId?: string;
  readonly importStatistics?: ImportStatistics;
  readonly importStatus?: ImportStatus;
  readonly creationTime?: number;
  readonly lastUpdatedTime?: number;
};

export const CancelImportTaskResponse = Schema.Struct({
  importId: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\-a-zA-Z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\-a-zA-Z0-9]+$",
        }),
      ),
  ),
  importStatistics: Schema.optionalKey(ImportStatistics),
  importStatus: Schema.optionalKey(ImportStatus),
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  lastUpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
});

export type CreateDeliveryRequest = {
  readonly deliverySourceName: string;
  readonly deliveryDestinationArn: string;
  readonly recordFields?: globalThis.ReadonlyArray<string>;
  readonly fieldDelimiter?: string;
  readonly s3DeliveryConfiguration?: S3DeliveryConfiguration;
  readonly tags?: Tags;
};

export const CreateDeliveryRequest = Schema.Struct({
  deliverySourceName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(60).annotate({
        expected: "a string with at most 60 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w-]*$",
      }),
    ),
  deliveryDestinationArn: Schema.String,
  recordFields: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(128).annotate({
          expected: "a value with a length of at most 128",
        }),
      ),
  ),
  fieldDelimiter: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(5).annotate({
        expected: "a string with at most 5 code points",
      }),
    ),
  ),
  s3DeliveryConfiguration: Schema.optionalKey(S3DeliveryConfiguration),
  tags: Schema.optionalKey(Tags),
});

export type CreateDeliveryResponse = { readonly delivery?: Delivery };

export const CreateDeliveryResponse = Schema.Struct({
  delivery: Schema.optionalKey(Delivery),
});

export type ConflictException = { readonly message?: string };

export const ConflictException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ServiceQuotaExceededException = { readonly message?: string };

export const ServiceQuotaExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateExportTaskRequest = {
  readonly taskName?: string;
  readonly logGroupName: string;
  readonly logStreamNamePrefix?: string;
  readonly from: number;
  readonly to: number;
  readonly destination: string;
  readonly destinationPrefix?: string;
};

export const CreateExportTaskRequest = Schema.Struct({
  taskName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  logGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      }),
    ),
  logStreamNamePrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[^:*]*$",
        }),
      ),
  ),
  from: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  to: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  destination: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  ),
  destinationPrefix: Schema.optionalKey(Schema.String),
});

export type CreateExportTaskResponse = { readonly taskId?: string };

export const CreateExportTaskResponse = Schema.Struct({
  taskId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
});

export type LimitExceededException = { readonly message?: string };

export const LimitExceededException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type ResourceAlreadyExistsException = { readonly message?: string };

export const ResourceAlreadyExistsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type CreateImportTaskRequest = {
  readonly importSourceArn: string;
  readonly importRoleArn: string;
  readonly importFilter?: ImportFilter;
};

export const CreateImportTaskRequest = Schema.Struct({
  importSourceArn: Schema.String,
  importRoleArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  importFilter: Schema.optionalKey(ImportFilter),
});

export type CreateImportTaskResponse = {
  readonly importId?: string;
  readonly importDestinationArn?: string;
  readonly creationTime?: number;
};

export const CreateImportTaskResponse = Schema.Struct({
  importId: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\-a-zA-Z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\-a-zA-Z0-9]+$",
        }),
      ),
  ),
  importDestinationArn: Schema.optionalKey(Schema.String),
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
});

export type CreateLogAnomalyDetectorRequest = {
  readonly logGroupArnList: globalThis.ReadonlyArray<string>;
  readonly detectorName?: string;
  readonly evaluationFrequency?: EvaluationFrequency;
  readonly filterPattern?: string;
  readonly kmsKeyId?: string;
  readonly anomalyVisibilityTime?: number;
  readonly tags?: Tags;
};

export const CreateLogAnomalyDetectorRequest = Schema.Struct({
  logGroupArnList: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
        }),
      ),
  ),
  detectorName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  evaluationFrequency: Schema.optionalKey(EvaluationFrequency),
  filterPattern: Schema.optionalKey(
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
  kmsKeyId: Schema.optionalKey(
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
        Schema.isPattern(
          new globalThis.RegExp(
            "^arn:aws[a-z\\-]*:kms:[-a-z0-9]*:[0-9]*:key\\/[-a-z0-9]*$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^arn:aws[a-z\\-]*:kms:[-a-z0-9]*:[0-9]*:key\\/[-a-z0-9]*$",
        }),
      ),
  ),
  anomalyVisibilityTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(90).annotate({
          expected: "a value less than or equal to 90",
        }),
      ),
  ),
  tags: Schema.optionalKey(Tags),
});

export type CreateLogAnomalyDetectorResponse = {
  readonly anomalyDetectorArn?: string;
};

export const CreateLogAnomalyDetectorResponse = Schema.Struct({
  anomalyDetectorArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
      }),
    ),
  ),
});

export type CreateLogGroupRequest = {
  readonly logGroupName: string;
  readonly kmsKeyId?: string;
  readonly tags?: Tags;
  readonly logGroupClass?: LogGroupClass;
  readonly deletionProtectionEnabled?: boolean;
};

export const CreateLogGroupRequest = Schema.Struct({
  logGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      }),
    ),
  kmsKeyId: Schema.optionalKey(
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
  tags: Schema.optionalKey(Tags),
  logGroupClass: Schema.optionalKey(LogGroupClass),
  deletionProtectionEnabled: Schema.optionalKey(Schema.Boolean),
});

export type CreateLogStreamRequest = {
  readonly logGroupName: string;
  readonly logStreamName: string;
};

export const CreateLogStreamRequest = Schema.Struct({
  logGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      }),
    ),
  logStreamName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[^:*]*$",
      }),
    ),
});

export type CreateLookupTableRequest = {
  readonly lookupTableName: string;
  readonly description?: string;
  readonly tableBody?: string;
  readonly queryId?: string;
  readonly kmsKeyId?: string;
  readonly tags?: Tags;
};

export const CreateLookupTableRequest = Schema.Struct({
  lookupTableName: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[a-zA-Z0-9_]+$",
      }),
    ),
  description: Schema.optionalKey(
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
  tableBody: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(10485760).annotate({
        expected: "a string with at most 10485760 code points",
      }),
    ),
  ),
  queryId: Schema.optionalKey(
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
  kmsKeyId: Schema.optionalKey(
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
  tags: Schema.optionalKey(Tags),
});

export type CreateLookupTableResponse = {
  readonly lookupTableArn?: string;
  readonly createdAt?: number;
};

export const CreateLookupTableResponse = Schema.Struct({
  lookupTableArn: Schema.optionalKey(Schema.String),
  createdAt: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
});

export type CreateScheduledQueryRequest = {
  readonly name: string;
  readonly description?: string;
  readonly queryLanguage: QueryLanguage;
  readonly queryString: string;
  readonly logGroupIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly scheduleExpression: string;
  readonly timezone?: string;
  readonly startTimeOffset?: number;
  readonly endTimeOffset?: number;
  readonly destinationConfiguration?: DestinationConfiguration;
  readonly scheduleStartTime?: number;
  readonly scheduleEndTime?: number;
  readonly executionRoleArn: string;
  readonly state?: ScheduledQueryState;
  readonly tags?: Tags;
};

export const CreateScheduledQueryRequest = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(300).annotate({
      expected: "a string with at most 300 code points",
    }),
  ),
  description: Schema.optionalKey(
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
  queryLanguage: QueryLanguage,
  queryString: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(10000).annotate({
      expected: "a string with at most 10000 code points",
    }),
  ),
  logGroupIdentifiers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  scheduleExpression: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  startTimeOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  endTimeOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  destinationConfiguration: Schema.optionalKey(DestinationConfiguration),
  scheduleStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  scheduleEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  executionRoleArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  state: Schema.optionalKey(ScheduledQueryState),
  tags: Schema.optionalKey(Tags),
});

export type CreateScheduledQueryResponse = {
  readonly scheduledQueryArn?: string;
  readonly state?: ScheduledQueryState;
};

export const CreateScheduledQueryResponse = Schema.Struct({
  scheduledQueryArn: Schema.optionalKey(Schema.String),
  state: Schema.optionalKey(ScheduledQueryState),
});

export type DeleteAccountPolicyRequest = {
  readonly policyName: string;
  readonly policyType: PolicyType;
  readonly dryRun?: boolean;
};

export const DeleteAccountPolicyRequest = Schema.Struct({
  policyName: Schema.String,
  policyType: PolicyType,
  dryRun: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type DeleteAccountPolicyResponse = {
  readonly dryRunResult?: DryRunResult;
};

export const DeleteAccountPolicyResponse = Schema.Struct({
  dryRunResult: Schema.optionalKey(DryRunResult),
});

export type DeleteDataProtectionPolicyRequest = {
  readonly logGroupIdentifier: string;
};

export const DeleteDataProtectionPolicyRequest = Schema.Struct({
  logGroupIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
      }),
    ),
});

export type DeleteDeliveryRequest = { readonly id: string };

export const DeleteDeliveryRequest = Schema.Struct({
  id: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9A-Za-z]+$",
      }),
    ),
});

export type DeleteDeliveryDestinationRequest = { readonly name: string };

export const DeleteDeliveryDestinationRequest = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(60).annotate({
        expected: "a string with at most 60 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w-]*$",
      }),
    ),
});

export type DeleteDeliveryDestinationPolicyRequest = {
  readonly deliveryDestinationName: string;
};

export const DeleteDeliveryDestinationPolicyRequest = Schema.Struct({
  deliveryDestinationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(60).annotate({
        expected: "a string with at most 60 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w-]*$",
      }),
    ),
});

export type DeleteDeliverySourceRequest = { readonly name: string };

export const DeleteDeliverySourceRequest = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(60).annotate({
        expected: "a string with at most 60 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w-]*$",
      }),
    ),
});

export type DeleteDestinationRequest = { readonly destinationName: string };

export const DeleteDestinationRequest = Schema.Struct({
  destinationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[^:*]*$",
      }),
    ),
});

export type DeleteIndexPolicyRequest = { readonly logGroupIdentifier: string };

export const DeleteIndexPolicyRequest = Schema.Struct({
  logGroupIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
      }),
    ),
});

export type DeleteIntegrationRequest = {
  readonly integrationName: string;
  readonly force?: boolean;
};

export const DeleteIntegrationRequest = Schema.Struct({
  integrationName: Schema.String.check(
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
        new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      }),
    ),
  force: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type DeleteLogAnomalyDetectorRequest = {
  readonly anomalyDetectorArn: string;
};

export const DeleteLogAnomalyDetectorRequest = Schema.Struct({
  anomalyDetectorArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isPattern(new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u")).annotate({
      expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
    }),
  ),
});

export type DeleteLogGroupRequest = { readonly logGroupName: string };

export const DeleteLogGroupRequest = Schema.Struct({
  logGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      }),
    ),
});

export type DeleteLogStreamRequest = {
  readonly logGroupName: string;
  readonly logStreamName: string;
};

export const DeleteLogStreamRequest = Schema.Struct({
  logGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      }),
    ),
  logStreamName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[^:*]*$",
      }),
    ),
});

export type DeleteLookupTableRequest = { readonly lookupTableArn: string };

export const DeleteLookupTableRequest = Schema.Struct({
  lookupTableArn: Schema.String,
});

export type DeleteMetricFilterRequest = {
  readonly logGroupName: string;
  readonly filterName: string;
};

export const DeleteMetricFilterRequest = Schema.Struct({
  logGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      }),
    ),
  filterName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[^:*]*$",
      }),
    ),
});

export type DeleteQueryDefinitionRequest = {
  readonly queryDefinitionId: string;
};

export const DeleteQueryDefinitionRequest = Schema.Struct({
  queryDefinitionId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
});

export type DeleteQueryDefinitionResponse = { readonly success?: boolean };

export const DeleteQueryDefinitionResponse = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type DeleteResourcePolicyRequest = {
  readonly policyName?: string;
  readonly resourceArn?: string;
  readonly expectedRevisionId?: string;
};

export const DeleteResourcePolicyRequest = Schema.Struct({
  policyName: Schema.optionalKey(Schema.String),
  resourceArn: Schema.optionalKey(Schema.String),
  expectedRevisionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DeleteRetentionPolicyRequest = { readonly logGroupName: string };

export const DeleteRetentionPolicyRequest = Schema.Struct({
  logGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      }),
    ),
});

export type DeleteScheduledQueryRequest = { readonly identifier: string };

export const DeleteScheduledQueryRequest = Schema.Struct({
  identifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(300).annotate({
      expected: "a string with at most 300 code points",
    }),
  ),
});

export type DeleteSubscriptionFilterRequest = {
  readonly logGroupName: string;
  readonly filterName: string;
};

export const DeleteSubscriptionFilterRequest = Schema.Struct({
  logGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      }),
    ),
  filterName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[^:*]*$",
      }),
    ),
});

export type DeleteSyslogConfigurationRequest = {
  readonly logGroupIdentifier: string;
  readonly vpcEndpointId?: string;
};

export const DeleteSyslogConfigurationRequest = Schema.Struct({
  logGroupIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
      }),
    ),
  vpcEndpointId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^vpce-[0-9a-f]{1,64}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^vpce-[0-9a-f]{1,64}$",
      }),
    ),
  ),
});

export type DeleteTransformerRequest = { readonly logGroupIdentifier: string };

export const DeleteTransformerRequest = Schema.Struct({
  logGroupIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
      }),
    ),
});

export type DescribeAccountPoliciesRequest = {
  readonly policyType: PolicyType;
  readonly policyName?: string;
  readonly accountIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const DescribeAccountPoliciesRequest = Schema.Struct({
  policyType: PolicyType,
  policyName: Schema.optionalKey(Schema.String),
  accountIdentifiers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(12).annotate({
            expected: "a string with at most 12 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
            expected: "a string matching the RegExp ^\\d{12}$",
          }),
        ),
    )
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
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeAccountPoliciesResponse = {
  readonly accountPolicies?: globalThis.ReadonlyArray<AccountPolicy>;
  readonly nextToken?: string;
};

export const DescribeAccountPoliciesResponse = Schema.Struct({
  accountPolicies: Schema.optionalKey(Schema.Array(AccountPolicy)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeConfigurationTemplatesRequest = {
  readonly service?: string;
  readonly logTypes?: globalThis.ReadonlyArray<string>;
  readonly resourceTypes?: globalThis.ReadonlyArray<string>;
  readonly deliveryDestinationTypes?: globalThis.ReadonlyArray<DeliveryDestinationType>;
  readonly nextToken?: string;
  readonly limit?: number;
};

export const DescribeConfigurationTemplatesRequest = Schema.Struct({
  service: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[\\w_-]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[\\w_-]*$",
        }),
      ),
  ),
  logTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w]*$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  resourceTypes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(255).annotate({
            expected: "a string with at most 255 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w_-]*$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w_-]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(10).annotate({
          expected: "a value with a length of at most 10",
        }),
      ),
  ),
  deliveryDestinationTypes: Schema.optionalKey(
    Schema.Array(DeliveryDestinationType)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(4).annotate({
          expected: "a value with a length of at most 4",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type DescribeConfigurationTemplatesResponse = {
  readonly configurationTemplates?: globalThis.ReadonlyArray<ConfigurationTemplate>;
  readonly nextToken?: string;
};

export const DescribeConfigurationTemplatesResponse = Schema.Struct({
  configurationTemplates: Schema.optionalKey(
    Schema.Array(ConfigurationTemplate),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeDeliveriesRequest = {
  readonly nextToken?: string;
  readonly limit?: number;
  readonly deliverySourceNames?: globalThis.ReadonlyArray<string>;
};

export const DescribeDeliveriesRequest = Schema.Struct({
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  deliverySourceNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(60).annotate({
            expected: "a string with at most 60 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w-]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
});

export type DescribeDeliveriesResponse = {
  readonly deliveries?: globalThis.ReadonlyArray<Delivery>;
  readonly nextToken?: string;
};

export const DescribeDeliveriesResponse = Schema.Struct({
  deliveries: Schema.optionalKey(Schema.Array(Delivery)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeDeliveryDestinationsRequest = {
  readonly nextToken?: string;
  readonly limit?: number;
  readonly names?: globalThis.ReadonlyArray<string>;
};

export const DescribeDeliveryDestinationsRequest = Schema.Struct({
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  names: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(60).annotate({
            expected: "a string with at most 60 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")).annotate({
            expected: "a string matching the RegExp ^[\\w-]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
});

export type DescribeDeliveryDestinationsResponse = {
  readonly deliveryDestinations?: globalThis.ReadonlyArray<DeliveryDestination>;
  readonly nextToken?: string;
};

export const DescribeDeliveryDestinationsResponse = Schema.Struct({
  deliveryDestinations: Schema.optionalKey(Schema.Array(DeliveryDestination)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeDeliverySourcesRequest = {
  readonly nextToken?: string;
  readonly limit?: number;
  readonly resourceArns?: globalThis.ReadonlyArray<string>;
};

export const DescribeDeliverySourcesRequest = Schema.Struct({
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  resourceArns: Schema.optionalKey(
    Schema.Array(Schema.String)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
});

export type DescribeDeliverySourcesResponse = {
  readonly deliverySources?: globalThis.ReadonlyArray<DeliverySource>;
  readonly nextToken?: string;
};

export const DescribeDeliverySourcesResponse = Schema.Struct({
  deliverySources: Schema.optionalKey(Schema.Array(DeliverySource)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeDestinationsRequest = {
  readonly DestinationNamePrefix?: string;
  readonly nextToken?: string;
  readonly limit?: number;
};

export const DescribeDestinationsRequest = Schema.Struct({
  DestinationNamePrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[^:*]*$",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type DescribeDestinationsResponse = {
  readonly destinations?: globalThis.ReadonlyArray<Destination>;
  readonly nextToken?: string;
};

export const DescribeDestinationsResponse = Schema.Struct({
  destinations: Schema.optionalKey(Schema.Array(Destination)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeExportTasksRequest = {
  readonly taskId?: string;
  readonly statusCode?: ExportTaskStatusCode;
  readonly nextToken?: string;
  readonly limit?: number;
};

export const DescribeExportTasksRequest = Schema.Struct({
  taskId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    ),
  ),
  statusCode: Schema.optionalKey(ExportTaskStatusCode),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type DescribeExportTasksResponse = {
  readonly exportTasks?: globalThis.ReadonlyArray<ExportTask>;
  readonly nextToken?: string;
};

export const DescribeExportTasksResponse = Schema.Struct({
  exportTasks: Schema.optionalKey(Schema.Array(ExportTask)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeFieldIndexesRequest = {
  readonly logGroupIdentifiers: globalThis.ReadonlyArray<string>;
  readonly indexCategories?: globalThis.ReadonlyArray<IndexCategory>;
  readonly nextToken?: string;
};

export const DescribeFieldIndexesRequest = Schema.Struct({
  logGroupIdentifiers: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(100).annotate({
        expected: "a value with a length of at most 100",
      }),
    ),
  indexCategories: Schema.optionalKey(
    Schema.Array(IndexCategory)
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(4).annotate({
          expected: "a value with a length of at most 4",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeFieldIndexesResponse = {
  readonly fieldIndexes?: globalThis.ReadonlyArray<FieldIndex>;
  readonly nextToken?: string;
};

export const DescribeFieldIndexesResponse = Schema.Struct({
  fieldIndexes: Schema.optionalKey(Schema.Array(FieldIndex)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeImportTaskBatchesRequest = {
  readonly importId: string;
  readonly batchImportStatus?: globalThis.ReadonlyArray<ImportStatus>;
  readonly limit?: number;
  readonly nextToken?: string;
};

export const DescribeImportTaskBatchesRequest = Schema.Struct({
  importId: Schema.String.check(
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
        new globalThis.RegExp("^[\\-a-zA-Z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\-a-zA-Z0-9]+$",
      }),
    ),
  batchImportStatus: Schema.optionalKey(Schema.Array(ImportStatus)),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeImportTaskBatchesResponse = {
  readonly importSourceArn?: string;
  readonly importId?: string;
  readonly importBatches?: globalThis.ReadonlyArray<ImportBatch>;
  readonly nextToken?: string;
};

export const DescribeImportTaskBatchesResponse = Schema.Struct({
  importSourceArn: Schema.optionalKey(Schema.String),
  importId: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\-a-zA-Z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\-a-zA-Z0-9]+$",
        }),
      ),
  ),
  importBatches: Schema.optionalKey(Schema.Array(ImportBatch)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeImportTasksRequest = {
  readonly importId?: string;
  readonly importStatus?: ImportStatus;
  readonly importSourceArn?: string;
  readonly limit?: number;
  readonly nextToken?: string;
};

export const DescribeImportTasksRequest = Schema.Struct({
  importId: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\-a-zA-Z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\-a-zA-Z0-9]+$",
        }),
      ),
  ),
  importStatus: Schema.optionalKey(ImportStatus),
  importSourceArn: Schema.optionalKey(Schema.String),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeImportTasksResponse = {
  readonly imports?: globalThis.ReadonlyArray<Import>;
  readonly nextToken?: string;
};

export const DescribeImportTasksResponse = Schema.Struct({
  imports: Schema.optionalKey(Schema.Array(Import)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeIndexPoliciesRequest = {
  readonly logGroupIdentifiers: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const DescribeIndexPoliciesRequest = Schema.Struct({
  logGroupIdentifiers: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeIndexPoliciesResponse = {
  readonly indexPolicies?: globalThis.ReadonlyArray<IndexPolicy>;
  readonly nextToken?: string;
};

export const DescribeIndexPoliciesResponse = Schema.Struct({
  indexPolicies: Schema.optionalKey(Schema.Array(IndexPolicy)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeLogGroupsRequest = {
  readonly accountIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly logGroupNamePrefix?: string;
  readonly logGroupNamePattern?: string;
  readonly nextToken?: string;
  readonly limit?: number;
  readonly includeLinkedAccounts?: boolean;
  readonly logGroupClass?: LogGroupClass;
  readonly logGroupIdentifiers?: globalThis.ReadonlyArray<string>;
};

export const DescribeLogGroupsRequest = Schema.Struct({
  accountIdentifiers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(12).annotate({
            expected: "a string with at most 12 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
            expected: "a string matching the RegExp ^\\d{12}$",
          }),
        ),
    )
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
  logGroupNamePrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  logGroupNamePattern: Schema.optionalKey(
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
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]*$",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  includeLinkedAccounts: Schema.optionalKey(Schema.Boolean),
  logGroupClass: Schema.optionalKey(LogGroupClass),
  logGroupIdentifiers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
});

export type DescribeLogGroupsResponse = {
  readonly logGroups?: globalThis.ReadonlyArray<LogGroup>;
  readonly nextToken?: string;
};

export const DescribeLogGroupsResponse = Schema.Struct({
  logGroups: Schema.optionalKey(Schema.Array(LogGroup)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeLogStreamsRequest = {
  readonly logGroupName?: string;
  readonly logGroupIdentifier?: string;
  readonly logStreamNamePrefix?: string;
  readonly orderBy?: OrderBy;
  readonly descending?: boolean;
  readonly nextToken?: string;
  readonly limit?: number;
};

export const DescribeLogStreamsRequest = Schema.Struct({
  logGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  logGroupIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
        }),
      ),
  ),
  logStreamNamePrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[^:*]*$",
        }),
      ),
  ),
  orderBy: Schema.optionalKey(OrderBy),
  descending: Schema.optionalKey(Schema.Boolean),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type DescribeLogStreamsResponse = {
  readonly logStreams?: globalThis.ReadonlyArray<LogStream>;
  readonly nextToken?: string;
};

export const DescribeLogStreamsResponse = Schema.Struct({
  logStreams: Schema.optionalKey(Schema.Array(LogStream)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeLookupTablesRequest = {
  readonly lookupTableNamePrefix?: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const DescribeLookupTablesRequest = Schema.Struct({
  lookupTableNamePrefix: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_]+$",
        }),
      ),
  ),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeLookupTablesResponse = {
  readonly lookupTables?: globalThis.ReadonlyArray<LookupTable>;
  readonly nextToken?: string;
};

export const DescribeLookupTablesResponse = Schema.Struct({
  lookupTables: Schema.optionalKey(Schema.Array(LookupTable)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeMetricFiltersRequest = {
  readonly logGroupName?: string;
  readonly filterNamePrefix?: string;
  readonly nextToken?: string;
  readonly limit?: number;
  readonly metricName?: string;
  readonly metricNamespace?: string;
};

export const DescribeMetricFiltersRequest = Schema.Struct({
  logGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  filterNamePrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[^:*]*$",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  metricName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[^:*$]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[^:*$]*$",
        }),
      ),
  ),
  metricNamespace: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(255).annotate({
          expected: "a string with at most 255 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[^:*$]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[^:*$]*$",
        }),
      ),
  ),
});

export type DescribeMetricFiltersResponse = {
  readonly metricFilters?: globalThis.ReadonlyArray<MetricFilter>;
  readonly nextToken?: string;
};

export const DescribeMetricFiltersResponse = Schema.Struct({
  metricFilters: Schema.optionalKey(Schema.Array(MetricFilter)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeQueriesRequest = {
  readonly logGroupName?: string;
  readonly status?: QueryStatus;
  readonly maxResults?: number;
  readonly nextToken?: string;
  readonly queryLanguage?: QueryLanguage;
};

export const DescribeQueriesRequest = Schema.Struct({
  logGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  status: Schema.optionalKey(QueryStatus),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  queryLanguage: Schema.optionalKey(QueryLanguage),
});

export type DescribeQueriesResponse = {
  readonly queries?: globalThis.ReadonlyArray<QueryInfo>;
  readonly nextToken?: string;
};

export const DescribeQueriesResponse = Schema.Struct({
  queries: Schema.optionalKey(Schema.Array(QueryInfo)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeQueryDefinitionsRequest = {
  readonly queryLanguage?: QueryLanguage;
  readonly queryDefinitionNamePrefix?: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const DescribeQueryDefinitionsRequest = Schema.Struct({
  queryLanguage: Schema.optionalKey(QueryLanguage),
  queryDefinitionNamePrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    ),
  ),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeQueryDefinitionsResponse = {
  readonly queryDefinitions?: globalThis.ReadonlyArray<QueryDefinition>;
  readonly nextToken?: string;
};

export const DescribeQueryDefinitionsResponse = Schema.Struct({
  queryDefinitions: Schema.optionalKey(Schema.Array(QueryDefinition)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeResourcePoliciesRequest = {
  readonly nextToken?: string;
  readonly limit?: number;
  readonly resourceArn?: string;
  readonly policyScope?: PolicyScope;
};

export const DescribeResourcePoliciesRequest = Schema.Struct({
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  resourceArn: Schema.optionalKey(Schema.String),
  policyScope: Schema.optionalKey(PolicyScope),
});

export type DescribeResourcePoliciesResponse = {
  readonly resourcePolicies?: globalThis.ReadonlyArray<ResourcePolicy>;
  readonly nextToken?: string;
};

export const DescribeResourcePoliciesResponse = Schema.Struct({
  resourcePolicies: Schema.optionalKey(Schema.Array(ResourcePolicy)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DescribeSubscriptionFiltersRequest = {
  readonly logGroupName: string;
  readonly filterNamePrefix?: string;
  readonly nextToken?: string;
  readonly limit?: number;
};

export const DescribeSubscriptionFiltersRequest = Schema.Struct({
  logGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      }),
    ),
  filterNamePrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[^:*]*$",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type DescribeSubscriptionFiltersResponse = {
  readonly subscriptionFilters?: globalThis.ReadonlyArray<SubscriptionFilter>;
  readonly nextToken?: string;
};

export const DescribeSubscriptionFiltersResponse = Schema.Struct({
  subscriptionFilters: Schema.optionalKey(Schema.Array(SubscriptionFilter)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type DisassociateKmsKeyRequest = {
  readonly logGroupName?: string;
  readonly resourceIdentifier?: string;
};

export const DisassociateKmsKeyRequest = Schema.Struct({
  logGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  resourceIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=/:,.@\\-\\*]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=/:,.@\\-\\*]*$",
        }),
      ),
  ),
});

export type DisassociateSourceFromS3TableIntegrationRequest = {
  readonly identifier: string;
};

export const DisassociateSourceFromS3TableIntegrationRequest = Schema.Struct({
  identifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(2048).annotate({
      expected: "a string with at most 2048 code points",
    }),
  ),
});

export type DisassociateSourceFromS3TableIntegrationResponse = {
  readonly identifier?: string;
};

export const DisassociateSourceFromS3TableIntegrationResponse = Schema.Struct({
  identifier: Schema.optionalKey(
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
});

export type FilterLogEventsRequest = {
  readonly logGroupName?: string;
  readonly logGroupIdentifier?: string;
  readonly logStreamNames?: globalThis.ReadonlyArray<string>;
  readonly logStreamNamePrefix?: string;
  readonly startTime?: number;
  readonly endTime?: number;
  readonly filterPattern?: string;
  readonly nextToken?: string;
  readonly limit?: number;
  readonly startFromHead?: boolean;
  readonly interleaved?: boolean;
  readonly unmask?: boolean;
};

export const FilterLogEventsRequest = Schema.Struct({
  logGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  logGroupIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
        }),
      ),
  ),
  logStreamNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
            expected: "a string matching the RegExp ^[^:*]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  logStreamNamePrefix: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
          expected: "a string matching the RegExp ^[^:*]*$",
        }),
      ),
  ),
  startTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  endTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  filterPattern: Schema.optionalKey(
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
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
  startFromHead: Schema.optionalKey(Schema.Boolean),
  interleaved: Schema.optionalKey(Schema.Boolean),
  unmask: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type FilterLogEventsResponse = {
  readonly events?: globalThis.ReadonlyArray<FilteredLogEvent>;
  readonly searchedLogStreams?: globalThis.ReadonlyArray<SearchedLogStream>;
  readonly nextToken?: string;
};

export const FilterLogEventsResponse = Schema.Struct({
  events: Schema.optionalKey(Schema.Array(FilteredLogEvent)),
  searchedLogStreams: Schema.optionalKey(Schema.Array(SearchedLogStream)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type GetDataProtectionPolicyRequest = {
  readonly logGroupIdentifier: string;
};

export const GetDataProtectionPolicyRequest = Schema.Struct({
  logGroupIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
      }),
    ),
});

export type GetDataProtectionPolicyResponse = {
  readonly logGroupIdentifier?: string;
  readonly policyDocument?: string;
  readonly lastUpdatedTime?: number;
};

export const GetDataProtectionPolicyResponse = Schema.Struct({
  logGroupIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
        }),
      ),
  ),
  policyDocument: Schema.optionalKey(Schema.String),
  lastUpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
});

export type GetDeliveryRequest = { readonly id: string };

export const GetDeliveryRequest = Schema.Struct({
  id: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9A-Za-z]+$",
      }),
    ),
});

export type GetDeliveryResponse = { readonly delivery?: Delivery };

export const GetDeliveryResponse = Schema.Struct({
  delivery: Schema.optionalKey(Delivery),
});

export type GetDeliveryDestinationRequest = { readonly name: string };

export const GetDeliveryDestinationRequest = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(60).annotate({
        expected: "a string with at most 60 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w-]*$",
      }),
    ),
});

export type GetDeliveryDestinationResponse = {
  readonly deliveryDestination?: DeliveryDestination;
};

export const GetDeliveryDestinationResponse = Schema.Struct({
  deliveryDestination: Schema.optionalKey(DeliveryDestination),
});

export type GetDeliveryDestinationPolicyRequest = {
  readonly deliveryDestinationName: string;
};

export const GetDeliveryDestinationPolicyRequest = Schema.Struct({
  deliveryDestinationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(60).annotate({
        expected: "a string with at most 60 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w-]*$",
      }),
    ),
});

export type GetDeliveryDestinationPolicyResponse = { readonly policy?: Policy };

export const GetDeliveryDestinationPolicyResponse = Schema.Struct({
  policy: Schema.optionalKey(Policy),
});

export type GetDeliverySourceRequest = { readonly name: string };

export const GetDeliverySourceRequest = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(60).annotate({
        expected: "a string with at most 60 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w-]*$",
      }),
    ),
});

export type GetDeliverySourceResponse = {
  readonly deliverySource?: DeliverySource;
};

export const GetDeliverySourceResponse = Schema.Struct({
  deliverySource: Schema.optionalKey(DeliverySource),
});

export type GetIntegrationRequest = { readonly integrationName: string };

export const GetIntegrationRequest = Schema.Struct({
  integrationName: Schema.String.check(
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
        new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      }),
    ),
});

export type GetIntegrationResponse = {
  readonly integrationName?: string;
  readonly integrationType?: IntegrationType;
  readonly integrationStatus?: IntegrationStatus;
  readonly integrationDetails?: IntegrationDetails;
};

export const GetIntegrationResponse = Schema.Struct({
  integrationName: Schema.optionalKey(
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
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  integrationType: Schema.optionalKey(IntegrationType),
  integrationStatus: Schema.optionalKey(IntegrationStatus),
  integrationDetails: Schema.optionalKey(IntegrationDetails),
});

export type GetLogAnomalyDetectorRequest = {
  readonly anomalyDetectorArn: string;
};

export const GetLogAnomalyDetectorRequest = Schema.Struct({
  anomalyDetectorArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isPattern(new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u")).annotate({
      expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
    }),
  ),
});

export type GetLogAnomalyDetectorResponse = {
  readonly detectorName?: string;
  readonly logGroupArnList?: globalThis.ReadonlyArray<string>;
  readonly evaluationFrequency?: EvaluationFrequency;
  readonly filterPattern?: string;
  readonly anomalyDetectorStatus?: AnomalyDetectorStatus;
  readonly kmsKeyId?: string;
  readonly creationTimeStamp?: number;
  readonly lastModifiedTimeStamp?: number;
  readonly anomalyVisibilityTime?: number;
};

export const GetLogAnomalyDetectorResponse = Schema.Struct({
  detectorName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  logGroupArnList: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
          }),
        ),
    ),
  ),
  evaluationFrequency: Schema.optionalKey(EvaluationFrequency),
  filterPattern: Schema.optionalKey(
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
  anomalyDetectorStatus: Schema.optionalKey(AnomalyDetectorStatus),
  kmsKeyId: Schema.optionalKey(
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
  creationTimeStamp: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  lastModifiedTimeStamp: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  anomalyVisibilityTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(90).annotate({
          expected: "a value less than or equal to 90",
        }),
      ),
  ),
});

export type GetLogEventsRequest = {
  readonly logGroupName?: string;
  readonly logGroupIdentifier?: string;
  readonly logStreamName: string;
  readonly startTime?: number;
  readonly endTime?: number;
  readonly nextToken?: string;
  readonly limit?: number;
  readonly startFromHead?: boolean;
  readonly unmask?: boolean;
};

export const GetLogEventsRequest = Schema.Struct({
  logGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  logGroupIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
        }),
      ),
  ),
  logStreamName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[^:*]*$",
      }),
    ),
  startTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  endTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
  startFromHead: Schema.optionalKey(Schema.Boolean),
  unmask: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type GetLogEventsResponse = {
  readonly events?: globalThis.ReadonlyArray<OutputLogEvent>;
  readonly nextForwardToken?: string;
  readonly nextBackwardToken?: string;
};

export const GetLogEventsResponse = Schema.Struct({
  events: Schema.optionalKey(Schema.Array(OutputLogEvent)),
  nextForwardToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  nextBackwardToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type GetLogFieldsRequest = {
  readonly dataSourceName: string;
  readonly dataSourceType: string;
};

export const GetLogFieldsRequest = Schema.Struct({
  dataSourceName: Schema.String,
  dataSourceType: Schema.String,
});

export type GetLogFieldsResponse = {
  readonly logFields?: globalThis.ReadonlyArray<LogFieldsListItem>;
};

export const GetLogFieldsResponse = Schema.Struct({
  logFields: Schema.optionalKey(Schema.Array(LogFieldsListItem)),
});

export type GetLogGroupFieldsRequest = {
  readonly logGroupName?: string;
  readonly time?: number;
  readonly logGroupIdentifier?: string;
};

export const GetLogGroupFieldsRequest = Schema.Struct({
  logGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  time: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  logGroupIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
        }),
      ),
  ),
});

export type GetLogGroupFieldsResponse = {
  readonly logGroupFields?: globalThis.ReadonlyArray<LogGroupField>;
};

export const GetLogGroupFieldsResponse = Schema.Struct({
  logGroupFields: Schema.optionalKey(Schema.Array(LogGroupField)),
});

export type GetLogObjectRequest = {
  readonly unmask?: boolean;
  readonly logObjectPointer: string;
};

export const GetLogObjectRequest = Schema.Struct({
  unmask: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
  logObjectPointer: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(512).annotate({
      expected: "a string with at most 512 code points",
    }),
  ),
});

export type GetLogObjectResponse = {
  readonly fieldStream?: GetLogObjectResponseStream;
};

export const GetLogObjectResponse = Schema.Struct({
  fieldStream: Schema.optionalKey(GetLogObjectResponseStream),
});

export type GetLogRecordRequest = {
  readonly logRecordPointer: string;
  readonly unmask?: boolean;
};

export const GetLogRecordRequest = Schema.Struct({
  logRecordPointer: Schema.String,
  unmask: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type GetLogRecordResponse = { readonly logRecord?: LogRecord };

export const GetLogRecordResponse = Schema.Struct({
  logRecord: Schema.optionalKey(LogRecord),
});

export type GetLookupTableRequest = { readonly lookupTableArn: string };

export const GetLookupTableRequest = Schema.Struct({
  lookupTableArn: Schema.String,
});

export type GetLookupTableResponse = {
  readonly lookupTableArn?: string;
  readonly lookupTableName?: string;
  readonly description?: string;
  readonly tableBody?: string;
  readonly sizeBytes?: number;
  readonly lastUpdatedTime?: number;
  readonly kmsKeyId?: string;
};

export const GetLookupTableResponse = Schema.Struct({
  lookupTableArn: Schema.optionalKey(Schema.String),
  lookupTableName: Schema.optionalKey(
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
          new globalThis.RegExp("^[a-zA-Z0-9_]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[a-zA-Z0-9_]+$",
        }),
      ),
  ),
  description: Schema.optionalKey(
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
  tableBody: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(10485760).annotate({
        expected: "a string with at most 10485760 code points",
      }),
    ),
  ),
  sizeBytes: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  lastUpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  kmsKeyId: Schema.optionalKey(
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
});

export type GetQueryResultsRequest = {
  readonly queryId: string;
  readonly nextToken?: string;
  readonly maxItems?: number;
};

export const GetQueryResultsRequest = Schema.Struct({
  queryId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  nextToken: Schema.optionalKey(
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
  maxItems: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(10000).annotate({
          expected: "a value less than or equal to 10000",
        }),
      ),
  ),
});

export type GetQueryResultsResponse = {
  readonly queryLanguage?: QueryLanguage;
  readonly results?: globalThis.ReadonlyArray<
    globalThis.ReadonlyArray<ResultField>
  >;
  readonly statistics?: QueryStatistics;
  readonly status?: QueryStatus;
  readonly encryptionKey?: string;
  readonly nextToken?: string;
};

export const GetQueryResultsResponse = Schema.Struct({
  queryLanguage: Schema.optionalKey(QueryLanguage),
  results: Schema.optionalKey(Schema.Array(Schema.Array(ResultField))),
  statistics: Schema.optionalKey(QueryStatistics),
  status: Schema.optionalKey(QueryStatus),
  encryptionKey: Schema.optionalKey(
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
  nextToken: Schema.optionalKey(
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
});

export type GetScheduledQueryRequest = { readonly identifier: string };

export const GetScheduledQueryRequest = Schema.Struct({
  identifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(300).annotate({
      expected: "a string with at most 300 code points",
    }),
  ),
});

export type GetScheduledQueryResponse = {
  readonly scheduledQueryArn?: string;
  readonly name?: string;
  readonly description?: string;
  readonly queryLanguage?: QueryLanguage;
  readonly queryString?: string;
  readonly logGroupIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly scheduleExpression?: string;
  readonly timezone?: string;
  readonly startTimeOffset?: number;
  readonly endTimeOffset?: number;
  readonly destinationConfiguration?: DestinationConfiguration;
  readonly state?: ScheduledQueryState;
  readonly scheduleType?: ScheduleType;
  readonly lastTriggeredTime?: number;
  readonly lastExecutionStatus?: ExecutionStatus;
  readonly scheduleStartTime?: number;
  readonly scheduleEndTime?: number;
  readonly executionRoleArn?: string;
  readonly creationTime?: number;
  readonly lastUpdatedTime?: number;
};

export const GetScheduledQueryResponse = Schema.Struct({
  scheduledQueryArn: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(300).annotate({
        expected: "a string with at most 300 code points",
      }),
    ),
  ),
  description: Schema.optionalKey(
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
  queryLanguage: Schema.optionalKey(QueryLanguage),
  queryString: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10000).annotate({
        expected: "a string with at most 10000 code points",
      }),
    ),
  ),
  logGroupIdentifiers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  scheduleExpression: Schema.optionalKey(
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
  timezone: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  startTimeOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  endTimeOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  destinationConfiguration: Schema.optionalKey(DestinationConfiguration),
  state: Schema.optionalKey(ScheduledQueryState),
  scheduleType: Schema.optionalKey(ScheduleType),
  lastTriggeredTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  lastExecutionStatus: Schema.optionalKey(ExecutionStatus),
  scheduleStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  scheduleEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  executionRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  lastUpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
});

export type GetScheduledQueryHistoryRequest = {
  readonly identifier: string;
  readonly startTime: number;
  readonly endTime: number;
  readonly executionStatuses?: globalThis.ReadonlyArray<ExecutionStatus>;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const GetScheduledQueryHistoryRequest = Schema.Struct({
  identifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(300).annotate({
      expected: "a string with at most 300 code points",
    }),
  ),
  startTime: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  endTime: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  executionStatuses: Schema.optionalKey(Schema.Array(ExecutionStatus)),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type GetScheduledQueryHistoryResponse = {
  readonly name?: string;
  readonly scheduledQueryArn?: string;
  readonly triggerHistory?: globalThis.ReadonlyArray<TriggerHistoryRecord>;
  readonly nextToken?: string;
};

export const GetScheduledQueryHistoryResponse = Schema.Struct({
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(300).annotate({
        expected: "a string with at most 300 code points",
      }),
    ),
  ),
  scheduledQueryArn: Schema.optionalKey(Schema.String),
  triggerHistory: Schema.optionalKey(Schema.Array(TriggerHistoryRecord)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type GetStorageTierPolicyRequest = { readonly [x: string]: never };

export const GetStorageTierPolicyRequest = Schema.Record(
  Schema.String,
  Schema.Never,
);

export type GetStorageTierPolicyResponse = {
  readonly storageTier?: StorageTier;
  readonly lastUpdatedTime?: number;
};

export const GetStorageTierPolicyResponse = Schema.Struct({
  storageTier: Schema.optionalKey(StorageTier),
  lastUpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
});

export type GetTransformerRequest = { readonly logGroupIdentifier: string };

export const GetTransformerRequest = Schema.Struct({
  logGroupIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
      }),
    ),
});

export type GetTransformerResponse = {
  readonly logGroupIdentifier?: string;
  readonly creationTime?: number;
  readonly lastModifiedTime?: number;
  readonly transformerConfig?: globalThis.ReadonlyArray<Processor>;
};

export const GetTransformerResponse = Schema.Struct({
  logGroupIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
        }),
      ),
  ),
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  lastModifiedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  transformerConfig: Schema.optionalKey(
    Schema.Array(Processor)
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
});

export type ListAggregateLogGroupSummariesRequest = {
  readonly accountIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly includeLinkedAccounts?: boolean;
  readonly logGroupClass?: LogGroupClass;
  readonly logGroupNamePattern?: string;
  readonly dataSources?: globalThis.ReadonlyArray<DataSourceFilter>;
  readonly groupBy: ListAggregateLogGroupSummariesGroupBy;
  readonly nextToken?: string;
  readonly limit?: number;
};

export const ListAggregateLogGroupSummariesRequest = Schema.Struct({
  accountIdentifiers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(12).annotate({
            expected: "a string with at most 12 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
            expected: "a string matching the RegExp ^\\d{12}$",
          }),
        ),
    )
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
  includeLinkedAccounts: Schema.optionalKey(Schema.Boolean),
  logGroupClass: Schema.optionalKey(LogGroupClass),
  logGroupNamePattern: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(129).annotate({
          expected: "a string with at most 129 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(\\^?[\\.\\-_\\/#A-Za-z0-9]{3,24})(\\|\\^?[\\.\\-_\\/#A-Za-z0-9]{3,24}){0,4}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(\\^?[\\.\\-_\\/#A-Za-z0-9]{3,24})(\\|\\^?[\\.\\-_\\/#A-Za-z0-9]{3,24}){0,4}$",
        }),
      ),
  ),
  dataSources: Schema.optionalKey(
    Schema.Array(DataSourceFilter)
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
  groupBy: ListAggregateLogGroupSummariesGroupBy,
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type ListAggregateLogGroupSummariesResponse = {
  readonly aggregateLogGroupSummaries?: globalThis.ReadonlyArray<AggregateLogGroupSummary>;
  readonly nextToken?: string;
};

export const ListAggregateLogGroupSummariesResponse = Schema.Struct({
  aggregateLogGroupSummaries: Schema.optionalKey(
    Schema.Array(AggregateLogGroupSummary),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type ListAnomaliesRequest = {
  readonly anomalyDetectorArn?: string;
  readonly suppressionState?: SuppressionState;
  readonly limit?: number;
  readonly nextToken?: string;
};

export const ListAnomaliesRequest = Schema.Struct({
  anomalyDetectorArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
      }),
    ),
  ),
  suppressionState: Schema.optionalKey(SuppressionState),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type ListAnomaliesResponse = {
  readonly anomalies?: globalThis.ReadonlyArray<Anomaly>;
  readonly nextToken?: string;
};

export const ListAnomaliesResponse = Schema.Struct({
  anomalies: Schema.optionalKey(Schema.Array(Anomaly)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type ListIntegrationsRequest = {
  readonly integrationNamePrefix?: string;
  readonly integrationType?: IntegrationType;
  readonly integrationStatus?: IntegrationStatus;
};

export const ListIntegrationsRequest = Schema.Struct({
  integrationNamePrefix: Schema.optionalKey(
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
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  integrationType: Schema.optionalKey(IntegrationType),
  integrationStatus: Schema.optionalKey(IntegrationStatus),
});

export type ListIntegrationsResponse = {
  readonly integrationSummaries?: globalThis.ReadonlyArray<IntegrationSummary>;
};

export const ListIntegrationsResponse = Schema.Struct({
  integrationSummaries: Schema.optionalKey(Schema.Array(IntegrationSummary)),
});

export type ListLogAnomalyDetectorsRequest = {
  readonly filterLogGroupArn?: string;
  readonly limit?: number;
  readonly nextToken?: string;
};

export const ListLogAnomalyDetectorsRequest = Schema.Struct({
  filterLogGroupArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
        }),
      ),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type ListLogAnomalyDetectorsResponse = {
  readonly anomalyDetectors?: globalThis.ReadonlyArray<AnomalyDetector>;
  readonly nextToken?: string;
};

export const ListLogAnomalyDetectorsResponse = Schema.Struct({
  anomalyDetectors: Schema.optionalKey(Schema.Array(AnomalyDetector)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type ListLogGroupsRequest = {
  readonly logGroupNamePattern?: string;
  readonly logGroupClass?: LogGroupClass;
  readonly includeLinkedAccounts?: boolean;
  readonly accountIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
  readonly limit?: number;
  readonly dataSources?: globalThis.ReadonlyArray<DataSourceFilter>;
  readonly fieldIndexNames?: globalThis.ReadonlyArray<string>;
  readonly logGroupTags?: globalThis.ReadonlyArray<TagFilter>;
};

export const ListLogGroupsRequest = Schema.Struct({
  logGroupNamePattern: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(3).annotate({
        expected: "a string with at least 3 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(129).annotate({
          expected: "a string with at most 129 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp(
            "^(\\^?[\\.\\-_\\/#A-Za-z0-9]{3,24})(\\|\\^?[\\.\\-_\\/#A-Za-z0-9]{3,24}){0,4}$",
            "u",
          ),
        ).annotate({
          expected:
            "a string matching the RegExp ^(\\^?[\\.\\-_\\/#A-Za-z0-9]{3,24})(\\|\\^?[\\.\\-_\\/#A-Za-z0-9]{3,24}){0,4}$",
        }),
      ),
  ),
  logGroupClass: Schema.optionalKey(LogGroupClass),
  includeLinkedAccounts: Schema.optionalKey(Schema.Boolean),
  accountIdentifiers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinCodePoints(12).annotate({
          expected: "a string with at least 12 code points",
        }),
      )
        .check(
          Schema.isMaxCodePoints(12).annotate({
            expected: "a string with at most 12 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^\\d{12}$", "u")).annotate({
            expected: "a string matching the RegExp ^\\d{12}$",
          }),
        ),
    )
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
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  dataSources: Schema.optionalKey(
    Schema.Array(DataSourceFilter)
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
  fieldIndexNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(20).annotate({
          expected: "a value with a length of at most 20",
        }),
      ),
  ),
  logGroupTags: Schema.optionalKey(
    Schema.Array(TagFilter)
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
});

export type ListLogGroupsResponse = {
  readonly logGroups?: globalThis.ReadonlyArray<LogGroupSummary>;
  readonly nextToken?: string;
};

export const ListLogGroupsResponse = Schema.Struct({
  logGroups: Schema.optionalKey(Schema.Array(LogGroupSummary)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type ListLogGroupsForQueryRequest = {
  readonly queryId: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListLogGroupsForQueryRequest = Schema.Struct({
  queryId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(50).annotate({
          expected: "a value greater than or equal to 50",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(500).annotate({
          expected: "a value less than or equal to 500",
        }),
      ),
  ),
});

export type ListLogGroupsForQueryResponse = {
  readonly logGroupIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly nextToken?: string;
};

export const ListLogGroupsForQueryResponse = Schema.Struct({
  logGroupIdentifiers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
          }),
        ),
    ),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type ListScheduledQueriesRequest = {
  readonly maxResults?: number;
  readonly nextToken?: string;
  readonly state?: ScheduledQueryState;
  readonly scheduleType?: ScheduleType;
};

export const ListScheduledQueriesRequest = Schema.Struct({
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(1000).annotate({
          expected: "a value less than or equal to 1000",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  state: Schema.optionalKey(ScheduledQueryState),
  scheduleType: Schema.optionalKey(ScheduleType),
});

export type ListScheduledQueriesResponse = {
  readonly nextToken?: string;
  readonly scheduledQueries?: globalThis.ReadonlyArray<ScheduledQuerySummary>;
};

export const ListScheduledQueriesResponse = Schema.Struct({
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  scheduledQueries: Schema.optionalKey(Schema.Array(ScheduledQuerySummary)),
});

export type ListSourcesForS3TableIntegrationRequest = {
  readonly integrationArn: string;
  readonly maxResults?: number;
  readonly nextToken?: string;
};

export const ListSourcesForS3TableIntegrationRequest = Schema.Struct({
  integrationArn: Schema.String,
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100).annotate({
          expected: "a value less than or equal to 100",
        }),
      ),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type ListSourcesForS3TableIntegrationResponse = {
  readonly sources?: globalThis.ReadonlyArray<S3TableIntegrationSource>;
  readonly nextToken?: string;
};

export const ListSourcesForS3TableIntegrationResponse = Schema.Struct({
  sources: Schema.optionalKey(Schema.Array(S3TableIntegrationSource)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type ListSyslogConfigurationsRequest = {
  readonly logGroupIdentifier?: string;
  readonly vpcEndpointId?: string;
  readonly nextToken?: string;
  readonly maxResults?: number;
};

export const ListSyslogConfigurationsRequest = Schema.Struct({
  logGroupIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
        }),
      ),
  ),
  vpcEndpointId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^vpce-[0-9a-f]{1,64}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^vpce-[0-9a-f]{1,64}$",
      }),
    ),
  ),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  maxResults: Schema.optionalKey(
    Schema.Number.annotate({ default: 0, format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(50).annotate({
          expected: "a value less than or equal to 50",
        }),
      ),
  ),
});

export type ListSyslogConfigurationsResponse = {
  readonly syslogConfigurations?: globalThis.ReadonlyArray<SyslogConfiguration>;
  readonly nextToken?: string;
};

export const ListSyslogConfigurationsResponse = Schema.Struct({
  syslogConfigurations: Schema.optionalKey(Schema.Array(SyslogConfiguration)),
  nextToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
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
      Schema.isMaxCodePoints(1011).annotate({
        expected: "a string with at most 1011 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w+=/:,.@-]*$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\w+=/:,.@-]*$" },
      ),
    ),
});

export type ListTagsForResourceResponse = { readonly tags?: Tags };

export const ListTagsForResourceResponse = Schema.Struct({
  tags: Schema.optionalKey(Tags),
});

export type ListTagsLogGroupRequest = { readonly logGroupName: string };

export const ListTagsLogGroupRequest = Schema.Struct({
  logGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      }),
    ),
});

export type ListTagsLogGroupResponse = { readonly tags?: Tags };

export const ListTagsLogGroupResponse = Schema.Struct({
  tags: Schema.optionalKey(Tags),
});

export type PutAccountPolicyRequest = {
  readonly policyName: string;
  readonly policyDocument: string;
  readonly policyType: PolicyType;
  readonly scope?: Scope;
  readonly selectionCriteria?: string;
  readonly dryRun?: boolean;
};

export const PutAccountPolicyRequest = Schema.Struct({
  policyName: Schema.String,
  policyDocument: Schema.String,
  policyType: PolicyType,
  scope: Schema.optionalKey(Scope),
  selectionCriteria: Schema.optionalKey(Schema.String),
  dryRun: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type PutAccountPolicyResponse = {
  readonly accountPolicy?: AccountPolicy;
  readonly dryRunResult?: DryRunResult;
};

export const PutAccountPolicyResponse = Schema.Struct({
  accountPolicy: Schema.optionalKey(AccountPolicy),
  dryRunResult: Schema.optionalKey(DryRunResult),
});

export type PutBearerTokenAuthenticationRequest = {
  readonly logGroupIdentifier: string;
  readonly bearerTokenAuthenticationEnabled: boolean;
};

export const PutBearerTokenAuthenticationRequest = Schema.Struct({
  logGroupIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
      }),
    ),
  bearerTokenAuthenticationEnabled: Schema.Boolean,
});

export type PutDataProtectionPolicyRequest = {
  readonly logGroupIdentifier: string;
  readonly policyDocument: string;
};

export const PutDataProtectionPolicyRequest = Schema.Struct({
  logGroupIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
      }),
    ),
  policyDocument: Schema.String,
});

export type PutDataProtectionPolicyResponse = {
  readonly logGroupIdentifier?: string;
  readonly policyDocument?: string;
  readonly lastUpdatedTime?: number;
};

export const PutDataProtectionPolicyResponse = Schema.Struct({
  logGroupIdentifier: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
        }),
      ),
  ),
  policyDocument: Schema.optionalKey(Schema.String),
  lastUpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
});

export type PutDeliveryDestinationRequest = {
  readonly name: string;
  readonly outputFormat?: OutputFormat;
  readonly deliveryDestinationConfiguration?: DeliveryDestinationConfiguration;
  readonly deliveryDestinationType?: DeliveryDestinationType;
  readonly roleArn?: string;
  readonly tags?: Tags;
};

export const PutDeliveryDestinationRequest = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(60).annotate({
        expected: "a string with at most 60 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w-]*$",
      }),
    ),
  outputFormat: Schema.optionalKey(OutputFormat),
  deliveryDestinationConfiguration: Schema.optionalKey(
    DeliveryDestinationConfiguration,
  ),
  deliveryDestinationType: Schema.optionalKey(DeliveryDestinationType),
  roleArn: Schema.optionalKey(Schema.String),
  tags: Schema.optionalKey(Tags),
});

export type PutDeliveryDestinationResponse = {
  readonly deliveryDestination?: DeliveryDestination;
};

export const PutDeliveryDestinationResponse = Schema.Struct({
  deliveryDestination: Schema.optionalKey(DeliveryDestination),
});

export type PutDeliveryDestinationPolicyRequest = {
  readonly deliveryDestinationName: string;
  readonly deliveryDestinationPolicy: string;
};

export const PutDeliveryDestinationPolicyRequest = Schema.Struct({
  deliveryDestinationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(60).annotate({
        expected: "a string with at most 60 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w-]*$",
      }),
    ),
  deliveryDestinationPolicy: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(51200).annotate({
      expected: "a string with at most 51200 code points",
    }),
  ),
});

export type PutDeliveryDestinationPolicyResponse = { readonly policy?: Policy };

export const PutDeliveryDestinationPolicyResponse = Schema.Struct({
  policy: Schema.optionalKey(Policy),
});

export type PutDeliverySourceRequest = {
  readonly name: string;
  readonly resourceArn: string;
  readonly logType: string;
  readonly tags?: Tags;
  readonly deliverySourceConfiguration?: DeliverySourceConfiguration;
};

export const PutDeliverySourceRequest = Schema.Struct({
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(60).annotate({
        expected: "a string with at most 60 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w-]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w-]*$",
      }),
    ),
  resourceArn: Schema.String,
  logType: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(255).annotate({
        expected: "a string with at most 255 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[\\w]*$",
      }),
    ),
  tags: Schema.optionalKey(Tags),
  deliverySourceConfiguration: Schema.optionalKey(DeliverySourceConfiguration),
});

export type PutDeliverySourceResponse = {
  readonly deliverySource?: DeliverySource;
};

export const PutDeliverySourceResponse = Schema.Struct({
  deliverySource: Schema.optionalKey(DeliverySource),
});

export type PutDestinationRequest = {
  readonly destinationName: string;
  readonly targetArn: string;
  readonly roleArn: string;
  readonly tags?: Tags;
};

export const PutDestinationRequest = Schema.Struct({
  destinationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[^:*]*$",
      }),
    ),
  targetArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  roleArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  tags: Schema.optionalKey(Tags),
});

export type PutDestinationResponse = { readonly destination?: Destination };

export const PutDestinationResponse = Schema.Struct({
  destination: Schema.optionalKey(Destination),
});

export type PutDestinationPolicyRequest = {
  readonly destinationName: string;
  readonly accessPolicy: string;
  readonly forceUpdate?: boolean;
};

export const PutDestinationPolicyRequest = Schema.Struct({
  destinationName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[^:*]*$",
      }),
    ),
  accessPolicy: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  forceUpdate: Schema.optionalKey(Schema.Boolean),
});

export type PutIndexPolicyRequest = {
  readonly logGroupIdentifier: string;
  readonly policyDocument: string;
};

export const PutIndexPolicyRequest = Schema.Struct({
  logGroupIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
      }),
    ),
  policyDocument: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(51200).annotate({
      expected: "a string with at most 51200 code points",
    }),
  ),
});

export type PutIndexPolicyResponse = { readonly indexPolicy?: IndexPolicy };

export const PutIndexPolicyResponse = Schema.Struct({
  indexPolicy: Schema.optionalKey(IndexPolicy),
});

export type PutIntegrationRequest = {
  readonly integrationName: string;
  readonly resourceConfig: ResourceConfig;
  readonly integrationType: IntegrationType;
};

export const PutIntegrationRequest = Schema.Struct({
  integrationName: Schema.String.check(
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
        new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      }),
    ),
  resourceConfig: ResourceConfig,
  integrationType: IntegrationType,
});

export type PutIntegrationResponse = {
  readonly integrationName?: string;
  readonly integrationStatus?: IntegrationStatus;
};

export const PutIntegrationResponse = Schema.Struct({
  integrationName: Schema.optionalKey(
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
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  integrationStatus: Schema.optionalKey(IntegrationStatus),
});

export type PutLogEventsRequest = {
  readonly logGroupName: string;
  readonly logStreamName: string;
  readonly logEvents: globalThis.ReadonlyArray<InputLogEvent>;
  readonly sequenceToken?: string;
  readonly entity?: Entity;
};

export const PutLogEventsRequest = Schema.Struct({
  logGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      }),
    ),
  logStreamName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[^:*]*$",
      }),
    ),
  logEvents: Schema.Array(InputLogEvent)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10000).annotate({
        expected: "a value with a length of at most 10000",
      }),
    ),
  sequenceToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  entity: Schema.optionalKey(Entity),
});

export type PutLogEventsResponse = {
  readonly nextSequenceToken?: string;
  readonly rejectedLogEventsInfo?: RejectedLogEventsInfo;
  readonly rejectedEntityInfo?: RejectedEntityInfo;
};

export const PutLogEventsResponse = Schema.Struct({
  nextSequenceToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  rejectedLogEventsInfo: Schema.optionalKey(RejectedLogEventsInfo),
  rejectedEntityInfo: Schema.optionalKey(RejectedEntityInfo),
});

export type DataAlreadyAcceptedException = {
  readonly expectedSequenceToken?: string;
  readonly message?: string;
};

export const DataAlreadyAcceptedException = Schema.Struct({
  expectedSequenceToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  message: Schema.optionalKey(Schema.String),
});

export type InvalidSequenceTokenException = {
  readonly expectedSequenceToken?: string;
  readonly message?: string;
};

export const InvalidSequenceTokenException = Schema.Struct({
  expectedSequenceToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  message: Schema.optionalKey(Schema.String),
});

export type UnrecognizedClientException = { readonly message?: string };

export const UnrecognizedClientException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
});

export type PutLogGroupDeletionProtectionRequest = {
  readonly logGroupIdentifier: string;
  readonly deletionProtectionEnabled: boolean;
};

export const PutLogGroupDeletionProtectionRequest = Schema.Struct({
  logGroupIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
      }),
    ),
  deletionProtectionEnabled: Schema.Boolean,
});

export type PutMetricFilterRequest = {
  readonly logGroupName: string;
  readonly filterName: string;
  readonly filterPattern: string;
  readonly metricTransformations: globalThis.ReadonlyArray<MetricTransformation>;
  readonly applyOnTransformedLogs?: boolean;
  readonly fieldSelectionCriteria?: string;
  readonly emitSystemFieldDimensions?: globalThis.ReadonlyArray<string>;
};

export const PutMetricFilterRequest = Schema.Struct({
  logGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      }),
    ),
  filterName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[^:*]*$",
      }),
    ),
  filterPattern: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  metricTransformations: Schema.Array(MetricTransformation)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(1).annotate({
        expected: "a value with a length of at most 1",
      }),
    ),
  applyOnTransformedLogs: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  fieldSelectionCriteria: Schema.optionalKey(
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
  emitSystemFieldDimensions: Schema.optionalKey(Schema.Array(Schema.String)),
});

export type PutQueryDefinitionRequest = {
  readonly queryLanguage?: QueryLanguage;
  readonly name: string;
  readonly queryDefinitionId?: string;
  readonly logGroupNames?: globalThis.ReadonlyArray<string>;
  readonly queryString: string;
  readonly clientToken?: string;
  readonly parameters?: globalThis.ReadonlyArray<QueryParameter>;
};

export const PutQueryDefinitionRequest = Schema.Struct({
  queryLanguage: Schema.optionalKey(QueryLanguage),
  name: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(255).annotate({
      expected: "a string with at most 255 code points",
    }),
  ),
  queryDefinitionId: Schema.optionalKey(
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
  logGroupNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
          }),
        ),
    ),
  ),
  queryString: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(10000).annotate({
      expected: "a string with at most 10000 code points",
    }),
  ),
  clientToken: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(new globalThis.RegExp("^\\S{36,128}$", "u")).annotate({
          expected: "a string matching the RegExp ^\\S{36,128}$",
        }),
      ),
  ),
  parameters: Schema.optionalKey(
    Schema.Array(QueryParameter)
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
});

export type PutQueryDefinitionResponse = {
  readonly queryDefinitionId?: string;
};

export const PutQueryDefinitionResponse = Schema.Struct({
  queryDefinitionId: Schema.optionalKey(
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

export type PutResourcePolicyRequest = {
  readonly policyName?: string;
  readonly policyDocument?: string;
  readonly resourceArn?: string;
  readonly expectedRevisionId?: string;
};

export const PutResourcePolicyRequest = Schema.Struct({
  policyName: Schema.optionalKey(Schema.String),
  policyDocument: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(51200).annotate({
        expected: "a string with at most 51200 code points",
      }),
    ),
  ),
  resourceArn: Schema.optionalKey(Schema.String),
  expectedRevisionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type PutResourcePolicyResponse = {
  readonly resourcePolicy?: ResourcePolicy;
  readonly revisionId?: string;
};

export const PutResourcePolicyResponse = Schema.Struct({
  resourcePolicy: Schema.optionalKey(ResourcePolicy),
  revisionId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
});

export type PutRetentionPolicyRequest = {
  readonly logGroupName: string;
  readonly retentionInDays: number;
};

export const PutRetentionPolicyRequest = Schema.Struct({
  logGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      }),
    ),
  retentionInDays: Schema.Number.annotate({ format: "int32" }).check(
    Schema.isInt().annotate({ expected: "an integer" }),
  ),
});

export type PutStorageTierPolicyRequest = { readonly storageTier: StorageTier };

export const PutStorageTierPolicyRequest = Schema.Struct({
  storageTier: StorageTier,
});

export type PutStorageTierPolicyResponse = {
  readonly storageTier?: StorageTier;
  readonly lastUpdatedTime?: number;
};

export const PutStorageTierPolicyResponse = Schema.Struct({
  storageTier: Schema.optionalKey(StorageTier),
  lastUpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
});

export type PutSubscriptionFilterRequest = {
  readonly logGroupName: string;
  readonly filterName: string;
  readonly filterPattern: string;
  readonly destinationArn: string;
  readonly roleArn?: string;
  readonly distribution?: Distribution;
  readonly applyOnTransformedLogs?: boolean;
  readonly fieldSelectionCriteria?: string;
  readonly emitSystemFields?: globalThis.ReadonlyArray<string>;
};

export const PutSubscriptionFilterRequest = Schema.Struct({
  logGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      }),
    ),
  filterName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
        expected: "a string matching the RegExp ^[^:*]*$",
      }),
    ),
  filterPattern: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  destinationArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  roleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  distribution: Schema.optionalKey(Distribution),
  applyOnTransformedLogs: Schema.optionalKey(
    Schema.Boolean.annotate({ default: false }),
  ),
  fieldSelectionCriteria: Schema.optionalKey(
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
  emitSystemFields: Schema.optionalKey(Schema.Array(Schema.String)),
});

export type PutSyslogConfigurationRequest = {
  readonly logGroupIdentifier: string;
  readonly vpcEndpointId?: string;
};

export const PutSyslogConfigurationRequest = Schema.Struct({
  logGroupIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
      }),
    ),
  vpcEndpointId: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        new globalThis.RegExp("^vpce-[0-9a-f]{1,64}$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^vpce-[0-9a-f]{1,64}$",
      }),
    ),
  ),
});

export type PutTransformerRequest = {
  readonly logGroupIdentifier: string;
  readonly transformerConfig: globalThis.ReadonlyArray<Processor>;
};

export const PutTransformerRequest = Schema.Struct({
  logGroupIdentifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(2048).annotate({
        expected: "a string with at most 2048 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
      }),
    ),
  transformerConfig: Schema.Array(Processor)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    ),
});

export type StartLiveTailRequest = {
  readonly logGroupIdentifiers: globalThis.ReadonlyArray<string>;
  readonly logStreamNames?: globalThis.ReadonlyArray<string>;
  readonly logStreamNamePrefixes?: globalThis.ReadonlyArray<string>;
  readonly logEventFilterPattern?: string;
};

export const StartLiveTailRequest = Schema.Struct({
  logGroupIdentifiers: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(2048).annotate({
          expected: "a string with at most 2048 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
        }),
      ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(10).annotate({
        expected: "a value with a length of at most 10",
      }),
    ),
  logStreamNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
            expected: "a string matching the RegExp ^[^:*]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  logStreamNamePrefixes: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(new globalThis.RegExp("^[^:*]*$", "u")).annotate({
            expected: "a string matching the RegExp ^[^:*]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(100).annotate({
          expected: "a value with a length of at most 100",
        }),
      ),
  ),
  logEventFilterPattern: Schema.optionalKey(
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
});

export type StartLiveTailResponse = {
  readonly responseStream?: StartLiveTailResponseStream;
};

export const StartLiveTailResponse = Schema.Struct({
  responseStream: Schema.optionalKey(StartLiveTailResponseStream),
});

export type StartQueryRequest = {
  readonly queryLanguage?: QueryLanguage;
  readonly logGroupName?: string;
  readonly logGroupNames?: globalThis.ReadonlyArray<string>;
  readonly logGroupIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly startTime: number;
  readonly endTime: number;
  readonly queryString: string;
  readonly limit?: number;
};

export const StartQueryRequest = Schema.Struct({
  queryLanguage: Schema.optionalKey(QueryLanguage),
  logGroupName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(512).annotate({
          expected: "a string with at most 512 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
        }),
      ),
  ),
  logGroupNames: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(512).annotate({
            expected: "a string with at most 512 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
          }),
        ),
    ),
  ),
  logGroupIdentifiers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
          }),
        ),
    ),
  ),
  startTime: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  endTime: Schema.Number.annotate({ format: "int64" })
    .check(Schema.isInt().annotate({ expected: "an integer" }))
    .check(
      Schema.isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
  queryString: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(10000).annotate({
      expected: "a string with at most 10000 code points",
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ format: "int32" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(100000).annotate({
          expected: "a value less than or equal to 100000",
        }),
      ),
  ),
});

export type StartQueryResponse = { readonly queryId?: string };

export const StartQueryResponse = Schema.Struct({
  queryId: Schema.optionalKey(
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

export type MalformedQueryException = {
  readonly queryCompileError?: QueryCompileError;
  readonly message?: string;
};

export const MalformedQueryException = Schema.Struct({
  queryCompileError: Schema.optionalKey(QueryCompileError),
  message: Schema.optionalKey(Schema.String),
});

export type StopQueryRequest = { readonly queryId: string };

export const StopQueryRequest = Schema.Struct({
  queryId: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
});

export type StopQueryResponse = { readonly success?: boolean };

export const StopQueryResponse = Schema.Struct({
  success: Schema.optionalKey(Schema.Boolean.annotate({ default: false })),
});

export type TagLogGroupRequest = {
  readonly logGroupName: string;
  readonly tags: Tags;
};

export const TagLogGroupRequest = Schema.Struct({
  logGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      }),
    ),
  tags: Tags,
});

export type TagResourceRequest = {
  readonly resourceArn: string;
  readonly tags: Tags;
};

export const TagResourceRequest = Schema.Struct({
  resourceArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(1011).annotate({
        expected: "a string with at most 1011 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w+=/:,.@-]*$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\w+=/:,.@-]*$" },
      ),
    ),
  tags: Tags,
});

export type TooManyTagsException = {
  readonly message?: string;
  readonly resourceName?: string;
};

export const TooManyTagsException = Schema.Struct({
  message: Schema.optionalKey(Schema.String),
  resourceName: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(1011).annotate({
          expected: "a string with at most 1011 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^[\\w+=/:,.@-]*$", "u"),
        ).annotate({
          expected: "a string matching the RegExp ^[\\w+=/:,.@-]*$",
        }),
      ),
  ),
});

export type TestMetricFilterRequest = {
  readonly filterPattern: string;
  readonly logEventMessages: globalThis.ReadonlyArray<string>;
};

export const TestMetricFilterRequest = Schema.Struct({
  filterPattern: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(1024).annotate({
      expected: "a string with at most 1024 code points",
    }),
  ),
  logEventMessages: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
});

export type TestMetricFilterResponse = {
  readonly matches?: globalThis.ReadonlyArray<MetricFilterMatchRecord>;
};

export const TestMetricFilterResponse = Schema.Struct({
  matches: Schema.optionalKey(Schema.Array(MetricFilterMatchRecord)),
});

export type TestTransformerRequest = {
  readonly transformerConfig: globalThis.ReadonlyArray<Processor>;
  readonly logEventMessages: globalThis.ReadonlyArray<string>;
};

export const TestTransformerRequest = Schema.Struct({
  transformerConfig: Schema.Array(Processor)
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(20).annotate({
        expected: "a value with a length of at most 20",
      }),
    ),
  logEventMessages: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  )
    .check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
    .check(
      Schema.isMaxLength(50).annotate({
        expected: "a value with a length of at most 50",
      }),
    ),
});

export type TestTransformerResponse = {
  readonly transformedLogs?: globalThis.ReadonlyArray<TransformedLogRecord>;
};

export const TestTransformerResponse = Schema.Struct({
  transformedLogs: Schema.optionalKey(Schema.Array(TransformedLogRecord)),
});

export type UntagLogGroupRequest = {
  readonly logGroupName: string;
  readonly tags: globalThis.ReadonlyArray<string>;
};

export const UntagLogGroupRequest = Schema.Struct({
  logGroupName: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  )
    .check(
      Schema.isMaxCodePoints(512).annotate({
        expected: "a string with at most 512 code points",
      }),
    )
    .check(
      Schema.isPattern(
        new globalThis.RegExp("^[\\.\\-_/#A-Za-z0-9]+$", "u"),
      ).annotate({
        expected: "a string matching the RegExp ^[\\.\\-_/#A-Za-z0-9]+$",
      }),
    ),
  tags: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$",
        }),
      ),
  ).check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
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
      Schema.isMaxCodePoints(1011).annotate({
        expected: "a string with at most 1011 code points",
      }),
    )
    .check(
      Schema.isPattern(new globalThis.RegExp("^[\\w+=/:,.@-]*$", "u")).annotate(
        { expected: "a string matching the RegExp ^[\\w+=/:,.@-]*$" },
      ),
    ),
  tagKeys: Schema.Array(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    )
      .check(
        Schema.isMaxCodePoints(128).annotate({
          expected: "a string with at most 128 code points",
        }),
      )
      .check(
        Schema.isPattern(
          new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$", "u"),
        ).annotate({
          expected:
            "a string matching the RegExp ^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]+)$",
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

export type UpdateAnomalyRequest = {
  readonly anomalyId?: string;
  readonly patternId?: string;
  readonly anomalyDetectorArn: string;
  readonly suppressionType?: SuppressionType;
  readonly suppressionPeriod?: SuppressionPeriod;
  readonly baseline?: boolean;
};

export const UpdateAnomalyRequest = Schema.Struct({
  anomalyId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(36).annotate({
        expected: "a string with at least 36 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(36).annotate({
        expected: "a string with at most 36 code points",
      }),
    ),
  ),
  patternId: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(32).annotate({
        expected: "a string with at least 32 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(32).annotate({
        expected: "a string with at most 32 code points",
      }),
    ),
  ),
  anomalyDetectorArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isPattern(new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u")).annotate({
      expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
    }),
  ),
  suppressionType: Schema.optionalKey(SuppressionType),
  suppressionPeriod: Schema.optionalKey(SuppressionPeriod),
  baseline: Schema.optionalKey(Schema.Boolean),
});

export type UpdateDeliveryConfigurationRequest = {
  readonly id: string;
  readonly recordFields?: globalThis.ReadonlyArray<string>;
  readonly fieldDelimiter?: string;
  readonly s3DeliveryConfiguration?: S3DeliveryConfiguration;
};

export const UpdateDeliveryConfigurationRequest = Schema.Struct({
  id: Schema.String.check(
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
      Schema.isPattern(new globalThis.RegExp("^[0-9A-Za-z]+$", "u")).annotate({
        expected: "a string matching the RegExp ^[0-9A-Za-z]+$",
      }),
    ),
  recordFields: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      ).check(
        Schema.isMaxCodePoints(64).annotate({
          expected: "a string with at most 64 code points",
        }),
      ),
    )
      .check(
        Schema.isMinLength(0).annotate({
          expected: "a value with a length of at least 0",
        }),
      )
      .check(
        Schema.isMaxLength(128).annotate({
          expected: "a value with a length of at most 128",
        }),
      ),
  ),
  fieldDelimiter: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(5).annotate({
        expected: "a string with at most 5 code points",
      }),
    ),
  ),
  s3DeliveryConfiguration: Schema.optionalKey(S3DeliveryConfiguration),
});

export type UpdateLogAnomalyDetectorRequest = {
  readonly anomalyDetectorArn: string;
  readonly evaluationFrequency?: EvaluationFrequency;
  readonly filterPattern?: string;
  readonly anomalyVisibilityTime?: number;
  readonly enabled: boolean;
};

export const UpdateLogAnomalyDetectorRequest = Schema.Struct({
  anomalyDetectorArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isPattern(new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u")).annotate({
      expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
    }),
  ),
  evaluationFrequency: Schema.optionalKey(EvaluationFrequency),
  filterPattern: Schema.optionalKey(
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
  anomalyVisibilityTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(7).annotate({
          expected: "a value greater than or equal to 7",
        }),
      )
      .check(
        Schema.isLessThanOrEqualTo(90).annotate({
          expected: "a value less than or equal to 90",
        }),
      ),
  ),
  enabled: Schema.Boolean,
});

export type UpdateLookupTableRequest = {
  readonly lookupTableArn: string;
  readonly description?: string;
  readonly tableBody?: string;
  readonly queryId?: string;
  readonly kmsKeyId?: string;
};

export const UpdateLookupTableRequest = Schema.Struct({
  lookupTableArn: Schema.String,
  description: Schema.optionalKey(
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
  tableBody: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(10485760).annotate({
        expected: "a string with at most 10485760 code points",
      }),
    ),
  ),
  queryId: Schema.optionalKey(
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
  kmsKeyId: Schema.optionalKey(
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
});

export type UpdateLookupTableResponse = {
  readonly lookupTableArn?: string;
  readonly lastUpdatedTime?: number;
};

export const UpdateLookupTableResponse = Schema.Struct({
  lookupTableArn: Schema.optionalKey(Schema.String),
  lastUpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
});

export type UpdateScheduledQueryRequest = {
  readonly identifier: string;
  readonly description?: string;
  readonly queryLanguage: QueryLanguage;
  readonly queryString: string;
  readonly logGroupIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly scheduleExpression: string;
  readonly timezone?: string;
  readonly startTimeOffset?: number;
  readonly endTimeOffset?: number;
  readonly destinationConfiguration?: DestinationConfiguration;
  readonly scheduleStartTime?: number;
  readonly scheduleEndTime?: number;
  readonly executionRoleArn: string;
  readonly state?: ScheduledQueryState;
};

export const UpdateScheduledQueryRequest = Schema.Struct({
  identifier: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ).check(
    Schema.isMaxCodePoints(300).annotate({
      expected: "a string with at most 300 code points",
    }),
  ),
  description: Schema.optionalKey(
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
  queryLanguage: QueryLanguage,
  queryString: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(10000).annotate({
      expected: "a string with at most 10000 code points",
    }),
  ),
  logGroupIdentifiers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  scheduleExpression: Schema.String.check(
    Schema.isMinCodePoints(0).annotate({
      expected: "a string with at least 0 code points",
    }),
  ).check(
    Schema.isMaxCodePoints(256).annotate({
      expected: "a string with at most 256 code points",
    }),
  ),
  timezone: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  startTimeOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  endTimeOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  destinationConfiguration: Schema.optionalKey(DestinationConfiguration),
  scheduleStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  scheduleEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  executionRoleArn: Schema.String.check(
    Schema.isMinLength(1).annotate({
      expected: "a value with a length of at least 1",
    }),
  ),
  state: Schema.optionalKey(ScheduledQueryState),
});

export type UpdateScheduledQueryResponse = {
  readonly scheduledQueryArn?: string;
  readonly name?: string;
  readonly description?: string;
  readonly queryLanguage?: QueryLanguage;
  readonly queryString?: string;
  readonly logGroupIdentifiers?: globalThis.ReadonlyArray<string>;
  readonly scheduleExpression?: string;
  readonly timezone?: string;
  readonly startTimeOffset?: number;
  readonly endTimeOffset?: number;
  readonly destinationConfiguration?: DestinationConfiguration;
  readonly state?: ScheduledQueryState;
  readonly scheduleType?: ScheduleType;
  readonly lastTriggeredTime?: number;
  readonly lastExecutionStatus?: ExecutionStatus;
  readonly scheduleStartTime?: number;
  readonly scheduleEndTime?: number;
  readonly executionRoleArn?: string;
  readonly creationTime?: number;
  readonly lastUpdatedTime?: number;
};

export const UpdateScheduledQueryResponse = Schema.Struct({
  scheduledQueryArn: Schema.optionalKey(Schema.String),
  name: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ).check(
      Schema.isMaxCodePoints(300).annotate({
        expected: "a string with at most 300 code points",
      }),
    ),
  ),
  description: Schema.optionalKey(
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
  queryLanguage: Schema.optionalKey(QueryLanguage),
  queryString: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinCodePoints(0).annotate({
        expected: "a string with at least 0 code points",
      }),
    ).check(
      Schema.isMaxCodePoints(10000).annotate({
        expected: "a string with at most 10000 code points",
      }),
    ),
  ),
  logGroupIdentifiers: Schema.optionalKey(
    Schema.Array(
      Schema.String.check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
        .check(
          Schema.isMaxCodePoints(2048).annotate({
            expected: "a string with at most 2048 code points",
          }),
        )
        .check(
          Schema.isPattern(
            new globalThis.RegExp("^[\\w#+=/:,.@-]*$", "u"),
          ).annotate({
            expected: "a string matching the RegExp ^[\\w#+=/:,.@-]*$",
          }),
        ),
    )
      .check(
        Schema.isMinLength(1).annotate({
          expected: "a value with a length of at least 1",
        }),
      )
      .check(
        Schema.isMaxLength(50).annotate({
          expected: "a value with a length of at most 50",
        }),
      ),
  ),
  scheduleExpression: Schema.optionalKey(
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
  timezone: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  startTimeOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  endTimeOffset: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" }).check(
      Schema.isInt().annotate({ expected: "an integer" }),
    ),
  ),
  destinationConfiguration: Schema.optionalKey(DestinationConfiguration),
  state: Schema.optionalKey(ScheduledQueryState),
  scheduleType: Schema.optionalKey(ScheduleType),
  lastTriggeredTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  lastExecutionStatus: Schema.optionalKey(ExecutionStatus),
  scheduleStartTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  scheduleEndTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  executionRoleArn: Schema.optionalKey(
    Schema.String.check(
      Schema.isMinLength(1).annotate({
        expected: "a value with a length of at least 1",
      }),
    ),
  ),
  creationTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
  lastUpdatedTime: Schema.optionalKey(
    Schema.Number.annotate({ format: "int64" })
      .check(Schema.isInt().annotate({ expected: "an integer" }))
      .check(
        Schema.isGreaterThanOrEqualTo(0).annotate({
          expected: "a value greater than or equal to 0",
        }),
      ),
  ),
});
