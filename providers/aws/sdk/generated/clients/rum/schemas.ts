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
  isPattern(new globalThis.RegExp("^(?!\\.)[\\.\\-_#A-Za-z0-9]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("arn:[^:]*:[^:]*:[^:]*:[^:]*:.*", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^(localhost)$|^((25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\\.){3}(25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)$|(?=^[a-zA-Z0-9\\.\\*-]{4,253}$)(?!.*\\.-)(?!.*-\\.)(?!.*\\.\\.)(?!.*[^\\.]{64,})^(\\*\\.)?(?![-\\.\\*])[^\\*]{1,}\\.(\\*|(?!.*--)(?=.*[a-zA-Z])[^\\*]{1,}[^\\*-])$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-fA-F0-9]{8}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{4}-[a-fA-F0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("[a-zA-Z0-9-._/#:]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("[\\w-]+:[0-9a-f-]+", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._\\+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}\\b([-a-zA-Z0-9()@:%_\\+.~#?&*//=]*)",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^(?!:).*[^\\s].*", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][-.a-z0-9]{1,62}(?:\\/[-!_*'().a-z0-9A-Z]+(?:\\/[-!_*'().a-z0-9A-Z]+)*)?\\/?$",
      "u",
    ),
  ),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceName: Schema_String,
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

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

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const CreateAppMonitorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Id: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type CreateAppMonitorResponseContent =
  typeof CreateAppMonitorResponseContent.Type;

export const DeleteAppMonitorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
  }),
);

export type DeleteAppMonitorRequest = typeof DeleteAppMonitorRequest.Type;

export const DeleteResourcePolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Name: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      PolicyRevisionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
    }),
);

export type DeleteResourcePolicyRequest =
  typeof DeleteResourcePolicyRequest.Type;

export const DeleteResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PolicyRevisionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
    }),
  );

export type DeleteResourcePolicyResponseContent =
  typeof DeleteResourcePolicyResponseContent.Type;

export const InvalidPolicyRevisionIdException = AccessDeniedException;

export type InvalidPolicyRevisionIdException =
  typeof InvalidPolicyRevisionIdException.Type;

export const PolicyNotFoundException = AccessDeniedException;

export type PolicyNotFoundException = typeof PolicyNotFoundException.Type;

export const GetAppMonitorRequest = DeleteAppMonitorRequest;

export type GetAppMonitorRequest = typeof GetAppMonitorRequest.Type;

export const GetAppMonitorDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Events: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetAppMonitorDataResponseContent =
  typeof GetAppMonitorDataResponseContent.Type;

export const GetResourcePolicyRequest = DeleteAppMonitorRequest;

export type GetResourcePolicyRequest = typeof GetResourcePolicyRequest.Type;

export const GetResourcePolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      PolicyDocument: optionalKey(optionalRestJsonMember(Schema_String)),
      PolicyRevisionId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
        ),
      ),
    }),
  );

export type GetResourcePolicyResponseContent =
  typeof GetResourcePolicyResponseContent.Type;

export const ListAppMonitorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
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
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAppMonitorsRequest = typeof ListAppMonitorsRequest.Type;

export const ListRumMetricsDestinationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AppMonitorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRumMetricsDestinationsRequest =
  typeof ListRumMetricsDestinationsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(schemaPattern_2),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutResourcePolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    PolicyDocument: Schema_String,
    PolicyRevisionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
  }),
);

export type PutResourcePolicyRequest = typeof PutResourcePolicyRequest.Type;

export const PutResourcePolicyResponseContent =
  GetResourcePolicyResponseContent;

export type PutResourcePolicyResponseContent =
  typeof PutResourcePolicyResponseContent.Type;

export const MalformedPolicyDocumentException = AccessDeniedException;

export type MalformedPolicyDocumentException =
  typeof MalformedPolicyDocumentException.Type;

export const PolicySizeLimitExceededException = AccessDeniedException;

export type PolicySizeLimitExceededException =
  typeof PolicySizeLimitExceededException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String.check(schemaPattern_2),
    TagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_5,
      ),
    ).check(isMinLength(0), isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const MetricDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetricDestination" }),
);

export type MetricDestination = typeof MetricDestination.Type;

export const BatchDeleteRumMetricDefinitionsError =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MetricDefinitionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
      ),
      ErrorCode: Schema_String,
      ErrorMessage: Schema_String,
    }).annotate({ identifier: "BatchDeleteRumMetricDefinitionsError" }),
  );

