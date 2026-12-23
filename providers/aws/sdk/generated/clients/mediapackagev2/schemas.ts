// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  isGreaterThanOrEqualTo,
  isLessThanOrEqualTo,
  isMaxCodePoints,
  isMaxLength,
  isMinCodePoints,
  isMinLength,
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
  Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[\\S]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-fA-F]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_-]*[a-zA-Z0-9]$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(new globalThis.RegExp("^[0-9a-zA-Z_-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp(
      "^arn:([^:\\n]+):acm:([^:\\n]+):([0-9]+):certificate\\/[a-zA-Z0-9-_]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9][a-zA-Z0-9_/-]*[a-zA-Z0-9]$", "u"),
  ),
);

export const CancelHarvestJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelGroupName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    ChannelName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    OriginEndpointName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    HarvestJobName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    ETag: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }),
);

export type CancelHarvestJobRequest = typeof CancelHarvestJobRequest.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const DeleteChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelGroupName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    ChannelName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
  }),
);

export type DeleteChannelRequest = typeof DeleteChannelRequest.Type;

export const DeleteChannelGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelGroupName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
  }),
);

export type DeleteChannelGroupRequest = typeof DeleteChannelGroupRequest.Type;

export const DeleteChannelPolicyRequest = DeleteChannelRequest;

export type DeleteChannelPolicyRequest = typeof DeleteChannelPolicyRequest.Type;

export const DeleteOriginEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ChannelGroupName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      ChannelName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      OriginEndpointName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
    }),
);

export type DeleteOriginEndpointRequest =
  typeof DeleteOriginEndpointRequest.Type;

export const DeleteOriginEndpointPolicyRequest = DeleteOriginEndpointRequest;

export type DeleteOriginEndpointPolicyRequest =
  typeof DeleteOriginEndpointPolicyRequest.Type;

export const GetChannelRequest = DeleteChannelRequest;

export type GetChannelRequest = typeof GetChannelRequest.Type;

export const GetChannelGroupRequest = DeleteChannelGroupRequest;

export type GetChannelGroupRequest = typeof GetChannelGroupRequest.Type;

export const GetChannelPolicyRequest = DeleteChannelRequest;

export type GetChannelPolicyRequest = typeof GetChannelPolicyRequest.Type;

export const GetChannelPolicyResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ChannelGroupName: Schema_String,
      ChannelName: Schema_String,
      Policy: Schema_String.check(isMaxCodePoints(6144)),
    }),
);

export type GetChannelPolicyResponseContent =
  typeof GetChannelPolicyResponseContent.Type;

export const GetHarvestJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelGroupName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    ChannelName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    OriginEndpointName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    HarvestJobName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
  }),
);

export type GetHarvestJobRequest = typeof GetHarvestJobRequest.Type;

export const GetOriginEndpointRequest = DeleteOriginEndpointRequest;

export type GetOriginEndpointRequest = typeof GetOriginEndpointRequest.Type;

export const GetOriginEndpointPolicyRequest = DeleteOriginEndpointRequest;

export type GetOriginEndpointPolicyRequest =
  typeof GetOriginEndpointPolicyRequest.Type;

export const ListChannelGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MaxResults: optionalKey(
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
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListChannelGroupsRequest = typeof ListChannelGroupsRequest.Type;

export const ListChannelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelGroupName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListChannelsRequest = typeof ListChannelsRequest.Type;

export const ListOriginEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelGroupName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    ChannelName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListOriginEndpointsRequest = typeof ListOriginEndpointsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const PutChannelPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelGroupName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    ChannelName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    Policy: Schema_String.check(isMaxCodePoints(6144)),
  }),
);

export type PutChannelPolicyRequest = typeof PutChannelPolicyRequest.Type;

export const ResetChannelStateRequest = DeleteChannelRequest;

export type ResetChannelStateRequest = typeof ResetChannelStateRequest.Type;

export const ResetChannelStateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ChannelGroupName: Schema_String,
      ChannelName: Schema_String,
      Arn: Schema_String,
      ResetAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type ResetChannelStateResponseContent =
  typeof ResetChannelStateResponseContent.Type;

export const ResetOriginEndpointStateRequest = DeleteOriginEndpointRequest;

export type ResetOriginEndpointStateRequest =
  typeof ResetOriginEndpointStateRequest.Type;

export const ResetOriginEndpointStateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ChannelGroupName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      ChannelName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      OriginEndpointName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      Arn: Schema_String,
      ResetAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }),
  );

export type ResetOriginEndpointStateResponseContent =
  typeof ResetOriginEndpointStateResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateChannelGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelGroupName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    ETag: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
  }),
);

export type UpdateChannelGroupRequest = typeof UpdateChannelGroupRequest.Type;

export const ConflictExceptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConflictExceptionType" }),
);

export type ConflictExceptionType = typeof ConflictExceptionType.Type;

export const ResourceTypeNotFound = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ResourceTypeNotFound" }),
);

export type ResourceTypeNotFound = typeof ResourceTypeNotFound.Type;

export const ValidationExceptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ValidationExceptionType" }),
);

export type ValidationExceptionType = typeof ValidationExceptionType.Type;

export const InputType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InputType" }),
);

export type InputType = typeof InputType.Type;

export const InputSwitchConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MQCSInputSwitching: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    PreferredInput: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(2).annotate({
            expected: "a value less than or equal to 2",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "InputSwitchConfiguration" }),
);

export type InputSwitchConfiguration = typeof InputSwitchConfiguration.Type;

export const OutputHeaderConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    PublishMQCS: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "OutputHeaderConfiguration" }),
);

export type OutputHeaderConfiguration = typeof OutputHeaderConfiguration.Type;

export const OutputLockingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutputLockingMode" }),
);

export type OutputLockingMode = typeof OutputLockingMode.Type;

export const TagMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    isPropertyNames(Schema_String).annotate({
      identifier: "TagMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type TagMap = typeof TagMap.Type;

export const IngestEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Id: optionalKey(optionalRestJsonMember(Schema_String)),
    Url: optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IngestEndpoint" }),
);

export type IngestEndpoint = typeof IngestEndpoint.Type;

export const HarvesterScheduleConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      StartTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      EndTime: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
    }).annotate({ identifier: "HarvesterScheduleConfiguration" }),
);

export type HarvesterScheduleConfiguration =
  typeof HarvesterScheduleConfiguration.Type;

