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
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z][0-9a-zA-Z-_]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws(-[a-z]+)?:s3:::[a-z0-9.\\-]+$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(((arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\\d:\\d+:)?key\\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}|(arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\\d:\\d+:)?alias\\/.+)$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-z.]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "(MON|TUE|WED|THU|FRI|SAT|SUN):([01]\\d|2[0-3]):(00|30)",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)?:airflow:[a-z0-9\\-]+:\\d{12}:environment\\/\\w+",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[a-zA-Z0-9\\-._]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^sg-[a-zA-Z0-9\\-._]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ -~]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z]+([a-z0-9._]*[a-z0-9_]+)?$", "u"),
  ),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^https:\\/\\/.+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-z.-]+)?com\\.amazonaws\\.vpce\\.[a-z0-9\\-]+\\.[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)?:sqs:[a-z0-9\\-]+:\\d{12}:[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)?:logs:[a-z0-9\\-]+:\\d{12}:log-group:\\w+",
      "u",
    ),
  ),
);

export const CreateCliTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(80),
      schemaPattern,
    ),
  }),
);

export type CreateCliTokenRequest = typeof CreateCliTokenRequest.Type;

export const CreateCliTokenResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CliToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      WebServerHostname: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type CreateCliTokenResponseContent =
  typeof CreateCliTokenResponseContent.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const CreateEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1224),
            schemaPattern_9,
          ),
        ),
      ),
    }),
  );

export type CreateEnvironmentResponseContent =
  typeof CreateEnvironmentResponseContent.Type;

export const InternalServerException = ResourceNotFoundException;

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceUnavailableException = ResourceNotFoundException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const ValidationException = ResourceNotFoundException;

export type ValidationException = typeof ValidationException.Type;

export const CreateWebLoginTokenRequest = CreateCliTokenRequest;

export type CreateWebLoginTokenRequest = typeof CreateWebLoginTokenRequest.Type;

export const CreateWebLoginTokenResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WebToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      WebServerHostname: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ),
      ),
      IamIdentity: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      AirflowIdentity: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
    }),
  );

export type CreateWebLoginTokenResponseContent =
  typeof CreateWebLoginTokenResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const DeleteEnvironmentInput = CreateCliTokenRequest;

export type DeleteEnvironmentInput = typeof DeleteEnvironmentInput.Type;

export const GetEnvironmentInput = CreateCliTokenRequest;

export type GetEnvironmentInput = typeof GetEnvironmentInput.Type;

export const InvokeRestApiResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RestApiStatusCode: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      RestApiResponse: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value", format: "password" }),
        ),
      ),
    }),
);

export type InvokeRestApiResponseContent =
  typeof InvokeRestApiResponseContent.Type;

export const RestApiClientException = InvokeRestApiResponseContent;

export type RestApiClientException = typeof RestApiClientException.Type;

export const RestApiServerException = InvokeRestApiResponseContent;

export type RestApiServerException = typeof RestApiServerException.Type;

export const ListEnvironmentsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(2048))),
    ),
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(25).annotate({
            expected: "a value less than or equal to 25",
          }),
        ),
      ),
    ),
  }),
);

export type ListEnvironmentsInput = typeof ListEnvironmentsInput.Type;

export const ListEnvironmentsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Environments: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(80),
          schemaPattern,
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(Schema_isMaxCodePoints(2048)),
        ),
      ),
    }),
);

export type ListEnvironmentsResponseContent =
  typeof ListEnvironmentsResponseContent.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1224),
      schemaPattern_9,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1224),
      schemaPattern_9,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_10,
      ),
    ).check(Schema_isMaxLength(50)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateEnvironmentResponseContent =
  CreateEnvironmentResponseContent;

export type UpdateEnvironmentResponseContent =
  typeof UpdateEnvironmentResponseContent.Type;

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SubnetIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_11,
          ),
        ).check(Schema_isMinLength(2), Schema_isMaxLength(2)),
      ),
    ),
    SecurityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_12,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "NetworkConfiguration" }),
);

export type NetworkConfiguration = typeof NetworkConfiguration.Type;

export const AirflowConfigurationOptions = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(65536),
        schemaPattern_13,
      ),
    )
      .annotate({ format: "password" })
      .check(
        Schema_isPropertyNames(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_14,
          ),
        ).annotate({
          identifier: "AirflowConfigurationOptions",
          expected: "an object with property names matching the schema",
        }),
      ),
);

export type AirflowConfigurationOptions =
  typeof AirflowConfigurationOptions.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_10,
    ),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_10,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const WebserverAccessMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WebserverAccessMode" }),
);

export type WebserverAccessMode = typeof WebserverAccessMode.Type;

export const EndpointManagement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointManagement" }),
);

export type EndpointManagement = typeof EndpointManagement.Type;

export const RestApiMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RestApiMethod" }),
);

export type RestApiMethod = typeof RestApiMethod.Type;

export const WorkerReplacementStrategy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkerReplacementStrategy" }),
);

