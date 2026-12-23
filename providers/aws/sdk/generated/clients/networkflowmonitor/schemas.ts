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
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^i-[a-zA-Z0-9]{8,32}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^vpc-[a-zA-Z0-9]{8,32}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^subnet-[a-zA-Z0-9]{8,32}$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const DeleteMonitorInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    monitorName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
  }),
);

export type DeleteMonitorInput = typeof DeleteMonitorInput.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DeletePerformanceMonitorInput = DeleteMonitorInput;

export type DeletePerformanceMonitorInput =
  typeof DeletePerformanceMonitorInput.Type;

export const DeleteScopeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeId: Schema_String,
  }),
);

export type DeleteScopeInput = typeof DeleteScopeInput.Type;

export const GetMonitorInput = DeleteMonitorInput;

export type GetMonitorInput = typeof GetMonitorInput.Type;

export const GetMonitorScopeSuggestionsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      monitorArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(512),
        schemaPattern_2,
      ),
      maxResults: optionalKey(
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
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetMonitorScopeSuggestionsInput =
  typeof GetMonitorScopeSuggestionsInput.Type;

export const GetPerformanceMonitorInput = DeleteMonitorInput;

export type GetPerformanceMonitorInput = typeof GetPerformanceMonitorInput.Type;

export const GetQueryResultsMonitorTopContributorsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      monitorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      queryId: Schema_String,
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetQueryResultsMonitorTopContributorsInput =
  typeof GetQueryResultsMonitorTopContributorsInput.Type;

export const GetQueryResultsPerformanceMonitorInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      monitorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      queryId: Schema_String,
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
    }),
  );

export type GetQueryResultsPerformanceMonitorInput =
  typeof GetQueryResultsPerformanceMonitorInput.Type;

export const GetQueryResultsWorkloadInsightsTopContributorsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scopeId: Schema_String,
      queryId: Schema_String,
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetQueryResultsWorkloadInsightsTopContributorsInput =
  typeof GetQueryResultsWorkloadInsightsTopContributorsInput.Type;

export const GetQueryResultsWorkloadInsightsTopContributorsDataInput =
  GetQueryResultsWorkloadInsightsTopContributorsInput;

export type GetQueryResultsWorkloadInsightsTopContributorsDataInput =
  typeof GetQueryResultsWorkloadInsightsTopContributorsDataInput.Type;

export const GetQueryStatusMonitorTopContributorsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      monitorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      queryId: Schema_String,
    }),
  );

export type GetQueryStatusMonitorTopContributorsInput =
  typeof GetQueryStatusMonitorTopContributorsInput.Type;

export const GetQueryStatusPerformanceMonitorInput =
  GetQueryStatusMonitorTopContributorsInput;

export type GetQueryStatusPerformanceMonitorInput =
  typeof GetQueryStatusPerformanceMonitorInput.Type;

export const GetQueryStatusWorkloadInsightsTopContributorsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scopeId: Schema_String,
      queryId: Schema_String,
    }),
  );

export type GetQueryStatusWorkloadInsightsTopContributorsInput =
  typeof GetQueryStatusWorkloadInsightsTopContributorsInput.Type;

export const GetQueryStatusWorkloadInsightsTopContributorsDataInput =
  GetQueryStatusWorkloadInsightsTopContributorsInput;

export type GetQueryStatusWorkloadInsightsTopContributorsDataInput =
  typeof GetQueryStatusWorkloadInsightsTopContributorsDataInput.Type;

export const GetScopeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeId: Schema_String.check(isMinLength(1)),
  }),
);

export type GetScopeInput = typeof GetScopeInput.Type;

export const ListScopesInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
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

export type ListScopesInput = typeof ListScopesInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const StartQueryMonitorTopContributorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      queryId: Schema_String,
    }),
  );

export type StartQueryMonitorTopContributorsResponseContent =
  typeof StartQueryMonitorTopContributorsResponseContent.Type;

export const StartQueryPerformanceMonitorResponseContent =
  StartQueryMonitorTopContributorsResponseContent;

export type StartQueryPerformanceMonitorResponseContent =
  typeof StartQueryPerformanceMonitorResponseContent.Type;

export const StartQueryWorkloadInsightsTopContributorsResponseContent =
  StartQueryMonitorTopContributorsResponseContent;

export type StartQueryWorkloadInsightsTopContributorsResponseContent =
  typeof StartQueryWorkloadInsightsTopContributorsResponseContent.Type;