export const HarvestJobStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HarvestJobStatus" }),
);

export type HarvestJobStatus = typeof HarvestJobStatus.Type;

export const ContainerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContainerType" }),
);

export type ContainerType = typeof ContainerType.Type;

export const UriSeparator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UriSeparator" }),
);

export type UriSeparator = typeof UriSeparator.Type;

export const StreamNameOutputMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StreamNameOutputMode" }),
);

export type StreamNameOutputMode = typeof StreamNameOutputMode.Type;

export const CdnAuthConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    CdnIdentifierSecretArns: Schema_Array(
      Schema_String.check(isMinCodePoints(20), isMaxCodePoints(2048)),
    ).check(isMinLength(1), isMaxLength(100)),
    SecretsRoleArn: Schema_String.check(
      isMinCodePoints(20),
      isMaxCodePoints(2048),
    ),
  }).annotate({ identifier: "CdnAuthConfiguration" }),
);

export type CdnAuthConfiguration = typeof CdnAuthConfiguration.Type;

export const ChannelGroupListConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ChannelGroupName: Schema_String,
      Arn: Schema_String,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ModifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
    }).annotate({ identifier: "ChannelGroupListConfiguration" }),
);

export type ChannelGroupListConfiguration =
  typeof ChannelGroupListConfiguration.Type;

export const MultiviewLayoutType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MultiviewLayoutType" }),
);

export type MultiviewLayoutType = typeof MultiviewLayoutType.Type;

export const HarvestedHlsManifest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ManifestName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
  }).annotate({ identifier: "HarvestedHlsManifest" }),
);

export type HarvestedHlsManifest = typeof HarvestedHlsManifest.Type;

export const HarvestedDashManifest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ManifestName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
  }).annotate({ identifier: "HarvestedDashManifest" }),
);

export type HarvestedDashManifest = typeof HarvestedDashManifest.Type;

export const HarvestedLowLatencyHlsManifest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ManifestName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
    }).annotate({ identifier: "HarvestedLowLatencyHlsManifest" }),
);

export type HarvestedLowLatencyHlsManifest =
  typeof HarvestedLowLatencyHlsManifest.Type;

export const S3DestinationConfig = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    BucketName: Schema_String.check(isMinCodePoints(3), isMaxCodePoints(63)),
    DestinationPath: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(1024),
      schemaPattern_2,
    ),
  }).annotate({ identifier: "S3DestinationConfig" }),
);

export type S3DestinationConfig = typeof S3DestinationConfig.Type;

export const OutputTimestampMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OutputTimestampMode" }),
);

export type OutputTimestampMode = typeof OutputTimestampMode.Type;

export const StartTag = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TimeOffset: Schema_Number.annotate({ format: "float" }).check(
      Schema_isFinite(),
    ),
    Precise: optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "StartTag" }),
);

export type StartTag = typeof StartTag.Type;

export const UriPathType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UriPathType" }),
);

export type UriPathType = typeof UriPathType.Type;

export const DashSegmentTemplateFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashSegmentTemplateFormat" }),
);

export type DashSegmentTemplateFormat = typeof DashSegmentTemplateFormat.Type;

export const DashPeriodTrigger = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashPeriodTrigger" }),
);

export type DashPeriodTrigger = typeof DashPeriodTrigger.Type;

export const DashDrmSignaling = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashDrmSignaling" }),
);

export type DashDrmSignaling = typeof DashDrmSignaling.Type;

export const DashProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashProfile" }),
);

export type DashProfile = typeof DashProfile.Type;

export const DashBaseUrl = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Url: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    ServiceLocation: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    DvbPriority: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(15000).annotate({
            expected: "a value less than or equal to 15000",
          }),
        ),
      ),
    ),
    DvbWeight: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(15000).annotate({
            expected: "a value less than or equal to 15000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "DashBaseUrl" }),
);

export type DashBaseUrl = typeof DashBaseUrl.Type;

export const DashProgramInformation = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Title: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    Source: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    Copyright: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    LanguageCode: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(2),
          isMaxCodePoints(5),
          schemaPattern_5,
        ),
      ),
    ),
    MoreInformationUrl: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
  }).annotate({ identifier: "DashProgramInformation" }),
);

export type DashProgramInformation = typeof DashProgramInformation.Type;

export const DashCompactness = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashCompactness" }),
);

export type DashCompactness = typeof DashCompactness.Type;

export const DashBandwidthReportingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashBandwidthReportingMode" }),
);

export type DashBandwidthReportingMode = typeof DashBandwidthReportingMode.Type;

export const DashAudioTimelinePattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashAudioTimelinePattern" }),
);

export type DashAudioTimelinePattern = typeof DashAudioTimelinePattern.Type;

export const DashAvailabilityStartTimeConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Union(
      [
        Struct({
          FixedAvailabilityStartTime: Schema_String.annotate({
            format: "date-time",
          }),
        }).annotate({ title: "FixedAvailabilityStartTime" }),
      ],
      {
        mode: "oneOf",
      },
    ).annotate({ identifier: "DashAvailabilityStartTimeConfiguration" }),
  );

export type DashAvailabilityStartTimeConfiguration =
  typeof DashAvailabilityStartTimeConfiguration.Type;

export const MssManifestLayout = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MssManifestLayout" }),
);

export type MssManifestLayout = typeof MssManifestLayout.Type;

export const EndpointErrorCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointErrorCondition" }),
);

export type EndpointErrorCondition = typeof EndpointErrorCondition.Type;

export const ListHlsManifestConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ManifestName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      ChildManifestName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      Url: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ListHlsManifestConfiguration" }),
);

export type ListHlsManifestConfiguration =
  typeof ListHlsManifestConfiguration.Type;

export const ListLowLatencyHlsManifestConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ManifestName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      ChildManifestName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      Url: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ListLowLatencyHlsManifestConfiguration" }),
  );

export type ListLowLatencyHlsManifestConfiguration =
  typeof ListLowLatencyHlsManifestConfiguration.Type;

export const ListDashManifestConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ManifestName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      Url: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ListDashManifestConfiguration" }),
);

export type ListDashManifestConfiguration =
  typeof ListDashManifestConfiguration.Type;

export const ListMssManifestConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ManifestName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      Url: optionalKey(optionalRestJsonMember(Schema_String)),
    }).annotate({ identifier: "ListMssManifestConfiguration" }),
);

