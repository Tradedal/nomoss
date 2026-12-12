// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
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
  Json as Schema_Json,
  makeFilterGroup as Schema_makeFilterGroup,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9][\\w!@#.-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\w/!@#+=.-]*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w/!@#+=.-]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:aws:kms:.*:[0-9]+:", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ -~]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:aws:appflow:.*:[0-9]+:", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w!@#\\-.?,\\s]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\w/!@#+=,.-]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:aws:.*:.*:[0-9]+:", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\w+-=\\.:/@]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(https?|ftp|file):\\/\\/[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]$",
      "u",
    ),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:aws:iam:.*:[0-9]+:", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\u0020-\\uD7FF\\uE000-\\uFFFD\\uD800\\uDC00-\\uDBFF\\uDFFF\\t]*$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w/-]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^$|com.amazonaws.vpce.[\\w/!:@#.\\-]+$", "u"),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(https?):\\/\\/[-a-zA-Z0-9+&@#/%?=~_|!:,.;]*[-a-zA-Z0-9+&@#/%=~_|]$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d{3}$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_]*$", "u")),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws:secretsmanager:.*:[0-9]+:", "u"),
  ),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9_=]+)\\.([a-zA-Z0-9_=]+)\\.([a-zA-Z0-9_\\-\\+\\/=]*)$",
      "u",
    ),
  ),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\w_-]+$", "u")),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(upsolver-appflow)\\S*$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9\\-._~]+$", "u")),
);

export const CancelFlowExecutionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      flowName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      executionIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
        ),
      ),
    }),
);

export type CancelFlowExecutionsRequest =
  typeof CancelFlowExecutionsRequest.Type;

export const CancelFlowExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      invalidExecutions: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_2,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
        ),
      ),
    }),
  );

export type CancelFlowExecutionsResponseContent =
  typeof CancelFlowExecutionsResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const CreateConnectorProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectorProfileArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type CreateConnectorProfileResponseContent =
  typeof CreateConnectorProfileResponseContent.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const ConnectorAuthenticationException = AccessDeniedException;

export type ConnectorAuthenticationException =
  typeof ConnectorAuthenticationException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ConnectorServerException = AccessDeniedException;

export type ConnectorServerException = typeof ConnectorServerException.Type;

export const DeleteConnectorProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      connectorProfileName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
      forceDelete: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }),
);

export type DeleteConnectorProfileRequest =
  typeof DeleteConnectorProfileRequest.Type;

export const DeleteFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    flowName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    forceDelete: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type DeleteFlowRequest = typeof DeleteFlowRequest.Type;

export const DescribeFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    flowName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
  }),
);

export type DescribeFlowRequest = typeof DescribeFlowRequest.Type;

export const DescribeFlowExecutionRecordsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      flowName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type DescribeFlowExecutionRecordsRequest =
  typeof DescribeFlowExecutionRecordsRequest.Type;

export const ListConnectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListConnectorsRequest = typeof ListConnectorsRequest.Type;

export const ListFlowsRequest = ListConnectorsRequest;

export type ListFlowsRequest = typeof ListFlowsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_10,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RegisterConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectorArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_10,
          ),
        ),
      ),
    }),
  );

export type RegisterConnectorResponseContent =
  typeof RegisterConnectorResponseContent.Type;

export const StartFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    flowName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type StartFlowRequest = typeof StartFlowRequest.Type;

export const StopFlowRequest = DescribeFlowRequest;

export type StopFlowRequest = typeof StopFlowRequest.Type;

export const UnsupportedOperationException = AccessDeniedException;

export type UnsupportedOperationException =
  typeof UnsupportedOperationException.Type;

export const UnregisterConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectorLabel: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    forceDelete: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type UnregisterConnectorRequest = typeof UnregisterConnectorRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_10,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_11,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateConnectorProfileResponseContent =
  CreateConnectorProfileResponseContent;

export type UpdateConnectorProfileResponseContent =
  typeof UpdateConnectorProfileResponseContent.Type;

export const UpdateConnectorRegistrationResponseContent =
  RegisterConnectorResponseContent;

export type UpdateConnectorRegistrationResponseContent =
  typeof UpdateConnectorRegistrationResponseContent.Type;

export const ConnectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorType" }),
);

export type ConnectorType = typeof ConnectorType.Type;

export const ConnectionMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectionMode" }),
);

export type ConnectionMode = typeof ConnectionMode.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_13,
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_11,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const FlowStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FlowStatus" }),
);

export type FlowStatus = typeof FlowStatus.Type;

export const ConnectorProvisioningType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorProvisioningType" }),
);

export type ConnectorProvisioningType = typeof ConnectorProvisioningType.Type;

export const TriggerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TriggerType" }),
);

export type TriggerType = typeof TriggerType.Type;

export const IncrementalPullConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    datetimeTypeFieldName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_12,
        ),
      ),
    ),
  }).annotate({ identifier: "IncrementalPullConfig" }),
);

export type IncrementalPullConfig = typeof IncrementalPullConfig.Type;

export const TaskType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TaskType" }),
);

export type TaskType = typeof TaskType.Type;

export const TaskPropertiesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_15,
    ),
  ).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "TaskPropertiesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TaskPropertiesMap = typeof TaskPropertiesMap.Type;

export const GlueDataCatalogConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_16,
    ),
    databaseName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(255),
      schemaPattern_17,
    ),
    tablePrefix: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
      schemaPattern_17,
    ),
  }).annotate({ identifier: "GlueDataCatalogConfig" }),
);

export type GlueDataCatalogConfig = typeof GlueDataCatalogConfig.Type;

export const ScheduleFrequencyType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScheduleFrequencyType" }),
);

export type ScheduleFrequencyType = typeof ScheduleFrequencyType.Type;

export const ConnectorRuntimeSetting = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    dataType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    isRequired: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    label: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
    scope: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    connectorSuppliedValueOptions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ConnectorRuntimeSetting" }),
);

export type ConnectorRuntimeSetting = typeof ConnectorRuntimeSetting.Type;

export const Operators = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Operators" }),
);

export type Operators = typeof Operators.Type;

export const WriteOperationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WriteOperationType" }),
);

export type WriteOperationType = typeof WriteOperationType.Type;

export const SupportedDataTransferType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SupportedDataTransferType" }),
);

export type SupportedDataTransferType = typeof SupportedDataTransferType.Type;

export const SourceFieldProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isRetrievable: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    isQueryable: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    isTimestampFieldForIncrementalQueries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "SourceFieldProperties" }),
);

export type SourceFieldProperties = typeof SourceFieldProperties.Type;

export const CustomProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_19,
      ),
    ).annotate({
      identifier: "CustomProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CustomProperties = typeof CustomProperties.Type;

export const ExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ExecutionStatus" }),
);

export type ExecutionStatus = typeof ExecutionStatus.Type;

export const CatalogType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CatalogType" }),
);

export type CatalogType = typeof CatalogType.Type;

export const ConnectorEntity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    label: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
    hasNestedEntities: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "ConnectorEntity" }),
);

export type ConnectorEntity = typeof ConnectorEntity.Type;

export const LambdaConnectorProvisioningConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      lambdaArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_10,
      ),
    }).annotate({ identifier: "LambdaConnectorProvisioningConfig" }),
  );

export type LambdaConnectorProvisioningConfig =
  typeof LambdaConnectorProvisioningConfig.Type;

export const AmplitudeConnectorProfileProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "AmplitudeConnectorProfileProperties" }),
  );

export type AmplitudeConnectorProfileProperties =
  typeof AmplitudeConnectorProfileProperties.Type;

export const DatadogConnectorProfileProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceUrl: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "DatadogConnectorProfileProperties" }),
  );

export type DatadogConnectorProfileProperties =
  typeof DatadogConnectorProfileProperties.Type;

export const DynatraceConnectorProfileProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceUrl: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "DynatraceConnectorProfileProperties" }),
  );

export type DynatraceConnectorProfileProperties =
  typeof DynatraceConnectorProfileProperties.Type;

export const GoogleAnalyticsConnectorProfileProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "GoogleAnalyticsConnectorProfileProperties" }),
  );

export type GoogleAnalyticsConnectorProfileProperties =
  typeof GoogleAnalyticsConnectorProfileProperties.Type;

export const HoneycodeConnectorProfileProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "HoneycodeConnectorProfileProperties" }),
  );

export type HoneycodeConnectorProfileProperties =
  typeof HoneycodeConnectorProfileProperties.Type;

export const InforNexusConnectorProfileProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceUrl: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "InforNexusConnectorProfileProperties" }),
  );

export type InforNexusConnectorProfileProperties =
  typeof InforNexusConnectorProfileProperties.Type;

export const MarketoConnectorProfileProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceUrl: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "MarketoConnectorProfileProperties" }),
  );

export type MarketoConnectorProfileProperties =
  typeof MarketoConnectorProfileProperties.Type;

export const RedshiftConnectorProfileProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      databaseUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_2,
          ),
        ),
      ),
      bucketName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern_2,
      ),
      bucketPrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_12,
          ),
        ),
      ),
      roleArn: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_16,
      ),
      dataApiRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_16,
          ),
        ),
      ),
      isRedshiftServerless: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      clusterIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_2,
          ),
        ),
      ),
      workgroupName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_2,
          ),
        ),
      ),
      databaseName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "RedshiftConnectorProfileProperties" }),
  );

export type RedshiftConnectorProfileProperties =
  typeof RedshiftConnectorProfileProperties.Type;

export const SalesforceConnectorProfileProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      isSandboxEnvironment: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      usePrivateLinkForMetadataAndAuthorization: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "SalesforceConnectorProfileProperties" }),
  );

export type SalesforceConnectorProfileProperties =
  typeof SalesforceConnectorProfileProperties.Type;

export const ServiceNowConnectorProfileProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceUrl: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "ServiceNowConnectorProfileProperties" }),
  );

export type ServiceNowConnectorProfileProperties =
  typeof ServiceNowConnectorProfileProperties.Type;

export const SingularConnectorProfileProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "SingularConnectorProfileProperties" }),
  );

