// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  type Codec as Schema_Codec,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMaxLength as Schema_isMaxLength,
  isMaxProperties as Schema_isMaxProperties,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isMinProperties as Schema_isMinProperties,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  suspend as Schema_suspend,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9:/+=,.@_-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[^:]+:application-signals:[^:]+:[0-9]{12}:instrumentationConfig\\/.+\\/[0-9a-f]{16}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9A-Za-z][-._0-9A-Za-z ]{0,126}[0-9A-Za-z]$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9A-Za-z][-._0-9A-Za-z ]{0,126}[0-9A-Za-z]$|^arn:(aws|aws-us-gov):application-signals:[^:]*:[^:]*:slo\\/[0-9A-Za-z][-._0-9A-Za-z ]{0,126}[0-9A-Za-z]$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov):application-signals:[^:]*:[^:]*:slo\\/[0-9A-Za-z][-._0-9A-Za-z ]{0,126}[0-9A-Za-z]$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ -~]*[!-~]+[ -~]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z]{1,50}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\s+\\-=\\._:/@]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9 :/-]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9.]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[^:].*", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9 -]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_String,
  }),
);

export type ThrottlingException = {
  readonly Message: typeof Schema_String.Type;
};

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ValidationException = {
  readonly message?: typeof Schema_String.Type;
};

export const BatchGetServiceLevelObjectiveBudgetReportInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Timestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      SloIds: Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
    }),
  );

export type BatchGetServiceLevelObjectiveBudgetReportInput = {
  readonly Timestamp: typeof Schema_Number.Type;
  readonly SloIds: ReadonlyArray<typeof Schema_String.Type>;
};

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceType: Schema_String,
    ResourceId: Schema_String,
    Message: Schema_String,
  }),
);

export type ResourceNotFoundException = {
  readonly ResourceType: typeof Schema_String.Type;
  readonly ResourceId: typeof Schema_String.Type;
  readonly Message: typeof Schema_String.Type;
};

export const ConflictException = ThrottlingException;

export type ConflictException = {
  readonly Message: typeof Schema_String.Type;
};

export const ServiceQuotaExceededException = ThrottlingException;

export type ServiceQuotaExceededException = {
  readonly Message: typeof Schema_String.Type;
};

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = {
  readonly Message?: typeof Schema_String.Type;
};

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Never.Type>
>;

export const DeleteServiceLevelObjectiveInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String.check(schemaPattern_4),
    }),
  );

export type DeleteServiceLevelObjectiveInput = {
  readonly Id: typeof Schema_String.Type;
};

export const GetServiceLevelObjectiveInput = DeleteServiceLevelObjectiveInput;

export type GetServiceLevelObjectiveInput = {
  readonly Id: typeof Schema_String.Type;
};

export const ListGroupingAttributeDefinitionsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AwsAccountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
      IncludeLinkedAccounts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
  );

export type ListGroupingAttributeDefinitionsInput = {
  readonly NextToken?: typeof Schema_String.Type;
  readonly AwsAccountId?: typeof Schema_String.Type;
  readonly IncludeLinkedAccounts?: typeof Schema_Boolean.Type;
};

export const ListServiceLevelObjectiveExclusionWindowsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String.check(schemaPattern_4),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListServiceLevelObjectiveExclusionWindowsInput = {
  readonly Id: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListServicesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 50 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IncludeLinkedAccounts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    AwsAccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }),
);

export type ListServicesInput = {
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly IncludeLinkedAccounts?: typeof Schema_Boolean.Type;
  readonly AwsAccountId?: typeof Schema_String.Type;
};

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }),
);

export type ListTagsForResourceRequest = {
  readonly ResourceArn: typeof Schema_String.Type;
};

export const StartDiscoveryInput = Unit;

export type StartDiscoveryInput = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_Never.Type>
>;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    TagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = {
  readonly ResourceArn: typeof Schema_String.Type;
  readonly TagKeys: ReadonlyArray<typeof Schema_String.Type>;
};

export const BatchDeleteSuccessfulDeletion = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ResourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SignalType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      LocationHash: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "BatchDeleteSuccessfulDeletion" }),
);

export type BatchDeleteSuccessfulDeletion = {
  readonly ResourceArn?: typeof Schema_String.Type;
  readonly SignalType?: typeof Schema_String.Type;
  readonly LocationHash?: typeof Schema_String.Type;
};

export const ServiceLevelObjectiveBudgetReportError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_String.check(schemaPattern_3),
      Arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_6,
      ),
      ErrorCode: Schema_String,
      ErrorMessage: Schema_String,
    }).annotate({ identifier: "ServiceLevelObjectiveBudgetReportError" }),
  );

export type ServiceLevelObjectiveBudgetReportError = {
  readonly Name: typeof Schema_String.Type;
  readonly Arn: typeof Schema_String.Type;
  readonly ErrorCode: typeof Schema_String.Type;
  readonly ErrorMessage: typeof Schema_String.Type;
};

export const BatchUpdateExclusionWindowsError =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SloId: Schema_String.check(schemaPattern_4),
      ErrorCode: Schema_String,
      ErrorMessage: Schema_String,
    }).annotate({ identifier: "BatchUpdateExclusionWindowsError" }),
  );

export type BatchUpdateExclusionWindowsError = {
  readonly SloId: typeof Schema_String.Type;
  readonly ErrorCode: typeof Schema_String.Type;
  readonly ErrorMessage: typeof Schema_String.Type;
};

export const InstrumentationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InstrumentationType" }),
);

export type InstrumentationType = typeof Schema_String.Type;

export const DynamicInstrumentationSignalType =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "DynamicInstrumentationSignalType" }),
  );

export type DynamicInstrumentationSignalType = typeof Schema_String.Type;

export const DynamicInstrumentationAttributeFilterGroup =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(100)),
    ).check(
      Schema_isPropertyNames(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(50)),
      ).annotate({
        identifier: "DynamicInstrumentationAttributeFilterGroup",
        expected: "an object with property names matching the schema",
      }),
    ),
  );

export type DynamicInstrumentationAttributeFilterGroup = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    Value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = {
  readonly Key: typeof Schema_String.Type;
  readonly Value: typeof Schema_String.Type;
};

export const BurnRateConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LookBackWindowMinutes: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(10080).annotate({
        expected: "a value less than or equal to 10080",
      }),
    ),
  }).annotate({ identifier: "BurnRateConfiguration" }),
);

export type BurnRateConfiguration = {
  readonly LookBackWindowMinutes: typeof Schema_Number.Type;
};

export const DynamicInstrumentationDeletionStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "DynamicInstrumentationDeletionStatus",
    }),
  );

export type DynamicInstrumentationDeletionStatus = typeof Schema_String.Type;

export const InstrumentationConfigurationStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "InstrumentationConfigurationStatus",
    }),
  );

export type InstrumentationConfigurationStatus = typeof Schema_String.Type;

export const Attributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_7,
    ),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(4).annotate({
      expected: "a value with at most 4 entries",
    }),
    Schema_isPropertyNames(Schema_String.check(schemaPattern_8)).annotate({
      identifier: "Attributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Attributes = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const DetailLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DetailLevel" }),
);

export type DetailLevel = typeof Schema_String.Type;

export const GroupingAttributeDefinition = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GroupingName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_9,
      ),
      GroupingSourceKeys: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
              schemaPattern_9,
            ),
          ),
        ),
      ),
      DefaultGroupingValue: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_9,
          ),
        ),
      ),
    }).annotate({ identifier: "GroupingAttributeDefinition" }),
);

export type GroupingAttributeDefinition = {
  readonly GroupingName: typeof Schema_String.Type;
  readonly GroupingSourceKeys?: ReadonlyArray<typeof Schema_String.Type>;
  readonly DefaultGroupingValue?: typeof Schema_String.Type;
};

export const MetricSourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetricSourceType" }),
);

export type MetricSourceType = typeof Schema_String.Type;

export const AttributeFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributeFilterName: Schema_String.check(schemaPattern_10),
    AttributeFilterValues: Schema_Array(
      Schema_String.check(schemaPattern_10),
    ).check(Schema_isMaxLength(20)),
  }).annotate({ identifier: "AttributeFilter" }),
);

export type AttributeFilter = {
  readonly AttributeFilterName: typeof Schema_String.Type;
  readonly AttributeFilterValues: ReadonlyArray<typeof Schema_String.Type>;
};

export const BatchDeleteErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BatchDeleteErrorCode" }),
);

export type BatchDeleteErrorCode = typeof Schema_String.Type;

export const EvaluationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EvaluationType" }),
);

export type EvaluationType = typeof Schema_String.Type;

export const ServiceLevelObjectiveBudgetStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "ServiceLevelObjectiveBudgetStatus" }),
  );

export type ServiceLevelObjectiveBudgetStatus = typeof Schema_String.Type;

export const RecurrenceRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Expression: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "RecurrenceRule" }),
);

export type RecurrenceRule = {
  readonly Expression: typeof Schema_String.Type;
};

export const ServiceLevelIndicatorComparisonOperator: Schema_Codec<ServiceLevelIndicatorComparisonOperator> =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "ServiceLevelIndicatorComparisonOperator",
    }),
  );

export type ServiceLevelIndicatorComparisonOperator = typeof Schema_String.Type;

export const InstrumentationErrorCause = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InstrumentationErrorCause" }),
);

export type InstrumentationErrorCause = typeof Schema_String.Type;

export const AttributeMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "AttributeMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type AttributeMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const ServiceGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    GroupValue: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    GroupSource: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    GroupIdentifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "ServiceGroup" }),
);

export type ServiceGroup = {
  readonly GroupName: typeof Schema_String.Type;
  readonly GroupValue: typeof Schema_String.Type;
  readonly GroupSource: typeof Schema_String.Type;
  readonly GroupIdentifier: typeof Schema_String.Type;
};

export const ChangeEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChangeEventType" }),
);

export type ChangeEventType = typeof Schema_String.Type;

export const UnprocessedStatusEventFailureReason =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "UnprocessedStatusEventFailureReason",
    }),
  );

export type UnprocessedStatusEventFailureReason = typeof Schema_String.Type;

export const DurationUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DurationUnit" }),
);

export type DurationUnit = typeof Schema_String.Type;

export const ProgrammingLanguage = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProgrammingLanguage" }),
);

export type ProgrammingLanguage = typeof Schema_String.Type;

export const CaptureLimitsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxHits: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    MaxStringLength: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(255).annotate({
            expected: "a value less than or equal to 255",
          }),
        ),
      ),
    ),
    MaxCollectionWidth: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    MaxCollectionDepth: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    MaxStackFrames: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
    MaxStackTraceSize: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
    MaxObjectDepth: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    MaxFieldsPerObject: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(20).annotate({
            expected: "a value less than or equal to 20",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "CaptureLimitsConfig" }),
);

export type CaptureLimitsConfig = {
  readonly MaxHits?: typeof Schema_Number.Type;
  readonly MaxStringLength?: typeof Schema_Number.Type;
  readonly MaxCollectionWidth?: typeof Schema_Number.Type;
  readonly MaxCollectionDepth?: typeof Schema_Number.Type;
  readonly MaxStackFrames?: typeof Schema_Number.Type;
  readonly MaxStackTraceSize?: typeof Schema_Number.Type;
  readonly MaxObjectDepth?: typeof Schema_Number.Type;
  readonly MaxFieldsPerObject?: typeof Schema_Number.Type;
};

export const ServiceLevelIndicatorMetricType = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "ServiceLevelIndicatorMetricType" }),
);

export type ServiceLevelIndicatorMetricType = typeof Schema_String.Type;

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    Value: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
  }).annotate({ identifier: "Dimension" }),
);

export type Dimension = {
  readonly Name: typeof Schema_String.Type;
  readonly Value: typeof Schema_String.Type;
};

export const ServiceEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Environment: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    AwsAccountId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ServiceEntity" }),
);

export type ServiceEntity = {
  readonly Type?: typeof Schema_String.Type;
  readonly Name?: typeof Schema_String.Type;
  readonly Environment?: typeof Schema_String.Type;
  readonly AwsAccountId?: typeof Schema_String.Type;
};

export const ServiceLevelObjectiveEntity = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SloName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      SloArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ServiceLevelObjectiveEntity" }),
);

export type ServiceLevelObjectiveEntity = {
  readonly SloName?: typeof Schema_String.Type;
  readonly SloArn?: typeof Schema_String.Type;
};

export const CanaryEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CanaryName: Schema_String,
  }).annotate({ identifier: "CanaryEntity" }),
);

export type CanaryEntity = {
  readonly CanaryName: typeof Schema_String.Type;
};

export const DataMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "DataMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DataMap = Readonly<
  Record<typeof Schema_String.Type, typeof Schema_String.Type>
>;

export const Severity = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Severity" }),
);

export type Severity = typeof Schema_String.Type;

export const CompositeSliComponent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        OperationName: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
        ),
      }).annotate({ title: "OperationName" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CompositeSliComponent" }),
);

export type CompositeSliComponent = {
  readonly OperationName: typeof Schema_String.Type;
};

export const ConnectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionType" }),
);

export type ConnectionType = typeof Schema_String.Type;

export const SelectionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SelectionType" }),
);

export type SelectionType = typeof Schema_String.Type;

export const StandardUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StandardUnit" }),
);

export type StandardUnit = typeof Schema_String.Type;

export const BatchUpdateExclusionWindowsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SloIds: Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
      Errors: Schema_Array(BatchUpdateExclusionWindowsError).check(
        Schema_isMaxLength(10),
      ),
    }),
  );

export type BatchUpdateExclusionWindowsResponseContent = {
  readonly SloIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly Errors: ReadonlyArray<BatchUpdateExclusionWindowsError>;
};

export const ListInstrumentationConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Service: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      Environment: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      InstrumentationType: InstrumentationType,
      SyncedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 50 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListInstrumentationConfigurationsRequest = {
  readonly Service: typeof Schema_String.Type;
  readonly Environment: typeof Schema_String.Type;
  readonly InstrumentationType: InstrumentationType;
  readonly SyncedAt?: typeof Schema_Number.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const BatchDeleteScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Service: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    Environment: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    InstrumentationType: InstrumentationType,
  }).annotate({ identifier: "BatchDeleteScope" }),
);

export type BatchDeleteScope = {
  readonly Service: typeof Schema_String.Type;
  readonly Environment: typeof Schema_String.Type;
  readonly InstrumentationType: InstrumentationType;
};

export const BatchDeleteByResourceArns = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArns: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
    InstrumentationType: InstrumentationType,
  }).annotate({ identifier: "BatchDeleteByResourceArns" }),
);

export type BatchDeleteByResourceArns = {
  readonly ResourceArns: ReadonlyArray<typeof Schema_String.Type>;
  readonly InstrumentationType: InstrumentationType;
};

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent = {
  readonly Tags?: ReadonlyArray<Tag>;
};

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = {
  readonly ResourceArn: typeof Schema_String.Type;
  readonly Tags: ReadonlyArray<Tag>;
};

export const DeleteInstrumentationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeletionStatus: DynamicInstrumentationDeletionStatus,
    }),
  );

export type DeleteInstrumentationConfigurationResponseContent = {
  readonly DeletionStatus: DynamicInstrumentationDeletionStatus;
};

export const GetServiceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    KeyAttributes: Attributes,
  }),
);

export type GetServiceInput = {
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
  readonly KeyAttributes: Attributes;
};

export const ListEntityEventsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Entity: Attributes,
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 20 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListEntityEventsInput = {
  readonly Entity: Attributes;
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListServiceDependenciesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StartTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      KeyAttributes: Attributes,
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 20 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListServiceDependenciesInput = {
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
  readonly KeyAttributes: Attributes;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListServiceDependentsInput = ListServiceDependenciesInput;

export type ListServiceDependentsInput = {
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
  readonly KeyAttributes: Attributes;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListServiceOperationsInput = ListServiceDependenciesInput;

export type ListServiceOperationsInput = {
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
  readonly KeyAttributes: Attributes;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DependencyConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DependencyKeyAttributes: Attributes,
    DependencyOperationName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
  }).annotate({ identifier: "DependencyConfig" }),
);

export type DependencyConfig = {
  readonly DependencyKeyAttributes: Attributes;
  readonly DependencyOperationName: typeof Schema_String.Type;
};

export const MetricSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MetricSourceKeyAttributes: Attributes,
    MetricSourceAttributes: Schema_optionalKey(
      optionalRestJsonMember(Attributes),
    ),
  }).annotate({ identifier: "MetricSource" }),
);

export type MetricSource = {
  readonly MetricSourceKeyAttributes: Attributes;
  readonly MetricSourceAttributes?: Attributes;
};

export const Node = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyAttributes: Attributes,
    Name: Schema_String,
    NodeId: Schema_String,
    Operation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Duration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "Node" }),
);

export type Node = {
  readonly KeyAttributes: Attributes;
  readonly Name: typeof Schema_String.Type;
  readonly NodeId: typeof Schema_String.Type;
  readonly Operation?: typeof Schema_String.Type;
  readonly Type?: typeof Schema_String.Type;
  readonly Duration?: typeof Schema_Number.Type;
  readonly Status?: typeof Schema_String.Type;
};

