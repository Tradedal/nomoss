// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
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
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.*$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^i-[a-zA-Z0-9]{8,32}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vpc-[a-zA-Z0-9]{8,32}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^subnet-[a-zA-Z0-9]{8,32}$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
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

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const DeleteMonitorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    monitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
  }),
);

export type DeleteMonitorInput = typeof DeleteMonitorInput.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DeleteScopeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scopeId: Schema_String,
  }),
);

export type DeleteScopeInput = typeof DeleteScopeInput.Type;

export const GetMonitorInput = DeleteMonitorInput;

export type GetMonitorInput = typeof GetMonitorInput.Type;

export const GetQueryResultsMonitorTopContributorsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      monitorName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      queryId: Schema_String,
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }),
  );

export type GetQueryResultsMonitorTopContributorsInput =
  typeof GetQueryResultsMonitorTopContributorsInput.Type;

export const GetQueryResultsWorkloadInsightsTopContributorsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      scopeId: Schema_String,
      queryId: Schema_String,
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      maxResults: Schema_optionalKey(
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
    Schema_Struct({
      monitorName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      queryId: Schema_String,
    }),
  );

export type GetQueryStatusMonitorTopContributorsInput =
  typeof GetQueryStatusMonitorTopContributorsInput.Type;

export const GetQueryStatusWorkloadInsightsTopContributorsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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
  Schema_Struct({
    scopeId: Schema_String.check(Schema_isMinLength(1)),
  }),
);

export type GetScopeInput = typeof GetScopeInput.Type;

export const ListScopesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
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

export type ListScopesInput = typeof ListScopesInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const StartQueryMonitorTopContributorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      queryId: Schema_String,
    }),
  );

export type StartQueryMonitorTopContributorsResponseContent =
  typeof StartQueryMonitorTopContributorsResponseContent.Type;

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

export const StopQueryWorkloadInsightsTopContributorsInput =
  GetQueryStatusWorkloadInsightsTopContributorsInput;

export type StopQueryWorkloadInsightsTopContributorsInput =
  typeof StopQueryWorkloadInsightsTopContributorsInput.Type;

export const StopQueryWorkloadInsightsTopContributorsDataInput =
  GetQueryStatusWorkloadInsightsTopContributorsInput;

export type StopQueryWorkloadInsightsTopContributorsDataInput =
  typeof StopQueryWorkloadInsightsTopContributorsDataInput.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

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

export const MonitorStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MonitorStatus" }),
);

export type MonitorStatus = typeof MonitorStatus.Type;

export const ScopeStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScopeStatus" }),
);

export type ScopeStatus = typeof ScopeStatus.Type;

export const MetricUnit = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetricUnit" }),
);

export type MetricUnit = typeof MetricUnit.Type;

export const WorkloadInsightsTopContributorsRow =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      accountId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(12),
            schemaPattern_7,
          ),
        ),
      ),
      localSubnetId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
      ),
      localAz: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      localVpcId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
      localRegion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      remoteIdentifier: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      value: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      localSubnetArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      localVpcArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "WorkloadInsightsTopContributorsRow" }),
  );

export type WorkloadInsightsTopContributorsRow =
  typeof WorkloadInsightsTopContributorsRow.Type;

export const WorkloadInsightsTopContributorsDataPoint =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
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

export const TraversedComponent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    componentId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    componentType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    componentArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    serviceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TraversedComponent" }),
);

export type TraversedComponent = typeof TraversedComponent.Type;

export const KubernetesMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    localServiceName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    localPodName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    localPodNamespace: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    remoteServiceName: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    remotePodName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    remotePodNamespace: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
  }).annotate({ identifier: "KubernetesMetadata" }),
);

export type KubernetesMetadata = typeof KubernetesMetadata.Type;

export const TargetId = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        accountId: Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(12),
          schemaPattern_7,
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

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ListMonitorsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    maxResults: Schema_optionalKey(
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
    monitorStatus: Schema_optionalKey(optionalRestJsonMember(MonitorStatus)),
  }),
);

export type ListMonitorsInput = typeof ListMonitorsInput.Type;

export const MonitorSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    monitorArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(512),
      schemaPattern_2,
    ),
    monitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    monitorStatus: MonitorStatus,
  }).annotate({ identifier: "MonitorSummary" }),
);

export type MonitorSummary = typeof MonitorSummary.Type;

export const CreateScopeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scopeId: Schema_String,
    status: ScopeStatus,
    scopeArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateScopeResponseContent = typeof CreateScopeResponseContent.Type;

export const UpdateScopeResponseContent = CreateScopeResponseContent;

export type UpdateScopeResponseContent = typeof UpdateScopeResponseContent.Type;

export const ScopeSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scopeId: Schema_String,
    status: ScopeStatus,
    scopeArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "ScopeSummary" }),
);

export type ScopeSummary = typeof ScopeSummary.Type;

export const GetQueryResultsWorkloadInsightsTopContributorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      topContributors: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(WorkloadInsightsTopContributorsRow),
        ),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetQueryResultsWorkloadInsightsTopContributorsResponseContent =
  typeof GetQueryResultsWorkloadInsightsTopContributorsResponseContent.Type;