export type ListMssManifestConfiguration =
  typeof ListMssManifestConfiguration.Type;

export const ScteFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScteFilter" }),
);

export type ScteFilter = typeof ScteFilter.Type;

export const ScteInSegments = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScteInSegments" }),
);

export type ScteInSegments = typeof ScteInSegments.Type;

export const CustomAdType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CustomAdType" }),
);

export type CustomAdType = typeof CustomAdType.Type;

export const AdMarkerHls = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AdMarkerHls" }),
);

export type AdMarkerHls = typeof AdMarkerHls.Type;

export const ScteInManifests = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScteInManifests" }),
);

export type ScteInManifests = typeof ScteInManifests.Type;

export const AdMarkerDash = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AdMarkerDash" }),
);

export type AdMarkerDash = typeof AdMarkerDash.Type;

export const DashUtcTimingMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashUtcTimingMode" }),
);

export type DashUtcTimingMode = typeof DashUtcTimingMode.Type;

export const DashDvbFontDownload = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Url: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
      ),
    ),
    MimeType: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_8,
        ),
      ),
    ),
    FontFamily: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(256)),
      ),
    ),
  }).annotate({ identifier: "DashDvbFontDownload" }),
);

export type DashDvbFontDownload = typeof DashDvbFontDownload.Type;

export const DashDvbMetricsReporting = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ReportingUrl: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    Probability: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "DashDvbMetricsReporting" }),
);

export type DashDvbMetricsReporting = typeof DashDvbMetricsReporting.Type;

export const TsEncryptionMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TsEncryptionMethod" }),
);

export type TsEncryptionMethod = typeof TsEncryptionMethod.Type;

export const CmafEncryptionMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmafEncryptionMethod" }),
);

export type CmafEncryptionMethod = typeof CmafEncryptionMethod.Type;

export const IsmEncryptionMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IsmEncryptionMethod" }),
);

export type IsmEncryptionMethod = typeof IsmEncryptionMethod.Type;

export const DrmSystem = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DrmSystem" }),
);

export type DrmSystem = typeof DrmSystem.Type;

export const SpekeVersion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SpekeVersion" }),
);

export type SpekeVersion = typeof SpekeVersion.Type;

export const DashTtmlProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DashTtmlProfile" }),
);

export type DashTtmlProfile = typeof DashTtmlProfile.Type;

export const PresetSpeke20Audio = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PresetSpeke20Audio" }),
);

export type PresetSpeke20Audio = typeof PresetSpeke20Audio.Type;

export const PresetSpeke20Video = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PresetSpeke20Video" }),
);

export type PresetSpeke20Video = typeof PresetSpeke20Video.Type;

export const ContentKeyPeriodTiming = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContentKeyPeriodTiming" }),
);

export type ContentKeyPeriodTiming = typeof ContentKeyPeriodTiming.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    ConflictExceptionType: optionalKey(
      optionalRestJsonMember(ConflictExceptionType),
    ),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceTypeNotFound: optionalKey(
      optionalRestJsonMember(ResourceTypeNotFound),
    ),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Message: optionalKey(optionalRestJsonMember(Schema_String)),
    ValidationExceptionType: optionalKey(
      optionalRestJsonMember(ValidationExceptionType),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateChannelGroupRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelGroupName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateChannelGroupRequest = typeof CreateChannelGroupRequest.Type;

export const CreateChannelGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ChannelGroupName: Schema_String,
      Arn: Schema_String,
      EgressDomain: Schema_String,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ModifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ETag: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateChannelGroupResponseContent =
  typeof CreateChannelGroupResponseContent.Type;

export const GetChannelGroupResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ChannelGroupName: Schema_String,
      Arn: Schema_String,
      EgressDomain: Schema_String,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ModifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      ETag: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type GetChannelGroupResponseContent =
  typeof GetChannelGroupResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ResourceArn: Schema_String,
    tags: TagMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const UpdateChannelGroupResponseContent = GetChannelGroupResponseContent;

export type UpdateChannelGroupResponseContent =
  typeof UpdateChannelGroupResponseContent.Type;

export const ListHarvestJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelGroupName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    ChannelName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    OriginEndpointName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    Status: optionalKey(optionalRestJsonMember(HarvestJobStatus)),
    MaxResults: optionalKey(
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
    NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListHarvestJobsRequest = typeof ListHarvestJobsRequest.Type;

export const GetOriginEndpointPolicyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ChannelGroupName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      ChannelName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      OriginEndpointName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      Policy: Schema_String.check(isMaxCodePoints(6144)),
      CdnAuthConfiguration: optionalKey(
        optionalRestJsonMember(CdnAuthConfiguration),
      ),
    }),
  );

export type GetOriginEndpointPolicyResponseContent =
  typeof GetOriginEndpointPolicyResponseContent.Type;

export const PutOriginEndpointPolicyRequest =
  GetOriginEndpointPolicyResponseContent;

export type PutOriginEndpointPolicyRequest =
  typeof PutOriginEndpointPolicyRequest.Type;

export const ListChannelGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(Schema_Array(ChannelGroupListConfiguration)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListChannelGroupsResponseContent =
  typeof ListChannelGroupsResponseContent.Type;

export const MultiviewConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AvailableSources: Schema_Array(
      Schema_String.check(isMinLength(1), isMaxCodePoints(256), schemaPattern),
    ).check(isMinLength(1), isMaxLength(50)),
    AvailableLayouts: Schema_Array(MultiviewLayoutType).check(
      isMinLength(1),
      isMaxLength(6),
    ),
  }).annotate({ identifier: "MultiviewConfiguration" }),
);

export type MultiviewConfiguration = typeof MultiviewConfiguration.Type;

export const MultiviewFilterConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Layout: MultiviewLayoutType,
      Sources: Schema_Array(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ).check(isMinLength(1), isMaxLength(50)),
    }).annotate({ identifier: "MultiviewFilterConfiguration" }),
);

export type MultiviewFilterConfiguration =
  typeof MultiviewFilterConfiguration.Type;

export const HarvestedManifests = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    HlsManifests: optionalKey(
      optionalRestJsonMember(Schema_Array(HarvestedHlsManifest)),
    ),
    DashManifests: optionalKey(
      optionalRestJsonMember(Schema_Array(HarvestedDashManifest)),
    ),
    LowLatencyHlsManifests: optionalKey(
      optionalRestJsonMember(Schema_Array(HarvestedLowLatencyHlsManifest)),
    ),
  }).annotate({ identifier: "HarvestedManifests" }),
);