export const ListGroupingAttributeDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GroupingAttributeDefinitions: Schema_Array(GroupingAttributeDefinition),
      UpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListGroupingAttributeDefinitionsResponseContent = {
  readonly GroupingAttributeDefinitions: ReadonlyArray<GroupingAttributeDefinition>;
  readonly UpdatedAt?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const PutGroupingConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      GroupingAttributeDefinitions: Schema_Array(GroupingAttributeDefinition),
    }),
);

export type PutGroupingConfigurationInput = {
  readonly GroupingAttributeDefinitions: ReadonlyArray<GroupingAttributeDefinition>;
};

export const GroupingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    GroupingAttributeDefinitions: Schema_Array(GroupingAttributeDefinition),
    UpdatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "GroupingConfiguration" }),
);

export type GroupingConfiguration = {
  readonly GroupingAttributeDefinitions: ReadonlyArray<GroupingAttributeDefinition>;
  readonly UpdatedAt: typeof Schema_Number.Type;
};

export const ListServiceStatesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 20 }).check(
          Schema_isFinite(),
          Schema_isLessThanOrEqualTo(250).annotate({
            expected: "a value less than or equal to 250",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IncludeLinkedAccounts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    AwsAccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    AttributeFilters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AttributeFilter).check(Schema_isMaxLength(20)),
      ),
    ),
  }),
);

export type ListServiceStatesInput = {
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly IncludeLinkedAccounts?: typeof Schema_Boolean.Type;
  readonly AwsAccountId?: typeof Schema_String.Type;
  readonly AttributeFilters?: ReadonlyArray<AttributeFilter>;
};

export const BatchDeleteError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    Code: BatchDeleteErrorCode,
    Message: Schema_String,
  }).annotate({ identifier: "BatchDeleteError" }),
);

export type BatchDeleteError = {
  readonly ResourceArn: typeof Schema_String.Type;
  readonly Code: BatchDeleteErrorCode;
  readonly Message: typeof Schema_String.Type;
};

export const InstrumentationStatusEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Time: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    ErrorCause: Schema_optionalKey(
      optionalRestJsonMember(InstrumentationErrorCause),
    ),
  }).annotate({ identifier: "InstrumentationStatusEvent" }),
);

export type InstrumentationStatusEvent = {
  readonly Time: typeof Schema_Number.Type;
  readonly ErrorCause?: InstrumentationErrorCause;
};

export const InstrumentationConfigurationStatusReport =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstrumentationType: InstrumentationType,
      SignalType: DynamicInstrumentationSignalType,
      LocationHash: Schema_String.check(
        Schema_isMinCodePoints(16),
        Schema_isMaxCodePoints(16),
      ),
      Status: InstrumentationConfigurationStatus,
      Time: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ErrorCause: Schema_optionalKey(
        optionalRestJsonMember(InstrumentationErrorCause),
      ),
    }).annotate({ identifier: "InstrumentationConfigurationStatusReport" }),
  );

export type InstrumentationConfigurationStatusReport = {
  readonly InstrumentationType: InstrumentationType;
  readonly SignalType: DynamicInstrumentationSignalType;
  readonly LocationHash: typeof Schema_String.Type;
  readonly Status: InstrumentationConfigurationStatus;
  readonly Time: typeof Schema_Number.Type;
  readonly ErrorCause?: InstrumentationErrorCause;
};

export const ChangeEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    AccountId: Schema_String.check(schemaPattern_5),
    Region: Schema_String,
    Entity: Attributes,
    ChangeEventType: ChangeEventType,
    EventId: Schema_String,
    UserName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EventName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ChangeEvent" }),
);

export type ChangeEvent = {
  readonly Timestamp: typeof Schema_Number.Type;
  readonly AccountId: typeof Schema_String.Type;
  readonly Region: typeof Schema_String.Type;
  readonly Entity: Attributes;
  readonly ChangeEventType: ChangeEventType;
  readonly EventId: typeof Schema_String.Type;
  readonly UserName?: typeof Schema_String.Type;
  readonly EventName?: typeof Schema_String.Type;
};

export const UnprocessedStatusEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstrumentationType: InstrumentationType,
    SignalType: DynamicInstrumentationSignalType,
    LocationHash: Schema_String.check(
      Schema_isMinCodePoints(16),
      Schema_isMaxCodePoints(16),
    ),
    Status: InstrumentationConfigurationStatus,
    Time: Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
    FailedReason: UnprocessedStatusEventFailureReason,
  }).annotate({ identifier: "UnprocessedStatusEvent" }),
);

export type UnprocessedStatusEvent = {
  readonly InstrumentationType: InstrumentationType;
  readonly SignalType: DynamicInstrumentationSignalType;
  readonly LocationHash: typeof Schema_String.Type;
  readonly Status: InstrumentationConfigurationStatus;
  readonly Time: typeof Schema_Number.Type;
  readonly FailedReason: UnprocessedStatusEventFailureReason;
};

export const Window = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DurationUnit: DurationUnit,
    Duration: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "Window" }),
);

export type Window = {
  readonly DurationUnit: DurationUnit;
  readonly Duration: typeof Schema_Number.Type;
};

export const RollingInterval = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DurationUnit: DurationUnit,
    Duration: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "RollingInterval" }),
);

export type RollingInterval = {
  readonly DurationUnit: DurationUnit;
  readonly Duration: typeof Schema_Number.Type;
};

export const CalendarInterval = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    DurationUnit: DurationUnit,
    Duration: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }).annotate({ identifier: "CalendarInterval" }),
);

export type CalendarInterval = {
  readonly StartTime: typeof Schema_Number.Type;
  readonly DurationUnit: DurationUnit;
  readonly Duration: typeof Schema_Number.Type;
};

export const CodeLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Language: ProgrammingLanguage,
    CodeUnit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    ClassName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ),
    ),
    MethodName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(80)),
      ),
    ),
    FilePath: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
    ),
    LineNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "CodeLocation" }),
);

export type CodeLocation = {
  readonly Language: ProgrammingLanguage;
  readonly CodeUnit?: typeof Schema_String.Type;
  readonly ClassName?: typeof Schema_String.Type;
  readonly MethodName?: typeof Schema_String.Type;
  readonly FilePath: typeof Schema_String.Type;
  readonly LineNumber?: typeof Schema_Number.Type;
};

export const CodeCaptureConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CaptureArguments: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(80),
          ),
        ).check(Schema_isMaxLength(10)),
      ),
    ),
    CaptureReturn: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    CaptureStackTrace: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    CaptureLocals: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(80),
          ),
        ).check(Schema_isMaxLength(20)),
      ),
    ),
    CaptureLimits: CaptureLimitsConfig,
  }).annotate({ identifier: "CodeCaptureConfiguration" }),
);

export type CodeCaptureConfiguration = {
  readonly CaptureArguments?: ReadonlyArray<typeof Schema_String.Type>;
  readonly CaptureReturn?: typeof Schema_Boolean.Type;
  readonly CaptureStackTrace?: typeof Schema_Boolean.Type;
  readonly CaptureLocals?: ReadonlyArray<typeof Schema_String.Type>;
  readonly CaptureLimits: CaptureLimitsConfig;
};

export const MetricReference = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Namespace: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_12,
    ),
    MetricType: Schema_String.check(schemaPattern_13),
    Dimensions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Dimension).check(Schema_isMaxLength(30)),
      ),
    ),
    MetricName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }).annotate({ identifier: "MetricReference" }),
);

export type MetricReference = {
  readonly Namespace: typeof Schema_String.Type;
  readonly MetricType: typeof Schema_String.Type;
  readonly Dimensions?: ReadonlyArray<Dimension>;
  readonly MetricName: typeof Schema_String.Type;
  readonly AccountId?: typeof Schema_String.Type;
};

export const Metric = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Namespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_12,
        ),
      ),
    ),
    MetricName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    Dimensions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Dimension).check(Schema_isMaxLength(30)),
      ),
    ),
  }).annotate({ identifier: "Metric" }),
);

export type Metric = {
  readonly Namespace?: typeof Schema_String.Type;
  readonly MetricName?: typeof Schema_String.Type;
  readonly Dimensions?: ReadonlyArray<Dimension>;
};

export const ServiceOperationEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Service: Schema_optionalKey(optionalRestJsonMember(ServiceEntity)),
    Operation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MetricType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ServiceOperationEntity" }),
);

export type ServiceOperationEntity = {
  readonly Service?: ServiceEntity;
  readonly Operation?: typeof Schema_String.Type;
  readonly MetricType?: typeof Schema_String.Type;
};

