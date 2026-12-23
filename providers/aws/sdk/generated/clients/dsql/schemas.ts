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
  isUnique,
  optionalKey,
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  Number as Schema_Number,
  Record as Schema_Record,
  String as Schema_String,
  Struct,
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/_-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^P(?:\\d+W|(?:\\d+D)?(?:T(?:\\d+H)?(?:\\d+M)?(?:\\d+S)?)?)$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9][a-z0-9-]{0,63}$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-z0-9]{26}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:dsql:[a-z0-9-]{1,20}:[0-9]{12}:cluster\\/[a-z0-9]{26}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9.-]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:dsql:[a-z0-9-]{1,20}:[0-9]{12}:cluster\\/[a-z0-9]{26}\\/stream\\/[a-z0-9]{26}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^com\\.amazonaws\\.[a-z0-9-]+\\.dsql[a-z0-9-]*$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^arn:.+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.:/=+\\-@ ]*$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^MVR\\.[0-9]{4}\\.[1-9][0-9]?$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:kinesis:[a-z0-9-]*:[0-9]{12}:stream\\/[a-zA-Z0-9+=,.@_/\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:iam::[0-9]{12}:role(\\/[a-zA-Z0-9+=,.@_-]+)+$",
      "u",
    ),
  ),
);

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      message: Schema_String,
      resourceId: Schema_String,
      resourceType: Schema_String,
      serviceCode: Schema_String,
      quotaCode: Schema_String,
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    retryAfterSeconds: optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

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

export const DeleteClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(schemaPattern_5),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteClusterInput = typeof DeleteClusterInput.Type;

export const DeleteClusterPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(schemaPattern_5),
    expectedPolicyVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteClusterPolicyInput = typeof DeleteClusterPolicyInput.Type;

export const DeleteClusterPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      policyVersion: Schema_String,
    }),
  );

export type DeleteClusterPolicyResponseContent =
  typeof DeleteClusterPolicyResponseContent.Type;

export const DeleteStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterIdentifier: Schema_String.check(schemaPattern_5),
    streamIdentifier: Schema_String.check(schemaPattern_5),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteStreamInput = typeof DeleteStreamInput.Type;

export const GetClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(schemaPattern_5),
    includeDeleted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type GetClusterInput = typeof GetClusterInput.Type;

export const GetClusterPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(schemaPattern_5),
  }),
);

export type GetClusterPolicyInput = typeof GetClusterPolicyInput.Type;

export const GetClusterPolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      policy: Schema_String.check(isMinLength(1), isMaxCodePoints(20480)),
      policyVersion: Schema_String,
    }),
);

export type GetClusterPolicyResponseContent =
  typeof GetClusterPolicyResponseContent.Type;

export const GetStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterIdentifier: Schema_String.check(schemaPattern_5),
    streamIdentifier: Schema_String.check(schemaPattern_5),
  }),
);

export type GetStreamInput = typeof GetStreamInput.Type;

export const GetVpcEndpointServiceNameInput = GetClusterPolicyInput;

export type GetVpcEndpointServiceNameInput =
  typeof GetVpcEndpointServiceNameInput.Type;

export const GetVpcEndpointServiceNameResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      serviceName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_9,
      ),
      clusterVpcEndpoint: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
    }),
  );

export type GetVpcEndpointServiceNameResponseContent =
  typeof GetVpcEndpointServiceNameResponseContent.Type;

export const ListClustersInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 20 }).check(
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    includeDeleted: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type ListClustersInput = typeof ListClustersInput.Type;

export const ListStreamsInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterIdentifier: Schema_String.check(schemaPattern_5),
    maxResults: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 10 }).check(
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
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListStreamsInput = typeof ListStreamsInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_10,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const PutClusterPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(schemaPattern_5),
    policy: Schema_String.check(isMinLength(1), isMaxCodePoints(20480)),
    bypassPolicyLockoutSafetyCheck: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    expectedPolicyVersion: optionalKey(optionalRestJsonMember(Schema_String)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type PutClusterPolicyInput = typeof PutClusterPolicyInput.Type;

export const PutClusterPolicyResponseContent =
  DeleteClusterPolicyResponseContent;

export type PutClusterPolicyResponseContent =
  typeof PutClusterPolicyResponseContent.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    resourceArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_10,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_11,
      ),
    ).check(isMinLength(0), isMaxLength(200)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      isMinCodePoints(0),
      isMaxCodePoints(256),
      schemaPattern_11,
    ),
  ).check(
    isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    isPropertyNames(
      Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(128),
        schemaPattern_11,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const MultiRegionProperties = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    witnessRegion: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(50))),
    ),
    clusters: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_6)).check(
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    multiRegionEnabled: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "MultiRegionProperties" }),
);