export type HarvestedManifests = typeof HarvestedManifests.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    S3Destination: S3DestinationConfig,
  }).annotate({ identifier: "Destination" }),
);

export type Destination = typeof Destination.Type;

export const ForceEndpointErrorConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      EndpointErrorConditions: optionalKey(
        optionalRestJsonMember(Schema_Array(EndpointErrorCondition)),
      ),
    }).annotate({ identifier: "ForceEndpointErrorConfiguration" }),
);

export type ForceEndpointErrorConfiguration =
  typeof ForceEndpointErrorConfiguration.Type;

export const Scte = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ScteFilter: optionalKey(
      optionalRestJsonMember(
        Schema_Array(ScteFilter).check(isMinLength(0), isMaxLength(100)),
      ),
    ),
    ScteInSegments: optionalKey(optionalRestJsonMember(ScteInSegments)),
    CustomAdTypes: optionalKey(
      optionalRestJsonMember(
        Schema_Array(CustomAdType).check(isMinLength(0), isMaxLength(25)),
      ),
    ),
  }).annotate({ identifier: "Scte" }),
);

export type Scte = typeof Scte.Type;

export const ScteHls = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdMarkerHls: optionalKey(optionalRestJsonMember(AdMarkerHls)),
    ScteInManifests: optionalKey(optionalRestJsonMember(ScteInManifests)),
  }).annotate({ identifier: "ScteHls" }),
);

export type ScteHls = typeof ScteHls.Type;

export const ScteDash = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    AdMarkerDash: optionalKey(optionalRestJsonMember(AdMarkerDash)),
    ScteInManifests: optionalKey(optionalRestJsonMember(ScteInManifests)),
  }).annotate({ identifier: "ScteDash" }),
);

export type ScteDash = typeof ScteDash.Type;

export const DashUtcTiming = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TimingMode: optionalKey(optionalRestJsonMember(DashUtcTimingMode)),
    TimingSource: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
  }).annotate({ identifier: "DashUtcTiming" }),
);

export type DashUtcTiming = typeof DashUtcTiming.Type;

export const DashDvbSettings = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    FontDownload: optionalKey(optionalRestJsonMember(DashDvbFontDownload)),
    ErrorMetrics: optionalKey(
      optionalRestJsonMember(
        Schema_Array(DashDvbMetricsReporting).check(
          isMinLength(0),
          isMaxLength(20),
        ),
      ),
    ),
  }).annotate({ identifier: "DashDvbSettings" }),
);

export type DashDvbSettings = typeof DashDvbSettings.Type;

export const EncryptionMethod = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TsEncryptionMethod: optionalKey(optionalRestJsonMember(TsEncryptionMethod)),
    CmafEncryptionMethod: optionalKey(
      optionalRestJsonMember(CmafEncryptionMethod),
    ),
    IsmEncryptionMethod: optionalKey(
      optionalRestJsonMember(IsmEncryptionMethod),
    ),
  }).annotate({ identifier: "EncryptionMethod" }),
);

export type EncryptionMethod = typeof EncryptionMethod.Type;

export const DashTtmlConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TtmlProfile: DashTtmlProfile,
  }).annotate({ identifier: "DashTtmlConfiguration" }),
);

export type DashTtmlConfiguration = typeof DashTtmlConfiguration.Type;

export const EncryptionContractConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      PresetSpeke20Audio: PresetSpeke20Audio,
      PresetSpeke20Video: PresetSpeke20Video,
    }).annotate({ identifier: "EncryptionContractConfiguration" }),
);

export type EncryptionContractConfiguration =
  typeof EncryptionContractConfiguration.Type;

export const ContentKeyPeriodConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ContentKeyPeriodTiming: optionalKey(
        optionalRestJsonMember(ContentKeyPeriodTiming),
      ),
    }).annotate({ identifier: "ContentKeyPeriodConfiguration" }),
);

export type ContentKeyPeriodConfiguration =
  typeof ContentKeyPeriodConfiguration.Type;

export const CreateChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelGroupName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    ChannelName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    InputType: optionalKey(optionalRestJsonMember(InputType)),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    InputSwitchConfiguration: optionalKey(
      optionalRestJsonMember(InputSwitchConfiguration),
    ),
    OutputHeaderConfiguration: optionalKey(
      optionalRestJsonMember(OutputHeaderConfiguration),
    ),
    MultiviewConfiguration: optionalKey(
      optionalRestJsonMember(MultiviewConfiguration),
    ),
    OutputLockingMode: optionalKey(optionalRestJsonMember(OutputLockingMode)),
    tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateChannelRequest = typeof CreateChannelRequest.Type;

export const CreateChannelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MultiviewConfiguration: optionalKey(
        optionalRestJsonMember(MultiviewConfiguration),
      ),
      AttachedMultiviewChannels: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(256),
              schemaPattern,
            ),
          ),
        ),
      ),
      Arn: Schema_String,
      ChannelName: Schema_String,
      ChannelGroupName: Schema_String,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ModifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      IngestEndpoints: optionalKey(
        optionalRestJsonMember(Schema_Array(IngestEndpoint)),
      ),
      InputType: optionalKey(optionalRestJsonMember(InputType)),
      ETag: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
      InputSwitchConfiguration: optionalKey(
        optionalRestJsonMember(InputSwitchConfiguration),
      ),
      OutputHeaderConfiguration: optionalKey(
        optionalRestJsonMember(OutputHeaderConfiguration),
      ),
      OutputLockingMode: optionalKey(optionalRestJsonMember(OutputLockingMode)),
    }),
);

export type CreateChannelResponseContent =
  typeof CreateChannelResponseContent.Type;

export const GetChannelResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    MultiviewConfiguration: optionalKey(
      optionalRestJsonMember(MultiviewConfiguration),
    ),
    AttachedMultiviewChannels: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
    ),
    Arn: Schema_String,
    ChannelName: Schema_String,
    ChannelGroupName: Schema_String,
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ModifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ResetAt: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    IngestEndpoints: optionalKey(
      optionalRestJsonMember(Schema_Array(IngestEndpoint)),
    ),
    InputType: optionalKey(optionalRestJsonMember(InputType)),
    ETag: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
    InputSwitchConfiguration: optionalKey(
      optionalRestJsonMember(InputSwitchConfiguration),
    ),
    OutputHeaderConfiguration: optionalKey(
      optionalRestJsonMember(OutputHeaderConfiguration),
    ),
    OutputLockingMode: optionalKey(optionalRestJsonMember(OutputLockingMode)),
  }),
);