export type SingularConnectorProfileProperties =
  typeof SingularConnectorProfileProperties.Type;

export const SlackConnectorProfileProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceUrl: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "SlackConnectorProfileProperties" }),
);

export type SlackConnectorProfileProperties =
  typeof SlackConnectorProfileProperties.Type;

export const SnowflakeConnectorProfileProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      warehouse: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_3,
      ),
      stage: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      bucketName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern_2,
      ),
      bucketPrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_12,
          ),
        ),
      ),
      privateLinkServiceName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_20,
          ),
        ),
      ),
      accountName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_2,
          ),
        ),
      ),
      region: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "SnowflakeConnectorProfileProperties" }),
  );

export type SnowflakeConnectorProfileProperties =
  typeof SnowflakeConnectorProfileProperties.Type;

export const TrendmicroConnectorProfileProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "TrendmicroConnectorProfileProperties" }),
  );

export type TrendmicroConnectorProfileProperties =
  typeof TrendmicroConnectorProfileProperties.Type;

export const VeevaConnectorProfileProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      instanceUrl: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "VeevaConnectorProfileProperties" }),
);

export type VeevaConnectorProfileProperties =
  typeof VeevaConnectorProfileProperties.Type;

export const ZendeskConnectorProfileProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceUrl: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "ZendeskConnectorProfileProperties" }),
  );

export type ZendeskConnectorProfileProperties =
  typeof ZendeskConnectorProfileProperties.Type;

export const PardotConnectorProfileProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      instanceUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      isSandboxEnvironment: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
      businessUnitId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(18),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "PardotConnectorProfileProperties" }),
  );

export type PardotConnectorProfileProperties =
  typeof PardotConnectorProfileProperties.Type;

export const AmplitudeConnectorProfileCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      apiKey: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      secretKey: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "AmplitudeConnectorProfileCredentials" }),
  );

export type AmplitudeConnectorProfileCredentials =
  typeof AmplitudeConnectorProfileCredentials.Type;

export const DatadogConnectorProfileCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      apiKey: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      applicationKey: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "DatadogConnectorProfileCredentials" }),
  );

export type DatadogConnectorProfileCredentials =
  typeof DatadogConnectorProfileCredentials.Type;

export const DynatraceConnectorProfileCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      apiToken: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "DynatraceConnectorProfileCredentials" }),
  );

export type DynatraceConnectorProfileCredentials =
  typeof DynatraceConnectorProfileCredentials.Type;

export const InforNexusConnectorProfileCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accessKeyId: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
      userId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      secretAccessKey: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      datakey: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "InforNexusConnectorProfileCredentials" }),
  );

export type InforNexusConnectorProfileCredentials =
  typeof InforNexusConnectorProfileCredentials.Type;

export const RedshiftConnectorProfileCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      username: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_12,
          ),
        ),
      ),
      password: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_12,
          ),
        ),
      ),
    }).annotate({ identifier: "RedshiftConnectorProfileCredentials" }),
  );

export type RedshiftConnectorProfileCredentials =
  typeof RedshiftConnectorProfileCredentials.Type;

export const SingularConnectorProfileCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      apiKey: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "SingularConnectorProfileCredentials" }),
  );

export type SingularConnectorProfileCredentials =
  typeof SingularConnectorProfileCredentials.Type;

export const SnowflakeConnectorProfileCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      username: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      password: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_12,
          ),
        ),
      ),
      privateKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(8192),
            schemaPattern_12,
          ),
        ),
      ),
    }).annotate({ identifier: "SnowflakeConnectorProfileCredentials" }),
  );

export type SnowflakeConnectorProfileCredentials =
  typeof SnowflakeConnectorProfileCredentials.Type;

export const TrendmicroConnectorProfileCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      apiSecretKey: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "TrendmicroConnectorProfileCredentials" }),
  );

export type TrendmicroConnectorProfileCredentials =
  typeof TrendmicroConnectorProfileCredentials.Type;

export const VeevaConnectorProfileCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      username: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      password: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_12,
      ),
    }).annotate({ identifier: "VeevaConnectorProfileCredentials" }),
  );

export type VeevaConnectorProfileCredentials =
  typeof VeevaConnectorProfileCredentials.Type;

export const AmplitudeSourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    object: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "AmplitudeSourceProperties" }),
);

export type AmplitudeSourceProperties = typeof AmplitudeSourceProperties.Type;

export const DatadogSourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    object: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "DatadogSourceProperties" }),
);

export type DatadogSourceProperties = typeof DatadogSourceProperties.Type;

export const DynatraceSourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    object: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "DynatraceSourceProperties" }),
);

export type DynatraceSourceProperties = typeof DynatraceSourceProperties.Type;

export const GoogleAnalyticsSourceProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      object: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
    }).annotate({ identifier: "GoogleAnalyticsSourceProperties" }),
);

export type GoogleAnalyticsSourceProperties =
  typeof GoogleAnalyticsSourceProperties.Type;

export const InforNexusSourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    object: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "InforNexusSourceProperties" }),
);

export type InforNexusSourceProperties = typeof InforNexusSourceProperties.Type;

export const MarketoSourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    object: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "MarketoSourceProperties" }),
);

export type MarketoSourceProperties = typeof MarketoSourceProperties.Type;

export const ServiceNowSourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    object: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "ServiceNowSourceProperties" }),
);

export type ServiceNowSourceProperties = typeof ServiceNowSourceProperties.Type;

export const SingularSourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    object: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "SingularSourceProperties" }),
);

export type SingularSourceProperties = typeof SingularSourceProperties.Type;

export const SlackSourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    object: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "SlackSourceProperties" }),
);

export type SlackSourceProperties = typeof SlackSourceProperties.Type;

export const TrendmicroSourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    object: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "TrendmicroSourceProperties" }),
);

export type TrendmicroSourceProperties = typeof TrendmicroSourceProperties.Type;

export const VeevaSourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    object: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
    documentType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_26,
        ),
      ),
    ),
    includeSourceFiles: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    includeRenditions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    includeAllVersions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }).annotate({ identifier: "VeevaSourceProperties" }),
);

export type VeevaSourceProperties = typeof VeevaSourceProperties.Type;

export const ZendeskSourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    object: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "ZendeskSourceProperties" }),
);

export type ZendeskSourceProperties = typeof ZendeskSourceProperties.Type;

export const PardotSourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    object: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "PardotSourceProperties" }),
);

export type PardotSourceProperties = typeof PardotSourceProperties.Type;

export const LookoutMetricsDestinationProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ).annotate({ identifier: "LookoutMetricsDestinationProperties" }),
  );

export type LookoutMetricsDestinationProperties =
  typeof LookoutMetricsDestinationProperties.Type;

export const CustomerProfilesDestinationProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      domainName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      objectTypeName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "CustomerProfilesDestinationProperties" }),
  );

export type CustomerProfilesDestinationProperties =
  typeof CustomerProfilesDestinationProperties.Type;

export const AmplitudeConnectorOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AmplitudeConnectorOperator" }),
);

export type AmplitudeConnectorOperator = typeof AmplitudeConnectorOperator.Type;

export const DatadogConnectorOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DatadogConnectorOperator" }),
);

export type DatadogConnectorOperator = typeof DatadogConnectorOperator.Type;

export const DynatraceConnectorOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DynatraceConnectorOperator" }),
);

export type DynatraceConnectorOperator = typeof DynatraceConnectorOperator.Type;

export const GoogleAnalyticsConnectorOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "GoogleAnalyticsConnectorOperator" }),
  );

export type GoogleAnalyticsConnectorOperator =
  typeof GoogleAnalyticsConnectorOperator.Type;

export const InforNexusConnectorOperator = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "InforNexusConnectorOperator" }),
);

export type InforNexusConnectorOperator =
  typeof InforNexusConnectorOperator.Type;

export const MarketoConnectorOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MarketoConnectorOperator" }),
);

export type MarketoConnectorOperator = typeof MarketoConnectorOperator.Type;

export const S3ConnectorOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "S3ConnectorOperator" }),
);

export type S3ConnectorOperator = typeof S3ConnectorOperator.Type;

export const SalesforceConnectorOperator = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SalesforceConnectorOperator" }),
);

export type SalesforceConnectorOperator =
  typeof SalesforceConnectorOperator.Type;

export const ServiceNowConnectorOperator = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ServiceNowConnectorOperator" }),
);

export type ServiceNowConnectorOperator =
  typeof ServiceNowConnectorOperator.Type;

export const SingularConnectorOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SingularConnectorOperator" }),
);

export type SingularConnectorOperator = typeof SingularConnectorOperator.Type;

export const SlackConnectorOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SlackConnectorOperator" }),
);

export type SlackConnectorOperator = typeof SlackConnectorOperator.Type;

export const TrendmicroConnectorOperator = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "TrendmicroConnectorOperator" }),
);

export type TrendmicroConnectorOperator =
  typeof TrendmicroConnectorOperator.Type;

export const VeevaConnectorOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VeevaConnectorOperator" }),
);

export type VeevaConnectorOperator = typeof VeevaConnectorOperator.Type;

export const ZendeskConnectorOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ZendeskConnectorOperator" }),
);

export type ZendeskConnectorOperator = typeof ZendeskConnectorOperator.Type;

export const SAPODataConnectorOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SAPODataConnectorOperator" }),
);

export type SAPODataConnectorOperator = typeof SAPODataConnectorOperator.Type;

export const Operator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Operator" }),
);

export type Operator = typeof Operator.Type;

export const PardotConnectorOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PardotConnectorOperator" }),
);

export type PardotConnectorOperator = typeof PardotConnectorOperator.Type;

export const AmplitudeMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "AmplitudeMetadata" }),
);

export type AmplitudeMetadata = typeof AmplitudeMetadata.Type;

export const DatadogMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "DatadogMetadata" }),
);

export type DatadogMetadata = typeof DatadogMetadata.Type;

export const DynatraceMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "DynatraceMetadata" }),
);

export type DynatraceMetadata = typeof DynatraceMetadata.Type;

export const GoogleAnalyticsMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    oAuthScopes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "GoogleAnalyticsMetadata" }),
);