export const AuditorResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Auditor: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(10240)),
      ),
    ),
    Data: Schema_optionalKey(optionalRestJsonMember(DataMap)),
    Severity: Schema_optionalKey(optionalRestJsonMember(Severity)),
  }).annotate({ identifier: "AuditorResult" }),
);

export type AuditorResult = {
  readonly Auditor?: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly Data?: DataMap;
  readonly Severity?: Severity;
};

export const Edge = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SourceNodeId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    DestinationNodeId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Duration: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ConnectionType: Schema_optionalKey(optionalRestJsonMember(ConnectionType)),
  }).annotate({ identifier: "Edge" }),
);

export type Edge = {
  readonly SourceNodeId?: typeof Schema_String.Type;
  readonly DestinationNodeId?: typeof Schema_String.Type;
  readonly Duration?: typeof Schema_Number.Type;
  readonly ConnectionType?: ConnectionType;
};

export const SelectionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: SelectionType,
    Pattern: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_14)),
    ),
  }).annotate({ identifier: "SelectionConfig" }),
);

export type SelectionConfig = {
  readonly Type: SelectionType;
  readonly Pattern?: typeof Schema_String.Type;
};

export const BatchDeleteDeletionTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        Scope: BatchDeleteScope,
      }).annotate({ title: "Scope" }),
      Schema_Struct({
        ResourceArns: BatchDeleteByResourceArns,
      }).annotate({ title: "ResourceArns" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "BatchDeleteDeletionTarget" }),
);

export type BatchDeleteDeletionTarget =
  | {
      readonly Scope: BatchDeleteScope;
    }
  | {
      readonly ResourceArns: BatchDeleteByResourceArns;
    };

export const ListServiceLevelObjectivesInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      KeyAttributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
      OperationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      DependencyConfig: Schema_optionalKey(
        optionalRestJsonMember(DependencyConfig),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MetricSourceTypes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(MetricSourceType).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(3),
          ),
        ),
      ),
      IncludeLinkedAccounts: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      SloOwnerAwsAccountId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
      MetricSource: Schema_optionalKey(optionalRestJsonMember(MetricSource)),
    }),
);

export type ListServiceLevelObjectivesInput = {
  readonly KeyAttributes?: Attributes;
  readonly OperationName?: typeof Schema_String.Type;
  readonly DependencyConfig?: DependencyConfig;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MetricSourceTypes?: ReadonlyArray<MetricSourceType>;
  readonly IncludeLinkedAccounts?: typeof Schema_Boolean.Type;
  readonly SloOwnerAwsAccountId?: typeof Schema_String.Type;
  readonly MetricSource?: MetricSource;
};

export const PutGroupingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      GroupingConfiguration: GroupingConfiguration,
    }),
  );

export type PutGroupingConfigurationResponseContent = {
  readonly GroupingConfiguration: GroupingConfiguration;
};

export const BatchDeleteInstrumentationConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeletedCount: Schema_Number.check(Schema_isFinite()),
      SuccessfulDeletions: Schema_Array(BatchDeleteSuccessfulDeletion),
      Errors: Schema_Array(BatchDeleteError),
    }),
  );

export type BatchDeleteInstrumentationConfigurationsResponseContent = {
  readonly DeletedCount: typeof Schema_Number.Type;
  readonly SuccessfulDeletions: ReadonlyArray<BatchDeleteSuccessfulDeletion>;
  readonly Errors: ReadonlyArray<BatchDeleteError>;
};

export const ReportInstrumentationConfigurationStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Service: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      Environment: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      Configurations: Schema_Array(
        InstrumentationConfigurationStatusReport,
      ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
    }),
  );

export type ReportInstrumentationConfigurationStatusRequest = {
  readonly Service: typeof Schema_String.Type;
  readonly Environment: typeof Schema_String.Type;
  readonly Configurations: ReadonlyArray<InstrumentationConfigurationStatusReport>;
};

export const ListEntityEventsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StartTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ChangeEvents: Schema_Array(ChangeEvent).check(Schema_isMaxLength(250)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListEntityEventsResponseContent = {
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
  readonly ChangeEvents: ReadonlyArray<ChangeEvent>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ServiceState = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AttributeFilters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AttributeFilter).check(Schema_isMaxLength(20)),
      ),
    ),
    Service: Attributes,
    LatestChangeEvents: Schema_Array(ChangeEvent).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(1),
    ),
  }).annotate({ identifier: "ServiceState" }),
);

export type ServiceState = {
  readonly AttributeFilters?: ReadonlyArray<AttributeFilter>;
  readonly Service: Attributes;
  readonly LatestChangeEvents: ReadonlyArray<ChangeEvent>;
};

export const ReportInstrumentationConfigurationStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Service: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      Environment: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      UnprocessedStatusEvents: Schema_Array(UnprocessedStatusEvent),
    }),
  );

export type ReportInstrumentationConfigurationStatusResponseContent = {
  readonly Service: typeof Schema_String.Type;
  readonly Environment: typeof Schema_String.Type;
  readonly UnprocessedStatusEvents: ReadonlyArray<UnprocessedStatusEvent>;
};

export const ExclusionWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Window: Window,
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    RecurrenceRule: Schema_optionalKey(optionalRestJsonMember(RecurrenceRule)),
    Reason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
  }).annotate({ identifier: "ExclusionWindow" }),
);

export type ExclusionWindow = {
  readonly Window: Window;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly RecurrenceRule?: RecurrenceRule;
  readonly Reason?: typeof Schema_String.Type;
};

export const Interval = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        RollingInterval: RollingInterval,
      }).annotate({ title: "RollingInterval" }),
      Schema_Struct({
        CalendarInterval: CalendarInterval,
      }).annotate({ title: "CalendarInterval" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Interval" }),
);

export type Interval =
  | {
      readonly RollingInterval: RollingInterval;
    }
  | {
      readonly CalendarInterval: CalendarInterval;
    };

export const Location = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        CodeLocation: CodeLocation,
      }).annotate({ title: "CodeLocation" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "Location" }),
);

export type Location = {
  readonly CodeLocation: CodeLocation;
};

export const LocationIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        CodeLocation: CodeLocation,
      }).annotate({ title: "CodeLocation" }),
      Schema_Struct({
        LocationHash: Schema_String.check(
          Schema_isMinCodePoints(16),
          Schema_isMaxCodePoints(16),
        ),
      }).annotate({ title: "LocationHash" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "LocationIdentifier" }),
);

export type LocationIdentifier =
  | {
      readonly CodeLocation: CodeLocation;
    }
  | {
      readonly LocationHash: typeof Schema_String.Type;
    };

export const CaptureConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        CodeCapture: CodeCaptureConfiguration,
      }).annotate({ title: "CodeCapture" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "CaptureConfiguration" }),
);

export type CaptureConfiguration = {
  readonly CodeCapture: CodeCaptureConfiguration;
};

export const Service = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyAttributes: Attributes,
    AttributeMaps: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AttributeMap)),
    ),
    ServiceGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceGroup)),
    ),
    MetricReferences: Schema_Array(MetricReference),
    LogGroupReferences: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Attributes)),
    ),
  }).annotate({ identifier: "Service" }),
);

export type Service = {
  readonly KeyAttributes: Attributes;
  readonly AttributeMaps?: ReadonlyArray<AttributeMap>;
  readonly ServiceGroups?: ReadonlyArray<ServiceGroup>;
  readonly MetricReferences: ReadonlyArray<MetricReference>;
  readonly LogGroupReferences?: ReadonlyArray<Attributes>;
};

export const ServiceDependency = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OperationName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    DependencyKeyAttributes: Attributes,
    DependencyOperationName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    MetricReferences: Schema_Array(MetricReference),
  }).annotate({ identifier: "ServiceDependency" }),
);

export type ServiceDependency = {
  readonly OperationName: typeof Schema_String.Type;
  readonly DependencyKeyAttributes: Attributes;
  readonly DependencyOperationName: typeof Schema_String.Type;
  readonly MetricReferences: ReadonlyArray<MetricReference>;
};

export const ServiceDependent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OperationName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    DependentKeyAttributes: Attributes,
    DependentOperationName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
    MetricReferences: Schema_Array(MetricReference),
  }).annotate({ identifier: "ServiceDependent" }),
);

export type ServiceDependent = {
  readonly OperationName?: typeof Schema_String.Type;
  readonly DependentKeyAttributes: Attributes;
  readonly DependentOperationName?: typeof Schema_String.Type;
  readonly MetricReferences: ReadonlyArray<MetricReference>;
};

export const ServiceOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    MetricReferences: Schema_Array(MetricReference),
  }).annotate({ identifier: "ServiceOperation" }),
);