export type GetChannelResponseContent = typeof GetChannelResponseContent.Type;

export const UpdateChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelGroupName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    ChannelName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    ETag: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    InputSwitchConfiguration: optionalKey(
      optionalRestJsonMember(InputSwitchConfiguration),
    ),
    OutputHeaderConfiguration: optionalKey(
      optionalRestJsonMember(OutputHeaderConfiguration),
    ),
    MultiviewConfiguration: optionalKey(
      optionalRestJsonMember(MultiviewConfiguration),
    ),
  }),
);

export type UpdateChannelRequest = typeof UpdateChannelRequest.Type;

export const UpdateChannelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      MultiviewConfiguration: optionalKey(
        optionalRestJsonMember(MultiviewConfiguration),
      ),
      AttachedMultiviewChannels: optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              isMinLength(1),
              isMaxCodePoints(256),
              schemaPattern,
            ),
          ),
        ),
      ),
      Arn: Schema_String,
      ChannelName: Schema_String,
      ChannelGroupName: Schema_String,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ModifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      IngestEndpoints: optionalKey(
        optionalRestJsonMember(Schema_Array(IngestEndpoint)),
      ),
      InputType: optionalKey(optionalRestJsonMember(InputType)),
      ETag: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      InputSwitchConfiguration: optionalKey(
        optionalRestJsonMember(InputSwitchConfiguration),
      ),
      OutputHeaderConfiguration: optionalKey(
        optionalRestJsonMember(OutputHeaderConfiguration),
      ),
      OutputLockingMode: optionalKey(optionalRestJsonMember(OutputLockingMode)),
    }),
);

export type UpdateChannelResponseContent =
  typeof UpdateChannelResponseContent.Type;

export const ChannelListConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    Arn: Schema_String,
    ChannelName: Schema_String,
    ChannelGroupName: Schema_String,
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ModifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    InputType: optionalKey(optionalRestJsonMember(InputType)),
    OutputLockingMode: optionalKey(optionalRestJsonMember(OutputLockingMode)),
    MultiviewConfiguration: optionalKey(
      optionalRestJsonMember(MultiviewConfiguration),
    ),
    AttachedMultiviewChannels: optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
    ),
  }).annotate({ identifier: "ChannelListConfiguration" }),
);

export type ChannelListConfiguration = typeof ChannelListConfiguration.Type;

export const FilterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ManifestFilter: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    DrmSettings: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
      ),
    ),
    Start: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    End: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    TimeDelaySeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          isLessThanOrEqualTo(1209600).annotate({
            expected: "a value less than or equal to 1209600",
          }),
        ),
      ),
    ),
    ClipStartTime: optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Multiview: optionalKey(
      optionalRestJsonMember(MultiviewFilterConfiguration),
    ),
  }).annotate({ identifier: "FilterConfiguration" }),
);

export type FilterConfiguration = typeof FilterConfiguration.Type;

export const CreateHarvestJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelGroupName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    ChannelName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    OriginEndpointName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    HarvestedManifests: HarvestedManifests,
    ScheduleConfiguration: HarvesterScheduleConfiguration,
    Destination: Destination,
    ClientToken: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    HarvestJobName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    Tags: optionalKey(optionalRestJsonMember(TagMap)),
  }),
);

export type CreateHarvestJobRequest = typeof CreateHarvestJobRequest.Type;

export const CreateHarvestJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ChannelGroupName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      ChannelName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      OriginEndpointName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      Destination: Destination,
      HarvestJobName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      HarvestedManifests: HarvestedManifests,
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      ScheduleConfiguration: HarvesterScheduleConfiguration,
      Arn: Schema_String,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ModifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Status: HarvestJobStatus,
      ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
      ETag: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateHarvestJobResponseContent =
  typeof CreateHarvestJobResponseContent.Type;

export const GetHarvestJobResponseContent = CreateHarvestJobResponseContent;

export type GetHarvestJobResponseContent =
  typeof GetHarvestJobResponseContent.Type;

export const HarvestJob = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ChannelGroupName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    ChannelName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    OriginEndpointName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    Destination: Destination,
    HarvestJobName: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern,
    ),
    HarvestedManifests: HarvestedManifests,
    Description: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
      ),
    ),
    ScheduleConfiguration: HarvesterScheduleConfiguration,
    Arn: Schema_String,
    CreatedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    ModifiedAt: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
    Status: HarvestJobStatus,
    ErrorMessage: optionalKey(optionalRestJsonMember(Schema_String)),
    ETag: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
  }).annotate({ identifier: "HarvestJob" }),
);

export type HarvestJob = typeof HarvestJob.Type;

export const OriginEndpointListConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Arn: Schema_String,
      ChannelGroupName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      ChannelName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      OriginEndpointName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      ContainerType: ContainerType,
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      CreatedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ModifiedAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      HlsManifests: optionalKey(
        optionalRestJsonMember(Schema_Array(ListHlsManifestConfiguration)),
      ),
      LowLatencyHlsManifests: optionalKey(
        optionalRestJsonMember(
          Schema_Array(ListLowLatencyHlsManifestConfiguration),
        ),
      ),
      DashManifests: optionalKey(
        optionalRestJsonMember(Schema_Array(ListDashManifestConfiguration)),
      ),
      MssManifests: optionalKey(
        optionalRestJsonMember(Schema_Array(ListMssManifestConfiguration)),
      ),
      ForceEndpointErrorConfiguration: optionalKey(
        optionalRestJsonMember(ForceEndpointErrorConfiguration),
      ),
      UriSeparator: optionalKey(optionalRestJsonMember(UriSeparator)),
      StreamNameOutputMode: optionalKey(
        optionalRestJsonMember(StreamNameOutputMode),
      ),
    }).annotate({ identifier: "OriginEndpointListConfiguration" }),
);

export type OriginEndpointListConfiguration =
  typeof OriginEndpointListConfiguration.Type;

export const DashSubtitleConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    TtmlConfiguration: optionalKey(
      optionalRestJsonMember(DashTtmlConfiguration),
    ),
  }).annotate({ identifier: "DashSubtitleConfiguration" }),
);

export type DashSubtitleConfiguration = typeof DashSubtitleConfiguration.Type;

