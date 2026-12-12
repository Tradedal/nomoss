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
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9/_.-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const LimitExceededException = AccessDeniedException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const DeleteMonitorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
  }),
);

export type DeleteMonitorInput = typeof DeleteMonitorInput.Type;

export const GetHealthEventInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    EventId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_3,
    ),
    LinkedAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type GetHealthEventInput = typeof GetHealthEventInput.Type;

export const GetInternetEventInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_4,
    ),
  }),
);

export type GetInternetEventInput = typeof GetInternetEventInput.Type;

export const GetMonitorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    LinkedAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type GetMonitorInput = typeof GetMonitorInput.Type;

export const GetQueryResultsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    QueryId: Schema_String,
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type GetQueryResultsInput = typeof GetQueryResultsInput.Type;

export const GetQueryStatusInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    QueryId: Schema_String,
  }),
);

export type GetQueryStatusInput = typeof GetQueryStatusInput.Type;

export const ListInternetEventsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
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
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    EventStatus: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    EventType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListInternetEventsInput = typeof ListInternetEventsInput.Type;

export const ListMonitorsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    MonitorStatus: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IncludeLinkedAccounts: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }),
);

export type ListMonitorsInput = typeof ListMonitorsInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const BadRequestException = AccessDeniedException;

export type BadRequestException = typeof BadRequestException.Type;

export const InternalServerErrorException = AccessDeniedException;

export type InternalServerErrorException =
  typeof InternalServerErrorException.Type;

export const NotFoundException = AccessDeniedException;

export type NotFoundException = typeof NotFoundException.Type;

export const TooManyRequestsException = AccessDeniedException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const StartQueryResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    QueryId: Schema_String,
  }),
);

export type StartQueryResponseContent = typeof StartQueryResponseContent.Type;

export const StopQueryInput = GetQueryStatusInput;

export type StopQueryInput = typeof StopQueryInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const MonitorConfigState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MonitorConfigState" }),
);

export type MonitorConfigState = typeof MonitorConfigState.Type;

export const HealthEventStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HealthEventStatus" }),
);

export type HealthEventStatus = typeof HealthEventStatus.Type;

export const HealthEventImpactType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HealthEventImpactType" }),
);

export type HealthEventImpactType = typeof HealthEventImpactType.Type;

export const ClientLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ASName: Schema_String,
    ASNumber: Schema_Number.check(Schema_isFinite()),
    Country: Schema_String,
    Subdivision: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Metro: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    City: Schema_String,
    Latitude: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Longitude: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ClientLocation" }),
);

export type ClientLocation = typeof ClientLocation.Type;

export const InternetEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InternetEventType" }),
);

export type InternetEventType = typeof InternetEventType.Type;

export const InternetEventStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InternetEventStatus" }),
);

export type InternetEventStatus = typeof InternetEventStatus.Type;

export const MonitorProcessingStatusCode = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "MonitorProcessingStatusCode" }),
);

export type MonitorProcessingStatusCode =
  typeof MonitorProcessingStatusCode.Type;

export const QueryField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "QueryField" }),
);

export type QueryField = typeof QueryField.Type;

export const QueryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryStatus" }),
);

export type QueryStatus = typeof QueryStatus.Type;

export const QueryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryType" }),
);

export type QueryType = typeof QueryType.Type;

export const Operator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Operator" }),
);

export type Operator = typeof Operator.Type;

export const LogDeliveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogDeliveryStatus" }),
);

export type LogDeliveryStatus = typeof LogDeliveryStatus.Type;

export const LocalHealthEventsConfigStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "LocalHealthEventsConfigStatus" }),
);

export type LocalHealthEventsConfigStatus =
  typeof LocalHealthEventsConfigStatus.Type;

export const Network = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ASName: Schema_String,
    ASNumber: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "Network" }),
);

export type Network = typeof Network.Type;

export const TriangulationEventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TriangulationEventType" }),
);

export type TriangulationEventType = typeof TriangulationEventType.Type;

export const AvailabilityMeasurement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExperienceScore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    PercentOfTotalTrafficImpacted: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    PercentOfClientLocationImpacted: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "AvailabilityMeasurement" }),
);

export type AvailabilityMeasurement = typeof AvailabilityMeasurement.Type;

export const RoundTripTime = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    P50: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    P90: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    P95: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "RoundTripTime" }),
);

export type RoundTripTime = typeof RoundTripTime.Type;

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
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
    Tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const CreateMonitorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Arn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      Status: MonitorConfigState,
    }),
);

export type CreateMonitorResponseContent =
  typeof CreateMonitorResponseContent.Type;

export const UpdateMonitorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MonitorArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      Status: MonitorConfigState,
    }),
);

export type UpdateMonitorResponseContent =
  typeof UpdateMonitorResponseContent.Type;