export type GoogleAnalyticsMetadata = typeof GoogleAnalyticsMetadata.Type;

export const InforNexusMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "InforNexusMetadata" }),
);

export type InforNexusMetadata = typeof InforNexusMetadata.Type;

export const MarketoMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "MarketoMetadata" }),
);

export type MarketoMetadata = typeof MarketoMetadata.Type;

export const RedshiftMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "RedshiftMetadata" }),
);

export type RedshiftMetadata = typeof RedshiftMetadata.Type;

export const S3Metadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "S3Metadata" }),
);

export type S3Metadata = typeof S3Metadata.Type;

export const ServiceNowMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "ServiceNowMetadata" }),
);

export type ServiceNowMetadata = typeof ServiceNowMetadata.Type;

export const SingularMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "SingularMetadata" }),
);

export type SingularMetadata = typeof SingularMetadata.Type;

export const SlackMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    oAuthScopes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "SlackMetadata" }),
);

export type SlackMetadata = typeof SlackMetadata.Type;

export const SnowflakeMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    supportedRegions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "SnowflakeMetadata" }),
);

export type SnowflakeMetadata = typeof SnowflakeMetadata.Type;

export const TrendmicroMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "TrendmicroMetadata" }),
);

export type TrendmicroMetadata = typeof TrendmicroMetadata.Type;

export const VeevaMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "VeevaMetadata" }),
);

export type VeevaMetadata = typeof VeevaMetadata.Type;

export const ZendeskMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    oAuthScopes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ZendeskMetadata" }),
);

export type ZendeskMetadata = typeof ZendeskMetadata.Type;

export const EventBridgeMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "EventBridgeMetadata" }),
);

export type EventBridgeMetadata = typeof EventBridgeMetadata.Type;

export const UpsolverMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "UpsolverMetadata" }),
);

export type UpsolverMetadata = typeof UpsolverMetadata.Type;

export const CustomerProfilesMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "CustomerProfilesMetadata" }),
);

export type CustomerProfilesMetadata = typeof CustomerProfilesMetadata.Type;

export const HoneycodeMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    oAuthScopes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "HoneycodeMetadata" }),
);

export type HoneycodeMetadata = typeof HoneycodeMetadata.Type;

export const SAPODataMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "SAPODataMetadata" }),
);

export type SAPODataMetadata = typeof SAPODataMetadata.Type;

export const PardotMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "PardotMetadata" }),
);

export type PardotMetadata = typeof PardotMetadata.Type;

export const DataTransferApiType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataTransferApiType" }),
);

export type DataTransferApiType = typeof DataTransferApiType.Type;

export const PrivateConnectionProvisioningStatus =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "PrivateConnectionProvisioningStatus",
    }),
  );

export type PrivateConnectionProvisioningStatus =
  typeof PrivateConnectionProvisioningStatus.Type;

export const PrivateConnectionProvisioningFailureCause =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "PrivateConnectionProvisioningFailureCause",
    }),
  );

export type PrivateConnectionProvisioningFailureCause =
  typeof PrivateConnectionProvisioningFailureCause.Type;

export const ErrorInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    putFailuresCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    executionMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "ErrorInfo" }),
);

export type ErrorInfo = typeof ErrorInfo.Type;

export const OAuthProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tokenUrl: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_21,
    ),
    authCodeUrl: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_21,
    ),
    oAuthScopes: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
    ),
  }).annotate({ identifier: "OAuthProperties" }),
);

export type OAuthProperties = typeof OAuthProperties.Type;

export const ProfilePropertiesMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_19,
      ),
    ).annotate({
      identifier: "ProfilePropertiesMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ProfilePropertiesMap = typeof ProfilePropertiesMap.Type;

export const ConnectorOAuthRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
          schemaPattern_2,
        ),
      ),
    ),
    redirectUri: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    codeVerifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(43),
          Schema_isMaxCodePoints(128),
          schemaPattern_28,
        ),
      ),
    ),
  }).annotate({ identifier: "ConnectorOAuthRequest" }),
);

export type ConnectorOAuthRequest = typeof ConnectorOAuthRequest.Type;

export const OAuth2GrantType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OAuth2GrantType" }),
);

export type OAuth2GrantType = typeof OAuth2GrantType.Type;

export const BasicAuthCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    username: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
    password: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_12,
    ),
  }).annotate({ identifier: "BasicAuthCredentials" }),
);

export type BasicAuthCredentials = typeof BasicAuthCredentials.Type;

export const AuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthenticationType" }),
);

export type AuthenticationType = typeof AuthenticationType.Type;

export const ApiKeyCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    apiKey: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    apiSecretKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ApiKeyCredentials" }),
);

export type ApiKeyCredentials = typeof ApiKeyCredentials.Type;

export const DataPullMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DataPullMode" }),
);

export type DataPullMode = typeof DataPullMode.Type;

export const SalesforceDataTransferApi = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SalesforceDataTransferApi" }),
);

export type SalesforceDataTransferApi = typeof SalesforceDataTransferApi.Type;

export const SAPODataParallelismConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxParallelism: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
  }).annotate({ identifier: "SAPODataParallelismConfig" }),
);

export type SAPODataParallelismConfig = typeof SAPODataParallelismConfig.Type;

export const SAPODataPaginationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxPageSize: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(10000).annotate({
        expected: "a value less than or equal to 10000",
      }),
    ),
  }).annotate({ identifier: "SAPODataPaginationConfig" }),
);

export type SAPODataPaginationConfig = typeof SAPODataPaginationConfig.Type;

export const ErrorHandlingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    failOnFirstDestinationError: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    bucketPrefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_12,
        ),
      ),
    ),
    bucketName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(63),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "ErrorHandlingConfig" }),
);

export type ErrorHandlingConfig = typeof ErrorHandlingConfig.Type;

export const SuccessResponseHandlingConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      bucketPrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_12,
          ),
        ),
      ),
      bucketName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(63),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "SuccessResponseHandlingConfig" }),
);

export type SuccessResponseHandlingConfig =
  typeof SuccessResponseHandlingConfig.Type;

export const AuthParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    isRequired: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    label: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
    isSensitiveField: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    connectorSuppliedValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "AuthParameter" }),
);

export type AuthParameter = typeof AuthParameter.Type;

export const Range = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maximum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
    minimum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    ),
  }).annotate({ identifier: "Range" }),
);

export type Range = typeof Range.Type;

export const TokenUrlCustomProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_19,
      ),
    ).annotate({
      identifier: "TokenUrlCustomProperties",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TokenUrlCustomProperties = typeof TokenUrlCustomProperties.Type;

export const CredentialsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_makeFilterGroup([
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_19,
        ]).annotate({ format: "password" }),
      ),
    ).annotate({
      identifier: "CredentialsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CredentialsMap = typeof CredentialsMap.Type;

export const S3InputFileType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "S3InputFileType" }),
);

export type S3InputFileType = typeof S3InputFileType.Type;

export const FileType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FileType" }),
);

export type FileType = typeof FileType.Type;

export const OAuth2CustomPropType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OAuth2CustomPropType" }),
);

export type OAuth2CustomPropType = typeof OAuth2CustomPropType.Type;

export const PrefixType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrefixType" }),
);

export type PrefixType = typeof PrefixType.Type;

export const PrefixFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PrefixFormat" }),
);

export type PrefixFormat = typeof PrefixFormat.Type;

export const PathPrefix = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PathPrefix" }),
);

export type PathPrefix = typeof PathPrefix.Type;

export const AggregationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AggregationType" }),
);

export type AggregationType = typeof AggregationType.Type;

export const DescribeConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectorType: ConnectorType,
    connectorLabel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type DescribeConnectorRequest = typeof DescribeConnectorRequest.Type;

export const DescribeConnectorEntityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      connectorEntityName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_2,
      ),
      connectorType: Schema_optionalKey(optionalRestJsonMember(ConnectorType)),
      connectorProfileName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      apiVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type DescribeConnectorEntityRequest =
  typeof DescribeConnectorEntityRequest.Type;

export const DescribeConnectorProfilesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectorProfileNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(256),
              schemaPattern_4,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
        ),
      ),
      connectorType: Schema_optionalKey(optionalRestJsonMember(ConnectorType)),
      connectorLabel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type DescribeConnectorProfilesRequest =
  typeof DescribeConnectorProfilesRequest.Type;

export const DescribeConnectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectorTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConnectorType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DescribeConnectorsRequest = typeof DescribeConnectorsRequest.Type;

export const ListConnectorEntitiesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      connectorProfileName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      connectorType: Schema_optionalKey(optionalRestJsonMember(ConnectorType)),
      entitiesPath: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_9,
          ),
        ),
      ),
      apiVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(10000).annotate({
              expected: "a value less than or equal to 10000",
            }),
          ),
        ),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListConnectorEntitiesRequest =
  typeof ListConnectorEntitiesRequest.Type;

export const ResetConnectorMetadataCacheRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectorProfileName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      connectorType: Schema_optionalKey(optionalRestJsonMember(ConnectorType)),
      connectorEntityName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      entitiesPath: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_9,
          ),
        ),
      ),
      apiVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ResetConnectorMetadataCacheRequest =
  typeof ResetConnectorMetadataCacheRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_10,
    ),
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateFlowResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    flowArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    flowStatus: Schema_optionalKey(optionalRestJsonMember(FlowStatus)),
  }),
);

export type CreateFlowResponseContent = typeof CreateFlowResponseContent.Type;

export const StartFlowResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    flowArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    flowStatus: Schema_optionalKey(optionalRestJsonMember(FlowStatus)),
    executionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type StartFlowResponseContent = typeof StartFlowResponseContent.Type;

export const StopFlowResponseContent = CreateFlowResponseContent;

export type StopFlowResponseContent = typeof StopFlowResponseContent.Type;

export const UpdateFlowResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    flowStatus: Schema_optionalKey(optionalRestJsonMember(FlowStatus)),
  }),
);

export type UpdateFlowResponseContent = typeof UpdateFlowResponseContent.Type;