export const SpekeKeyProvider = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    EncryptionContractConfiguration: EncryptionContractConfiguration,
    ResourceId: Schema_String.check(
      isMinLength(1),
      isMaxCodePoints(256),
      schemaPattern_6,
    ),
    DrmSystems: Schema_Array(DrmSystem).check(isMinLength(1), isMaxLength(4)),
    RoleArn: Schema_String.check(isMinLength(1), isMaxCodePoints(2048)),
    Url: Schema_String.check(isMinLength(1), isMaxCodePoints(1024)),
    CertificateArn: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(20),
          isMaxCodePoints(2048),
          schemaPattern_7,
        ),
      ),
    ),
    SpekeVersion: optionalKey(optionalRestJsonMember(SpekeVersion)),
    ContentKeyPeriodConfiguration: optionalKey(
      optionalRestJsonMember(ContentKeyPeriodConfiguration),
    ),
  }).annotate({ identifier: "SpekeKeyProvider" }),
);

export type SpekeKeyProvider = typeof SpekeKeyProvider.Type;

export const ListChannelsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(Schema_Array(ChannelListConfiguration)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListChannelsResponseContent =
  typeof ListChannelsResponseContent.Type;

export const CreateHlsManifestConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ManifestName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      ChildManifestName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      ScteHls: optionalKey(optionalRestJsonMember(ScteHls)),
      StartTag: optionalKey(optionalRestJsonMember(StartTag)),
      ManifestWindowSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(30).annotate({
              expected: "a value greater than or equal to 30",
            }),
          ),
        ),
      ),
      ProgramDateTimeIntervalSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1209600).annotate({
              expected: "a value less than or equal to 1209600",
            }),
          ),
        ),
      ),
      FilterConfiguration: optionalKey(
        optionalRestJsonMember(FilterConfiguration),
      ),
      UrlEncodeChildManifest: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      UriPathType: optionalKey(optionalRestJsonMember(UriPathType)),
    }).annotate({ identifier: "CreateHlsManifestConfiguration" }),
);

export type CreateHlsManifestConfiguration =
  typeof CreateHlsManifestConfiguration.Type;

export const CreateLowLatencyHlsManifestConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ManifestName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      ChildManifestName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_3,
          ),
        ),
      ),
      ScteHls: optionalKey(optionalRestJsonMember(ScteHls)),
      StartTag: optionalKey(optionalRestJsonMember(StartTag)),
      ManifestWindowSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(30).annotate({
              expected: "a value greater than or equal to 30",
            }),
          ),
        ),
      ),
      ProgramDateTimeIntervalSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(1209600).annotate({
              expected: "a value less than or equal to 1209600",
            }),
          ),
        ),
      ),
      FilterConfiguration: optionalKey(
        optionalRestJsonMember(FilterConfiguration),
      ),
      UrlEncodeChildManifest: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      UriPathType: optionalKey(optionalRestJsonMember(UriPathType)),
    }).annotate({ identifier: "CreateLowLatencyHlsManifestConfiguration" }),
  );

export type CreateLowLatencyHlsManifestConfiguration =
  typeof CreateLowLatencyHlsManifestConfiguration.Type;

export const CreateMssManifestConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ManifestName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      ManifestWindowSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(30).annotate({
              expected: "a value greater than or equal to 30",
            }),
          ),
        ),
      ),
      FilterConfiguration: optionalKey(
        optionalRestJsonMember(FilterConfiguration),
      ),
      ManifestLayout: optionalKey(optionalRestJsonMember(MssManifestLayout)),
    }).annotate({ identifier: "CreateMssManifestConfiguration" }),
);

export type CreateMssManifestConfiguration =
  typeof CreateMssManifestConfiguration.Type;

export const GetHlsManifestConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ManifestName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      Url: Schema_String,
      ChildManifestName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      ManifestWindowSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ProgramDateTimeIntervalSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ScteHls: optionalKey(optionalRestJsonMember(ScteHls)),
      FilterConfiguration: optionalKey(
        optionalRestJsonMember(FilterConfiguration),
      ),
      StartTag: optionalKey(optionalRestJsonMember(StartTag)),
      UrlEncodeChildManifest: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      UriPathType: optionalKey(optionalRestJsonMember(UriPathType)),
    }).annotate({ identifier: "GetHlsManifestConfiguration" }),
);

export type GetHlsManifestConfiguration =
  typeof GetHlsManifestConfiguration.Type;

export const GetLowLatencyHlsManifestConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      ManifestName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      Url: Schema_String,
      ChildManifestName: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      ManifestWindowSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ProgramDateTimeIntervalSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ScteHls: optionalKey(optionalRestJsonMember(ScteHls)),
      FilterConfiguration: optionalKey(
        optionalRestJsonMember(FilterConfiguration),
      ),
      StartTag: optionalKey(optionalRestJsonMember(StartTag)),
      UrlEncodeChildManifest: optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      UriPathType: optionalKey(optionalRestJsonMember(UriPathType)),
    }).annotate({ identifier: "GetLowLatencyHlsManifestConfiguration" }),
  );

export type GetLowLatencyHlsManifestConfiguration =
  typeof GetLowLatencyHlsManifestConfiguration.Type;

export const GetMssManifestConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ManifestName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      Url: Schema_String,
      FilterConfiguration: optionalKey(
        optionalRestJsonMember(FilterConfiguration),
      ),
      ManifestWindowSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      ManifestLayout: optionalKey(optionalRestJsonMember(MssManifestLayout)),
    }).annotate({ identifier: "GetMssManifestConfiguration" }),
);

export type GetMssManifestConfiguration =
  typeof GetMssManifestConfiguration.Type;

export const ListHarvestJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      Items: optionalKey(optionalRestJsonMember(Schema_Array(HarvestJob))),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListHarvestJobsResponseContent =
  typeof ListHarvestJobsResponseContent.Type;

export const ListOriginEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Items: optionalKey(
        optionalRestJsonMember(Schema_Array(OriginEndpointListConfiguration)),
      ),
      NextToken: optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListOriginEndpointsResponseContent =
  typeof ListOriginEndpointsResponseContent.Type;