export const ListHealthEventsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    StartTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    EndTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    EventStatus: Schema_optionalKey(optionalRestJsonMember(HealthEventStatus)),
    LinkedAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type ListHealthEventsInput = typeof ListHealthEventsInput.Type;

export const GetInternetEventResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EventId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_4,
      ),
      EventArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      StartedAt: Schema_String.annotate({ format: "date-time" }),
      EndedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      ClientLocation: ClientLocation,
      EventType: InternetEventType,
      EventStatus: InternetEventStatus,
    }),
);

export type GetInternetEventResponseContent =
  typeof GetInternetEventResponseContent.Type;

export const InternetEventSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_4,
    ),
    EventArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    StartedAt: Schema_String.annotate({ format: "date-time" }),
    EndedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    ClientLocation: ClientLocation,
    EventType: InternetEventType,
    EventStatus: InternetEventStatus,
  }).annotate({ identifier: "InternetEventSummary" }),
);

export type InternetEventSummary = typeof InternetEventSummary.Type;

export const Monitor = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    MonitorArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
    Status: MonitorConfigState,
    ProcessingStatus: Schema_optionalKey(
      optionalRestJsonMember(MonitorProcessingStatusCode),
    ),
  }).annotate({ identifier: "Monitor" }),
);

export type Monitor = typeof Monitor.Type;

export const GetQueryResultsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Fields: Schema_Array(QueryField),
      Data: Schema_Array(Schema_Array(Schema_String)),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetQueryResultsResponseContent =
  typeof GetQueryResultsResponseContent.Type;

export const GetQueryStatusResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: QueryStatus,
    }),
);

export type GetQueryStatusResponseContent =
  typeof GetQueryStatusResponseContent.Type;

export const FilterParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Field: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Operator: Schema_optionalKey(optionalRestJsonMember(Operator)),
    Values: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "FilterParameter" }),
);

export type FilterParameter = typeof FilterParameter.Type;

export const S3Config = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BucketName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMinCodePoints(3))),
    ),
    BucketPrefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LogDeliveryStatus: Schema_optionalKey(
      optionalRestJsonMember(LogDeliveryStatus),
    ),
  }).annotate({ identifier: "S3Config" }),
);

export type S3Config = typeof S3Config.Type;

export const LocalHealthEventsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(
      optionalRestJsonMember(LocalHealthEventsConfigStatus),
    ),
    HealthScoreThreshold: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    MinTrafficImpact: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "LocalHealthEventsConfig" }),
);

export type LocalHealthEventsConfig = typeof LocalHealthEventsConfig.Type;

export const NetworkImpairment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Networks: Schema_Array(Network),
    AsPath: Schema_Array(Network),
    NetworkEventType: TriangulationEventType,
  }).annotate({ identifier: "NetworkImpairment" }),
);

export type NetworkImpairment = typeof NetworkImpairment.Type;

export const PerformanceMeasurement = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExperienceScore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    PercentOfTotalTrafficImpacted: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    PercentOfClientLocationImpacted: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    RoundTripTime: Schema_optionalKey(optionalRestJsonMember(RoundTripTime)),
  }).annotate({ identifier: "PerformanceMeasurement" }),
);

export type PerformanceMeasurement = typeof PerformanceMeasurement.Type;

export const ListInternetEventsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      InternetEvents: Schema_Array(InternetEventSummary),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListInternetEventsResponseContent =
  typeof ListInternetEventsResponseContent.Type;

export const ListMonitorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Monitors: Schema_Array(Monitor),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListMonitorsResponseContent =
  typeof ListMonitorsResponseContent.Type;

export const StartQueryInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    StartTime: Schema_String.annotate({ format: "date-time" }),
    EndTime: Schema_String.annotate({ format: "date-time" }),
    QueryType: QueryType,
    FilterParameters: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(FilterParameter)),
    ),
    LinkedAccountId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(12),
        ),
      ),
    ),
  }),
);

export type StartQueryInput = typeof StartQueryInput.Type;

export const InternetMeasurementsLogDelivery = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      S3Config: Schema_optionalKey(optionalRestJsonMember(S3Config)),
    }).annotate({ identifier: "InternetMeasurementsLogDelivery" }),
);

export type InternetMeasurementsLogDelivery =
  typeof InternetMeasurementsLogDelivery.Type;

export const HealthEventsConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AvailabilityScoreThreshold: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    PerformanceScoreThreshold: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
    AvailabilityLocalHealthEventsConfig: Schema_optionalKey(
      optionalRestJsonMember(LocalHealthEventsConfig),
    ),
    PerformanceLocalHealthEventsConfig: Schema_optionalKey(
      optionalRestJsonMember(LocalHealthEventsConfig),
    ),
  }).annotate({ identifier: "HealthEventsConfig" }),
);