export type WorkerReplacementStrategy = typeof WorkerReplacementStrategy.Type;

export const UpdateNetworkConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SecurityGroupIds: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_12,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
    }).annotate({ identifier: "UpdateNetworkConfigurationInput" }),
);

export type UpdateNetworkConfigurationInput =
  typeof UpdateNetworkConfigurationInput.Type;

export const EnvironmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnvironmentStatus" }),
);

export type EnvironmentStatus = typeof EnvironmentStatus.Type;

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "Dimension" }),
);

export type Dimension = typeof Dimension.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Unit" }),
);

export type Unit = typeof Unit.Type;

export const StatisticSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SampleCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Sum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Minimum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Maximum: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "StatisticSet" }),
);

export type StatisticSet = typeof StatisticSet.Type;

export const LoggingLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LoggingLevel" }),
);

export type LoggingLevel = typeof LoggingLevel.Type;

export const UpdateStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UpdateStatus" }),
);

export type UpdateStatus = typeof UpdateStatus.Type;

export const UpdateError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_18,
        ),
      ),
    ),
  }).annotate({ identifier: "UpdateError" }),
);

export type UpdateError = typeof UpdateError.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1224),
      schemaPattern_9,
    ),
    Tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const InvokeRestApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(80),
      schemaPattern,
    ),
    Path: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    Method: RestApiMethod,
    QueryParameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
    Body: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Json.annotate({ expected: "JSON value", format: "password" }),
      ),
    ),
  }),
);

export type InvokeRestApiRequest = typeof InvokeRestApiRequest.Type;

export const MetricDatum = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MetricName: Schema_String,
    Timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Dimensions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Dimension)),
    ),
    Value: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Unit: Schema_optionalKey(optionalRestJsonMember(Unit)),
    StatisticValues: Schema_optionalKey(optionalRestJsonMember(StatisticSet)),
  }).annotate({ identifier: "MetricDatum" }),
);

export type MetricDatum = typeof MetricDatum.Type;

export const ModuleLoggingConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Enabled: Schema_Boolean,
      LogLevel: LoggingLevel,
    }).annotate({ identifier: "ModuleLoggingConfigurationInput" }),
);

export type ModuleLoggingConfigurationInput =
  typeof ModuleLoggingConfigurationInput.Type;

export const ModuleLoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    LogLevel: Schema_optionalKey(optionalRestJsonMember(LoggingLevel)),
    CloudWatchLogGroupArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1224),
          schemaPattern_19,
        ),
      ),
    ),
  }).annotate({ identifier: "ModuleLoggingConfiguration" }),
);

export type ModuleLoggingConfiguration = typeof ModuleLoggingConfiguration.Type;

export const LastUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(optionalRestJsonMember(UpdateStatus)),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Error: Schema_optionalKey(optionalRestJsonMember(UpdateError)),
    Source: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_18,
        ),
      ),
    ),
    WorkerReplacementStrategy: Schema_optionalKey(
      optionalRestJsonMember(WorkerReplacementStrategy),
    ),
  }).annotate({ identifier: "LastUpdate" }),
);

export type LastUpdate = typeof LastUpdate.Type;

export const PublishMetricsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EnvironmentName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(80),
      schemaPattern,
    ),
    MetricData: Schema_Array(MetricDatum),
  }),
);

export type PublishMetricsInput = typeof PublishMetricsInput.Type;

export const LoggingConfigurationInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DagProcessingLogs: Schema_optionalKey(
      optionalRestJsonMember(ModuleLoggingConfigurationInput),
    ),
    SchedulerLogs: Schema_optionalKey(
      optionalRestJsonMember(ModuleLoggingConfigurationInput),
    ),
    WebserverLogs: Schema_optionalKey(
      optionalRestJsonMember(ModuleLoggingConfigurationInput),
    ),
    WorkerLogs: Schema_optionalKey(
      optionalRestJsonMember(ModuleLoggingConfigurationInput),
    ),
    TaskLogs: Schema_optionalKey(
      optionalRestJsonMember(ModuleLoggingConfigurationInput),
    ),
  }).annotate({ identifier: "LoggingConfigurationInput" }),
);

export type LoggingConfigurationInput = typeof LoggingConfigurationInput.Type;

export const LoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DagProcessingLogs: Schema_optionalKey(
      optionalRestJsonMember(ModuleLoggingConfiguration),
    ),
    SchedulerLogs: Schema_optionalKey(
      optionalRestJsonMember(ModuleLoggingConfiguration),
    ),
    WebserverLogs: Schema_optionalKey(
      optionalRestJsonMember(ModuleLoggingConfiguration),
    ),
    WorkerLogs: Schema_optionalKey(
      optionalRestJsonMember(ModuleLoggingConfiguration),
    ),
    TaskLogs: Schema_optionalKey(
      optionalRestJsonMember(ModuleLoggingConfiguration),
    ),
  }).annotate({ identifier: "LoggingConfiguration" }),
);

export type LoggingConfiguration = typeof LoggingConfiguration.Type;