export const StartQueryWorkloadInsightsTopContributorsDataResponseContent =
  StartQueryMonitorTopContributorsResponseContent;

export type StartQueryWorkloadInsightsTopContributorsDataResponseContent =
  typeof StartQueryWorkloadInsightsTopContributorsDataResponseContent.Type;

export const StopQueryMonitorTopContributorsInput =
  GetQueryStatusMonitorTopContributorsInput;

export type StopQueryMonitorTopContributorsInput =
  typeof StopQueryMonitorTopContributorsInput.Type;

export const StopQueryPerformanceMonitorInput =
  GetQueryStatusMonitorTopContributorsInput;

export type StopQueryPerformanceMonitorInput =
  typeof StopQueryPerformanceMonitorInput.Type;

export const StopQueryWorkloadInsightsTopContributorsInput =
  GetQueryStatusWorkloadInsightsTopContributorsInput;

export type StopQueryWorkloadInsightsTopContributorsInput =
  typeof StopQueryWorkloadInsightsTopContributorsInput.Type;

export const StopQueryWorkloadInsightsTopContributorsDataInput =
  GetQueryStatusWorkloadInsightsTopContributorsInput;

export type StopQueryWorkloadInsightsTopContributorsDataInput =
  typeof StopQueryWorkloadInsightsTopContributorsDataInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(isMinCodePoints(0), isMaxCodePoints(256)),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(isMinLength(1), isMaxCodePoints(128)),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const MonitorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MonitorStatus" }),
);

export type MonitorStatus = typeof MonitorStatus.Type;

export const PerformanceMonitorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PerformanceMonitorType" }),
);

export type PerformanceMonitorType = typeof PerformanceMonitorType.Type;

export const ScopeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScopeStatus" }),
);

export type ScopeStatus = typeof ScopeStatus.Type;

export const ScopeCoverageStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScopeCoverageStatus" }),
);

export type ScopeCoverageStatus = typeof ScopeCoverageStatus.Type;

export const MetricUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetricUnit" }),
);

export type MetricUnit = typeof MetricUnit.Type;

export const QueryField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    type: Schema_String,
  }).annotate({ identifier: "QueryField" }),
);

export type QueryField = typeof QueryField.Type;

export const WorkloadInsightsTopContributorsRow =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      accountId: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(12),
            schemaPattern_4,
          ),
        ),
      ),
      localSubnetId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      localAz: optionalKey(optionalRestJsonMember(Schema_String)),
      localVpcId: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      localRegion: optionalKey(optionalRestJsonMember(Schema_String)),
      remoteIdentifier: optionalKey(optionalRestJsonMember(Schema_String)),
      value: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      localSubnetArn: optionalKey(optionalRestJsonMember(Schema_String)),
      localVpcArn: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "WorkloadInsightsTopContributorsRow" }),
  );

export type WorkloadInsightsTopContributorsRow =
  typeof WorkloadInsightsTopContributorsRow.Type;

export const WorkloadInsightsTopContributorsDataPoint =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      timestamps: Schema_Array(Schema_String.annotate({ format: "date-time" })),
      values: Schema_Array(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
      label: Schema_String,
    }).annotate({ identifier: "WorkloadInsightsTopContributorsDataPoint" }),
  );

export type WorkloadInsightsTopContributorsDataPoint =
  typeof WorkloadInsightsTopContributorsDataPoint.Type;

export const QueryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "QueryStatus" }),
);

export type QueryStatus = typeof QueryStatus.Type;

export const MonitorMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MonitorMetric" }),
);

export type MonitorMetric = typeof MonitorMetric.Type;

export const DestinationCategory = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DestinationCategory" }),
);

export type DestinationCategory = typeof DestinationCategory.Type;

export const PerformanceMonitorQueryType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "PerformanceMonitorQueryType" }),
);

export type PerformanceMonitorQueryType =
  typeof PerformanceMonitorQueryType.Type;

export const WorkloadInsightsMetric = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "WorkloadInsightsMetric" }),
);

export type WorkloadInsightsMetric = typeof WorkloadInsightsMetric.Type;

export const MonitorLocalResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MonitorLocalResourceType" }),
);

export type MonitorLocalResourceType = typeof MonitorLocalResourceType.Type;

export const MonitorRemoteResourceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MonitorRemoteResourceType" }),
);

export type MonitorRemoteResourceType = typeof MonitorRemoteResourceType.Type;