export type ServiceOperation = {
  readonly Name: typeof Schema_String.Type;
  readonly MetricReferences: ReadonlyArray<MetricReference>;
};

export const ServiceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyAttributes: Attributes,
    AttributeMaps: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AttributeMap)),
    ),
    MetricReferences: Schema_Array(MetricReference),
    ServiceGroups: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ServiceGroup)),
    ),
  }).annotate({ identifier: "ServiceSummary" }),
);

export type ServiceSummary = {
  readonly KeyAttributes: Attributes;
  readonly AttributeMaps?: ReadonlyArray<AttributeMap>;
  readonly MetricReferences: ReadonlyArray<MetricReference>;
  readonly ServiceGroups?: ReadonlyArray<ServiceGroup>;
};

export const MetricStat = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Metric: Metric,
    Period: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
    Stat: Schema_String,
    Unit: Schema_optionalKey(optionalRestJsonMember(StandardUnit)),
  }).annotate({ identifier: "MetricStat" }),
);

export type MetricStat = {
  readonly Metric: Metric;
  readonly Period: typeof Schema_Number.Type;
  readonly Stat: typeof Schema_String.Type;
  readonly Unit?: StandardUnit;
};

export const AuditTargetEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        Service: ServiceEntity,
      }).annotate({ title: "Service" }),
      Schema_Struct({
        Slo: ServiceLevelObjectiveEntity,
      }).annotate({ title: "Slo" }),
      Schema_Struct({
        ServiceOperation: ServiceOperationEntity,
      }).annotate({ title: "ServiceOperation" }),
      Schema_Struct({
        Canary: CanaryEntity,
      }).annotate({ title: "Canary" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "AuditTargetEntity" }),
);

export type AuditTargetEntity =
  | {
      readonly Service: ServiceEntity;
    }
  | {
      readonly Slo: ServiceLevelObjectiveEntity;
    }
  | {
      readonly ServiceOperation: ServiceOperationEntity;
    }
  | {
      readonly Canary: CanaryEntity;
    };

export const DependencyGraph = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Nodes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Node).check(Schema_isMaxLength(4))),
    ),
    Edges: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Edge))),
  }).annotate({ identifier: "DependencyGraph" }),
);

export type DependencyGraph = {
  readonly Nodes?: ReadonlyArray<Node>;
  readonly Edges?: ReadonlyArray<Edge>;
};

export const CompositeSliConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SelectionConfig: SelectionConfig,
    Components: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CompositeSliComponent).check(
          Schema_isMinLength(2),
          Schema_isMaxLength(20),
        ),
      ),
    ),
  }).annotate({ identifier: "CompositeSliConfig" }),
);

export type CompositeSliConfig = {
  readonly SelectionConfig: SelectionConfig;
  readonly Components?: ReadonlyArray<CompositeSliComponent>;
};

export const BatchDeleteInstrumentationConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DeletionTarget: BatchDeleteDeletionTarget,
    }),
  );

export type BatchDeleteInstrumentationConfigurationsRequest = {
  readonly DeletionTarget: BatchDeleteDeletionTarget;
};

export const ListServiceStatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StartTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ServiceStates: Schema_Array(ServiceState).check(Schema_isMaxLength(250)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListServiceStatesResponseContent = {
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
  readonly ServiceStates: ReadonlyArray<ServiceState>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const BatchUpdateExclusionWindowsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SloIds: Schema_Array(Schema_String).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(50),
      ),
      AddExclusionWindows: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ExclusionWindow).check(Schema_isMaxLength(10)),
        ),
      ),
      RemoveExclusionWindows: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ExclusionWindow).check(Schema_isMaxLength(10)),
        ),
      ),
    }),
  );

export type BatchUpdateExclusionWindowsInput = {
  readonly SloIds: ReadonlyArray<typeof Schema_String.Type>;
  readonly AddExclusionWindows?: ReadonlyArray<ExclusionWindow>;
  readonly RemoveExclusionWindows?: ReadonlyArray<ExclusionWindow>;
};

export const ListServiceLevelObjectiveExclusionWindowsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExclusionWindows: Schema_Array(ExclusionWindow).check(
        Schema_isMaxLength(10),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListServiceLevelObjectiveExclusionWindowsResponseContent = {
  readonly ExclusionWindows: ReadonlyArray<ExclusionWindow>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const Goal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Interval: Schema_optionalKey(optionalRestJsonMember(Interval)),
    AttainmentGoal: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    WarningThreshold: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Goal" }),
);

export type Goal = {
  readonly Interval?: Interval;
  readonly AttainmentGoal?: typeof Schema_Number.Type;
  readonly WarningThreshold?: typeof Schema_Number.Type;
};

export const GetInstrumentationConfigurationStatusResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Service: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      Environment: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      SignalType: DynamicInstrumentationSignalType,
      Location: Location,
      Status: InstrumentationConfigurationStatus,
      Events: Schema_Array(InstrumentationStatusEvent),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetInstrumentationConfigurationStatusResponseContent = {
  readonly Service: typeof Schema_String.Type;
  readonly Environment: typeof Schema_String.Type;
  readonly SignalType: DynamicInstrumentationSignalType;
  readonly Location: Location;
  readonly Status: InstrumentationConfigurationStatus;
  readonly Events: ReadonlyArray<InstrumentationStatusEvent>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const DeleteInstrumentationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstrumentationType: InstrumentationType,
      Service: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      Environment: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      SignalType: DynamicInstrumentationSignalType,
      LocationIdentifier: LocationIdentifier,
    }),
  );

export type DeleteInstrumentationConfigurationRequest = {
  readonly InstrumentationType: InstrumentationType;
  readonly Service: typeof Schema_String.Type;
  readonly Environment: typeof Schema_String.Type;
  readonly SignalType: DynamicInstrumentationSignalType;
  readonly LocationIdentifier: LocationIdentifier;
};

export const GetInstrumentationConfigurationRequest =
  DeleteInstrumentationConfigurationRequest;

export type GetInstrumentationConfigurationRequest = {
  readonly InstrumentationType: InstrumentationType;
  readonly Service: typeof Schema_String.Type;
  readonly Environment: typeof Schema_String.Type;
  readonly SignalType: DynamicInstrumentationSignalType;
  readonly LocationIdentifier: LocationIdentifier;
};

export const GetInstrumentationConfigurationStatusRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstrumentationType: InstrumentationType,
      Service: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      Environment: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      SignalType: DynamicInstrumentationSignalType,
      LocationIdentifier: LocationIdentifier,
      Status: Schema_optionalKey(
        optionalRestJsonMember(InstrumentationConfigurationStatus),
      ),
      StartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EndTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 60 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetInstrumentationConfigurationStatusRequest = {
  readonly InstrumentationType: InstrumentationType;
  readonly Service: typeof Schema_String.Type;
  readonly Environment: typeof Schema_String.Type;
  readonly SignalType: DynamicInstrumentationSignalType;
  readonly LocationIdentifier: LocationIdentifier;
  readonly Status?: InstrumentationConfigurationStatus;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const CreateInstrumentationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstrumentationType: InstrumentationType,
      Service: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      Environment: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      SignalType: DynamicInstrumentationSignalType,
      Location: Location,
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
          ),
        ),
      ),
      ExpiresAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AttributeFilters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DynamicInstrumentationAttributeFilterGroup).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      CaptureConfiguration: CaptureConfiguration,
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type CreateInstrumentationConfigurationRequest = {
  readonly InstrumentationType: InstrumentationType;
  readonly Service: typeof Schema_String.Type;
  readonly Environment: typeof Schema_String.Type;
  readonly SignalType: DynamicInstrumentationSignalType;
  readonly Location: Location;
  readonly Description?: typeof Schema_String.Type;
  readonly ExpiresAt?: typeof Schema_Number.Type;
  readonly AttributeFilters?: ReadonlyArray<DynamicInstrumentationAttributeFilterGroup>;
  readonly CaptureConfiguration: CaptureConfiguration;
  readonly Tags?: ReadonlyArray<Tag>;
};

export const CreateInstrumentationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstrumentationType: InstrumentationType,
      Service: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      Environment: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      SignalType: DynamicInstrumentationSignalType,
      Location: Location,
      LocationHash: Schema_String.check(
        Schema_isMinCodePoints(16),
        Schema_isMaxCodePoints(16),
      ),
      Description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ExpiresAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AttributeFilters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DynamicInstrumentationAttributeFilterGroup).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      CaptureConfiguration: CaptureConfiguration,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ARN: Schema_String.check(schemaPattern_2),
    }),
  );