export const MetadataCatalogConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    glueDataCatalog: Schema_optionalKey(
      optionalRestJsonMember(GlueDataCatalogConfig),
    ),
  }).annotate({ identifier: "MetadataCatalogConfig" }),
);

export type MetadataCatalogConfig = typeof MetadataCatalogConfig.Type;

export const DestinationFieldProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isCreatable: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    isNullable: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    isUpsertable: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    isUpdatable: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    isDefaultedOnCreate: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    supportedWriteOperations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(WriteOperationType)),
    ),
  }).annotate({ identifier: "DestinationFieldProperties" }),
);

export type DestinationFieldProperties = typeof DestinationFieldProperties.Type;

export const ConnectorDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectorDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    connectorName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_12,
        ),
      ),
    ),
    connectorOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_12,
        ),
      ),
    ),
    connectorVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    applicationType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    connectorType: Schema_optionalKey(optionalRestJsonMember(ConnectorType)),
    connectorLabel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    registeredAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    registeredBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    connectorProvisioningType: Schema_optionalKey(
      optionalRestJsonMember(ConnectorProvisioningType),
    ),
    connectorModes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    supportedDataTransferTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SupportedDataTransferType)),
    ),
  }).annotate({ identifier: "ConnectorDetail" }),
);

export type ConnectorDetail = typeof ConnectorDetail.Type;

export const ExecutionDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mostRecentExecutionMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    mostRecentExecutionTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    mostRecentExecutionStatus: Schema_optionalKey(
      optionalRestJsonMember(ExecutionStatus),
    ),
  }).annotate({ identifier: "ExecutionDetails" }),
);

export type ExecutionDetails = typeof ExecutionDetails.Type;

export const RegistrationOutput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    result: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(ExecutionStatus)),
  }).annotate({ identifier: "RegistrationOutput" }),
);

export type RegistrationOutput = typeof RegistrationOutput.Type;

export const ConnectorEntityMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(ConnectorEntity)).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(128),
        schemaPattern_2,
      ),
    ).annotate({
      identifier: "ConnectorEntityMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConnectorEntityMap = typeof ConnectorEntityMap.Type;

export const ConnectorProvisioningConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      lambda: Schema_optionalKey(
        optionalRestJsonMember(LambdaConnectorProvisioningConfig),
      ),
    }).annotate({ identifier: "ConnectorProvisioningConfig" }),
);

export type ConnectorProvisioningConfig =
  typeof ConnectorProvisioningConfig.Type;

export const ConnectorOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Amplitude: Schema_optionalKey(
      optionalRestJsonMember(AmplitudeConnectorOperator),
    ),
    Datadog: Schema_optionalKey(
      optionalRestJsonMember(DatadogConnectorOperator),
    ),
    Dynatrace: Schema_optionalKey(
      optionalRestJsonMember(DynatraceConnectorOperator),
    ),
    GoogleAnalytics: Schema_optionalKey(
      optionalRestJsonMember(GoogleAnalyticsConnectorOperator),
    ),
    InforNexus: Schema_optionalKey(
      optionalRestJsonMember(InforNexusConnectorOperator),
    ),
    Marketo: Schema_optionalKey(
      optionalRestJsonMember(MarketoConnectorOperator),
    ),
    S3: Schema_optionalKey(optionalRestJsonMember(S3ConnectorOperator)),
    Salesforce: Schema_optionalKey(
      optionalRestJsonMember(SalesforceConnectorOperator),
    ),
    ServiceNow: Schema_optionalKey(
      optionalRestJsonMember(ServiceNowConnectorOperator),
    ),
    Singular: Schema_optionalKey(
      optionalRestJsonMember(SingularConnectorOperator),
    ),
    Slack: Schema_optionalKey(optionalRestJsonMember(SlackConnectorOperator)),
    Trendmicro: Schema_optionalKey(
      optionalRestJsonMember(TrendmicroConnectorOperator),
    ),
    Veeva: Schema_optionalKey(optionalRestJsonMember(VeevaConnectorOperator)),
    Zendesk: Schema_optionalKey(
      optionalRestJsonMember(ZendeskConnectorOperator),
    ),
    SAPOData: Schema_optionalKey(
      optionalRestJsonMember(SAPODataConnectorOperator),
    ),
    CustomConnector: Schema_optionalKey(optionalRestJsonMember(Operator)),
    Pardot: Schema_optionalKey(optionalRestJsonMember(PardotConnectorOperator)),
  }).annotate({ identifier: "ConnectorOperator" }),
);

export type ConnectorOperator = typeof ConnectorOperator.Type;

export const DataTransferApi = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern_18,
        ),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(DataTransferApiType)),
  }).annotate({ identifier: "DataTransferApi" }),
);

export type DataTransferApi = typeof DataTransferApi.Type;

export const PrivateConnectionProvisioningState =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: Schema_optionalKey(
        optionalRestJsonMember(PrivateConnectionProvisioningStatus),
      ),
      failureMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      failureCause: Schema_optionalKey(
        optionalRestJsonMember(PrivateConnectionProvisioningFailureCause),
      ),
    }).annotate({ identifier: "PrivateConnectionProvisioningState" }),
  );

export type PrivateConnectionProvisioningState =
  typeof PrivateConnectionProvisioningState.Type;

export const ExecutionResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    errorInfo: Schema_optionalKey(optionalRestJsonMember(ErrorInfo)),
    bytesProcessed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    bytesWritten: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    recordsProcessed: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numParallelProcesses: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    maxPageSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "ExecutionResult" }),
);

export type ExecutionResult = typeof ExecutionResult.Type;

export const SAPODataConnectorProfileProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      applicationHostUrl: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_21,
      ),
      applicationServicePath: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      portNumber: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(65535).annotate({
          expected: "a value less than or equal to 65535",
        }),
      ),
      clientNumber: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(3),
        schemaPattern_22,
      ),
      logonLanguage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2),
            schemaPattern_23,
          ),
        ),
      ),
      privateLinkServiceName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_20,
          ),
        ),
      ),
      oAuthProperties: Schema_optionalKey(
        optionalRestJsonMember(OAuthProperties),
      ),
      disableSSO: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
      ),
    }).annotate({ identifier: "SAPODataConnectorProfileProperties" }),
  );

export type SAPODataConnectorProfileProperties =
  typeof SAPODataConnectorProfileProperties.Type;

export const GoogleAnalyticsConnectorProfileCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      clientSecret: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      accessToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
            schemaPattern_2,
          ),
        ),
      ),
      refreshToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
            schemaPattern_2,
          ),
        ),
      ),
      oAuthRequest: Schema_optionalKey(
        optionalRestJsonMember(ConnectorOAuthRequest),
      ),
    }).annotate({ identifier: "GoogleAnalyticsConnectorProfileCredentials" }),
  );

export type GoogleAnalyticsConnectorProfileCredentials =
  typeof GoogleAnalyticsConnectorProfileCredentials.Type;

export const HoneycodeConnectorProfileCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accessToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
            schemaPattern_2,
          ),
        ),
      ),
      refreshToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
            schemaPattern_2,
          ),
        ),
      ),
      oAuthRequest: Schema_optionalKey(
        optionalRestJsonMember(ConnectorOAuthRequest),
      ),
    }).annotate({ identifier: "HoneycodeConnectorProfileCredentials" }),
  );

export type HoneycodeConnectorProfileCredentials =
  typeof HoneycodeConnectorProfileCredentials.Type;

export const MarketoConnectorProfileCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      clientSecret: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      accessToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
            schemaPattern_2,
          ),
        ),
      ),
      oAuthRequest: Schema_optionalKey(
        optionalRestJsonMember(ConnectorOAuthRequest),
      ),
    }).annotate({ identifier: "MarketoConnectorProfileCredentials" }),
  );

export type MarketoConnectorProfileCredentials =
  typeof MarketoConnectorProfileCredentials.Type;

export const SlackConnectorProfileCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      clientSecret: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      accessToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
            schemaPattern_2,
          ),
        ),
      ),
      oAuthRequest: Schema_optionalKey(
        optionalRestJsonMember(ConnectorOAuthRequest),
      ),
    }).annotate({ identifier: "SlackConnectorProfileCredentials" }),
  );

export type SlackConnectorProfileCredentials =
  typeof SlackConnectorProfileCredentials.Type;

export const ZendeskConnectorProfileCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      clientId: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      clientSecret: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      accessToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
            schemaPattern_2,
          ),
        ),
      ),
      oAuthRequest: Schema_optionalKey(
        optionalRestJsonMember(ConnectorOAuthRequest),
      ),
    }).annotate({ identifier: "ZendeskConnectorProfileCredentials" }),
  );

export type ZendeskConnectorProfileCredentials =
  typeof ZendeskConnectorProfileCredentials.Type;

export const PardotConnectorProfileCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accessToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
            schemaPattern_2,
          ),
        ),
      ),
      refreshToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
            schemaPattern_2,
          ),
        ),
      ),
      oAuthRequest: Schema_optionalKey(
        optionalRestJsonMember(ConnectorOAuthRequest),
      ),
      clientCredentialsArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_24,
          ),
        ),
      ),
    }).annotate({ identifier: "PardotConnectorProfileCredentials" }),
  );

export type PardotConnectorProfileCredentials =
  typeof PardotConnectorProfileCredentials.Type;

export const OAuth2Credentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    clientSecret: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    accessToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
          schemaPattern_2,
        ),
      ),
    ),
    refreshToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
          schemaPattern_2,
        ),
      ),
    ),
    oAuthRequest: Schema_optionalKey(
      optionalRestJsonMember(ConnectorOAuthRequest),
    ),
  }).annotate({ identifier: "OAuth2Credentials" }),
);

export type OAuth2Credentials = typeof OAuth2Credentials.Type;

export const OAuthCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clientId: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
    clientSecret: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
    accessToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
          schemaPattern_2,
        ),
      ),
    ),
    refreshToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
          schemaPattern_2,
        ),
      ),
    ),
    oAuthRequest: Schema_optionalKey(
      optionalRestJsonMember(ConnectorOAuthRequest),
    ),
  }).annotate({ identifier: "OAuthCredentials" }),
);