export const PerformanceMonitorTargetType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "PerformanceMonitorTargetType" }),
);

export type PerformanceMonitorTargetType =
  typeof PerformanceMonitorTargetType.Type;

export const OrgMembershipStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrgMembershipStatus" }),
);

export type OrgMembershipStatus = typeof OrgMembershipStatus.Type;

export const TraversedComponent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    componentId: optionalKey(optionalRestJsonMember(Schema_String)),
    componentType: optionalKey(optionalRestJsonMember(Schema_String)),
    componentArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    serviceName: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TraversedComponent" }),
);

export type TraversedComponent = typeof TraversedComponent.Type;

export const KubernetesMetadata = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    localServiceName: optionalKey(optionalRestJsonMember(Schema_String)),
    localPodName: optionalKey(optionalRestJsonMember(Schema_String)),
    localPodNamespace: optionalKey(optionalRestJsonMember(Schema_String)),
    remoteServiceName: optionalKey(optionalRestJsonMember(Schema_String)),
    remotePodName: optionalKey(optionalRestJsonMember(Schema_String)),
    remotePodNamespace: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "KubernetesMetadata" }),
);

export type KubernetesMetadata = typeof KubernetesMetadata.Type;

export const FilterOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FilterOperator" }),
);

export type FilterOperator = typeof FilterOperator.Type;

export const TargetId = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        accountId: Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(12),
          schemaPattern_4,
        ),
      }).annotate({ title: "accountId" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TargetId" }),
);

export type TargetId = typeof TargetId.Type;

export const TargetType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TargetType" }),
);

export type TargetType = typeof TargetType.Type;

export const Network = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    asName: optionalKey(optionalRestJsonMember(Schema_String)),
    asNumber: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "Network" }),
);

export type Network = typeof Network.Type;

export const ClientLocation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    city: optionalKey(optionalRestJsonMember(Schema_String)),
    subdivision: optionalKey(optionalRestJsonMember(Schema_String)),
    country: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ClientLocation" }),
);

export type ClientLocation = typeof ClientLocation.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ListMonitorsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: optionalKey(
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
    monitorStatus: optionalKey(optionalRestJsonMember(MonitorStatus)),
  }),
);

export type ListMonitorsInput = typeof ListMonitorsInput.Type;

export const MonitorSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    monitorArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(512),
      schemaPattern_2,
    ),
    monitorName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    monitorStatus: MonitorStatus,
  }).annotate({ identifier: "MonitorSummary" }),
);

export type MonitorSummary = typeof MonitorSummary.Type;

export const ListPerformanceMonitorsInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: optionalKey(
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
      monitorStatus: optionalKey(optionalRestJsonMember(MonitorStatus)),
      monitorType: optionalKey(optionalRestJsonMember(PerformanceMonitorType)),
    }),
);

export type ListPerformanceMonitorsInput =
  typeof ListPerformanceMonitorsInput.Type;

export const CreateScopeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeId: Schema_String,
    status: ScopeStatus,
    scopeArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateScopeResponseContent = typeof CreateScopeResponseContent.Type;

export const UpdateScopeResponseContent = CreateScopeResponseContent;

export type UpdateScopeResponseContent = typeof UpdateScopeResponseContent.Type;

export const ScopeSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeId: Schema_String,
    status: ScopeStatus,
    scopeArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "ScopeSummary" }),
);

export type ScopeSummary = typeof ScopeSummary.Type;

export const GetQueryResultsPerformanceMonitorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      fields: Schema_Array(QueryField),
      data: Schema_Array(Schema_Array(Schema_String)),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetQueryResultsPerformanceMonitorResponseContent =
  typeof GetQueryResultsPerformanceMonitorResponseContent.Type;

export const GetQueryResultsWorkloadInsightsTopContributorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      topContributors: optionalKey(
        optionalRestJsonMember(
          Schema_Array(WorkloadInsightsTopContributorsRow),
        ),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetQueryResultsWorkloadInsightsTopContributorsResponseContent =
  typeof GetQueryResultsWorkloadInsightsTopContributorsResponseContent.Type;

export const GetQueryResultsWorkloadInsightsTopContributorsDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      unit: MetricUnit,
      datapoints: Schema_Array(WorkloadInsightsTopContributorsDataPoint),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetQueryResultsWorkloadInsightsTopContributorsDataResponseContent =
  typeof GetQueryResultsWorkloadInsightsTopContributorsDataResponseContent.Type;

export const GetQueryStatusMonitorTopContributorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: QueryStatus,
    }),
  );

