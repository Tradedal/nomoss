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
  Json,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z][0-9a-zA-Z-_]*$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(([a-zA-Z0-9]|[a-zA-Z0-9][a-zA-Z0-9\\-]*[a-zA-Z0-9])\\.)*([A-Za-z0-9]|[A-Za-z0-9][A-Za-z0-9\\-]*[A-Za-z0-9])$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)?:iam::\\d{12}:role\\/?[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^arn:aws(-[a-z]+)?:s3:::[a-z0-9.\\-]+$", "u"),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp(".*", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(((arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\\d:\\d+:)?key\\/)?[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}|(arn:aws(-[a-z]+)?:kms:[a-z]{2}-[a-z]+-\\d:\\d+:)?alias\\/.+)$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-z.]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "(MON|TUE|WED|THU|FRI|SAT|SUN):([01]\\d|2[0-3]):(00|30)",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)?:airflow:[a-z0-9\\-]+:\\d{12}:environment\\/\\w+",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[a-zA-Z0-9\\-._]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^sg-[a-zA-Z0-9\\-._]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[ -~]+$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z]+([a-z0-9._]*[a-z0-9_]+)?$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^https:\\/\\/.+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "d-[0-9a-f]{10}$|^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^([a-z.-]+)?com\\.amazonaws\\.vpce\\.[a-z0-9\\-]+\\.[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)?:sqs:[a-z0-9\\-]+:\\d{12}:[a-zA-Z_0-9+=,.@\\-_/]+$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[a-z]+)?:logs:[a-z0-9\\-]+:\\d{12}:log-group:\\w+",
      "u",
    ),
  ),
);

export const CreateCliTokenRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(80),
      schemaPattern,
    ),
  }),
);

export type CreateCliTokenRequest = typeof CreateCliTokenRequest.Type;

export const CreateCliTokenResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      CliToken: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      WebServerHostname: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type CreateCliTokenResponseContent =
  typeof CreateCliTokenResponseContent.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const CreateEnvironmentResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1224),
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
    Struct({
      WebToken: optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      WebServerHostname: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(255),
            schemaPattern_2,
          ),
        ),
      ),
      IamIdentity: optionalKey(optionalRestJsonMember(Schema_String)),
      AirflowIdentity: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
        ),
      ),
    }),
  );

export type CreateWebLoginTokenResponseContent =
  typeof CreateWebLoginTokenResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const DeleteEnvironmentInput = CreateCliTokenRequest;

export type DeleteEnvironmentInput = typeof DeleteEnvironmentInput.Type;

export const GetEnvironmentInput = CreateCliTokenRequest;

export type GetEnvironmentInput = typeof GetEnvironmentInput.Type;

export const InvokeRestApiResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      RestApiStatusCode: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      RestApiResponse: optionalKey(
        optionalRestJsonMember(
          Json.annotate({ expected: "JSON value", format: "password" }),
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
  Struct({
    NextToken: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
    ),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(25).annotate({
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
    Struct({
      Environments: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(80), schemaPattern),
      ),
      NextToken: optionalKey(
        optionalRestJsonMember(Schema_String.check(isMaxCodePoints(2048))),
      ),
    }),
);

export type ListEnvironmentsResponseContent =
  typeof ListEnvironmentsResponseContent.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1224),
      schemaPattern_9,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1224),
      schemaPattern_9,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_10,
      ),
    ).check(isMaxLength(50)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UpdateEnvironmentResponseContent =
  CreateEnvironmentResponseContent;

export type UpdateEnvironmentResponseContent =
  typeof UpdateEnvironmentResponseContent.Type;

export const NetworkConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SubnetIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_11,
          ),
        ).check(isMinLength(2), isMaxLength(2)),
      ),
    ),
    SecurityGroupIds: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1024),
            schemaPattern_12,
          ),
        ).check(isMinLength(1), isMaxLength(5)),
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
        isMinLength(1),
        isMaxCodePoints(65536),
        schemaPattern_13,
      ),
    )
      .annotate({ format: "password" })
      .check(
        isPropertyNames(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(64),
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
    Schema_String.check(isMinLength(1), isMaxCodePoints(256), schemaPattern_10),
  ).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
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

export const IdentityCenterConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StartUrl: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(512),
            schemaPattern_15,
          ),
        ),
      ),
      IdentityStoreId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(36),
            schemaPattern_16,
          ),
        ),
      ),
    }).annotate({ identifier: "IdentityCenterConfiguration" }),
);