export type BatchDeleteRumMetricDefinitionsError =
  typeof BatchDeleteRumMetricDefinitionsError.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_5,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const AppMonitorPlatform = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AppMonitorPlatform" }),
);

export type AppMonitorPlatform = typeof AppMonitorPlatform.Type;

export const TimeRange = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    After: Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
    Before: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "TimeRange" }),
);

export type TimeRange = typeof TimeRange.Type;

export const QueryFilter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(optionalRestJsonMember(Schema_String)),
    Values: optionalKey(optionalRestJsonMember(Schema_Array(Schema_String))),
  }).annotate({ identifier: "QueryFilter" }),
);

export type QueryFilter = typeof QueryFilter.Type;

export const AppMonitorDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: optionalKey(optionalRestJsonMember(Schema_String)),
    id: optionalKey(optionalRestJsonMember(Schema_String)),
    version: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "AppMonitorDetails" }),
);

export type AppMonitorDetails = typeof AppMonitorDetails.Type;

export const UserDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    userId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    sessionId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "UserDetails" }),
);

export type UserDetails = typeof UserDetails.Type;

export const RumEvent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    id: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_4,
    ),
    timestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    type: Schema_String,
    metadata: optionalKey(optionalRestJsonMember(Schema_String)),
    details: Schema_String,
  }).annotate({ identifier: "RumEvent" }),
);

export type RumEvent = typeof RumEvent.Type;

export const DimensionKeysMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinLength(1), isMaxCodePoints(255), schemaPattern_9),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(29).annotate({
      expected: "a value with at most 29 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(280)),
    ).annotate({
      identifier: "DimensionKeysMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DimensionKeysMap = typeof DimensionKeysMap.Type;

export const Telemetry = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Telemetry" }),
);

export type Telemetry = typeof Telemetry.Type;

export const CustomEventsStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomEventsStatus" }),
);

export type CustomEventsStatus = typeof CustomEventsStatus.Type;

export const StateEnum = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StateEnum" }),
);

export type StateEnum = typeof StateEnum.Type;

export const DeobfuscationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeobfuscationStatus" }),
);

export type DeobfuscationStatus = typeof DeobfuscationStatus.Type;

export const CwLog = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CwLogEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    CwLogGroup: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "CwLog" }),
);

export type CwLog = typeof CwLog.Type;

export const BatchDeleteRumMetricDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AppMonitorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      Destination: MetricDestination,
      DestinationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      MetricDefinitionIds: Schema_Array(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    }),
  );

export type BatchDeleteRumMetricDefinitionsRequest =
  typeof BatchDeleteRumMetricDefinitionsRequest.Type;

export const BatchGetRumMetricDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AppMonitorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      Destination: MetricDestination,
      DestinationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      MaxResults: optionalKey(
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
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type BatchGetRumMetricDefinitionsRequest =
  typeof BatchGetRumMetricDefinitionsRequest.Type;

export const DeleteRumMetricsDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AppMonitorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      Destination: MetricDestination,
      DestinationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type DeleteRumMetricsDestinationRequest =
  typeof DeleteRumMetricsDestinationRequest.Type;

export const PutRumMetricsDestinationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AppMonitorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      Destination: MetricDestination,
      DestinationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      IamRoleArn: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
      ),
    }),
);

export type PutRumMetricsDestinationRequest =
  typeof PutRumMetricsDestinationRequest.Type;

export const MetricDestinationSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Destination: optionalKey(optionalRestJsonMember(MetricDestination)),
    DestinationArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(0),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    IamRoleArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
  }).annotate({ identifier: "MetricDestinationSummary" }),
);

export type MetricDestinationSummary = typeof MetricDestinationSummary.Type;

export const BatchDeleteRumMetricDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Errors: Schema_Array(BatchDeleteRumMetricDefinitionsError),
      MetricDefinitionIds: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
          ),
        ),
      ),
    }),
  );

export type BatchDeleteRumMetricDefinitionsResponseContent =
  typeof BatchDeleteRumMetricDefinitionsResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ResourceArn: Schema_String.check(schemaPattern_2),
      Tags: TagMap,
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = ListTagsForResourceResponseContent;

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const GetAppMonitorDataRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    TimeRange: TimeRange,
    Filters: optionalKey(optionalRestJsonMember(Schema_Array(QueryFilter))),
    MaxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type GetAppMonitorDataRequest = typeof GetAppMonitorDataRequest.Type;