export type CreateInstrumentationConfigurationResponseContent = {
  readonly InstrumentationType: InstrumentationType;
  readonly Service: typeof Schema_String.Type;
  readonly Environment: typeof Schema_String.Type;
  readonly SignalType: DynamicInstrumentationSignalType;
  readonly Location: Location;
  readonly LocationHash: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly ExpiresAt?: typeof Schema_Number.Type;
  readonly AttributeFilters?: ReadonlyArray<DynamicInstrumentationAttributeFilterGroup>;
  readonly CaptureConfiguration: CaptureConfiguration;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly ARN: typeof Schema_String.Type;
};

export const InstrumentationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      InstrumentationType: InstrumentationType,
      Service: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      Environment: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      SignalType: DynamicInstrumentationSignalType,
      Location: Location,
      LocationHash: Schema_String.check(
        Schema_isMinCodePoints(16),
        Schema_isMaxCodePoints(16),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
          ),
        ),
      ),
      ExpiresAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AttributeFilters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DynamicInstrumentationAttributeFilterGroup).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      CaptureConfiguration: CaptureConfiguration,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ARN: Schema_String.check(schemaPattern_2),
    }).annotate({ identifier: "InstrumentationConfiguration" }),
);

export type InstrumentationConfiguration = {
  readonly InstrumentationType: InstrumentationType;
  readonly Service: typeof Schema_String.Type;
  readonly Environment: typeof Schema_String.Type;
  readonly SignalType: DynamicInstrumentationSignalType;
  readonly Location: Location;
  readonly LocationHash: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly ExpiresAt?: typeof Schema_Number.Type;
  readonly AttributeFilters?: ReadonlyArray<DynamicInstrumentationAttributeFilterGroup>;
  readonly CaptureConfiguration: CaptureConfiguration;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly ARN: typeof Schema_String.Type;
};

export const InstrumentationConfigurationWithoutServiceEnv =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InstrumentationType: InstrumentationType,
      SignalType: DynamicInstrumentationSignalType,
      Location: Location,
      LocationHash: Schema_String.check(
        Schema_isMinCodePoints(16),
        Schema_isMaxCodePoints(16),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(50),
          ),
        ),
      ),
      ExpiresAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AttributeFilters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(DynamicInstrumentationAttributeFilterGroup).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(10),
          ),
        ),
      ),
      CaptureConfiguration: CaptureConfiguration,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ARN: Schema_String.check(schemaPattern_2),
    }).annotate({
      identifier: "InstrumentationConfigurationWithoutServiceEnv",
    }),
  );

export type InstrumentationConfigurationWithoutServiceEnv = {
  readonly InstrumentationType: InstrumentationType;
  readonly SignalType: DynamicInstrumentationSignalType;
  readonly Location: Location;
  readonly LocationHash: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly ExpiresAt?: typeof Schema_Number.Type;
  readonly AttributeFilters?: ReadonlyArray<DynamicInstrumentationAttributeFilterGroup>;
  readonly CaptureConfiguration: CaptureConfiguration;
  readonly CreatedAt: typeof Schema_Number.Type;
  readonly ARN: typeof Schema_String.Type;
};

export const GetServiceResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Service: Service,
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LogGroupReferences: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Attributes)),
    ),
  }),
);

export type GetServiceResponseContent = {
  readonly Service: Service;
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
  readonly LogGroupReferences?: ReadonlyArray<Attributes>;
};

export const ListServiceDependenciesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StartTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ServiceDependencies: Schema_Array(ServiceDependency).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListServiceDependenciesResponseContent = {
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
  readonly ServiceDependencies: ReadonlyArray<ServiceDependency>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListServiceDependentsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StartTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ServiceDependents: Schema_Array(ServiceDependent).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListServiceDependentsResponseContent = {
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
  readonly ServiceDependents: ReadonlyArray<ServiceDependent>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListServiceOperationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StartTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ServiceOperations: Schema_Array(ServiceOperation).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(100),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListServiceOperationsResponseContent = {
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
  readonly ServiceOperations: ReadonlyArray<ServiceOperation>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ListServicesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StartTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ServiceSummaries: Schema_Array(ServiceSummary),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListServicesResponseContent = {
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
  readonly ServiceSummaries: ReadonlyArray<ServiceSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const MetricDataQuery = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
    MetricStat: Schema_optionalKey(optionalRestJsonMember(MetricStat)),
    Expression: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    Label: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ReturnData: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Period: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    AccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(255)),
      ),
    ),
  }).annotate({ identifier: "MetricDataQuery" }),
);

export type MetricDataQuery = {
  readonly Id: typeof Schema_String.Type;
  readonly MetricStat?: MetricStat;
  readonly Expression?: typeof Schema_String.Type;
  readonly Label?: typeof Schema_String.Type;
  readonly ReturnData?: typeof Schema_Boolean.Type;
  readonly Period?: typeof Schema_Number.Type;
  readonly AccountId?: typeof Schema_String.Type;
};

export const AuditTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_String,
    Data: AuditTargetEntity,
  }).annotate({ identifier: "AuditTarget" }),
);

export type AuditTarget = {
  readonly Type: typeof Schema_String.Type;
  readonly Data: AuditTargetEntity;
};

export const ServiceLevelObjectiveSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_6,
      ),
      Name: Schema_String.check(schemaPattern_3),
      KeyAttributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
      OperationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      DependencyConfig: Schema_optionalKey(
        optionalRestJsonMember(DependencyConfig),
      ),
      CreatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EvaluationType: Schema_optionalKey(
        optionalRestJsonMember(EvaluationType),
      ),
      MetricSourceType: Schema_optionalKey(
        optionalRestJsonMember(MetricSourceType),
      ),
      MetricSource: Schema_optionalKey(optionalRestJsonMember(MetricSource)),
      CompositeSliConfig: Schema_optionalKey(
        optionalRestJsonMember(CompositeSliConfig),
      ),
    }).annotate({ identifier: "ServiceLevelObjectiveSummary" }),
);

export type ServiceLevelObjectiveSummary = {
  readonly Arn: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly KeyAttributes?: Attributes;
  readonly OperationName?: typeof Schema_String.Type;
  readonly DependencyConfig?: DependencyConfig;
  readonly CreatedTime?: typeof Schema_Number.Type;
  readonly EvaluationType?: EvaluationType;
  readonly MetricSourceType?: MetricSourceType;
  readonly MetricSource?: MetricSource;
  readonly CompositeSliConfig?: CompositeSliConfig;
};

export const GetInstrumentationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Configuration: InstrumentationConfiguration,
    }),
  );

export type GetInstrumentationConfigurationResponseContent = {
  readonly Configuration: InstrumentationConfiguration;
};

export const ListInstrumentationConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Service: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      Environment: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      Changed: Schema_Boolean,
      LatestConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(InstrumentationConfigurationWithoutServiceEnv),
        ),
      ),
      SyncedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      SyncInterval: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(60).annotate({
          expected: "a value greater than or equal to 60",
        }),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListInstrumentationConfigurationsResponseContent = {
  readonly Service: typeof Schema_String.Type;
  readonly Environment: typeof Schema_String.Type;
  readonly Changed: typeof Schema_Boolean.Type;
  readonly LatestConfigurations?: ReadonlyArray<InstrumentationConfigurationWithoutServiceEnv>;
  readonly SyncedAt: typeof Schema_Number.Type;
  readonly SyncInterval: typeof Schema_Number.Type;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ServiceLevelIndicatorMetricConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KeyAttributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
      OperationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      MetricType: Schema_optionalKey(
        optionalRestJsonMember(ServiceLevelIndicatorMetricType),
      ),
      MetricName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      Statistic: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(20),
            schemaPattern_11,
          ),
        ),
      ),
      PeriodSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(60).annotate({
              expected: "a value greater than or equal to 60",
            }),
            Schema_isLessThanOrEqualTo(900).annotate({
              expected: "a value less than or equal to 900",
            }),
          ),
        ),
      ),
      MetricSource: Schema_optionalKey(optionalRestJsonMember(MetricSource)),
      MetricDataQueries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MetricDataQuery)),
      ),
      DependencyConfig: Schema_optionalKey(
        optionalRestJsonMember(DependencyConfig),
      ),
      CompositeSliConfig: Schema_optionalKey(
        optionalRestJsonMember(CompositeSliConfig),
      ),
    }).annotate({ identifier: "ServiceLevelIndicatorMetricConfig" }),
  );