export type IdentityCenterConfiguration =
  typeof IdentityCenterConfiguration.Type;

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
    Struct({
      SecurityGroupIds: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_12,
        ),
      ).check(isMinLength(1), isMaxLength(5)),
    }).annotate({ identifier: "UpdateNetworkConfigurationInput" }),
);

export type UpdateNetworkConfigurationInput =
  typeof UpdateNetworkConfigurationInput.Type;

export const TeamConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SourceBucketArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1224),
      schemaPattern_4,
    ),
    DagS3Path: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1024),
      schemaPattern_5,
    ),
  }).annotate({ identifier: "TeamConfig" }),
);

export type TeamConfig = typeof TeamConfig.Type;

export const EnvironmentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnvironmentStatus" }),
);

export type EnvironmentStatus = typeof EnvironmentStatus.Type;

export const Dimension = /* @__PURE__ */ initializeSchema(() =>
  Struct({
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
  Struct({
    SampleCount: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Sum: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Minimum: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Maximum: optionalKey(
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
  Struct({
    ErrorCode: optionalKey(optionalRestJsonMember(Schema_String)),
    ErrorMessage: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_20,
        ),
      ),
    ),
  }).annotate({ identifier: "UpdateError" }),
);

export type UpdateError = typeof UpdateError.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1224),
      schemaPattern_9,
    ),
    Tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const InvokeRestApiRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(80),
      schemaPattern,
    ),
    Path: Schema_String.check(isMinLength(1), isMaxCodePoints(64)),
    Method: RestApiMethod,
    QueryParameters: optionalKey(
      optionalRestJsonMember(Json.annotate({ expected: "JSON value" })),
    ),
    Body: optionalKey(
      optionalRestJsonMember(
        Json.annotate({ expected: "JSON value", format: "password" }),
      ),
    ),
  }),
);

export type InvokeRestApiRequest = typeof InvokeRestApiRequest.Type;

export const TeamMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, TeamConfig).check(
    isMinProperties(1).annotate({ expected: "a value with at least 1 entry" }),
    isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinCodePoints(3),
        isMaxCodePoints(50),
        schemaPattern_17,
      ),
    ).annotate({
      identifier: "TeamMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TeamMap = typeof TeamMap.Type;

export const MetricDatum = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MetricName: Schema_String,
    Timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Dimensions: optionalKey(optionalRestJsonMember(Schema_Array(Dimension))),
    Value: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Unit: optionalKey(optionalRestJsonMember(Unit)),
    StatisticValues: optionalKey(optionalRestJsonMember(StatisticSet)),
  }).annotate({ identifier: "MetricDatum" }),
);

export type MetricDatum = typeof MetricDatum.Type;

export const ModuleLoggingConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Enabled: Schema_Boolean,
      LogLevel: LoggingLevel,
    }).annotate({ identifier: "ModuleLoggingConfigurationInput" }),
);

export type ModuleLoggingConfigurationInput =
  typeof ModuleLoggingConfigurationInput.Type;

export const ModuleLoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Enabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    LogLevel: optionalKey(optionalRestJsonMember(LoggingLevel)),
    CloudWatchLogGroupArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1224),
          schemaPattern_21,
        ),
      ),
    ),
  }).annotate({ identifier: "ModuleLoggingConfiguration" }),
);

export type ModuleLoggingConfiguration = typeof ModuleLoggingConfiguration.Type;

export const LastUpdate = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(optionalRestJsonMember(UpdateStatus)),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Error: optionalKey(optionalRestJsonMember(UpdateError)),
    Source: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_20,
        ),
      ),
    ),
    WorkerReplacementStrategy: optionalKey(
      optionalRestJsonMember(WorkerReplacementStrategy),
    ),
  }).annotate({ identifier: "LastUpdate" }),
);

export type LastUpdate = typeof LastUpdate.Type;