export type OAuthCredentials = typeof OAuthCredentials.Type;

export const SalesforceConnectorProfileCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accessToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
            schemaPattern_2,
          ),
        ),
      ),
      refreshToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(4096),
            schemaPattern_2,
          ),
        ),
      ),
      oAuthRequest: Schema_optionalKey(
        optionalRestJsonMember(ConnectorOAuthRequest),
      ),
      clientCredentialsArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_24,
          ),
        ),
      ),
      oAuth2GrantType: Schema_optionalKey(
        optionalRestJsonMember(OAuth2GrantType),
      ),
      jwtToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(8000),
            schemaPattern_25,
          ),
        ),
      ),
    }).annotate({ identifier: "SalesforceConnectorProfileCredentials" }),
  );

export type SalesforceConnectorProfileCredentials =
  typeof SalesforceConnectorProfileCredentials.Type;

export const ScheduledTriggerProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scheduleExpression: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_12,
    ),
    dataPullMode: Schema_optionalKey(optionalRestJsonMember(DataPullMode)),
    scheduleStartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    scheduleEndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    timezone: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_12,
        ),
      ),
    ),
    scheduleOffset: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(36000).annotate({
            expected: "a value less than or equal to 36000",
          }),
        ),
      ),
    ),
    firstExecutionFrom: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    flowErrorDeactivationThreshold: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
  }).annotate({ identifier: "ScheduledTriggerProperties" }),
);

export type ScheduledTriggerProperties = typeof ScheduledTriggerProperties.Type;

export const SalesforceSourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    object: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
    enableDynamicFieldUpdate: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    includeDeletedRecords: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    dataTransferApi: Schema_optionalKey(
      optionalRestJsonMember(SalesforceDataTransferApi),
    ),
  }).annotate({ identifier: "SalesforceSourceProperties" }),
);

export type SalesforceSourceProperties = typeof SalesforceSourceProperties.Type;

export const SalesforceMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    oAuthScopes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    dataTransferApis: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SalesforceDataTransferApi)),
    ),
    oauth2GrantTypesSupported: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(OAuth2GrantType)),
    ),
  }).annotate({ identifier: "SalesforceMetadata" }),
);

export type SalesforceMetadata = typeof SalesforceMetadata.Type;

export const SAPODataSourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    objectPath: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    parallelismConfig: Schema_optionalKey(
      optionalRestJsonMember(SAPODataParallelismConfig),
    ),
    paginationConfig: Schema_optionalKey(
      optionalRestJsonMember(SAPODataPaginationConfig),
    ),
  }).annotate({ identifier: "SAPODataSourceProperties" }),
);

export type SAPODataSourceProperties = typeof SAPODataSourceProperties.Type;

export const RedshiftDestinationProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      object: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      intermediateBucketName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern_2,
      ),
      bucketPrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_12,
          ),
        ),
      ),
      errorHandlingConfig: Schema_optionalKey(
        optionalRestJsonMember(ErrorHandlingConfig),
      ),
    }).annotate({ identifier: "RedshiftDestinationProperties" }),
);

export type RedshiftDestinationProperties =
  typeof RedshiftDestinationProperties.Type;

export const SalesforceDestinationProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      object: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      idFieldNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(128),
              schemaPattern_2,
            ),
          ).check(Schema_isMinLength(0)),
        ),
      ),
      errorHandlingConfig: Schema_optionalKey(
        optionalRestJsonMember(ErrorHandlingConfig),
      ),
      writeOperationType: Schema_optionalKey(
        optionalRestJsonMember(WriteOperationType),
      ),
      dataTransferApi: Schema_optionalKey(
        optionalRestJsonMember(SalesforceDataTransferApi),
      ),
    }).annotate({ identifier: "SalesforceDestinationProperties" }),
);

export type SalesforceDestinationProperties =
  typeof SalesforceDestinationProperties.Type;

export const SnowflakeDestinationProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      object: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      intermediateBucketName: Schema_String.check(
        Schema_isMinCodePoints(3),
        Schema_isMaxCodePoints(63),
        schemaPattern_2,
      ),
      bucketPrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_12,
          ),
        ),
      ),
      errorHandlingConfig: Schema_optionalKey(
        optionalRestJsonMember(ErrorHandlingConfig),
      ),
    }).annotate({ identifier: "SnowflakeDestinationProperties" }),
);

export type SnowflakeDestinationProperties =
  typeof SnowflakeDestinationProperties.Type;

export const EventBridgeDestinationProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      object: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      errorHandlingConfig: Schema_optionalKey(
        optionalRestJsonMember(ErrorHandlingConfig),
      ),
    }).annotate({ identifier: "EventBridgeDestinationProperties" }),
  );

export type EventBridgeDestinationProperties =
  typeof EventBridgeDestinationProperties.Type;

export const HoneycodeDestinationProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      object: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      errorHandlingConfig: Schema_optionalKey(
        optionalRestJsonMember(ErrorHandlingConfig),
      ),
    }).annotate({ identifier: "HoneycodeDestinationProperties" }),
);

export type HoneycodeDestinationProperties =
  typeof HoneycodeDestinationProperties.Type;

export const ZendeskDestinationProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      object: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      idFieldNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(128),
              schemaPattern_2,
            ),
          ).check(Schema_isMinLength(0)),
        ),
      ),
      errorHandlingConfig: Schema_optionalKey(
        optionalRestJsonMember(ErrorHandlingConfig),
      ),
      writeOperationType: Schema_optionalKey(
        optionalRestJsonMember(WriteOperationType),
      ),
    }).annotate({ identifier: "ZendeskDestinationProperties" }),
);

export type ZendeskDestinationProperties =
  typeof ZendeskDestinationProperties.Type;

export const MarketoDestinationProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      object: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      errorHandlingConfig: Schema_optionalKey(
        optionalRestJsonMember(ErrorHandlingConfig),
      ),
    }).annotate({ identifier: "MarketoDestinationProperties" }),
);

export type MarketoDestinationProperties =
  typeof MarketoDestinationProperties.Type;

export const CustomConnectorDestinationProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      entityName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_2,
      ),
      errorHandlingConfig: Schema_optionalKey(
        optionalRestJsonMember(ErrorHandlingConfig),
      ),
      writeOperationType: Schema_optionalKey(
        optionalRestJsonMember(WriteOperationType),
      ),
      idFieldNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(128),
              schemaPattern_2,
            ),
          ).check(Schema_isMinLength(0)),
        ),
      ),
      customProperties: Schema_optionalKey(
        optionalRestJsonMember(CustomProperties),
      ),
    }).annotate({ identifier: "CustomConnectorDestinationProperties" }),
  );

export type CustomConnectorDestinationProperties =
  typeof CustomConnectorDestinationProperties.Type;

export const SAPODataDestinationProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      objectPath: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      successResponseHandlingConfig: Schema_optionalKey(
        optionalRestJsonMember(SuccessResponseHandlingConfig),
      ),
      idFieldNames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(0),
              Schema_isMaxCodePoints(128),
              schemaPattern_2,
            ),
          ).check(Schema_isMinLength(0)),
        ),
      ),
      errorHandlingConfig: Schema_optionalKey(
        optionalRestJsonMember(ErrorHandlingConfig),
      ),
      writeOperationType: Schema_optionalKey(
        optionalRestJsonMember(WriteOperationType),
      ),
    }).annotate({ identifier: "SAPODataDestinationProperties" }),
);

export type SAPODataDestinationProperties =
  typeof SAPODataDestinationProperties.Type;

export const CustomAuthConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    customAuthenticationType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    authParameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AuthParameter)),
    ),
  }).annotate({ identifier: "CustomAuthConfig" }),
);

export type CustomAuthConfig = typeof CustomAuthConfig.Type;

export const FieldTypeDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fieldType: Schema_String,
    filterOperators: Schema_Array(Operator),
    supportedValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    valueRegexPattern: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    supportedDateFormat: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    fieldValueRange: Schema_optionalKey(optionalRestJsonMember(Range)),
    fieldLengthRange: Schema_optionalKey(optionalRestJsonMember(Range)),
  }).annotate({ identifier: "FieldTypeDetails" }),
);

export type FieldTypeDetails = typeof FieldTypeDetails.Type;

export const OAuth2Properties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    tokenUrl: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_21,
    ),
    oAuth2GrantType: OAuth2GrantType,
    tokenUrlCustomProperties: Schema_optionalKey(
      optionalRestJsonMember(TokenUrlCustomProperties),
    ),
  }).annotate({ identifier: "OAuth2Properties" }),
);

export type OAuth2Properties = typeof OAuth2Properties.Type;

export const CustomAuthCredentials = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    customAuthenticationType: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_2,
    ),
    credentialsMap: Schema_optionalKey(optionalRestJsonMember(CredentialsMap)),
  }).annotate({ identifier: "CustomAuthCredentials" }),
);

export type CustomAuthCredentials = typeof CustomAuthCredentials.Type;

export const S3InputFormatConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3InputFileType: Schema_optionalKey(
      optionalRestJsonMember(S3InputFileType),
    ),
  }).annotate({ identifier: "S3InputFormatConfig" }),
);

export type S3InputFormatConfig = typeof S3InputFormatConfig.Type;

export const OAuth2CustomParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    key: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    isRequired: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    label: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
    isSensitiveField: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    connectorSuppliedValues: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    type: Schema_optionalKey(optionalRestJsonMember(OAuth2CustomPropType)),
  }).annotate({ identifier: "OAuth2CustomParameter" }),
);

export type OAuth2CustomParameter = typeof OAuth2CustomParameter.Type;

export const PrefixConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    prefixType: Schema_optionalKey(optionalRestJsonMember(PrefixType)),
    prefixFormat: Schema_optionalKey(optionalRestJsonMember(PrefixFormat)),
    pathPrefixHierarchy: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PathPrefix)),
    ),
  }).annotate({ identifier: "PrefixConfig" }),
);

export type PrefixConfig = typeof PrefixConfig.Type;

export const AggregationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    aggregationType: Schema_optionalKey(
      optionalRestJsonMember(AggregationType),
    ),
    targetFileSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "AggregationConfig" }),
);