export const CreateDashManifestConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ManifestName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern_3,
      ),
      ManifestWindowSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(30).annotate({
              expected: "a value greater than or equal to 30",
            }),
          ),
        ),
      ),
      FilterConfiguration: optionalKey(
        optionalRestJsonMember(FilterConfiguration),
      ),
      MinUpdatePeriodSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            isLessThanOrEqualTo(3600).annotate({
              expected: "a value less than or equal to 3600",
            }),
          ),
        ),
      ),
      MinBufferTimeSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(3600).annotate({
              expected: "a value less than or equal to 3600",
            }),
          ),
        ),
      ),
      SuggestedPresentationDelaySeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(3600).annotate({
              expected: "a value less than or equal to 3600",
            }),
          ),
        ),
      ),
      SegmentTemplateFormat: optionalKey(
        optionalRestJsonMember(DashSegmentTemplateFormat),
      ),
      PeriodTriggers: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DashPeriodTrigger).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      ScteDash: optionalKey(optionalRestJsonMember(ScteDash)),
      DrmSignaling: optionalKey(optionalRestJsonMember(DashDrmSignaling)),
      UtcTiming: optionalKey(optionalRestJsonMember(DashUtcTiming)),
      Profiles: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DashProfile).check(isMinLength(0), isMaxLength(5)),
        ),
      ),
      BaseUrls: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DashBaseUrl).check(isMinLength(0), isMaxLength(20)),
        ),
      ),
      ProgramInformation: optionalKey(
        optionalRestJsonMember(DashProgramInformation),
      ),
      DvbSettings: optionalKey(optionalRestJsonMember(DashDvbSettings)),
      Compactness: optionalKey(optionalRestJsonMember(DashCompactness)),
      BandwidthReportingMode: optionalKey(
        optionalRestJsonMember(DashBandwidthReportingMode),
      ),
      AudioTimelinePattern: optionalKey(
        optionalRestJsonMember(DashAudioTimelinePattern),
      ),
      SubtitleConfiguration: optionalKey(
        optionalRestJsonMember(DashSubtitleConfiguration),
      ),
      UriPathType: optionalKey(optionalRestJsonMember(UriPathType)),
      AvailabilityStartTimeConfiguration: optionalKey(
        optionalRestJsonMember(DashAvailabilityStartTimeConfiguration),
      ),
    }).annotate({ identifier: "CreateDashManifestConfiguration" }),
);

export type CreateDashManifestConfiguration =
  typeof CreateDashManifestConfiguration.Type;

export const GetDashManifestConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ManifestName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      Url: Schema_String,
      ManifestWindowSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      FilterConfiguration: optionalKey(
        optionalRestJsonMember(FilterConfiguration),
      ),
      MinUpdatePeriodSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      MinBufferTimeSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      SuggestedPresentationDelaySeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      SegmentTemplateFormat: optionalKey(
        optionalRestJsonMember(DashSegmentTemplateFormat),
      ),
      PeriodTriggers: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DashPeriodTrigger).check(
            isMinLength(0),
            isMaxLength(100),
          ),
        ),
      ),
      ScteDash: optionalKey(optionalRestJsonMember(ScteDash)),
      DrmSignaling: optionalKey(optionalRestJsonMember(DashDrmSignaling)),
      UtcTiming: optionalKey(optionalRestJsonMember(DashUtcTiming)),
      Profiles: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DashProfile).check(isMinLength(0), isMaxLength(5)),
        ),
      ),
      BaseUrls: optionalKey(
        optionalRestJsonMember(
          Schema_Array(DashBaseUrl).check(isMinLength(0), isMaxLength(20)),
        ),
      ),
      ProgramInformation: optionalKey(
        optionalRestJsonMember(DashProgramInformation),
      ),
      DvbSettings: optionalKey(optionalRestJsonMember(DashDvbSettings)),
      Compactness: optionalKey(optionalRestJsonMember(DashCompactness)),
      BandwidthReportingMode: optionalKey(
        optionalRestJsonMember(DashBandwidthReportingMode),
      ),
      AudioTimelinePattern: optionalKey(
        optionalRestJsonMember(DashAudioTimelinePattern),
      ),
      SubtitleConfiguration: optionalKey(
        optionalRestJsonMember(DashSubtitleConfiguration),
      ),
      UriPathType: optionalKey(optionalRestJsonMember(UriPathType)),
      AvailabilityStartTimeConfiguration: optionalKey(
        optionalRestJsonMember(DashAvailabilityStartTimeConfiguration),
      ),
    }).annotate({ identifier: "GetDashManifestConfiguration" }),
);

export type GetDashManifestConfiguration =
  typeof GetDashManifestConfiguration.Type;

export const Encryption = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    ConstantInitializationVector: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinCodePoints(32),
          isMaxCodePoints(32),
          schemaPattern_4,
        ),
      ),
    ),
    EncryptionMethod: EncryptionMethod,
    KeyRotationIntervalSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(300).annotate({
            expected: "a value greater than or equal to 300",
          }),
          isLessThanOrEqualTo(31536000).annotate({
            expected: "a value less than or equal to 31536000",
          }),
        ),
      ),
    ),
    CmafExcludeSegmentDrmMetadata: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    SpekeKeyProvider: SpekeKeyProvider,
  }).annotate({ identifier: "Encryption" }),
);

export type Encryption = typeof Encryption.Type;

export const Segment = /* @__PURE__ */ initializeSchema(() =>
  Struct({
    SegmentDurationSeconds: optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          isLessThanOrEqualTo(30).annotate({
            expected: "a value less than or equal to 30",
          }),
        ),
      ),
    ),
    SegmentName: optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          isMinLength(1),
          isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    TsUseAudioRenditionGroup: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    IncludeIframeOnlyStreams: optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    TsIncludeDvbSubtitles: optionalKey(optionalRestJsonMember(Schema_Boolean)),
    Scte: optionalKey(optionalRestJsonMember(Scte)),
    Encryption: optionalKey(optionalRestJsonMember(Encryption)),
    OutputTimestampMode: optionalKey(
      optionalRestJsonMember(OutputTimestampMode),
    ),
  }).annotate({ identifier: "Segment" }),
);

export type Segment = typeof Segment.Type;