export const UpdateTeamsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AddOrUpdate: optionalKey(optionalRestJsonMember(TeamMap)),
    Remove: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinCodePoints(3),
            isMaxCodePoints(50),
            schemaPattern_17,
          ),
        ).check(isMinLength(1), isMaxLength(20)),
      ),
    ),
  }).annotate({ identifier: "UpdateTeamsInput" }),
);

export type UpdateTeamsInput = typeof UpdateTeamsInput.Type;

export const PublishMetricsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EnvironmentName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(80),
      schemaPattern,
    ),
    MetricData: Schema_Array(MetricDatum),
  }),
);

export type PublishMetricsInput = typeof PublishMetricsInput.Type;

export const LoggingConfigurationInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DagProcessingLogs: optionalKey(
      optionalRestJsonMember(ModuleLoggingConfigurationInput),
    ),
    SchedulerLogs: optionalKey(
      optionalRestJsonMember(ModuleLoggingConfigurationInput),
    ),
    WebserverLogs: optionalKey(
      optionalRestJsonMember(ModuleLoggingConfigurationInput),
    ),
    WorkerLogs: optionalKey(
      optionalRestJsonMember(ModuleLoggingConfigurationInput),
    ),
    TaskLogs: optionalKey(
      optionalRestJsonMember(ModuleLoggingConfigurationInput),
    ),
  }).annotate({ identifier: "LoggingConfigurationInput" }),
);

export type LoggingConfigurationInput = typeof LoggingConfigurationInput.Type;

export const LoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    DagProcessingLogs: optionalKey(
      optionalRestJsonMember(ModuleLoggingConfiguration),
    ),
    SchedulerLogs: optionalKey(
      optionalRestJsonMember(ModuleLoggingConfiguration),
    ),
    WebserverLogs: optionalKey(
      optionalRestJsonMember(ModuleLoggingConfiguration),
    ),
    WorkerLogs: optionalKey(optionalRestJsonMember(ModuleLoggingConfiguration)),
    TaskLogs: optionalKey(optionalRestJsonMember(ModuleLoggingConfiguration)),
  }).annotate({ identifier: "LoggingConfiguration" }),
);

export type LoggingConfiguration = typeof LoggingConfiguration.Type;

export const CreateEnvironmentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(80),
      schemaPattern,
    ),
    ExecutionRoleArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1224),
      schemaPattern_3,
    ),
    SourceBucketArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1224),
      schemaPattern_4,
    ),
    DagS3Path: Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(1024),
      schemaPattern_5,
    ),
    NetworkConfiguration: NetworkConfiguration,
    PluginsS3Path: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    PluginsS3ObjectVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    RequirementsS3Path: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    RequirementsS3ObjectVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    StartupScriptS3Path: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    StartupScriptS3ObjectVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    AirflowConfigurationOptions: optionalKey(
      optionalRestJsonMember(AirflowConfigurationOptions),
    ),
    EnvironmentClass: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    MaxWorkers: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    KmsKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1224),
          schemaPattern_6,
        ),
      ),
    ),
    AirflowVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(32),
          schemaPattern_7,
        ),
      ),
    ),
    LoggingConfiguration: optionalKey(
      optionalRestJsonMember(LoggingConfigurationInput),
    ),
    WeeklyMaintenanceWindowStart: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(9),
          schemaPattern_8,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    WebserverAccessMode: optionalKey(
      optionalRestJsonMember(WebserverAccessMode),
    ),
    MinWorkers: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Schedulers: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    EndpointManagement: optionalKey(optionalRestJsonMember(EndpointManagement)),
    MinWebservers: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    MaxWebservers: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    IdentityCenterConfiguration: optionalKey(
      optionalRestJsonMember(IdentityCenterConfiguration),
    ),
    Teams: optionalKey(optionalRestJsonMember(TeamMap)),
  }),
);

export type CreateEnvironmentInput = typeof CreateEnvironmentInput.Type;