export const PutRumEventsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_4,
    ),
    BatchId: Schema_String.check(
      isMinCodePoints(36),
      isMaxCodePoints(36),
      schemaPattern_4,
    ),
    AppMonitorDetails: AppMonitorDetails,
    UserDetails: UserDetails,
    RumEvents: Schema_Array(RumEvent),
    Alias: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
      ),
    ),
    SessionMetadata: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type PutRumEventsRequest = typeof PutRumEventsRequest.Type;

export const MetricDefinitionRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ValueKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(280)),
      ),
    ),
    UnitLabel: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    DimensionKeys: optionalKey(optionalRestJsonMember(DimensionKeysMap)),
    EventPattern: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4000)),
      ),
    ),
    Namespace: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(237),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "MetricDefinitionRequest" }),
);

export type MetricDefinitionRequest = typeof MetricDefinitionRequest.Type;

export const MetricDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MetricDefinitionId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
    ),
    Name: Schema_String.check(isMinLength(1), isMaxCodePoints(255)),
    ValueKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(280)),
      ),
    ),
    UnitLabel: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
    DimensionKeys: optionalKey(optionalRestJsonMember(DimensionKeysMap)),
    EventPattern: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(4000)),
      ),
    ),
    Namespace: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(237),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "MetricDefinition" }),
);

export type MetricDefinition = typeof MetricDefinition.Type;

export const AppMonitorConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    IdentityPoolId: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(55),
          schemaPattern_7,
        ),
      ),
    ),
    ExcludedPages: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1260),
            schemaPattern_8,
          ),
        ).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    IncludedPages: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(1260),
            schemaPattern_8,
          ),
        ).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    FavoritePages: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String).check(isMinLength(0), isMaxLength(50)),
      ),
    ),
    SessionSampleRate: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    GuestRoleArn: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_2)),
    ),
    AllowCookies: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Telemetries: optionalKey(optionalRestJsonMember(Schema_Array(Telemetry))),
    EnableXRay: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "AppMonitorConfiguration" }),
);

export type AppMonitorConfiguration = typeof AppMonitorConfiguration.Type;

export const CustomEvents = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: optionalKey(optionalRestJsonMember(CustomEventsStatus)),
  }).annotate({ identifier: "CustomEvents" }),
);

export type CustomEvents = typeof CustomEvents.Type;

export const AppMonitorSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    Created: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(19), isMaxCodePoints(19)),
      ),
    ),
    LastModified: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(19), isMaxCodePoints(19)),
      ),
    ),
    State: optionalKey(optionalRestJsonMember(StateEnum)),
    Platform: optionalKey(optionalRestJsonMember(AppMonitorPlatform)),
  }).annotate({ identifier: "AppMonitorSummary" }),
);

export type AppMonitorSummary = typeof AppMonitorSummary.Type;

export const JavaScriptSourceMaps = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Status: DeobfuscationStatus,
    S3Uri: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(1024),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "JavaScriptSourceMaps" }),
);

export type JavaScriptSourceMaps = typeof JavaScriptSourceMaps.Type;

export const DataStorage = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CwLog: optionalKey(optionalRestJsonMember(CwLog)),
  }).annotate({ identifier: "DataStorage" }),
);

export type DataStorage = typeof DataStorage.Type;

export const ListRumMetricsDestinationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Destinations: optionalKey(
        optionalRestJsonMember(Schema_Array(MetricDestinationSummary)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListRumMetricsDestinationsResponseContent =
  typeof ListRumMetricsDestinationsResponseContent.Type;

export const BatchCreateRumMetricDefinitionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AppMonitorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      Destination: MetricDestination,
      DestinationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      MetricDefinitions: Schema_Array(MetricDefinitionRequest),
    }),
  );

export type BatchCreateRumMetricDefinitionsRequest =
  typeof BatchCreateRumMetricDefinitionsRequest.Type;

export const UpdateRumMetricDefinitionRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      AppMonitorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      Destination: MetricDestination,
      DestinationArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(0),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      MetricDefinition: MetricDefinitionRequest,
      MetricDefinitionId: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
      ),
    }),
  );

export type UpdateRumMetricDefinitionRequest =
  typeof UpdateRumMetricDefinitionRequest.Type;