export type HealthEventsConfig = typeof HealthEventsConfig.Type;

export const InternetHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Availability: Schema_optionalKey(
      optionalRestJsonMember(AvailabilityMeasurement),
    ),
    Performance: Schema_optionalKey(
      optionalRestJsonMember(PerformanceMeasurement),
    ),
  }).annotate({ identifier: "InternetHealth" }),
);

export type InternetHealth = typeof InternetHealth.Type;

export const CreateMonitorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    Resources: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    ClientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    MaxCityNetworksToMonitor: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500000).annotate({
            expected: "a value less than or equal to 500000",
          }),
        ),
      ),
    ),
    InternetMeasurementsLogDelivery: Schema_optionalKey(
      optionalRestJsonMember(InternetMeasurementsLogDelivery),
    ),
    TrafficPercentageToMonitor: Schema_optionalKey(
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
    HealthEventsConfig: Schema_optionalKey(
      optionalRestJsonMember(HealthEventsConfig),
    ),
  }),
);

export type CreateMonitorInput = typeof CreateMonitorInput.Type;

export const GetMonitorResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    MonitorArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
    Resources: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
    ),
    Status: MonitorConfigState,
    CreatedAt: Schema_String.annotate({ format: "date-time" }),
    ModifiedAt: Schema_String.annotate({ format: "date-time" }),
    ProcessingStatus: Schema_optionalKey(
      optionalRestJsonMember(MonitorProcessingStatusCode),
    ),
    ProcessingStatusInfo: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    MaxCityNetworksToMonitor: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500000).annotate({
            expected: "a value less than or equal to 500000",
          }),
        ),
      ),
    ),
    InternetMeasurementsLogDelivery: Schema_optionalKey(
      optionalRestJsonMember(InternetMeasurementsLogDelivery),
    ),
    TrafficPercentageToMonitor: Schema_optionalKey(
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
    HealthEventsConfig: Schema_optionalKey(
      optionalRestJsonMember(HealthEventsConfig),
    ),
  }),
);

export type GetMonitorResponseContent = typeof GetMonitorResponseContent.Type;

export const UpdateMonitorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MonitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    ResourcesToAdd: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    ResourcesToRemove: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(MonitorConfigState)),
    ClientToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxCityNetworksToMonitor: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(500000).annotate({
            expected: "a value less than or equal to 500000",
          }),
        ),
      ),
    ),
    InternetMeasurementsLogDelivery: Schema_optionalKey(
      optionalRestJsonMember(InternetMeasurementsLogDelivery),
    ),
    TrafficPercentageToMonitor: Schema_optionalKey(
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
    HealthEventsConfig: Schema_optionalKey(
      optionalRestJsonMember(HealthEventsConfig),
    ),
  }),
);

export type UpdateMonitorInput = typeof UpdateMonitorInput.Type;

export const ImpactedLocation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ASName: Schema_String,
    ASNumber: Schema_Number.check(Schema_isFinite()),
    Country: Schema_String,
    Subdivision: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Metro: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    City: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Latitude: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Longitude: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    CountryCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    SubdivisionCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ServiceLocation: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Status: HealthEventStatus,
    CausedBy: Schema_optionalKey(optionalRestJsonMember(NetworkImpairment)),
    InternetHealth: Schema_optionalKey(optionalRestJsonMember(InternetHealth)),
    Ipv4Prefixes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "ImpactedLocation" }),
);

export type ImpactedLocation = typeof ImpactedLocation.Type;

export const GetHealthEventResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EventArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_2,
      ),
      EventId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_3,
      ),
      StartedAt: Schema_String.annotate({ format: "date-time" }),
      EndedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
      LastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
      ImpactedLocations: Schema_Array(ImpactedLocation),
      Status: HealthEventStatus,
      PercentOfTotalTrafficImpacted: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ImpactType: HealthEventImpactType,
      HealthScoreThreshold: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double", default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
    }),
);

export type GetHealthEventResponseContent =
  typeof GetHealthEventResponseContent.Type;

export const HealthEvent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EventArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    EventId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_3,
    ),
    StartedAt: Schema_String.annotate({ format: "date-time" }),
    EndedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    LastUpdatedAt: Schema_String.annotate({ format: "date-time" }),
    ImpactedLocations: Schema_Array(ImpactedLocation),
    Status: HealthEventStatus,
    PercentOfTotalTrafficImpacted: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ImpactType: HealthEventImpactType,
    HealthScoreThreshold: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "HealthEvent" }),
);

export type HealthEvent = typeof HealthEvent.Type;

export const ListHealthEventsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      HealthEvents: Schema_Array(HealthEvent),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListHealthEventsResponseContent =
  typeof ListHealthEventsResponseContent.Type;