export const UpdateEnvironmentInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(80),
      schemaPattern,
    ),
    ExecutionRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1224),
          schemaPattern_3,
        ),
      ),
    ),
    AirflowConfigurationOptions: optionalKey(
      optionalRestJsonMember(AirflowConfigurationOptions),
    ),
    AirflowVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(32),
          schemaPattern_7,
        ),
      ),
    ),
    DagS3Path: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    EnvironmentClass: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    LoggingConfiguration: optionalKey(
      optionalRestJsonMember(LoggingConfigurationInput),
    ),
    MaxWorkers: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    MinWorkers: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    MaxWebservers: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    MinWebservers: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    WorkerReplacementStrategy: optionalKey(
      optionalRestJsonMember(WorkerReplacementStrategy),
    ),
    NetworkConfiguration: optionalKey(
      optionalRestJsonMember(UpdateNetworkConfigurationInput),
    ),
    PluginsS3Path: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    PluginsS3ObjectVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    RequirementsS3Path: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    RequirementsS3ObjectVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    Schedulers: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    SourceBucketArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1224),
          schemaPattern_4,
        ),
      ),
    ),
    StartupScriptS3Path: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    StartupScriptS3ObjectVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    WebserverAccessMode: optionalKey(
      optionalRestJsonMember(WebserverAccessMode),
    ),
    WeeklyMaintenanceWindowStart: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(9),
          schemaPattern_8,
        ),
      ),
    ),
    IdentityCenterConfiguration: optionalKey(
      optionalRestJsonMember(IdentityCenterConfiguration),
    ),
    Teams: optionalKey(optionalRestJsonMember(UpdateTeamsInput)),
  }),
);

export type UpdateEnvironmentInput = typeof UpdateEnvironmentInput.Type;

export const Environment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(80), schemaPattern),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(EnvironmentStatus)),
    Arn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1224),
          schemaPattern_9,
        ),
      ),
    ),
    CreatedAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    WebserverUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_15,
        ),
      ),
    ),
    ExecutionRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1224),
          schemaPattern_3,
        ),
      ),
    ),
    ServiceRoleArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1224),
          schemaPattern_3,
        ),
      ),
    ),
    KmsKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1224),
          schemaPattern_6,
        ),
      ),
    ),
    AirflowVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(32),
          schemaPattern_7,
        ),
      ),
    ),
    SourceBucketArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1224),
          schemaPattern_4,
        ),
      ),
    ),
    DagS3Path: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    PluginsS3Path: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    PluginsS3ObjectVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    RequirementsS3Path: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(1024),
          schemaPattern_5,
        ),
      ),
    ),
    RequirementsS3ObjectVersion: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    StartupScriptS3Path: optionalKey(optionalRestJsonMember(Schema_String)),
    StartupScriptS3ObjectVersion: optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    AirflowConfigurationOptions: optionalKey(
      optionalRestJsonMember(AirflowConfigurationOptions),
    ),
    EnvironmentClass: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    MaxWorkers: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    NetworkConfiguration: optionalKey(
      optionalRestJsonMember(NetworkConfiguration),
    ),
    LoggingConfiguration: optionalKey(
      optionalRestJsonMember(LoggingConfiguration),
    ),
    LastUpdate: optionalKey(optionalRestJsonMember(LastUpdate)),
    WeeklyMaintenanceWindowStart: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(9),
          schemaPattern_8,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    WebserverAccessMode: optionalKey(
      optionalRestJsonMember(WebserverAccessMode),
    ),
    MinWorkers: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Schedulers: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    WebserverVpcEndpointService: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1224),
          schemaPattern_18,
        ),
      ),
    ),
    DatabaseVpcEndpointService: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1224),
          schemaPattern_18,
        ),
      ),
    ),
    CeleryExecutorQueue: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1224),
          schemaPattern_19,
        ),
      ),
    ),
    EndpointManagement: optionalKey(optionalRestJsonMember(EndpointManagement)),
    MinWebservers: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    MaxWebservers: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    IdentityCenterConfiguration: optionalKey(
      optionalRestJsonMember(IdentityCenterConfiguration),
    ),
    Teams: optionalKey(optionalRestJsonMember(TeamMap)),
  }).annotate({ identifier: "Environment" }),
);

export type Environment = typeof Environment.Type;

export const GetEnvironmentResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Environment: optionalKey(optionalRestJsonMember(Environment)),
    }),
);

export type GetEnvironmentResponseContent =
  typeof GetEnvironmentResponseContent.Type;