export type ServiceLevelIndicatorMetricConfig = {
  readonly KeyAttributes?: Attributes;
  readonly OperationName?: typeof Schema_String.Type;
  readonly MetricType?: ServiceLevelIndicatorMetricType;
  readonly MetricName?: typeof Schema_String.Type;
  readonly Statistic?: typeof Schema_String.Type;
  readonly PeriodSeconds?: typeof Schema_Number.Type;
  readonly MetricSource?: MetricSource;
  readonly MetricDataQueries?: ReadonlyArray<MetricDataQuery>;
  readonly DependencyConfig?: DependencyConfig;
  readonly CompositeSliConfig?: CompositeSliConfig;
};

export const MetricGraph = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MetricDataQueries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MetricDataQuery)),
    ),
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "MetricGraph" }),
);

export type MetricGraph = {
  readonly MetricDataQueries?: ReadonlyArray<MetricDataQuery>;
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
};

export const ServiceLevelIndicatorMetric = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      KeyAttributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
      OperationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      MetricType: Schema_optionalKey(
        optionalRestJsonMember(ServiceLevelIndicatorMetricType),
      ),
      MetricDataQueries: Schema_Array(MetricDataQuery),
      DependencyConfig: Schema_optionalKey(
        optionalRestJsonMember(DependencyConfig),
      ),
      MetricSource: Schema_optionalKey(optionalRestJsonMember(MetricSource)),
      CompositeSliConfig: Schema_optionalKey(
        optionalRestJsonMember(CompositeSliConfig),
      ),
    }).annotate({ identifier: "ServiceLevelIndicatorMetric" }),
);

export type ServiceLevelIndicatorMetric = {
  readonly KeyAttributes?: Attributes;
  readonly OperationName?: typeof Schema_String.Type;
  readonly MetricType?: ServiceLevelIndicatorMetricType;
  readonly MetricDataQueries: ReadonlyArray<MetricDataQuery>;
  readonly DependencyConfig?: DependencyConfig;
  readonly MetricSource?: MetricSource;
  readonly CompositeSliConfig?: CompositeSliConfig;
};

export const MonitoredRequestCountMetricDataQueries =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Union(
      [
        Schema_Struct({
          GoodCountMetric: Schema_Array(MetricDataQuery),
        }).annotate({ title: "GoodCountMetric" }),
        Schema_Struct({
          BadCountMetric: Schema_Array(MetricDataQuery),
        }).annotate({ title: "BadCountMetric" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "MonitoredRequestCountMetricDataQueries" }),
  );

export type MonitoredRequestCountMetricDataQueries =
  | {
      readonly GoodCountMetric: ReadonlyArray<MetricDataQuery>;
    }
  | {
      readonly BadCountMetric: ReadonlyArray<MetricDataQuery>;
    };

export const ListAuditFindingsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StartTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    EndTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Auditors: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    AuditTargets: Schema_Array(AuditTarget).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(10),
    ),
    DetailLevel: Schema_optionalKey(optionalRestJsonMember(DetailLevel)),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
  }),
);

export type ListAuditFindingsInput = {
  readonly StartTime: typeof Schema_Number.Type;
  readonly EndTime: typeof Schema_Number.Type;
  readonly Auditors?: ReadonlyArray<typeof Schema_String.Type>;
  readonly AuditTargets: ReadonlyArray<AuditTarget>;
  readonly DetailLevel?: DetailLevel;
  readonly NextToken?: typeof Schema_String.Type;
  readonly MaxResults?: typeof Schema_Number.Type;
};

export const ListServiceLevelObjectivesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SloSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ServiceLevelObjectiveSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListServiceLevelObjectivesResponseContent = {
  readonly SloSummaries?: ReadonlyArray<ServiceLevelObjectiveSummary>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const ServiceLevelIndicatorConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SliMetricConfig: ServiceLevelIndicatorMetricConfig,
      MetricThreshold: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
          ),
        ),
      ),
      ComparisonOperator: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_suspend(
            (): Schema_Codec<ServiceLevelIndicatorComparisonOperator> =>
              ServiceLevelIndicatorComparisonOperator,
          ).annotate({ default: "LessThan" }),
        ),
      ),
    }).annotate({ identifier: "ServiceLevelIndicatorConfig" }),
);

export type ServiceLevelIndicatorConfig = {
  readonly SliMetricConfig: ServiceLevelIndicatorMetricConfig;
  readonly MetricThreshold?: typeof Schema_Number.Type;
  readonly ComparisonOperator?: ServiceLevelIndicatorComparisonOperator;
};

export const AuditFinding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    KeyAttributes: Attributes,
    AuditorResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AuditorResult).check(Schema_isMaxLength(5)),
      ),
    ),
    Operation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MetricGraph: Schema_optionalKey(optionalRestJsonMember(MetricGraph)),
    DependencyGraph: Schema_optionalKey(
      optionalRestJsonMember(DependencyGraph),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AuditFinding" }),
);

export type AuditFinding = {
  readonly KeyAttributes: Attributes;
  readonly AuditorResults?: ReadonlyArray<AuditorResult>;
  readonly Operation?: typeof Schema_String.Type;
  readonly MetricGraph?: MetricGraph;
  readonly DependencyGraph?: DependencyGraph;
  readonly Type?: typeof Schema_String.Type;
};

export const ServiceLevelIndicator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SliMetric: ServiceLevelIndicatorMetric,
    MetricThreshold: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ComparisonOperator: ServiceLevelIndicatorComparisonOperator,
  }).annotate({ identifier: "ServiceLevelIndicator" }),
);

export type ServiceLevelIndicator = {
  readonly SliMetric: ServiceLevelIndicatorMetric;
  readonly MetricThreshold: typeof Schema_Number.Type;
  readonly ComparisonOperator: ServiceLevelIndicatorComparisonOperator;
};

export const RequestBasedServiceLevelIndicatorMetricConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KeyAttributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
      OperationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      MetricType: Schema_optionalKey(
        optionalRestJsonMember(ServiceLevelIndicatorMetricType),
      ),
      TotalRequestCountMetric: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MetricDataQuery)),
      ),
      MonitoredRequestCountMetric: Schema_optionalKey(
        optionalRestJsonMember(MonitoredRequestCountMetricDataQueries),
      ),
      DependencyConfig: Schema_optionalKey(
        optionalRestJsonMember(DependencyConfig),
      ),
      MetricSource: Schema_optionalKey(optionalRestJsonMember(MetricSource)),
      MetricName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      CompositeSliConfig: Schema_optionalKey(
        optionalRestJsonMember(CompositeSliConfig),
      ),
    }).annotate({
      identifier: "RequestBasedServiceLevelIndicatorMetricConfig",
    }),
  );

export type RequestBasedServiceLevelIndicatorMetricConfig = {
  readonly KeyAttributes?: Attributes;
  readonly OperationName?: typeof Schema_String.Type;
  readonly MetricType?: ServiceLevelIndicatorMetricType;
  readonly TotalRequestCountMetric?: ReadonlyArray<MetricDataQuery>;
  readonly MonitoredRequestCountMetric?: MonitoredRequestCountMetricDataQueries;
  readonly DependencyConfig?: DependencyConfig;
  readonly MetricSource?: MetricSource;
  readonly MetricName?: typeof Schema_String.Type;
  readonly CompositeSliConfig?: CompositeSliConfig;
};

export const RequestBasedServiceLevelIndicatorMetric =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KeyAttributes: Schema_optionalKey(optionalRestJsonMember(Attributes)),
      OperationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      MetricType: Schema_optionalKey(
        optionalRestJsonMember(ServiceLevelIndicatorMetricType),
      ),
      TotalRequestCountMetric: Schema_Array(MetricDataQuery),
      MonitoredRequestCountMetric: MonitoredRequestCountMetricDataQueries,
      DependencyConfig: Schema_optionalKey(
        optionalRestJsonMember(DependencyConfig),
      ),
      MetricSource: Schema_optionalKey(optionalRestJsonMember(MetricSource)),
      CompositeSliConfig: Schema_optionalKey(
        optionalRestJsonMember(CompositeSliConfig),
      ),
    }).annotate({ identifier: "RequestBasedServiceLevelIndicatorMetric" }),
  );

export type RequestBasedServiceLevelIndicatorMetric = {
  readonly KeyAttributes?: Attributes;
  readonly OperationName?: typeof Schema_String.Type;
  readonly MetricType?: ServiceLevelIndicatorMetricType;
  readonly TotalRequestCountMetric: ReadonlyArray<MetricDataQuery>;
  readonly MonitoredRequestCountMetric: MonitoredRequestCountMetricDataQueries;
  readonly DependencyConfig?: DependencyConfig;
  readonly MetricSource?: MetricSource;
  readonly CompositeSliConfig?: CompositeSliConfig;
};