export const CreateEnvironmentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(80),
      schemaPattern,
    ),
    ExecutionRoleArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1224),
      schemaPattern_3,
    ),
    SourceBucketArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1224),
      schemaPattern_4,
    ),
    DagS3Path: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(1024),
      schemaPattern_5,
    ),
    NetworkConfiguration: NetworkConfiguration,
    PluginsS3Path: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    PluginsS3ObjectVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    RequirementsS3Path: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    RequirementsS3ObjectVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    StartupScriptS3Path: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    StartupScriptS3ObjectVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    AirflowConfigurationOptions: Schema_optionalKey(
      optionalRestJsonMember(AirflowConfigurationOptions),
    ),
    EnvironmentClass: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    MaxWorkers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    KmsKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1224),
          schemaPattern_6,
        ),
      ),
    ),
    AirflowVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_7,
        ),
      ),
    ),
    LoggingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LoggingConfigurationInput),
    ),
    WeeklyMaintenanceWindowStart: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(9),
          schemaPattern_8,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    WebserverAccessMode: Schema_optionalKey(
      optionalRestJsonMember(WebserverAccessMode),
    ),
    MinWorkers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Schedulers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    EndpointManagement: Schema_optionalKey(
      optionalRestJsonMember(EndpointManagement),
    ),
    MinWebservers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    MaxWebservers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }),
);

export type CreateEnvironmentInput = typeof CreateEnvironmentInput.Type;

export const UpdateEnvironmentInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(80),
      schemaPattern,
    ),
    ExecutionRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1224),
          schemaPattern_3,
        ),
      ),
    ),
    AirflowConfigurationOptions: Schema_optionalKey(
      optionalRestJsonMember(AirflowConfigurationOptions),
    ),
    AirflowVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_7,
        ),
      ),
    ),
    DagS3Path: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    EnvironmentClass: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    LoggingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LoggingConfigurationInput),
    ),
    MaxWorkers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    MinWorkers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    MaxWebservers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    MinWebservers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    WorkerReplacementStrategy: Schema_optionalKey(
      optionalRestJsonMember(WorkerReplacementStrategy),
    ),
    NetworkConfiguration: Schema_optionalKey(
      optionalRestJsonMember(UpdateNetworkConfigurationInput),
    ),
    PluginsS3Path: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    PluginsS3ObjectVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    RequirementsS3Path: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    RequirementsS3ObjectVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    Schedulers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    SourceBucketArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1224),
          schemaPattern_4,
        ),
      ),
    ),
    StartupScriptS3Path: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    StartupScriptS3ObjectVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    WebserverAccessMode: Schema_optionalKey(
      optionalRestJsonMember(WebserverAccessMode),
    ),
    WeeklyMaintenanceWindowStart: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(9),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type UpdateEnvironmentInput = typeof UpdateEnvironmentInput.Type;

export const Environment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(80),
          schemaPattern,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(EnvironmentStatus)),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1224),
          schemaPattern_9,
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    WebserverUrl: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_15,
        ),
      ),
    ),
    ExecutionRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1224),
          schemaPattern_3,
        ),
      ),
    ),
    ServiceRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1224),
          schemaPattern_3,
        ),
      ),
    ),
    KmsKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1224),
          schemaPattern_6,
        ),
      ),
    ),
    AirflowVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_7,
        ),
      ),
    ),
    SourceBucketArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1224),
          schemaPattern_4,
        ),
      ),
    ),
    DagS3Path: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    PluginsS3Path: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    PluginsS3ObjectVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    RequirementsS3Path: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    RequirementsS3ObjectVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    StartupScriptS3Path: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    StartupScriptS3ObjectVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    AirflowConfigurationOptions: Schema_optionalKey(
      optionalRestJsonMember(AirflowConfigurationOptions),
    ),
    EnvironmentClass: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    MaxWorkers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    NetworkConfiguration: Schema_optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    LoggingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LoggingConfiguration),
    ),
    LastUpdate: Schema_optionalKey(optionalRestJsonMember(LastUpdate)),
    WeeklyMaintenanceWindowStart: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(9),
          schemaPattern_8,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    WebserverAccessMode: Schema_optionalKey(
      optionalRestJsonMember(WebserverAccessMode),
    ),
    MinWorkers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Schedulers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    WebserverVpcEndpointService: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1224),
          schemaPattern_16,
        ),
      ),
    ),
    DatabaseVpcEndpointService: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1224),
          schemaPattern_16,
        ),
      ),
    ),
    CeleryExecutorQueue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1224),
          schemaPattern_17,
        ),
      ),
    ),
    EndpointManagement: Schema_optionalKey(
      optionalRestJsonMember(EndpointManagement),
    ),
    MinWebservers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    MaxWebservers: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Environment" }),
);

export type Environment = typeof Environment.Type;

export const GetEnvironmentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Environment: Schema_optionalKey(optionalRestJsonMember(Environment)),
    }),
);

export type GetEnvironmentResponseContent =
  typeof GetEnvironmentResponseContent.Type;
