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
  isUnique as Schema_isUnique,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:/_-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[!-~]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]{26}$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:dsql:[a-z0-9-]{1,20}:[0-9]{12}:cluster\\/[a-z0-9]{26}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9.-]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:dsql:[a-z0-9-]{1,20}:[0-9]{12}:cluster\\/[a-z0-9]{26}\\/stream\\/[a-z0-9]{26}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^com\\.amazonaws\\.[a-z0-9-]+\\.dsql[a-z0-9-]*$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn:.+$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.:/=+\\-@ ]*$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws[a-zA-Z-]*:kinesis:[a-z0-9-]*:[0-9]{12}:stream\\/[a-zA-Z0-9+=,.@_/\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws(-[^:]+)?:iam::[0-9]{12}:role(\\/[a-zA-Z0-9+=,.@_-]+)+$",
      "u",
    ),
  ),
);

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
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
  Schema_Struct({
    message: Schema_String,
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DeleteClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: Schema_String.check(schemaPattern_3),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteClusterInput = typeof DeleteClusterInput.Type;

export const DeleteClusterPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: Schema_String.check(schemaPattern_3),
    expectedPolicyVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteClusterPolicyInput = typeof DeleteClusterPolicyInput.Type;

export const DeleteClusterPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      policyVersion: Schema_String,
    }),
  );

export type DeleteClusterPolicyResponseContent =
  typeof DeleteClusterPolicyResponseContent.Type;

export const DeleteStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterIdentifier: Schema_String.check(schemaPattern_3),
    streamIdentifier: Schema_String.check(schemaPattern_3),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type DeleteStreamInput = typeof DeleteStreamInput.Type;

export const GetClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: Schema_String.check(schemaPattern_3),
  }),
);

export type GetClusterInput = typeof GetClusterInput.Type;

export const GetClusterPolicyInput = GetClusterInput;

export type GetClusterPolicyInput = typeof GetClusterPolicyInput.Type;

export const GetClusterPolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      policy: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(20480),
      ),
      policyVersion: Schema_String,
    }),
);

export type GetClusterPolicyResponseContent =
  typeof GetClusterPolicyResponseContent.Type;

export const GetStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterIdentifier: Schema_String.check(schemaPattern_3),
    streamIdentifier: Schema_String.check(schemaPattern_3),
  }),
);

export type GetStreamInput = typeof GetStreamInput.Type;

export const GetVpcEndpointServiceNameInput = GetClusterInput;

export type GetVpcEndpointServiceNameInput =
  typeof GetVpcEndpointServiceNameInput.Type;

export const GetVpcEndpointServiceNameResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      serviceName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_7,
      ),
      clusterVpcEndpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
    }),
  );

export type GetVpcEndpointServiceNameResponseContent =
  typeof GetVpcEndpointServiceNameResponseContent.Type;

export const ListClustersInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxResults: Schema_optionalKey(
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListClustersInput = typeof ListClustersInput.Type;

export const ListStreamsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterIdentifier: Schema_String.check(schemaPattern_3),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 10 }).check(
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
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListStreamsInput = typeof ListStreamsInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_8,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const PutClusterPolicyInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: Schema_String.check(schemaPattern_3),
    policy: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20480),
    ),
    bypassPolicyLockoutSafetyCheck: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
    expectedPolicyVersion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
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
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_8,
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_9,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(200).annotate({
      expected: "a value with at most 200 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_9,
      ),
    ).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const MultiRegionProperties = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    witnessRegion: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(Schema_isMaxCodePoints(50))),
    ),
    clusters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Schema_String.check(schemaPattern_4)).check(
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "MultiRegionProperties" }),
);

export type MultiRegionProperties = typeof MultiRegionProperties.Type;

export const ClusterStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ClusterStatus" }),
);

export type ClusterStatus = typeof ClusterStatus.Type;

export const ValidationExceptionReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionReason" }),
);

export type ValidationExceptionReason = typeof ValidationExceptionReason.Type;

export const ValidationExceptionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
  Schema_Struct({
    identifier: Schema_String.check(schemaPattern_3),
    arn: Schema_String.check(schemaPattern_4),
  }).annotate({ identifier: "ClusterSummary" }),
);

export type ClusterSummary = typeof ClusterSummary.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const EncryptionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionStatus" }),
);

export type EncryptionStatus = typeof EncryptionStatus.Type;

export const KinesisTargetDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streamArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(2048),
      schemaPattern_10,
    ),
    roleArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_11,
    ),
  }).annotate({ identifier: "KinesisTargetDefinition" }),
);

export type KinesisTargetDefinition = typeof KinesisTargetDefinition.Type;

export const StreamFailureErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StreamFailureErrorCode" }),
);

export type StreamFailureErrorCode = typeof StreamFailureErrorCode.Type;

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
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_8,
    ),
    tags: TagMap,
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const CreateClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    deletionProtectionEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: true })),
    ),
    kmsEncryptionKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    multiRegionProperties: Schema_optionalKey(
      optionalRestJsonMember(MultiRegionProperties),
    ),
    policy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20480),
        ),
      ),
    ),
    bypassPolicyLockoutSafetyCheck: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean.annotate({ default: false })),
    ),
  }),
);