export type MultiRegionProperties = typeof MultiRegionProperties.Type;

export const CreateClusterVersionEntry = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(11),
      schemaPattern_12,
    ),
  }).annotate({ identifier: "CreateClusterVersionEntry" }),
);

export type CreateClusterVersionEntry = typeof CreateClusterVersionEntry.Type;

export const ClusterStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClusterStatus" }),
);

export type ClusterStatus = typeof ClusterStatus.Type;

export const RecoveryDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    earliestRecoverableTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    recoveryPeriodInDays: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(35).annotate({
        expected: "a value less than or equal to 35",
      }),
    ),
    recoverableUntil: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "RecoveryDetails" }),
);

export type RecoveryDetails = typeof RecoveryDetails.Type;

export const EphemeralDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterWillBeDeletedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "EphemeralDetails" }),
);

export type EphemeralDetails = typeof EphemeralDetails.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    name: Schema_String,
    message: Schema_String,
  }).annotate({ identifier: "ValidationExceptionField" }),
);

export type ValidationExceptionField = typeof ValidationExceptionField.Type;

export const StreamOrdering = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StreamOrdering" }),
);

export type StreamOrdering = typeof StreamOrdering.Type;

export const StreamFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StreamFormat" }),
);

export type StreamFormat = typeof StreamFormat.Type;

export const StreamStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StreamStatus" }),
);

export type StreamStatus = typeof StreamStatus.Type;

export const ClusterSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(schemaPattern_5),
    arn: Schema_String.check(schemaPattern_6),
  }).annotate({ identifier: "ClusterSummary" }),
);

export type ClusterSummary = typeof ClusterSummary.Type;

export const MetricGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MetricGroup" }),
);

export type MetricGroup = typeof MetricGroup.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const EncryptionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionStatus" }),
);

export type EncryptionStatus = typeof EncryptionStatus.Type;

export const PointInTimeSourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceClusterArn: Schema_String.check(schemaPattern_6),
  }).annotate({ identifier: "PointInTimeSourceDetails" }),
);

export type PointInTimeSourceDetails = typeof PointInTimeSourceDetails.Type;

export const VersionAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VersionAction" }),
);

export type VersionAction = typeof VersionAction.Type;

export const VersionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VersionStatus" }),
);

export type VersionStatus = typeof VersionStatus.Type;

export const KinesisTargetDefinition = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    streamArn: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
      schemaPattern_13,
    ),
    roleArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
      schemaPattern_14,
    ),
  }).annotate({ identifier: "KinesisTargetDefinition" }),
);

export type KinesisTargetDefinition = typeof KinesisTargetDefinition.Type;

export const ClusterStatusReasonCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClusterStatusReasonCode" }),
);

export type ClusterStatusReasonCode = typeof ClusterStatusReasonCode.Type;

export const StreamFailureErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StreamFailureErrorCode" }),
);

export type StreamFailureErrorCode = typeof StreamFailureErrorCode.Type;

export const Timespec = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    seconds: Schema_Number.check(
      Schema_isFinite(),
      isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
      isLessThanOrEqualTo(253402300799).annotate({
        expected: "a value less than or equal to 253402300799",
      }),
    ),
    nanoseconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(999999999).annotate({
            expected: "a value less than or equal to 999999999",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "Timespec" }),
);

export type Timespec = typeof Timespec.Type;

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
      isMinLength(1),
      isMaxCodePoints(1011),
      schemaPattern_10,
    ),
    tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const DeleteClusterResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      identifier: Schema_String.check(schemaPattern_5),
      arn: Schema_String.check(schemaPattern_6),
      status: ClusterStatus,
      creationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type DeleteClusterResponseContent =
  typeof DeleteClusterResponseContent.Type;

export const UpdateClusterResponseContent = DeleteClusterResponseContent;

export type UpdateClusterResponseContent =
  typeof UpdateClusterResponseContent.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateStreamResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusterIdentifier: Schema_String.check(schemaPattern_5),
      streamIdentifier: Schema_String.check(schemaPattern_5),
      arn: Schema_String.check(schemaPattern_8),
      status: StreamStatus,
      creationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ordering: StreamOrdering,
      format: StreamFormat,
    }),
);

export type CreateStreamResponseContent =
  typeof CreateStreamResponseContent.Type;