export const BatchCreateRumMetricDefinitionsError =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MetricDefinition: MetricDefinitionRequest,
      ErrorCode: Schema_String,
      ErrorMessage: Schema_String,
    }).annotate({ identifier: "BatchCreateRumMetricDefinitionsError" }),
  );

export type BatchCreateRumMetricDefinitionsError =
  typeof BatchCreateRumMetricDefinitionsError.Type;

export const BatchGetRumMetricDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      MetricDefinitions: optionalKey(
        optionalRestJsonMember(Schema_Array(MetricDefinition)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type BatchGetRumMetricDefinitionsResponseContent =
  typeof BatchGetRumMetricDefinitionsResponseContent.Type;

export const ListAppMonitorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      AppMonitorSummaries: optionalKey(
        optionalRestJsonMember(Schema_Array(AppMonitorSummary)),
      ),
    }),
);

export type ListAppMonitorsResponseContent =
  typeof ListAppMonitorsResponseContent.Type;

export const DeobfuscationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    JavaScriptSourceMaps: optionalKey(
      optionalRestJsonMember(JavaScriptSourceMaps),
    ),
  }).annotate({ identifier: "DeobfuscationConfiguration" }),
);

export type DeobfuscationConfiguration = typeof DeobfuscationConfiguration.Type;

export const BatchCreateRumMetricDefinitionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Errors: Schema_Array(BatchCreateRumMetricDefinitionsError),
      MetricDefinitions: optionalKey(
        optionalRestJsonMember(Schema_Array(MetricDefinition)),
      ),
    }),
  );

export type BatchCreateRumMetricDefinitionsResponseContent =
  typeof BatchCreateRumMetricDefinitionsResponseContent.Type;

export const CreateAppMonitorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    Domain: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(253),
          schemaPattern_3,
        ),
      ),
    ),
    DomainList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(253),
            schemaPattern_3,
          ),
        ).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    AppMonitorConfiguration: optionalKey(
      optionalRestJsonMember(AppMonitorConfiguration),
    ),
    CwLogEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    CustomEvents: optionalKey(optionalRestJsonMember(CustomEvents)),
    DeobfuscationConfiguration: optionalKey(
      optionalRestJsonMember(DeobfuscationConfiguration),
    ),
    Platform: optionalKey(optionalRestJsonMember(AppMonitorPlatform)),
  }),
);

export type CreateAppMonitorRequest = typeof CreateAppMonitorRequest.Type;

export const UpdateAppMonitorRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    Domain: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(253),
          schemaPattern_3,
        ),
      ),
    ),
    DomainList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(253),
            schemaPattern_3,
          ),
        ).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
    AppMonitorConfiguration: optionalKey(
      optionalRestJsonMember(AppMonitorConfiguration),
    ),
    CwLogEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    CustomEvents: optionalKey(optionalRestJsonMember(CustomEvents)),
    DeobfuscationConfiguration: optionalKey(
      optionalRestJsonMember(DeobfuscationConfiguration),
    ),
  }),
);

export type UpdateAppMonitorRequest = typeof UpdateAppMonitorRequest.Type;

export const AppMonitor = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Name: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(255),
          schemaPattern,
        ),
      ),
    ),
    Domain: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(253),
          schemaPattern_3,
        ),
      ),
    ),
    DomainList: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(253),
            schemaPattern_3,
          ),
        ).check(isMinLength(1), isMaxLength(5)),
      ),
    ),
    Id: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_4,
        ),
      ),
    ),
    Created: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(19), isMaxCodePoints(19)),
      ),
    ),
    LastModified: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(19), isMaxCodePoints(19)),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    State: optionalKey(optionalRestJsonMember(StateEnum)),
    AppMonitorConfiguration: optionalKey(
      optionalRestJsonMember(AppMonitorConfiguration),
    ),
    DataStorage: optionalKey(optionalRestJsonMember(DataStorage)),
    CustomEvents: optionalKey(optionalRestJsonMember(CustomEvents)),
    DeobfuscationConfiguration: optionalKey(
      optionalRestJsonMember(DeobfuscationConfiguration),
    ),
    Platform: optionalKey(optionalRestJsonMember(AppMonitorPlatform)),
  }).annotate({ identifier: "AppMonitor" }),
);

export type AppMonitor = typeof AppMonitor.Type;

export const GetAppMonitorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      AppMonitor: optionalKey(optionalRestJsonMember(AppMonitor)),
    }),
);

export type GetAppMonitorResponseContent =
  typeof GetAppMonitorResponseContent.Type;