export type CreateClusterInput = typeof CreateClusterInput.Type;

export const UpdateClusterInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: Schema_String.check(schemaPattern_3),
    deletionProtectionEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    kmsEncryptionKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
    multiRegionProperties: Schema_optionalKey(
      optionalRestJsonMember(MultiRegionProperties),
    ),
  }),
);

export type UpdateClusterInput = typeof UpdateClusterInput.Type;

export const DeleteClusterResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      identifier: Schema_String.check(schemaPattern_3),
      arn: Schema_String.check(schemaPattern_4),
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
  Schema_Struct({
    message: Schema_String,
    reason: ValidationExceptionReason,
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateStreamResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      clusterIdentifier: Schema_String.check(schemaPattern_3),
      streamIdentifier: Schema_String.check(schemaPattern_3),
      arn: Schema_String.check(schemaPattern_6),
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
    Schema_Struct({
      clusterIdentifier: Schema_String.check(schemaPattern_3),
      streamIdentifier: Schema_String.check(schemaPattern_3),
      arn: Schema_String.check(schemaPattern_6),
      status: StreamStatus,
      creationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
);

export type DeleteStreamResponseContent =
  typeof DeleteStreamResponseContent.Type;

export const StreamSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterIdentifier: Schema_String.check(schemaPattern_3),
    streamIdentifier: Schema_String.check(schemaPattern_3),
    arn: Schema_String.check(schemaPattern_6),
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    status: StreamStatus,
  }).annotate({ identifier: "StreamSummary" }),
);

export type StreamSummary = typeof StreamSummary.Type;

export const ListClustersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      clusters: Schema_Array(ClusterSummary).check(
        Schema_isUnique().annotate({ expected: "an array with unique items" }),
      ),
    }),
);

export type ListClustersResponseContent =
  typeof ListClustersResponseContent.Type;

export const EncryptionDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    encryptionType: EncryptionType,
    kmsKeyArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    encryptionStatus: EncryptionStatus,
  }).annotate({ identifier: "EncryptionDetails" }),
);

export type EncryptionDetails = typeof EncryptionDetails.Type;

export const TargetDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        kinesis: KinesisTargetDefinition,
      }).annotate({ title: "kinesis" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "TargetDefinition" }),
);

export type TargetDefinition = typeof TargetDefinition.Type;

export const StatusReason = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    error: StreamFailureErrorCode,
    updatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "StatusReason" }),
);

export type StatusReason = typeof StatusReason.Type;

export const ListStreamsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    streams: Schema_Array(StreamSummary).check(
      Schema_isUnique().annotate({ expected: "an array with unique items" }),
    ),
  }),
);

export type ListStreamsResponseContent = typeof ListStreamsResponseContent.Type;

export const CreateClusterResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      identifier: Schema_String.check(schemaPattern_3),
      arn: Schema_String.check(schemaPattern_4),
      status: ClusterStatus,
      creationTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      multiRegionProperties: Schema_optionalKey(
        optionalRestJsonMember(MultiRegionProperties),
      ),
      encryptionDetails: Schema_optionalKey(
        optionalRestJsonMember(EncryptionDetails),
      ),
      deletionProtectionEnabled: Schema_Boolean,
      endpoint: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
      ),
    }),
);

export type CreateClusterResponseContent =
  typeof CreateClusterResponseContent.Type;

export const GetClusterResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identifier: Schema_String.check(schemaPattern_3),
    arn: Schema_String.check(schemaPattern_4),
    status: ClusterStatus,
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    deletionProtectionEnabled: Schema_Boolean,
    multiRegionProperties: Schema_optionalKey(
      optionalRestJsonMember(MultiRegionProperties),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    encryptionDetails: Schema_optionalKey(
      optionalRestJsonMember(EncryptionDetails),
    ),
    endpoint: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_5)),
    ),
  }),
);

export type GetClusterResponseContent = typeof GetClusterResponseContent.Type;

export const CreateStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterIdentifier: Schema_String.check(schemaPattern_3),
    targetDefinition: TargetDefinition,
    ordering: StreamOrdering,
    format: StreamFormat,
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CreateStreamInput = typeof CreateStreamInput.Type;

export const GetStreamResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    clusterIdentifier: Schema_String.check(schemaPattern_3),
    streamIdentifier: Schema_String.check(schemaPattern_3),
    arn: Schema_String.check(schemaPattern_6),
    status: StreamStatus,
    creationTime: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ordering: StreamOrdering,
    format: StreamFormat,
    targetDefinition: Schema_optionalKey(
      optionalRestJsonMember(TargetDefinition),
    ),
    statusReason: Schema_optionalKey(optionalRestJsonMember(StatusReason)),
    tags: Schema_optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type GetStreamResponseContent = typeof GetStreamResponseContent.Type;