export type AggregationConfig = typeof AggregationConfig.Type;

export const ListConnectorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      connectors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConnectorDetail)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type ListConnectorsResponseContent =
  typeof ListConnectorsResponseContent.Type;

export const FlowDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    flowArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    flowName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    flowStatus: Schema_optionalKey(optionalRestJsonMember(FlowStatus)),
    sourceConnectorType: Schema_optionalKey(
      optionalRestJsonMember(ConnectorType),
    ),
    sourceConnectorLabel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    destinationConnectorType: Schema_optionalKey(
      optionalRestJsonMember(ConnectorType),
    ),
    destinationConnectorLabel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    triggerType: Schema_optionalKey(optionalRestJsonMember(TriggerType)),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    createdBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    lastUpdatedBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    lastRunExecutionDetails: Schema_optionalKey(
      optionalRestJsonMember(ExecutionDetails),
    ),
  }).annotate({ identifier: "FlowDefinition" }),
);

export type FlowDefinition = typeof FlowDefinition.Type;

export const MetadataCatalogDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    catalogType: Schema_optionalKey(optionalRestJsonMember(CatalogType)),
    tableName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    tableRegistrationOutput: Schema_optionalKey(
      optionalRestJsonMember(RegistrationOutput),
    ),
    partitionRegistrationOutput: Schema_optionalKey(
      optionalRestJsonMember(RegistrationOutput),
    ),
  }).annotate({ identifier: "MetadataCatalogDetail" }),
);

export type MetadataCatalogDetail = typeof MetadataCatalogDetail.Type;

export const ListConnectorEntitiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectorEntityMap: ConnectorEntityMap,
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type ListConnectorEntitiesResponseContent =
  typeof ListConnectorEntitiesResponseContent.Type;

export const RegisterConnectorRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectorLabel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
    connectorProvisioningType: Schema_optionalKey(
      optionalRestJsonMember(ConnectorProvisioningType),
    ),
    connectorProvisioningConfig: Schema_optionalKey(
      optionalRestJsonMember(ConnectorProvisioningConfig),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type RegisterConnectorRequest = typeof RegisterConnectorRequest.Type;

export const UpdateConnectorRegistrationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectorLabel: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_3,
          ),
        ),
      ),
      connectorProvisioningConfig: Schema_optionalKey(
        optionalRestJsonMember(ConnectorProvisioningConfig),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type UpdateConnectorRegistrationRequest =
  typeof UpdateConnectorRegistrationRequest.Type;

export const Task = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sourceFields: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(2048),
        schemaPattern_12,
      ),
    ),
    connectorOperator: Schema_optionalKey(
      optionalRestJsonMember(ConnectorOperator),
    ),
    destinationField: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_12,
        ),
      ),
    ),
    taskType: TaskType,
    taskProperties: Schema_optionalKey(
      optionalRestJsonMember(TaskPropertiesMap),
    ),
  }).annotate({ identifier: "Task" }),
);

export type Task = typeof Task.Type;

export const CustomConnectorSourceProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      entityName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_2,
      ),
      customProperties: Schema_optionalKey(
        optionalRestJsonMember(CustomProperties),
      ),
      dataTransferApi: Schema_optionalKey(
        optionalRestJsonMember(DataTransferApi),
      ),
    }).annotate({ identifier: "CustomConnectorSourceProperties" }),
);

export type CustomConnectorSourceProperties =
  typeof CustomConnectorSourceProperties.Type;

export const ServiceNowConnectorProfileCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      username: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_2,
          ),
        ),
      ),
      password: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_12,
          ),
        ),
      ),
      oAuth2Credentials: Schema_optionalKey(
        optionalRestJsonMember(OAuth2Credentials),
      ),
    }).annotate({ identifier: "ServiceNowConnectorProfileCredentials" }),
  );

export type ServiceNowConnectorProfileCredentials =
  typeof ServiceNowConnectorProfileCredentials.Type;

export const SAPODataConnectorProfileCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      basicAuthCredentials: Schema_optionalKey(
        optionalRestJsonMember(BasicAuthCredentials),
      ),
      oAuthCredentials: Schema_optionalKey(
        optionalRestJsonMember(OAuthCredentials),
      ),
    }).annotate({ identifier: "SAPODataConnectorProfileCredentials" }),
  );

export type SAPODataConnectorProfileCredentials =
  typeof SAPODataConnectorProfileCredentials.Type;

export const TriggerProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Scheduled: Schema_optionalKey(
      optionalRestJsonMember(ScheduledTriggerProperties),
    ),
  }).annotate({ identifier: "TriggerProperties" }),
);

export type TriggerProperties = typeof TriggerProperties.Type;

export const ConnectorMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Amplitude: Schema_optionalKey(optionalRestJsonMember(AmplitudeMetadata)),
    Datadog: Schema_optionalKey(optionalRestJsonMember(DatadogMetadata)),
    Dynatrace: Schema_optionalKey(optionalRestJsonMember(DynatraceMetadata)),
    GoogleAnalytics: Schema_optionalKey(
      optionalRestJsonMember(GoogleAnalyticsMetadata),
    ),
    InforNexus: Schema_optionalKey(optionalRestJsonMember(InforNexusMetadata)),
    Marketo: Schema_optionalKey(optionalRestJsonMember(MarketoMetadata)),
    Redshift: Schema_optionalKey(optionalRestJsonMember(RedshiftMetadata)),
    S3: Schema_optionalKey(optionalRestJsonMember(S3Metadata)),
    Salesforce: Schema_optionalKey(optionalRestJsonMember(SalesforceMetadata)),
    ServiceNow: Schema_optionalKey(optionalRestJsonMember(ServiceNowMetadata)),
    Singular: Schema_optionalKey(optionalRestJsonMember(SingularMetadata)),
    Slack: Schema_optionalKey(optionalRestJsonMember(SlackMetadata)),
    Snowflake: Schema_optionalKey(optionalRestJsonMember(SnowflakeMetadata)),
    Trendmicro: Schema_optionalKey(optionalRestJsonMember(TrendmicroMetadata)),
    Veeva: Schema_optionalKey(optionalRestJsonMember(VeevaMetadata)),
    Zendesk: Schema_optionalKey(optionalRestJsonMember(ZendeskMetadata)),
    EventBridge: Schema_optionalKey(
      optionalRestJsonMember(EventBridgeMetadata),
    ),
    Upsolver: Schema_optionalKey(optionalRestJsonMember(UpsolverMetadata)),
    CustomerProfiles: Schema_optionalKey(
      optionalRestJsonMember(CustomerProfilesMetadata),
    ),
    Honeycode: Schema_optionalKey(optionalRestJsonMember(HoneycodeMetadata)),
    SAPOData: Schema_optionalKey(optionalRestJsonMember(SAPODataMetadata)),
    Pardot: Schema_optionalKey(optionalRestJsonMember(PardotMetadata)),
  }).annotate({ identifier: "ConnectorMetadata" }),
);

export type ConnectorMetadata = typeof ConnectorMetadata.Type;

export const SupportedFieldTypeDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    v1: FieldTypeDetails,
  }).annotate({ identifier: "SupportedFieldTypeDetails" }),
);

export type SupportedFieldTypeDetails = typeof SupportedFieldTypeDetails.Type;

export const CustomConnectorProfileProperties =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      profileProperties: Schema_optionalKey(
        optionalRestJsonMember(ProfilePropertiesMap),
      ),
      oAuth2Properties: Schema_optionalKey(
        optionalRestJsonMember(OAuth2Properties),
      ),
    }).annotate({ identifier: "CustomConnectorProfileProperties" }),
  );

export type CustomConnectorProfileProperties =
  typeof CustomConnectorProfileProperties.Type;

export const CustomConnectorProfileCredentials =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      authenticationType: AuthenticationType,
      basic: Schema_optionalKey(optionalRestJsonMember(BasicAuthCredentials)),
      oauth2: Schema_optionalKey(optionalRestJsonMember(OAuth2Credentials)),
      apiKey: Schema_optionalKey(optionalRestJsonMember(ApiKeyCredentials)),
      custom: Schema_optionalKey(optionalRestJsonMember(CustomAuthCredentials)),
    }).annotate({ identifier: "CustomConnectorProfileCredentials" }),
  );

export type CustomConnectorProfileCredentials =
  typeof CustomConnectorProfileCredentials.Type;

export const S3SourceProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_2,
    ),
    bucketPrefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_12,
        ),
      ),
    ),
    s3InputFormatConfig: Schema_optionalKey(
      optionalRestJsonMember(S3InputFormatConfig),
    ),
  }).annotate({ identifier: "S3SourceProperties" }),
);

export type S3SourceProperties = typeof S3SourceProperties.Type;

export const OAuth2Defaults = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    oauthScopes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(128),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    tokenUrls: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_21,
          ),
        ),
      ),
    ),
    authCodeUrls: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_21,
          ),
        ),
      ),
    ),
    oauth2GrantTypesSupported: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(OAuth2GrantType)),
    ),
    oauth2CustomProperties: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(OAuth2CustomParameter)),
    ),
  }).annotate({ identifier: "OAuth2Defaults" }),
);

export type OAuth2Defaults = typeof OAuth2Defaults.Type;

export const S3OutputFormatConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    fileType: Schema_optionalKey(optionalRestJsonMember(FileType)),
    prefixConfig: Schema_optionalKey(optionalRestJsonMember(PrefixConfig)),
    aggregationConfig: Schema_optionalKey(
      optionalRestJsonMember(AggregationConfig),
    ),
    preserveSourceDataTyping: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "S3OutputFormatConfig" }),
);

export type S3OutputFormatConfig = typeof S3OutputFormatConfig.Type;

export const UpsolverS3OutputFormatConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      fileType: Schema_optionalKey(optionalRestJsonMember(FileType)),
      prefixConfig: PrefixConfig,
      aggregationConfig: Schema_optionalKey(
        optionalRestJsonMember(AggregationConfig),
      ),
    }).annotate({ identifier: "UpsolverS3OutputFormatConfig" }),
);

export type UpsolverS3OutputFormatConfig =
  typeof UpsolverS3OutputFormatConfig.Type;