export type GetQueryStatusMonitorTopContributorsResponseContent =
  typeof GetQueryStatusMonitorTopContributorsResponseContent.Type;

export const GetQueryStatusPerformanceMonitorResponseContent =
  GetQueryStatusMonitorTopContributorsResponseContent;

export type GetQueryStatusPerformanceMonitorResponseContent =
  typeof GetQueryStatusPerformanceMonitorResponseContent.Type;

export const GetQueryStatusWorkloadInsightsTopContributorsResponseContent =
  GetQueryStatusMonitorTopContributorsResponseContent;

export type GetQueryStatusWorkloadInsightsTopContributorsResponseContent =
  typeof GetQueryStatusWorkloadInsightsTopContributorsResponseContent.Type;

export const GetQueryStatusWorkloadInsightsTopContributorsDataResponseContent =
  GetQueryStatusMonitorTopContributorsResponseContent;

export type GetQueryStatusWorkloadInsightsTopContributorsDataResponseContent =
  typeof GetQueryStatusWorkloadInsightsTopContributorsDataResponseContent.Type;

export const StartQueryMonitorTopContributorsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      monitorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      startTime: Schema_String.annotate({ format: "date-time" }),
      endTime: Schema_String.annotate({ format: "date-time" }),
      metricName: MonitorMetric,
      destinationCategory: DestinationCategory,
      limit: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
    }),
  );

export type StartQueryMonitorTopContributorsInput =
  typeof StartQueryMonitorTopContributorsInput.Type;

export const StartQueryWorkloadInsightsTopContributorsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scopeId: Schema_String,
      startTime: Schema_String.annotate({ format: "date-time" }),
      endTime: Schema_String.annotate({ format: "date-time" }),
      metricName: WorkloadInsightsMetric,
      destinationCategory: DestinationCategory,
      limit: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
    }),
  );

export type StartQueryWorkloadInsightsTopContributorsInput =
  typeof StartQueryWorkloadInsightsTopContributorsInput.Type;

export const StartQueryWorkloadInsightsTopContributorsDataInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      scopeId: Schema_String,
      startTime: Schema_String.annotate({ format: "date-time" }),
      endTime: Schema_String.annotate({ format: "date-time" }),
      metricName: WorkloadInsightsMetric,
      destinationCategory: DestinationCategory,
    }),
  );

export type StartQueryWorkloadInsightsTopContributorsDataInput =
  typeof StartQueryWorkloadInsightsTopContributorsDataInput.Type;

export const MonitorLocalResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: MonitorLocalResourceType,
    identifier: Schema_String,
  }).annotate({ identifier: "MonitorLocalResource" }),
);

export type MonitorLocalResource = typeof MonitorLocalResource.Type;

export const MonitorRemoteResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: MonitorRemoteResourceType,
    identifier: Schema_String,
  }).annotate({ identifier: "MonitorRemoteResource" }),
);

export type MonitorRemoteResource = typeof MonitorRemoteResource.Type;

export const PerformanceMonitorTarget = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    type: PerformanceMonitorTargetType,
    identifier: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(128),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "PerformanceMonitorTarget" }),
);

export type PerformanceMonitorTarget = typeof PerformanceMonitorTarget.Type;

export const AccountToAdd = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    accountId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(12),
      schemaPattern_4,
    ),
    region: Schema_String,
    membership: OrgMembershipStatus,
  }).annotate({ identifier: "AccountToAdd" }),
);

export type AccountToAdd = typeof AccountToAdd.Type;

export const FilterParameter = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    field: Schema_String,
    operator: FilterOperator,
    values: Schema_Array(Schema_String).check(isMinLength(1), isMaxLength(10)),
  }).annotate({ identifier: "FilterParameter" }),
);

export type FilterParameter = typeof FilterParameter.Type;

export const TargetIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetId: TargetId,
    targetType: TargetType,
  }).annotate({ identifier: "TargetIdentifier" }),
);

export type TargetIdentifier = typeof TargetIdentifier.Type;

export const AdditionalFlowInfo = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    network: optionalKey(optionalRestJsonMember(Network)),
    clientLocation: optionalKey(optionalRestJsonMember(ClientLocation)),
  }).annotate({ identifier: "AdditionalFlowInfo" }),
);

export type AdditionalFlowInfo = typeof AdditionalFlowInfo.Type;