export const CreateOriginEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ChannelGroupName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      ChannelName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      OriginEndpointName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      ContainerType: ContainerType,
      Segment: optionalKey(optionalRestJsonMember(Segment)),
      ClientToken: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      StartoverWindowSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1209600).annotate({
              expected: "a value less than or equal to 1209600",
            }),
          ),
        ),
      ),
      HlsManifests: optionalKey(
        optionalRestJsonMember(Schema_Array(CreateHlsManifestConfiguration)),
      ),
      LowLatencyHlsManifests: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CreateLowLatencyHlsManifestConfiguration),
        ),
      ),
      DashManifests: optionalKey(
        optionalRestJsonMember(Schema_Array(CreateDashManifestConfiguration)),
      ),
      MssManifests: optionalKey(
        optionalRestJsonMember(Schema_Array(CreateMssManifestConfiguration)),
      ),
      ForceEndpointErrorConfiguration: optionalKey(
        optionalRestJsonMember(ForceEndpointErrorConfiguration),
      ),
      UriSeparator: optionalKey(optionalRestJsonMember(UriSeparator)),
      StreamNameOutputMode: optionalKey(
        optionalRestJsonMember(StreamNameOutputMode),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
);

export type CreateOriginEndpointRequest =
  typeof CreateOriginEndpointRequest.Type;

export const CreateOriginEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String,
      ChannelGroupName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      ChannelName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      OriginEndpointName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      ContainerType: ContainerType,
      Segment: Segment,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ModifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      StartoverWindowSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      HlsManifests: optionalKey(
        optionalRestJsonMember(Schema_Array(GetHlsManifestConfiguration)),
      ),
      LowLatencyHlsManifests: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GetLowLatencyHlsManifestConfiguration),
        ),
      ),
      DashManifests: optionalKey(
        optionalRestJsonMember(Schema_Array(GetDashManifestConfiguration)),
      ),
      MssManifests: optionalKey(
        optionalRestJsonMember(Schema_Array(GetMssManifestConfiguration)),
      ),
      ForceEndpointErrorConfiguration: optionalKey(
        optionalRestJsonMember(ForceEndpointErrorConfiguration),
      ),
      UriSeparator: optionalKey(optionalRestJsonMember(UriSeparator)),
      StreamNameOutputMode: optionalKey(
        optionalRestJsonMember(StreamNameOutputMode),
      ),
      ETag: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type CreateOriginEndpointResponseContent =
  typeof CreateOriginEndpointResponseContent.Type;

export const GetOriginEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String,
      ChannelGroupName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      ChannelName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      OriginEndpointName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      ContainerType: ContainerType,
      Segment: Segment,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ModifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ResetAt: optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      StartoverWindowSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      HlsManifests: optionalKey(
        optionalRestJsonMember(Schema_Array(GetHlsManifestConfiguration)),
      ),
      LowLatencyHlsManifests: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GetLowLatencyHlsManifestConfiguration),
        ),
      ),
      DashManifests: optionalKey(
        optionalRestJsonMember(Schema_Array(GetDashManifestConfiguration)),
      ),
      MssManifests: optionalKey(
        optionalRestJsonMember(Schema_Array(GetMssManifestConfiguration)),
      ),
      ForceEndpointErrorConfiguration: optionalKey(
        optionalRestJsonMember(ForceEndpointErrorConfiguration),
      ),
      UriSeparator: optionalKey(optionalRestJsonMember(UriSeparator)),
      StreamNameOutputMode: optionalKey(
        optionalRestJsonMember(StreamNameOutputMode),
      ),
      ETag: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      Tags: optionalKey(optionalRestJsonMember(TagMap)),
    }),
  );

export type GetOriginEndpointResponseContent =
  typeof GetOriginEndpointResponseContent.Type;

export const UpdateOriginEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Struct({
      ChannelGroupName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      ChannelName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      OriginEndpointName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      ContainerType: ContainerType,
      Segment: optionalKey(optionalRestJsonMember(Segment)),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      StartoverWindowSeconds: optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            isLessThanOrEqualTo(1209600).annotate({
              expected: "a value less than or equal to 1209600",
            }),
          ),
        ),
      ),
      HlsManifests: optionalKey(
        optionalRestJsonMember(Schema_Array(CreateHlsManifestConfiguration)),
      ),
      LowLatencyHlsManifests: optionalKey(
        optionalRestJsonMember(
          Schema_Array(CreateLowLatencyHlsManifestConfiguration),
        ),
      ),
      DashManifests: optionalKey(
        optionalRestJsonMember(Schema_Array(CreateDashManifestConfiguration)),
      ),
      MssManifests: optionalKey(
        optionalRestJsonMember(Schema_Array(CreateMssManifestConfiguration)),
      ),
      ForceEndpointErrorConfiguration: optionalKey(
        optionalRestJsonMember(ForceEndpointErrorConfiguration),
      ),
      UriSeparator: optionalKey(optionalRestJsonMember(UriSeparator)),
      StreamNameOutputMode: optionalKey(
        optionalRestJsonMember(StreamNameOutputMode),
      ),
      ETag: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type UpdateOriginEndpointRequest =
  typeof UpdateOriginEndpointRequest.Type;

export const UpdateOriginEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Struct({
      Arn: Schema_String,
      ChannelGroupName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      ChannelName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      OriginEndpointName: Schema_String.check(
        isMinLength(1),
        isMaxCodePoints(256),
        schemaPattern,
      ),
      ContainerType: ContainerType,
      Segment: Segment,
      CreatedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ModifiedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      Description: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(isMinCodePoints(0), isMaxCodePoints(1024)),
        ),
      ),
      StartoverWindowSeconds: optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      HlsManifests: optionalKey(
        optionalRestJsonMember(Schema_Array(GetHlsManifestConfiguration)),
      ),
      LowLatencyHlsManifests: optionalKey(
        optionalRestJsonMember(
          Schema_Array(GetLowLatencyHlsManifestConfiguration),
        ),
      ),
      MssManifests: optionalKey(
        optionalRestJsonMember(Schema_Array(GetMssManifestConfiguration)),
      ),
      ForceEndpointErrorConfiguration: optionalKey(
        optionalRestJsonMember(ForceEndpointErrorConfiguration),
      ),
      UriSeparator: optionalKey(optionalRestJsonMember(UriSeparator)),
      StreamNameOutputMode: optionalKey(
        optionalRestJsonMember(StreamNameOutputMode),
      ),
      ETag: optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            isMinLength(1),
            isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      tags: optionalKey(optionalRestJsonMember(TagMap)),
      DashManifests: optionalKey(
        optionalRestJsonMember(Schema_Array(GetDashManifestConfiguration)),
      ),
    }),
  );

export type UpdateOriginEndpointResponseContent =
  typeof UpdateOriginEndpointResponseContent.Type;