export const ListFlowsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    flows: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FlowDefinition)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type ListFlowsResponseContent = typeof ListFlowsResponseContent.Type;

export const ExecutionRecord = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    executionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    executionStatus: Schema_optionalKey(
      optionalRestJsonMember(ExecutionStatus),
    ),
    executionResult: Schema_optionalKey(
      optionalRestJsonMember(ExecutionResult),
    ),
    startedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    dataPullStartTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    dataPullEndTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    metadataCatalogDetails: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MetadataCatalogDetail)),
    ),
  }).annotate({ identifier: "ExecutionRecord" }),
);

export type ExecutionRecord = typeof ExecutionRecord.Type;

export const TriggerConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    triggerType: TriggerType,
    triggerProperties: Schema_optionalKey(
      optionalRestJsonMember(TriggerProperties),
    ),
  }).annotate({ identifier: "TriggerConfig" }),
);

export type TriggerConfig = typeof TriggerConfig.Type;

export const ConnectorEntityField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(128),
      schemaPattern_2,
    ),
    parentIdentifier: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    label: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_12,
        ),
      ),
    ),
    isPrimaryKey: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    defaultValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_12,
        ),
      ),
    ),
    isDeprecated: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    supportedFieldTypeDetails: Schema_optionalKey(
      optionalRestJsonMember(SupportedFieldTypeDetails),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_3,
        ),
      ),
    ),
    sourceProperties: Schema_optionalKey(
      optionalRestJsonMember(SourceFieldProperties),
    ),
    destinationProperties: Schema_optionalKey(
      optionalRestJsonMember(DestinationFieldProperties),
    ),
    customProperties: Schema_optionalKey(
      optionalRestJsonMember(CustomProperties),
    ),
  }).annotate({ identifier: "ConnectorEntityField" }),
);

export type ConnectorEntityField = typeof ConnectorEntityField.Type;

export const ConnectorProfileProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Amplitude: Schema_optionalKey(
      optionalRestJsonMember(AmplitudeConnectorProfileProperties),
    ),
    Datadog: Schema_optionalKey(
      optionalRestJsonMember(DatadogConnectorProfileProperties),
    ),
    Dynatrace: Schema_optionalKey(
      optionalRestJsonMember(DynatraceConnectorProfileProperties),
    ),
    GoogleAnalytics: Schema_optionalKey(
      optionalRestJsonMember(GoogleAnalyticsConnectorProfileProperties),
    ),
    Honeycode: Schema_optionalKey(
      optionalRestJsonMember(HoneycodeConnectorProfileProperties),
    ),
    InforNexus: Schema_optionalKey(
      optionalRestJsonMember(InforNexusConnectorProfileProperties),
    ),
    Marketo: Schema_optionalKey(
      optionalRestJsonMember(MarketoConnectorProfileProperties),
    ),
    Redshift: Schema_optionalKey(
      optionalRestJsonMember(RedshiftConnectorProfileProperties),
    ),
    Salesforce: Schema_optionalKey(
      optionalRestJsonMember(SalesforceConnectorProfileProperties),
    ),
    ServiceNow: Schema_optionalKey(
      optionalRestJsonMember(ServiceNowConnectorProfileProperties),
    ),
    Singular: Schema_optionalKey(
      optionalRestJsonMember(SingularConnectorProfileProperties),
    ),
    Slack: Schema_optionalKey(
      optionalRestJsonMember(SlackConnectorProfileProperties),
    ),
    Snowflake: Schema_optionalKey(
      optionalRestJsonMember(SnowflakeConnectorProfileProperties),
    ),
    Trendmicro: Schema_optionalKey(
      optionalRestJsonMember(TrendmicroConnectorProfileProperties),
    ),
    Veeva: Schema_optionalKey(
      optionalRestJsonMember(VeevaConnectorProfileProperties),
    ),
    Zendesk: Schema_optionalKey(
      optionalRestJsonMember(ZendeskConnectorProfileProperties),
    ),
    SAPOData: Schema_optionalKey(
      optionalRestJsonMember(SAPODataConnectorProfileProperties),
    ),
    CustomConnector: Schema_optionalKey(
      optionalRestJsonMember(CustomConnectorProfileProperties),
    ),
    Pardot: Schema_optionalKey(
      optionalRestJsonMember(PardotConnectorProfileProperties),
    ),
  }).annotate({ identifier: "ConnectorProfileProperties" }),
);

export type ConnectorProfileProperties = typeof ConnectorProfileProperties.Type;

export const ConnectorProfileCredentials = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Amplitude: Schema_optionalKey(
        optionalRestJsonMember(AmplitudeConnectorProfileCredentials),
      ),
      Datadog: Schema_optionalKey(
        optionalRestJsonMember(DatadogConnectorProfileCredentials),
      ),
      Dynatrace: Schema_optionalKey(
        optionalRestJsonMember(DynatraceConnectorProfileCredentials),
      ),
      GoogleAnalytics: Schema_optionalKey(
        optionalRestJsonMember(GoogleAnalyticsConnectorProfileCredentials),
      ),
      Honeycode: Schema_optionalKey(
        optionalRestJsonMember(HoneycodeConnectorProfileCredentials),
      ),
      InforNexus: Schema_optionalKey(
        optionalRestJsonMember(InforNexusConnectorProfileCredentials),
      ),
      Marketo: Schema_optionalKey(
        optionalRestJsonMember(MarketoConnectorProfileCredentials),
      ),
      Redshift: Schema_optionalKey(
        optionalRestJsonMember(RedshiftConnectorProfileCredentials),
      ),
      Salesforce: Schema_optionalKey(
        optionalRestJsonMember(SalesforceConnectorProfileCredentials),
      ),
      ServiceNow: Schema_optionalKey(
        optionalRestJsonMember(ServiceNowConnectorProfileCredentials),
      ),
      Singular: Schema_optionalKey(
        optionalRestJsonMember(SingularConnectorProfileCredentials),
      ),
      Slack: Schema_optionalKey(
        optionalRestJsonMember(SlackConnectorProfileCredentials),
      ),
      Snowflake: Schema_optionalKey(
        optionalRestJsonMember(SnowflakeConnectorProfileCredentials),
      ),
      Trendmicro: Schema_optionalKey(
        optionalRestJsonMember(TrendmicroConnectorProfileCredentials),
      ),
      Veeva: Schema_optionalKey(
        optionalRestJsonMember(VeevaConnectorProfileCredentials),
      ),
      Zendesk: Schema_optionalKey(
        optionalRestJsonMember(ZendeskConnectorProfileCredentials),
      ),
      SAPOData: Schema_optionalKey(
        optionalRestJsonMember(SAPODataConnectorProfileCredentials),
      ),
      CustomConnector: Schema_optionalKey(
        optionalRestJsonMember(CustomConnectorProfileCredentials),
      ),
      Pardot: Schema_optionalKey(
        optionalRestJsonMember(PardotConnectorProfileCredentials),
      ),
    }).annotate({ identifier: "ConnectorProfileCredentials" }),
);

export type ConnectorProfileCredentials =
  typeof ConnectorProfileCredentials.Type;

export const SourceConnectorProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Amplitude: Schema_optionalKey(
      optionalRestJsonMember(AmplitudeSourceProperties),
    ),
    Datadog: Schema_optionalKey(
      optionalRestJsonMember(DatadogSourceProperties),
    ),
    Dynatrace: Schema_optionalKey(
      optionalRestJsonMember(DynatraceSourceProperties),
    ),
    GoogleAnalytics: Schema_optionalKey(
      optionalRestJsonMember(GoogleAnalyticsSourceProperties),
    ),
    InforNexus: Schema_optionalKey(
      optionalRestJsonMember(InforNexusSourceProperties),
    ),
    Marketo: Schema_optionalKey(
      optionalRestJsonMember(MarketoSourceProperties),
    ),
    S3: Schema_optionalKey(optionalRestJsonMember(S3SourceProperties)),
    Salesforce: Schema_optionalKey(
      optionalRestJsonMember(SalesforceSourceProperties),
    ),
    ServiceNow: Schema_optionalKey(
      optionalRestJsonMember(ServiceNowSourceProperties),
    ),
    Singular: Schema_optionalKey(
      optionalRestJsonMember(SingularSourceProperties),
    ),
    Slack: Schema_optionalKey(optionalRestJsonMember(SlackSourceProperties)),
    Trendmicro: Schema_optionalKey(
      optionalRestJsonMember(TrendmicroSourceProperties),
    ),
    Veeva: Schema_optionalKey(optionalRestJsonMember(VeevaSourceProperties)),
    Zendesk: Schema_optionalKey(
      optionalRestJsonMember(ZendeskSourceProperties),
    ),
    SAPOData: Schema_optionalKey(
      optionalRestJsonMember(SAPODataSourceProperties),
    ),
    CustomConnector: Schema_optionalKey(
      optionalRestJsonMember(CustomConnectorSourceProperties),
    ),
    Pardot: Schema_optionalKey(optionalRestJsonMember(PardotSourceProperties)),
  }).annotate({ identifier: "SourceConnectorProperties" }),
);

export type SourceConnectorProperties = typeof SourceConnectorProperties.Type;

export const AuthenticationConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    isBasicAuthSupported: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    isApiKeyAuthSupported: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    isOAuth2Supported: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    isCustomAuthSupported: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    oAuth2Defaults: Schema_optionalKey(optionalRestJsonMember(OAuth2Defaults)),
    customAuthConfigs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CustomAuthConfig)),
    ),
  }).annotate({ identifier: "AuthenticationConfig" }),
);

export type AuthenticationConfig = typeof AuthenticationConfig.Type;

export const S3DestinationProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: Schema_String.check(
      Schema_isMinCodePoints(3),
      Schema_isMaxCodePoints(63),
      schemaPattern_2,
    ),
    bucketPrefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_12,
        ),
      ),
    ),
    s3OutputFormatConfig: Schema_optionalKey(
      optionalRestJsonMember(S3OutputFormatConfig),
    ),
  }).annotate({ identifier: "S3DestinationProperties" }),
);

export type S3DestinationProperties = typeof S3DestinationProperties.Type;