export const ListMonitorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      monitors: Schema_Array(MonitorSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListMonitorsResponseContent =
  typeof ListMonitorsResponseContent.Type;

export const ListScopesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopes: Schema_Array(ScopeSummary),
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListScopesResponseContent = typeof ListScopesResponseContent.Type;

export const CreateMonitorInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    monitorName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    localResources: Schema_Array(MonitorLocalResource).check(isMinLength(1)),
    remoteResources: optionalKey(
      optionalRestJsonMember(Schema_Array(MonitorRemoteResource)),
    ),
    scopeArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_3,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateMonitorInput = typeof CreateMonitorInput.Type;

export const CreateMonitorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      monitorArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(512),
        schemaPattern_2,
      ),
      monitorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      monitorStatus: MonitorStatus,
      localResources: Schema_Array(MonitorLocalResource),
      remoteResources: Schema_Array(MonitorRemoteResource),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      modifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateMonitorResponseContent =
  typeof CreateMonitorResponseContent.Type;

export const GetMonitorResponseContent = CreateMonitorResponseContent;

export type GetMonitorResponseContent = typeof GetMonitorResponseContent.Type;

export const UpdateMonitorInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    monitorName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    localResourcesToAdd: optionalKey(
      optionalRestJsonMember(Schema_Array(MonitorLocalResource)),
    ),
    localResourcesToRemove: optionalKey(
      optionalRestJsonMember(Schema_Array(MonitorLocalResource)),
    ),
    remoteResourcesToAdd: optionalKey(
      optionalRestJsonMember(Schema_Array(MonitorRemoteResource)),
    ),
    remoteResourcesToRemove: optionalKey(
      optionalRestJsonMember(Schema_Array(MonitorRemoteResource)),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type UpdateMonitorInput = typeof UpdateMonitorInput.Type;

export const UpdateMonitorResponseContent = CreateMonitorResponseContent;

export type UpdateMonitorResponseContent =
  typeof UpdateMonitorResponseContent.Type;

export const CreatePerformanceMonitorInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      monitorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      scopeArn: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(20),
            isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      targets: Schema_Array(PerformanceMonitorTarget).check(
        isMinLength(1),
        isMaxLength(100),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_3,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreatePerformanceMonitorInput =
  typeof CreatePerformanceMonitorInput.Type;

export const CreatePerformanceMonitorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      monitorArn: Schema_String.check(
        isMinCodePoints(20),
        isMaxCodePoints(512),
        schemaPattern_2,
      ),
      monitorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      monitorStatus: MonitorStatus,
      monitorType: PerformanceMonitorType,
      targets: Schema_Array(PerformanceMonitorTarget),
      createdAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      modifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreatePerformanceMonitorResponseContent =
  typeof CreatePerformanceMonitorResponseContent.Type;

export const GetPerformanceMonitorResponseContent =
  CreatePerformanceMonitorResponseContent;

export type GetPerformanceMonitorResponseContent =
  typeof GetPerformanceMonitorResponseContent.Type;

export const UpdatePerformanceMonitorInput = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      monitorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      targetsToAdd: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PerformanceMonitorTarget).check(isMaxLength(100)),
        ),
      ),
      targetsToRemove: optionalKey(
        optionalRestJsonMember(
          Schema_Array(PerformanceMonitorTarget).check(isMaxLength(100)),
        ),
      ),
      clientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinCodePoints(36),
            isMaxCodePoints(36),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type UpdatePerformanceMonitorInput =
  typeof UpdatePerformanceMonitorInput.Type;

export const UpdatePerformanceMonitorResponseContent =
  CreatePerformanceMonitorResponseContent;

export type UpdatePerformanceMonitorResponseContent =
  typeof UpdatePerformanceMonitorResponseContent.Type;

export const PerformanceMonitorSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    monitorArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(512),
      schemaPattern_2,
    ),
    monitorName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(255),
      schemaPattern,
    ),
    monitorStatus: MonitorStatus,
    monitorType: PerformanceMonitorType,
    targets: optionalKey(
      optionalRestJsonMember(Schema_Array(PerformanceMonitorTarget)),
    ),
  }).annotate({ identifier: "PerformanceMonitorSummary" }),
);

export type PerformanceMonitorSummary = typeof PerformanceMonitorSummary.Type;

export const GetMonitorScopeSuggestionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      status: ScopeCoverageStatus,
      accountsToAdd: Schema_Array(AccountToAdd),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      updatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetMonitorScopeSuggestionsResponseContent =
  typeof GetMonitorScopeSuggestionsResponseContent.Type;