export const GetQueryResultsWorkloadInsightsTopContributorsDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      unit: MetricUnit,
      datapoints: Schema_Array(WorkloadInsightsTopContributorsDataPoint),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetQueryResultsWorkloadInsightsTopContributorsDataResponseContent =
  typeof GetQueryResultsWorkloadInsightsTopContributorsDataResponseContent.Type;

export const GetQueryStatusMonitorTopContributorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      status: QueryStatus,
    }),
  );

export type GetQueryStatusMonitorTopContributorsResponseContent =
  typeof GetQueryStatusMonitorTopContributorsResponseContent.Type;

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
    Schema_Struct({
      monitorName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern,
      ),
      startTime: Schema_String.annotate({ format: "date-time" }),
      endTime: Schema_String.annotate({ format: "date-time" }),
      metricName: MonitorMetric,
      destinationCategory: DestinationCategory,
      limit: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(500).annotate({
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
    Schema_Struct({
      scopeId: Schema_String,
      startTime: Schema_String.annotate({ format: "date-time" }),
      endTime: Schema_String.annotate({ format: "date-time" }),
      metricName: WorkloadInsightsMetric,
      destinationCategory: DestinationCategory,
      limit: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(500).annotate({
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
    Schema_Struct({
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
  Schema_Struct({
    type: MonitorLocalResourceType,
    identifier: Schema_String,
  }).annotate({ identifier: "MonitorLocalResource" }),
);

export type MonitorLocalResource = typeof MonitorLocalResource.Type;

export const MonitorRemoteResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    type: MonitorRemoteResourceType,
    identifier: Schema_String,
  }).annotate({ identifier: "MonitorRemoteResource" }),
);

export type MonitorRemoteResource = typeof MonitorRemoteResource.Type;

export const MonitorTopContributorsRow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    localIp: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    snatIp: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    localInstanceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    localVpcId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    localRegion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    localAz: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    localSubnetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    targetPort: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    destinationCategory: Schema_optionalKey(
      optionalRestJsonMember(DestinationCategory),
    ),
    remoteVpcId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
    remoteRegion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    remoteAz: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    remoteSubnetId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_6)),
    ),
    remoteInstanceId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_4)),
    ),
    remoteIp: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    dnatIp: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    value: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    traversedConstructs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(TraversedComponent)),
    ),
    kubernetesMetadata: Schema_optionalKey(
      optionalRestJsonMember(KubernetesMetadata),
    ),
    localInstanceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    localSubnetArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    localVpcArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    remoteInstanceArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    remoteSubnetArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    remoteVpcArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "MonitorTopContributorsRow" }),
);

export type MonitorTopContributorsRow = typeof MonitorTopContributorsRow.Type;

export const TargetIdentifier = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetId: TargetId,
    targetType: TargetType,
  }).annotate({ identifier: "TargetIdentifier" }),
);

export type TargetIdentifier = typeof TargetIdentifier.Type;

export const ListMonitorsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      monitors: Schema_Array(MonitorSummary),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListMonitorsResponseContent =
  typeof ListMonitorsResponseContent.Type;

export const ListScopesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scopes: Schema_Array(ScopeSummary),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListScopesResponseContent = typeof ListScopesResponseContent.Type;

export const CreateMonitorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    monitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    localResources: Schema_Array(MonitorLocalResource).check(
      Schema_isMinLength(1),
    ),
    remoteResources: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MonitorRemoteResource)),
    ),
    scopeArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_3,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateMonitorInput = typeof CreateMonitorInput.Type;

export const CreateMonitorResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      monitorArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(512),
        schemaPattern_2,
      ),
      monitorName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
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
      tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateMonitorResponseContent =
  typeof CreateMonitorResponseContent.Type;

export const GetMonitorResponseContent = CreateMonitorResponseContent;

export type GetMonitorResponseContent = typeof GetMonitorResponseContent.Type;

export const UpdateMonitorInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    monitorName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern,
    ),
    localResourcesToAdd: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MonitorLocalResource)),
    ),
    localResourcesToRemove: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MonitorLocalResource)),
    ),
    remoteResourcesToAdd: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MonitorRemoteResource)),
    ),
    remoteResourcesToRemove: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(MonitorRemoteResource)),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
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

export const GetQueryResultsMonitorTopContributorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      unit: Schema_optionalKey(optionalRestJsonMember(MetricUnit)),
      topContributors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(MonitorTopContributorsRow)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type GetQueryResultsMonitorTopContributorsResponseContent =
  typeof GetQueryResultsMonitorTopContributorsResponseContent.Type;

export const TargetResource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targetIdentifier: TargetIdentifier,
    region: Schema_String,
  }).annotate({ identifier: "TargetResource" }),
);

export type TargetResource = typeof TargetResource.Type;

export const CreateScopeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    targets: Schema_Array(TargetResource).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(100),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_3,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateScopeInput = typeof CreateScopeInput.Type;

export const GetScopeResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scopeId: Schema_String,
    status: ScopeStatus,
    scopeArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_2,
    ),
    targets: Schema_Array(TargetResource),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type GetScopeResponseContent = typeof GetScopeResponseContent.Type;

export const UpdateScopeInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    scopeId: Schema_String,
    resourcesToAdd: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TargetResource).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(99),
        ),
      ),
    ),
    resourcesToDelete: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(TargetResource).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(99),
        ),
      ),
    ),
  }),
);

export type UpdateScopeInput = typeof UpdateScopeInput.Type;