export const UpsolverDestinationProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      bucketName: Schema_String.check(
        Schema_isMinCodePoints(16),
        Schema_isMaxCodePoints(63),
        schemaPattern_27,
      ),
      bucketPrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_12,
          ),
        ),
      ),
      s3OutputFormatConfig: UpsolverS3OutputFormatConfig,
    }).annotate({ identifier: "UpsolverDestinationProperties" }),
);

export type UpsolverDestinationProperties =
  typeof UpsolverDestinationProperties.Type;

export const DescribeFlowExecutionRecordsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      flowExecutions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ExecutionRecord)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type DescribeFlowExecutionRecordsResponseContent =
  typeof DescribeFlowExecutionRecordsResponseContent.Type;

export const DescribeConnectorEntityResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectorEntityFields: Schema_Array(ConnectorEntityField),
    }),
  );

export type DescribeConnectorEntityResponseContent =
  typeof DescribeConnectorEntityResponseContent.Type;

export const ConnectorProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectorProfileArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_7,
        ),
      ),
    ),
    connectorProfileName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    connectorType: Schema_optionalKey(optionalRestJsonMember(ConnectorType)),
    connectorLabel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    connectionMode: Schema_optionalKey(optionalRestJsonMember(ConnectionMode)),
    credentialsArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_10,
        ),
      ),
    ),
    connectorProfileProperties: Schema_optionalKey(
      optionalRestJsonMember(ConnectorProfileProperties),
    ),
    createdAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    lastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    privateConnectionProvisioningState: Schema_optionalKey(
      optionalRestJsonMember(PrivateConnectionProvisioningState),
    ),
  }).annotate({ identifier: "ConnectorProfile" }),
);

export type ConnectorProfile = typeof ConnectorProfile.Type;

export const ConnectorProfileConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectorProfileProperties: ConnectorProfileProperties,
    connectorProfileCredentials: Schema_optionalKey(
      optionalRestJsonMember(ConnectorProfileCredentials),
    ),
  }).annotate({ identifier: "ConnectorProfileConfig" }),
);

export type ConnectorProfileConfig = typeof ConnectorProfileConfig.Type;

export const SourceFlowConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectorType: ConnectorType,
    apiVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    connectorProfileName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    sourceConnectorProperties: SourceConnectorProperties,
    incrementalPullConfig: Schema_optionalKey(
      optionalRestJsonMember(IncrementalPullConfig),
    ),
  }).annotate({ identifier: "SourceFlowConfig" }),
);

export type SourceFlowConfig = typeof SourceFlowConfig.Type;

export const ConnectorConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    canUseAsSource: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    canUseAsDestination: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    supportedDestinationConnectors: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(ConnectorType).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(100),
        ),
      ),
    ),
    supportedSchedulingFrequencies: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ScheduleFrequencyType)),
    ),
    isPrivateLinkEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    isPrivateLinkEndpointUrlRequired: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    supportedTriggerTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TriggerType)),
    ),
    connectorMetadata: Schema_optionalKey(
      optionalRestJsonMember(ConnectorMetadata),
    ),
    connectorType: Schema_optionalKey(optionalRestJsonMember(ConnectorType)),
    connectorLabel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    connectorDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    connectorOwner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_12,
        ),
      ),
    ),
    connectorName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_12,
        ),
      ),
    ),
    connectorVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    connectorArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_10,
        ),
      ),
    ),
    connectorModes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    authenticationConfig: Schema_optionalKey(
      optionalRestJsonMember(AuthenticationConfig),
    ),
    connectorRuntimeSettings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ConnectorRuntimeSetting)),
    ),
    supportedApiVersions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    supportedOperators: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Operators)),
    ),
    supportedWriteOperations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(WriteOperationType)),
    ),
    connectorProvisioningType: Schema_optionalKey(
      optionalRestJsonMember(ConnectorProvisioningType),
    ),
    connectorProvisioningConfig: Schema_optionalKey(
      optionalRestJsonMember(ConnectorProvisioningConfig),
    ),
    logoURL: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_14,
        ),
      ),
    ),
    registeredAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    registeredBy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(512),
          schemaPattern_2,
        ),
      ),
    ),
    supportedDataTransferTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SupportedDataTransferType)),
    ),
    supportedDataTransferApis: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(DataTransferApi)),
    ),
  }).annotate({ identifier: "ConnectorConfiguration" }),
);

export type ConnectorConfiguration = typeof ConnectorConfiguration.Type;

export const DestinationConnectorProperties = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Redshift: Schema_optionalKey(
        optionalRestJsonMember(RedshiftDestinationProperties),
      ),
      S3: Schema_optionalKey(optionalRestJsonMember(S3DestinationProperties)),
      Salesforce: Schema_optionalKey(
        optionalRestJsonMember(SalesforceDestinationProperties),
      ),
      Snowflake: Schema_optionalKey(
        optionalRestJsonMember(SnowflakeDestinationProperties),
      ),
      EventBridge: Schema_optionalKey(
        optionalRestJsonMember(EventBridgeDestinationProperties),
      ),
      LookoutMetrics: Schema_optionalKey(
        optionalRestJsonMember(LookoutMetricsDestinationProperties),
      ),
      Upsolver: Schema_optionalKey(
        optionalRestJsonMember(UpsolverDestinationProperties),
      ),
      Honeycode: Schema_optionalKey(
        optionalRestJsonMember(HoneycodeDestinationProperties),
      ),
      CustomerProfiles: Schema_optionalKey(
        optionalRestJsonMember(CustomerProfilesDestinationProperties),
      ),
      Zendesk: Schema_optionalKey(
        optionalRestJsonMember(ZendeskDestinationProperties),
      ),
      Marketo: Schema_optionalKey(
        optionalRestJsonMember(MarketoDestinationProperties),
      ),
      CustomConnector: Schema_optionalKey(
        optionalRestJsonMember(CustomConnectorDestinationProperties),
      ),
      SAPOData: Schema_optionalKey(
        optionalRestJsonMember(SAPODataDestinationProperties),
      ),
    }).annotate({ identifier: "DestinationConnectorProperties" }),
);

export type DestinationConnectorProperties =
  typeof DestinationConnectorProperties.Type;

export const DescribeConnectorProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectorProfileDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConnectorProfile)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type DescribeConnectorProfilesResponseContent =
  typeof DescribeConnectorProfilesResponseContent.Type;

export const CreateConnectorProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      connectorProfileName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
      kmsArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      connectorType: ConnectorType,
      connectorLabel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      connectionMode: ConnectionMode,
      connectorProfileConfig: ConnectorProfileConfig,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type CreateConnectorProfileRequest =
  typeof CreateConnectorProfileRequest.Type;

export const UpdateConnectorProfileRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      connectorProfileName: Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(256),
        schemaPattern_4,
      ),
      connectionMode: ConnectionMode,
      connectorProfileConfig: ConnectorProfileConfig,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
    }),
);

export type UpdateConnectorProfileRequest =
  typeof UpdateConnectorProfileRequest.Type;

export const DescribeConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectorConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ConnectorConfiguration),
      ),
    }),
  );

export type DescribeConnectorResponseContent =
  typeof DescribeConnectorResponseContent.Type;

export const ConnectorConfigurationsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, ConnectorConfiguration).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ConnectorConfigurationsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ConnectorConfigurationsMap = typeof ConnectorConfigurationsMap.Type;

export const DestinationFlowConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    connectorType: ConnectorType,
    apiVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    connectorProfileName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    destinationConnectorProperties: DestinationConnectorProperties,
  }).annotate({ identifier: "DestinationFlowConfig" }),
);

export type DestinationFlowConfig = typeof DestinationFlowConfig.Type;

export const DescribeConnectorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      connectorConfigurations: Schema_optionalKey(
        optionalRestJsonMember(ConnectorConfigurationsMap),
      ),
      connectors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConnectorDetail)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type DescribeConnectorsResponseContent =
  typeof DescribeConnectorsResponseContent.Type;

export const CreateFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    flowName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    kmsArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_5,
        ),
      ),
    ),
    triggerConfig: TriggerConfig,
    sourceFlowConfig: SourceFlowConfig,
    destinationFlowConfigList: Schema_Array(DestinationFlowConfig),
    tasks: Schema_Array(Task),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    metadataCatalogConfig: Schema_optionalKey(
      optionalRestJsonMember(MetadataCatalogConfig),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type CreateFlowRequest = typeof CreateFlowRequest.Type;

export const DescribeFlowResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      flowArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(512),
            schemaPattern_7,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_8,
          ),
        ),
      ),
      flowName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      kmsArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_5,
          ),
        ),
      ),
      flowStatus: Schema_optionalKey(optionalRestJsonMember(FlowStatus)),
      flowStatusMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
      sourceFlowConfig: Schema_optionalKey(
        optionalRestJsonMember(SourceFlowConfig),
      ),
      destinationFlowConfigList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DestinationFlowConfig)),
      ),
      lastRunExecutionDetails: Schema_optionalKey(
        optionalRestJsonMember(ExecutionDetails),
      ),
      triggerConfig: Schema_optionalKey(optionalRestJsonMember(TriggerConfig)),
      tasks: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Task))),
      createdAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      lastUpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      createdBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      lastUpdatedBy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
      metadataCatalogConfig: Schema_optionalKey(
        optionalRestJsonMember(MetadataCatalogConfig),
      ),
      lastRunMetadataCatalogDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MetadataCatalogDetail)),
      ),
      schemaVersion: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
);

export type DescribeFlowResponseContent =
  typeof DescribeFlowResponseContent.Type;

export const UpdateFlowRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    flowName: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2048),
          schemaPattern_8,
        ),
      ),
    ),
    triggerConfig: TriggerConfig,
    sourceFlowConfig: SourceFlowConfig,
    destinationFlowConfigList: Schema_Array(DestinationFlowConfig),
    tasks: Schema_Array(Task),
    metadataCatalogConfig: Schema_optionalKey(
      optionalRestJsonMember(MetadataCatalogConfig),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type UpdateFlowRequest = typeof UpdateFlowRequest.Type;