export const DeleteStreamResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      clusterIdentifier: Schema_String.check(schemaPattern_5),
      streamIdentifier: Schema_String.check(schemaPattern_5),
      arn: Schema_String.check(schemaPattern_8),
      status: StreamStatus,
      creationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type DeleteStreamResponseContent =
  typeof DeleteStreamResponseContent.Type;

export const StreamSummary = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterIdentifier: Schema_String.check(schemaPattern_5),
    streamIdentifier: Schema_String.check(schemaPattern_5),
    arn: Schema_String.check(schemaPattern_8),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: StreamStatus,
  }).annotate({ identifier: "StreamSummary" }),
);

export type StreamSummary = typeof StreamSummary.Type;

export const ListClustersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
      clusters: Schema_Array(ClusterSummary).check(
        isUnique().annotate({ expected: "an array with unique items" }),
      ),
    }),
);

export type ListClustersResponseContent =
  typeof ListClustersResponseContent.Type;

export const MetricGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metricGroup: MetricGroup,
  }).annotate({ identifier: "MetricGroupRequest" }),
);

export type MetricGroupRequest = typeof MetricGroupRequest.Type;

export const MetricGroupResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    metricGroup: MetricGroup,
  }).annotate({ identifier: "MetricGroupResponse" }),
);

export type MetricGroupResponse = typeof MetricGroupResponse.Type;

export const EncryptionDetails = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    encryptionType: EncryptionType,
    kmsKeyArn: optionalKey(optionalRestJsonMember(Schema_String)),
    encryptionStatus: EncryptionStatus,
  }).annotate({ identifier: "EncryptionDetails" }),
);

export type EncryptionDetails = typeof EncryptionDetails.Type;

export const ClusterSourceDetails = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        pointInTime: PointInTimeSourceDetails,
      }).annotate({ title: "pointInTime" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ClusterSourceDetails" }),
);

export type ClusterSourceDetails = typeof ClusterSourceDetails.Type;

export const VersionEntryResponse = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    version: Schema_String.check(
      isMinCodePoints(10),
      isMaxCodePoints(11),
      schemaPattern_12,
    ),
    action: VersionAction,
    status: VersionStatus,
    statusReason: optionalKey(
      optionalRestJsonMember(Schema_String.check(isMaxCodePoints(1024))),
    ),
  }).annotate({ identifier: "VersionEntryResponse" }),
);

export type VersionEntryResponse = typeof VersionEntryResponse.Type;

export const TargetDefinition = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        kinesis: KinesisTargetDefinition,
      }).annotate({ title: "kinesis" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TargetDefinition" }),
);

export type TargetDefinition = typeof TargetDefinition.Type;

export const ClusterStatusReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    error: ClusterStatusReasonCode,
  }).annotate({ identifier: "ClusterStatusReason" }),
);

export type ClusterStatusReason = typeof ClusterStatusReason.Type;

export const StatusReason = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    error: StreamFailureErrorCode,
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "StatusReason" }),
);

export type StatusReason = typeof StatusReason.Type;

export const PointInTimeTarget = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        timestamp: Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
        ),
      }).annotate({ title: "timestamp" }),
      Struct({
        timespec: Timespec,
      }).annotate({ title: "timespec" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "PointInTimeTarget" }),
);

export type PointInTimeTarget = typeof PointInTimeTarget.Type;

export const ListStreamsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    nextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    streams: Schema_Array(StreamSummary).check(
      isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }),
);

export type ListStreamsResponseContent = typeof ListStreamsResponseContent.Type;

export const UpdateClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(schemaPattern_5),
    deletionProtectionEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    kmsEncryptionKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    multiRegionProperties: optionalKey(
      optionalRestJsonMember(MultiRegionProperties),
    ),
    recoveryPeriodInDays: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(35).annotate({
            expected: "a value less than or equal to 35",
          }),
        ),
      ),
    ),
    metricGroups: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MetricGroupRequest).check(
          isMaxLength(20),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }),
);

export type UpdateClusterInput = typeof UpdateClusterInput.Type;