export const StartQueryPerformanceMonitorInput =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      monitorName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(255),
        schemaPattern,
      ),
      startTime: Schema_String.annotate({ format: "date-time" }),
      endTime: Schema_String.annotate({ format: "date-time" }),
      queryType: PerformanceMonitorQueryType,
      filterParameters: optionalKey(
        optionalRestJsonMember(
          Schema_Array(FilterParameter).check(isMinLength(0), isMaxLength(10)),
        ),
      ),
      limit: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(500).annotate({
              expected: "a value less than or equal to 500",
            }),
          ),
        ),
      ),
    }),
  );

export type StartQueryPerformanceMonitorInput =
  typeof StartQueryPerformanceMonitorInput.Type;

export const TargetResource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targetIdentifier: TargetIdentifier,
    region: Schema_String,
  }).annotate({ identifier: "TargetResource" }),
);

export type TargetResource = typeof TargetResource.Type;

export const MonitorTopContributorsRow = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    localIp: optionalKey(optionalRestJsonMember(Schema_String)),
    snatIp: optionalKey(optionalRestJsonMember(Schema_String)),
    localInstanceId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    localVpcId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    localRegion: optionalKey(optionalRestJsonMember(Schema_String)),
    localAz: optionalKey(optionalRestJsonMember(Schema_String)),
    localSubnetId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    targetPort: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    destinationCategory: optionalKey(
      optionalRestJsonMember(DestinationCategory),
    ),
    remoteVpcId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    remoteRegion: optionalKey(optionalRestJsonMember(Schema_String)),
    remoteAz: optionalKey(optionalRestJsonMember(Schema_String)),
    remoteSubnetId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    remoteInstanceId: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    remoteIp: optionalKey(optionalRestJsonMember(Schema_String)),
    dnatIp: optionalKey(optionalRestJsonMember(Schema_String)),
    value: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    traversedConstructs: optionalKey(
      optionalRestJsonMember(Schema_Array(TraversedComponent)),
    ),
    kubernetesMetadata: optionalKey(optionalRestJsonMember(KubernetesMetadata)),
    localInstanceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    localSubnetArn: optionalKey(optionalRestJsonMember(Schema_String)),
    localVpcArn: optionalKey(optionalRestJsonMember(Schema_String)),
    remoteInstanceArn: optionalKey(optionalRestJsonMember(Schema_String)),
    remoteSubnetArn: optionalKey(optionalRestJsonMember(Schema_String)),
    remoteVpcArn: optionalKey(optionalRestJsonMember(Schema_String)),
    additionalFlowInfo: optionalKey(optionalRestJsonMember(AdditionalFlowInfo)),
  }).annotate({ identifier: "MonitorTopContributorsRow" }),
);

export type MonitorTopContributorsRow = typeof MonitorTopContributorsRow.Type;

export const ListPerformanceMonitorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      monitors: Schema_Array(PerformanceMonitorSummary),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPerformanceMonitorsResponseContent =
  typeof ListPerformanceMonitorsResponseContent.Type;

export const CreateScopeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    targets: Schema_Array(TargetResource).check(
      isMinLength(1),
      isMaxLength(1000),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(36),
          isMaxCodePoints(36),
          schemaPattern_3,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateScopeInput = typeof CreateScopeInput.Type;

export const GetScopeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeId: Schema_String,
    status: ScopeStatus,
    scopeArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    targets: Schema_Array(TargetResource),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type GetScopeResponseContent = typeof GetScopeResponseContent.Type;

export const UpdateScopeInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    scopeId: Schema_String,
    resourcesToAdd: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TargetResource).check(isMinLength(1), isMaxLength(1000)),
      ),
    ),
    resourcesToDelete: optionalKey(
      optionalRestJsonMember(
        Schema_Array(TargetResource).check(isMinLength(1), isMaxLength(1000)),
      ),
    ),
  }),
);

export type UpdateScopeInput = typeof UpdateScopeInput.Type;

export const GetQueryResultsMonitorTopContributorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      unit: optionalKey(optionalRestJsonMember(MetricUnit)),
      topContributors: optionalKey(
        optionalRestJsonMember(Schema_Array(MonitorTopContributorsRow)),
      ),
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetQueryResultsMonitorTopContributorsResponseContent =
  typeof GetQueryResultsMonitorTopContributorsResponseContent.Type;