export const ListAuditFindingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StartTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      EndTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      AuditFindings: Schema_Array(AuditFinding).check(Schema_isMaxLength(10)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListAuditFindingsResponseContent = {
  readonly StartTime?: typeof Schema_Number.Type;
  readonly EndTime?: typeof Schema_Number.Type;
  readonly AuditFindings: ReadonlyArray<AuditFinding>;
  readonly NextToken?: typeof Schema_String.Type;
};

export const RequestBasedServiceLevelIndicatorConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RequestBasedSliMetricConfig:
        RequestBasedServiceLevelIndicatorMetricConfig,
      MetricThreshold: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ComparisonOperator: Schema_optionalKey(
        optionalRestJsonMember(ServiceLevelIndicatorComparisonOperator),
      ),
    }).annotate({ identifier: "RequestBasedServiceLevelIndicatorConfig" }),
  );

export type RequestBasedServiceLevelIndicatorConfig = {
  readonly RequestBasedSliMetricConfig: RequestBasedServiceLevelIndicatorMetricConfig;
  readonly MetricThreshold?: typeof Schema_Number.Type;
  readonly ComparisonOperator?: ServiceLevelIndicatorComparisonOperator;
};

export const RequestBasedServiceLevelIndicator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      RequestBasedSliMetric: RequestBasedServiceLevelIndicatorMetric,
      MetricThreshold: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ComparisonOperator: Schema_optionalKey(
        optionalRestJsonMember(ServiceLevelIndicatorComparisonOperator),
      ),
    }).annotate({ identifier: "RequestBasedServiceLevelIndicator" }),
  );

export type RequestBasedServiceLevelIndicator = {
  readonly RequestBasedSliMetric: RequestBasedServiceLevelIndicatorMetric;
  readonly MetricThreshold?: typeof Schema_Number.Type;
  readonly ComparisonOperator?: ServiceLevelIndicatorComparisonOperator;
};

export const CreateServiceLevelObjectiveInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_String.check(schemaPattern_3),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      SliConfig: Schema_optionalKey(
        optionalRestJsonMember(ServiceLevelIndicatorConfig),
      ),
      RequestBasedSliConfig: Schema_optionalKey(
        optionalRestJsonMember(RequestBasedServiceLevelIndicatorConfig),
      ),
      Goal: Schema_optionalKey(optionalRestJsonMember(Goal)),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      BurnRateConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(BurnRateConfiguration).check(Schema_isMaxLength(10)),
        ),
      ),
      CreateRecommendedSlo: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      AutoInvestigationEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type CreateServiceLevelObjectiveInput = {
  readonly Name: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly SliConfig?: ServiceLevelIndicatorConfig;
  readonly RequestBasedSliConfig?: RequestBasedServiceLevelIndicatorConfig;
  readonly Goal?: Goal;
  readonly Tags?: ReadonlyArray<Tag>;
  readonly BurnRateConfigurations?: ReadonlyArray<BurnRateConfiguration>;
  readonly CreateRecommendedSlo?: typeof Schema_Boolean.Type;
  readonly AutoInvestigationEnabled?: typeof Schema_Boolean.Type;
};

export const UpdateServiceLevelObjectiveInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String.check(schemaPattern_4),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      SliConfig: Schema_optionalKey(
        optionalRestJsonMember(ServiceLevelIndicatorConfig),
      ),
      RequestBasedSliConfig: Schema_optionalKey(
        optionalRestJsonMember(RequestBasedServiceLevelIndicatorConfig),
      ),
      Goal: Schema_optionalKey(optionalRestJsonMember(Goal)),
      BurnRateConfigurations: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(BurnRateConfiguration).check(Schema_isMaxLength(10)),
        ),
      ),
      AutoInvestigationEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type UpdateServiceLevelObjectiveInput = {
  readonly Id: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly SliConfig?: ServiceLevelIndicatorConfig;
  readonly RequestBasedSliConfig?: RequestBasedServiceLevelIndicatorConfig;
  readonly Goal?: Goal;
  readonly BurnRateConfigurations?: ReadonlyArray<BurnRateConfiguration>;
  readonly AutoInvestigationEnabled?: typeof Schema_Boolean.Type;
};

export const ServiceLevelObjectiveBudgetReport =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(2048),
        schemaPattern_6,
      ),
      Name: Schema_String.check(schemaPattern_3),
      EvaluationType: Schema_optionalKey(
        optionalRestJsonMember(EvaluationType),
      ),
      BudgetStatus: ServiceLevelObjectiveBudgetStatus,
      Attainment: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      TotalBudgetSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      BudgetSecondsRemaining: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      TotalBudgetRequests: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      BudgetRequestsRemaining: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      Sli: Schema_optionalKey(optionalRestJsonMember(ServiceLevelIndicator)),
      RequestBasedSli: Schema_optionalKey(
        optionalRestJsonMember(RequestBasedServiceLevelIndicator),
      ),
      Goal: Schema_optionalKey(optionalRestJsonMember(Goal)),
    }).annotate({ identifier: "ServiceLevelObjectiveBudgetReport" }),
  );

export type ServiceLevelObjectiveBudgetReport = {
  readonly Arn: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly EvaluationType?: EvaluationType;
  readonly BudgetStatus: ServiceLevelObjectiveBudgetStatus;
  readonly Attainment?: typeof Schema_Number.Type;
  readonly TotalBudgetSeconds?: typeof Schema_Number.Type;
  readonly BudgetSecondsRemaining?: typeof Schema_Number.Type;
  readonly TotalBudgetRequests?: typeof Schema_Number.Type;
  readonly BudgetRequestsRemaining?: typeof Schema_Number.Type;
  readonly Sli?: ServiceLevelIndicator;
  readonly RequestBasedSli?: RequestBasedServiceLevelIndicator;
  readonly Goal?: Goal;
};

export const ServiceLevelObjective = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Arn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    Name: Schema_String.check(schemaPattern_3),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    CreatedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    LastUpdatedTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Sli: Schema_optionalKey(optionalRestJsonMember(ServiceLevelIndicator)),
    RequestBasedSli: Schema_optionalKey(
      optionalRestJsonMember(RequestBasedServiceLevelIndicator),
    ),
    EvaluationType: Schema_optionalKey(optionalRestJsonMember(EvaluationType)),
    Goal: Goal,
    BurnRateConfigurations: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(BurnRateConfiguration).check(Schema_isMaxLength(10)),
      ),
    ),
    MetricSourceType: Schema_optionalKey(
      optionalRestJsonMember(MetricSourceType),
    ),
    AutoInvestigationEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "ServiceLevelObjective" }),
);

export type ServiceLevelObjective = {
  readonly Arn: typeof Schema_String.Type;
  readonly Name: typeof Schema_String.Type;
  readonly Description?: typeof Schema_String.Type;
  readonly CreatedTime: typeof Schema_Number.Type;
  readonly LastUpdatedTime: typeof Schema_Number.Type;
  readonly Sli?: ServiceLevelIndicator;
  readonly RequestBasedSli?: RequestBasedServiceLevelIndicator;
  readonly EvaluationType?: EvaluationType;
  readonly Goal: Goal;
  readonly BurnRateConfigurations?: ReadonlyArray<BurnRateConfiguration>;
  readonly MetricSourceType?: MetricSourceType;
  readonly AutoInvestigationEnabled?: typeof Schema_Boolean.Type;
};

export const BatchGetServiceLevelObjectiveBudgetReportResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Timestamp: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Reports: Schema_Array(ServiceLevelObjectiveBudgetReport).check(
        Schema_isMaxLength(50),
      ),
      Errors: Schema_Array(ServiceLevelObjectiveBudgetReportError).check(
        Schema_isMaxLength(50),
      ),
    }),
  );

export type BatchGetServiceLevelObjectiveBudgetReportResponseContent = {
  readonly Timestamp: typeof Schema_Number.Type;
  readonly Reports: ReadonlyArray<ServiceLevelObjectiveBudgetReport>;
  readonly Errors: ReadonlyArray<ServiceLevelObjectiveBudgetReportError>;
};

export const CreateServiceLevelObjectiveResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Slo: ServiceLevelObjective,
    }),
  );

export type CreateServiceLevelObjectiveResponseContent = {
  readonly Slo: ServiceLevelObjective;
};

export const GetServiceLevelObjectiveResponseContent =
  CreateServiceLevelObjectiveResponseContent;

export type GetServiceLevelObjectiveResponseContent = {
  readonly Slo: ServiceLevelObjective;
};

export const UpdateServiceLevelObjectiveResponseContent =
  CreateServiceLevelObjectiveResponseContent;

export type UpdateServiceLevelObjectiveResponseContent = {
  readonly Slo: ServiceLevelObjective;
};