export const CreateClusterResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      identifier: Schema_String.check(schemaPattern_5),
      arn: Schema_String.check(schemaPattern_6),
      status: ClusterStatus,
      creationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      multiRegionProperties: optionalKey(
        optionalRestJsonMember(MultiRegionProperties),
      ),
      encryptionDetails: optionalKey(optionalRestJsonMember(EncryptionDetails)),
      deletionProtectionEnabled: Schema_Boolean,
      endpoint: optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      recoveryDetails: optionalKey(optionalRestJsonMember(RecoveryDetails)),
      source: optionalKey(optionalRestJsonMember(ClusterSourceDetails)),
      metricGroups: optionalKey(
        optionalRestJsonMember(
          Schema_Array(MetricGroupResponse).check(isMaxLength(20)),
        ),
      ),
      versions: optionalKey(
        optionalRestJsonMember(Schema_Array(VersionEntryResponse)),
      ),
      ephemeral: optionalKey(optionalRestJsonMember(EphemeralDetails)),
      earlyAccess: optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.check(schemaPattern_4)).check(
            isMaxLength(32),
            isUnique().annotate({ expected: "an array with unique items" }),
          ),
        ),
      ),
    }),
);

export type CreateClusterResponseContent =
  typeof CreateClusterResponseContent.Type;

export const CreateStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterIdentifier: Schema_String.check(schemaPattern_5),
    targetDefinition: TargetDefinition,
    ordering: StreamOrdering,
    format: StreamFormat,
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateStreamInput = typeof CreateStreamInput.Type;

export const GetClusterResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    identifier: Schema_String.check(schemaPattern_5),
    arn: Schema_String.check(schemaPattern_6),
    status: ClusterStatus,
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    deletionProtectionEnabled: Schema_Boolean,
    deletionTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    multiRegionProperties: optionalKey(
      optionalRestJsonMember(MultiRegionProperties),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    encryptionDetails: optionalKey(optionalRestJsonMember(EncryptionDetails)),
    endpoint: optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
    ),
    recoveryDetails: optionalKey(optionalRestJsonMember(RecoveryDetails)),
    source: optionalKey(optionalRestJsonMember(ClusterSourceDetails)),
    creationProgressPercent: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    statusReason: optionalKey(optionalRestJsonMember(ClusterStatusReason)),
    metricGroups: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MetricGroupResponse).check(isMaxLength(20)),
      ),
    ),
    versions: optionalKey(
      optionalRestJsonMember(Schema_Array(VersionEntryResponse)),
    ),
    ephemeral: optionalKey(optionalRestJsonMember(EphemeralDetails)),
    earlyAccess: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_4)).check(
          isMaxLength(32),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
  }),
);

export type GetClusterResponseContent = typeof GetClusterResponseContent.Type;

export const GetStreamResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    clusterIdentifier: Schema_String.check(schemaPattern_5),
    streamIdentifier: Schema_String.check(schemaPattern_5),
    arn: Schema_String.check(schemaPattern_8),
    status: StreamStatus,
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ordering: StreamOrdering,
    format: StreamFormat,
    targetDefinition: optionalKey(optionalRestJsonMember(TargetDefinition)),
    statusReason: optionalKey(optionalRestJsonMember(StatusReason)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type GetStreamResponseContent = typeof GetStreamResponseContent.Type;

export const PointInTimeSource = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    sourceClusterIdentifier: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(2048),
    ),
    target: PointInTimeTarget,
  }).annotate({ identifier: "PointInTimeSource" }),
);

export type PointInTimeSource = typeof PointInTimeSource.Type;

export const ClusterSource = /* @__PURE__ */ initializeSchema(() =>
  Union(
    [
      Struct({
        pointInTime: PointInTimeSource,
      }).annotate({ title: "pointInTime" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "ClusterSource" }),
);

export type ClusterSource = typeof ClusterSource.Type;

export const CreateClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    deletionProtectionEnabled: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
    kmsEncryptionKey: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    multiRegionProperties: optionalKey(
      optionalRestJsonMember(MultiRegionProperties),
    ),
    policy: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(20480)),
      ),
    ),
    recoveryPeriodInDays: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(35).annotate({
            expected: "a value less than or equal to 35",
          }),
        ),
      ),
    ),
    source: optionalKey(optionalRestJsonMember(ClusterSource)),
    metricGroups: optionalKey(
      optionalRestJsonMember(
        Schema_Array(MetricGroupRequest).check(
          isMaxLength(20),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    bypassPolicyLockoutSafetyCheck: optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    ephemeral: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(64),
          schemaPattern_3,
        ),
      ),
    ),
    earlyAccess: optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_4)).check(
          isMaxLength(32),
          isUnique().annotate({ expected: "an array with unique items" }),
        ),
      ),
    ),
    versions: optionalKey(
      optionalRestJsonMember(Schema_Array(CreateClusterVersionEntry)),
    ),
  }),
);

export type CreateClusterInput = typeof CreateClusterInput.Type;
