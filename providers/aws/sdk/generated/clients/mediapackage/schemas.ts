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
  isPropertyNames as Schema_isPropertyNames,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

export const ForbiddenException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ForbiddenException = typeof ForbiddenException.Type;

export const InternalServerErrorException = ForbiddenException;

export type InternalServerErrorException =
  typeof InternalServerErrorException.Type;

export const NotFoundException = ForbiddenException;

export type NotFoundException = typeof NotFoundException.Type;

export const ServiceUnavailableException = ForbiddenException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const TooManyRequestsException = ForbiddenException;

export type TooManyRequestsException = typeof TooManyRequestsException.Type;

export const UnprocessableEntityException = ForbiddenException;

export type UnprocessableEntityException =
  typeof UnprocessableEntityException.Type;

export const DeleteChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String,
  }),
);

export type DeleteChannelRequest = typeof DeleteChannelRequest.Type;

export const DeleteOriginEndpointRequest = DeleteChannelRequest;

export type DeleteOriginEndpointRequest =
  typeof DeleteOriginEndpointRequest.Type;

export const DescribeChannelRequest = DeleteChannelRequest;

export type DescribeChannelRequest = typeof DescribeChannelRequest.Type;

export const DescribeHarvestJobRequest = DeleteChannelRequest;

export type DescribeHarvestJobRequest = typeof DescribeHarvestJobRequest.Type;

export const DescribeOriginEndpointRequest = DeleteChannelRequest;

export type DescribeOriginEndpointRequest =
  typeof DescribeOriginEndpointRequest.Type;

export const ListChannelsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListChannelsRequest = typeof ListChannelsRequest.Type;

export const ListHarvestJobsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IncludeChannelId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    IncludeStatus: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListHarvestJobsRequest = typeof ListHarvestJobsRequest.Type;

export const ListOriginEndpointsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListOriginEndpointsRequest = typeof ListOriginEndpointsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RotateChannelCredentialsRequest = DeleteChannelRequest;

export type RotateChannelCredentialsRequest =
  typeof RotateChannelCredentialsRequest.Type;

export const RotateIngestEndpointCredentialsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String,
      IngestEndpointId: Schema_String,
    }),
  );

export type RotateIngestEndpointCredentialsRequest =
  typeof RotateIngestEndpointCredentialsRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Id: Schema_String,
  }),
);

export type UpdateChannelRequest = typeof UpdateChannelRequest.Type;

export const EgressAccessLogs = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logGroupName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EgressAccessLogs" }),
);

export type EgressAccessLogs = typeof EgressAccessLogs.Type;

export const IngressAccessLogs = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logGroupName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "IngressAccessLogs" }),
);

export type IngressAccessLogs = typeof IngressAccessLogs.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const S3Destination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucketName: Schema_String,
    manifestKey: Schema_String,
    roleArn: Schema_String,
  }).annotate({ identifier: "S3Destination" }),
);

export type S3Destination = typeof S3Destination.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const Authorization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cdnIdentifierSecret: Schema_String,
    secretsRoleArn: Schema_String,
  }).annotate({ identifier: "Authorization" }),
);

export type Authorization = typeof Authorization.Type;

export const Origination = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Origination" }),
);

export type Origination = typeof Origination.Type;

export const __mapOf__string = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "__mapOf__string",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type __mapOf__string = typeof __mapOf__string.Type;

export const IngestEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    password: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    username: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "IngestEndpoint" }),
);

export type IngestEndpoint = typeof IngestEndpoint.Type;

export const __AdTriggersElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "__AdTriggersElement" }),
);

export type __AdTriggersElement = typeof __AdTriggersElement.Type;

export const AdsOnDeliveryRestrictions = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AdsOnDeliveryRestrictions" }),
);

export type AdsOnDeliveryRestrictions = typeof AdsOnDeliveryRestrictions.Type;

export const ManifestLayout = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ManifestLayout" }),
);

export type ManifestLayout = typeof ManifestLayout.Type;

export const __PeriodTriggersElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "__PeriodTriggersElement" }),
);

export type __PeriodTriggersElement = typeof __PeriodTriggersElement.Type;

export const Profile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Profile" }),
);

export type Profile = typeof Profile.Type;

export const SegmentTemplateFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SegmentTemplateFormat" }),
);

export type SegmentTemplateFormat = typeof SegmentTemplateFormat.Type;

export const UtcTiming = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UtcTiming" }),
);

export type UtcTiming = typeof UtcTiming.Type;

export const AdMarkers = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AdMarkers" }),
);

export type AdMarkers = typeof AdMarkers.Type;

export const PlaylistType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PlaylistType" }),
);

export type PlaylistType = typeof PlaylistType.Type;

export const CmafEncryptionMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CmafEncryptionMethod" }),
);

export type CmafEncryptionMethod = typeof CmafEncryptionMethod.Type;

export const StreamOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StreamOrder" }),
);

export type StreamOrder = typeof StreamOrder.Type;

export const EncryptionMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionMethod" }),
);

export type EncryptionMethod = typeof EncryptionMethod.Type;

export const PresetSpeke20Audio = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PresetSpeke20Audio" }),
);

export type PresetSpeke20Audio = typeof PresetSpeke20Audio.Type;

export const PresetSpeke20Video = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PresetSpeke20Video" }),
);

export type PresetSpeke20Video = typeof PresetSpeke20Video.Type;

export const ConfigureLogsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    egressAccessLogs: Schema_optionalKey(
      optionalRestJsonMember(EgressAccessLogs),
    ),
    Id: Schema_String,
    ingressAccessLogs: Schema_optionalKey(
      optionalRestJsonMember(IngressAccessLogs),
    ),
  }),
);

export type ConfigureLogsRequest = typeof ConfigureLogsRequest.Type;

export const CreateChannelRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateChannelRequest = typeof CreateChannelRequest.Type;

export const CreateHarvestJobRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    endTime: Schema_String,
    id: Schema_String,
    originEndpointId: Schema_String,
    s3Destination: S3Destination,
    startTime: Schema_String,
  }),
);

export type CreateHarvestJobRequest = typeof CreateHarvestJobRequest.Type;

export const CreateHarvestJobResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      channelId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      endTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      originEndpointId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      s3Destination: Schema_optionalKey(optionalRestJsonMember(S3Destination)),
      startTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      status: Schema_optionalKey(optionalRestJsonMember(Status)),
    }),
);

export type CreateHarvestJobResponseContent =
  typeof CreateHarvestJobResponseContent.Type;

export const DescribeHarvestJobResponseContent =
  CreateHarvestJobResponseContent;

export type DescribeHarvestJobResponseContent =
  typeof DescribeHarvestJobResponseContent.Type;

export const HarvestJob = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    channelId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    endTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    originEndpointId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    s3Destination: Schema_optionalKey(optionalRestJsonMember(S3Destination)),
    startTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    status: Schema_optionalKey(optionalRestJsonMember(Status)),
  }).annotate({ identifier: "HarvestJob" }),
);

export type HarvestJob = typeof HarvestJob.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(__mapOf__string)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    tags: __mapOf__string,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const HlsIngest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ingestEndpoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(IngestEndpoint)),
    ),
  }).annotate({ identifier: "HlsIngest" }),
);

export type HlsIngest = typeof HlsIngest.Type;

export const HlsManifestCreateOrUpdateParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      adMarkers: Schema_optionalKey(optionalRestJsonMember(AdMarkers)),
      adTriggers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(__AdTriggersElement)),
      ),
      adsOnDeliveryRestrictions: Schema_optionalKey(
        optionalRestJsonMember(AdsOnDeliveryRestrictions),
      ),
      id: Schema_String,
      includeIframeOnlyStream: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      manifestName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      playlistType: Schema_optionalKey(optionalRestJsonMember(PlaylistType)),
      playlistWindowSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      programDateTimeIntervalSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
    }).annotate({ identifier: "HlsManifestCreateOrUpdateParameters" }),
  );

export type HlsManifestCreateOrUpdateParameters =
  typeof HlsManifestCreateOrUpdateParameters.Type;

export const HlsManifest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    adMarkers: Schema_optionalKey(optionalRestJsonMember(AdMarkers)),
    id: Schema_String,
    includeIframeOnlyStream: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    manifestName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    playlistType: Schema_optionalKey(optionalRestJsonMember(PlaylistType)),
    playlistWindowSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    programDateTimeIntervalSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    adTriggers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(__AdTriggersElement)),
    ),
    adsOnDeliveryRestrictions: Schema_optionalKey(
      optionalRestJsonMember(AdsOnDeliveryRestrictions),
    ),
  }).annotate({ identifier: "HlsManifest" }),
);

export type HlsManifest = typeof HlsManifest.Type;

export const StreamSelection = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    maxVideoBitsPerSecond: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    minVideoBitsPerSecond: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    streamOrder: Schema_optionalKey(optionalRestJsonMember(StreamOrder)),
  }).annotate({ identifier: "StreamSelection" }),
);

export type StreamSelection = typeof StreamSelection.Type;

export const EncryptionContractConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      presetSpeke20Audio: PresetSpeke20Audio,
      presetSpeke20Video: PresetSpeke20Video,
    }).annotate({ identifier: "EncryptionContractConfiguration" }),
);

export type EncryptionContractConfiguration =
  typeof EncryptionContractConfiguration.Type;

export const ListHarvestJobsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      harvestJobs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(HarvestJob)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListHarvestJobsResponseContent =
  typeof ListHarvestJobsResponseContent.Type;

export const ConfigureLogsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      createdAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      egressAccessLogs: Schema_optionalKey(
        optionalRestJsonMember(EgressAccessLogs),
      ),
      hlsIngest: Schema_optionalKey(optionalRestJsonMember(HlsIngest)),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ingressAccessLogs: Schema_optionalKey(
        optionalRestJsonMember(IngressAccessLogs),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type ConfigureLogsResponseContent =
  typeof ConfigureLogsResponseContent.Type;

export const CreateChannelResponseContent = ConfigureLogsResponseContent;

export type CreateChannelResponseContent =
  typeof CreateChannelResponseContent.Type;

export const DescribeChannelResponseContent = ConfigureLogsResponseContent;

export type DescribeChannelResponseContent =
  typeof DescribeChannelResponseContent.Type;

export const RotateChannelCredentialsResponseContent =
  ConfigureLogsResponseContent;

export type RotateChannelCredentialsResponseContent =
  typeof RotateChannelCredentialsResponseContent.Type;

export const RotateIngestEndpointCredentialsResponseContent =
  ConfigureLogsResponseContent;

export type RotateIngestEndpointCredentialsResponseContent =
  typeof RotateIngestEndpointCredentialsResponseContent.Type;

export const UpdateChannelResponseContent = ConfigureLogsResponseContent;

export type UpdateChannelResponseContent =
  typeof UpdateChannelResponseContent.Type;

export const Channel = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    egressAccessLogs: Schema_optionalKey(
      optionalRestJsonMember(EgressAccessLogs),
    ),
    hlsIngest: Schema_optionalKey(optionalRestJsonMember(HlsIngest)),
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ingressAccessLogs: Schema_optionalKey(
      optionalRestJsonMember(IngressAccessLogs),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "Channel" }),
);

export type Channel = typeof Channel.Type;

export const SpekeKeyProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    encryptionContractConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EncryptionContractConfiguration),
    ),
    resourceId: Schema_String,
    roleArn: Schema_String,
    systemIds: Schema_Array(Schema_String),
    url: Schema_String,
  }).annotate({ identifier: "SpekeKeyProvider" }),
);

export type SpekeKeyProvider = typeof SpekeKeyProvider.Type;

export const ListChannelsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      channels: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Channel)),
      ),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListChannelsResponseContent =
  typeof ListChannelsResponseContent.Type;

export const CmafEncryption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    constantInitializationVector: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    encryptionMethod: Schema_optionalKey(
      optionalRestJsonMember(CmafEncryptionMethod),
    ),
    keyRotationIntervalSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    spekeKeyProvider: SpekeKeyProvider,
  }).annotate({ identifier: "CmafEncryption" }),
);

export type CmafEncryption = typeof CmafEncryption.Type;

export const DashEncryption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    keyRotationIntervalSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    spekeKeyProvider: SpekeKeyProvider,
  }).annotate({ identifier: "DashEncryption" }),
);

export type DashEncryption = typeof DashEncryption.Type;

export const HlsEncryption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    constantInitializationVector: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    encryptionMethod: Schema_optionalKey(
      optionalRestJsonMember(EncryptionMethod),
    ),
    keyRotationIntervalSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    repeatExtXKey: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    spekeKeyProvider: SpekeKeyProvider,
  }).annotate({ identifier: "HlsEncryption" }),
);

export type HlsEncryption = typeof HlsEncryption.Type;

export const MssEncryption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spekeKeyProvider: SpekeKeyProvider,
  }).annotate({ identifier: "MssEncryption" }),
);

export type MssEncryption = typeof MssEncryption.Type;

export const CmafPackageCreateOrUpdateParameters =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      encryption: Schema_optionalKey(optionalRestJsonMember(CmafEncryption)),
      hlsManifests: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(HlsManifestCreateOrUpdateParameters),
        ),
      ),
      segmentDurationSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      segmentPrefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      streamSelection: Schema_optionalKey(
        optionalRestJsonMember(StreamSelection),
      ),
    }).annotate({ identifier: "CmafPackageCreateOrUpdateParameters" }),
  );

export type CmafPackageCreateOrUpdateParameters =
  typeof CmafPackageCreateOrUpdateParameters.Type;

export const CmafPackage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    encryption: Schema_optionalKey(optionalRestJsonMember(CmafEncryption)),
    hlsManifests: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(HlsManifest)),
    ),
    segmentDurationSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    segmentPrefix: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    streamSelection: Schema_optionalKey(
      optionalRestJsonMember(StreamSelection),
    ),
  }).annotate({ identifier: "CmafPackage" }),
);

export type CmafPackage = typeof CmafPackage.Type;

export const DashPackage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    adTriggers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(__AdTriggersElement)),
    ),
    adsOnDeliveryRestrictions: Schema_optionalKey(
      optionalRestJsonMember(AdsOnDeliveryRestrictions),
    ),
    encryption: Schema_optionalKey(optionalRestJsonMember(DashEncryption)),
    includeIframeOnlyStream: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    manifestLayout: Schema_optionalKey(optionalRestJsonMember(ManifestLayout)),
    manifestWindowSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    minBufferTimeSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    minUpdatePeriodSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    periodTriggers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(__PeriodTriggersElement)),
    ),
    profile: Schema_optionalKey(optionalRestJsonMember(Profile)),
    segmentDurationSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    segmentTemplateFormat: Schema_optionalKey(
      optionalRestJsonMember(SegmentTemplateFormat),
    ),
    streamSelection: Schema_optionalKey(
      optionalRestJsonMember(StreamSelection),
    ),
    suggestedPresentationDelaySeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    utcTiming: Schema_optionalKey(optionalRestJsonMember(UtcTiming)),
    utcTimingUri: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DashPackage" }),
);

export type DashPackage = typeof DashPackage.Type;

export const HlsPackage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    adMarkers: Schema_optionalKey(optionalRestJsonMember(AdMarkers)),
    adTriggers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(__AdTriggersElement)),
    ),
    adsOnDeliveryRestrictions: Schema_optionalKey(
      optionalRestJsonMember(AdsOnDeliveryRestrictions),
    ),
    encryption: Schema_optionalKey(optionalRestJsonMember(HlsEncryption)),
    includeDvbSubtitles: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    includeIframeOnlyStream: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    playlistType: Schema_optionalKey(optionalRestJsonMember(PlaylistType)),
    playlistWindowSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    programDateTimeIntervalSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    segmentDurationSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    streamSelection: Schema_optionalKey(
      optionalRestJsonMember(StreamSelection),
    ),
    useAudioRenditionGroup: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "HlsPackage" }),
);

export type HlsPackage = typeof HlsPackage.Type;

export const MssPackage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    encryption: Schema_optionalKey(optionalRestJsonMember(MssEncryption)),
    manifestWindowSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    segmentDurationSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    streamSelection: Schema_optionalKey(
      optionalRestJsonMember(StreamSelection),
    ),
  }).annotate({ identifier: "MssPackage" }),
);

export type MssPackage = typeof MssPackage.Type;

export const CreateOriginEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      authorization: Schema_optionalKey(optionalRestJsonMember(Authorization)),
      channelId: Schema_String,
      cmafPackage: Schema_optionalKey(
        optionalRestJsonMember(CmafPackageCreateOrUpdateParameters),
      ),
      dashPackage: Schema_optionalKey(optionalRestJsonMember(DashPackage)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      hlsPackage: Schema_optionalKey(optionalRestJsonMember(HlsPackage)),
      id: Schema_String,
      manifestName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      mssPackage: Schema_optionalKey(optionalRestJsonMember(MssPackage)),
      origination: Schema_optionalKey(optionalRestJsonMember(Origination)),
      startoverWindowSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
      timeDelaySeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      whitelist: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
);

export type CreateOriginEndpointRequest =
  typeof CreateOriginEndpointRequest.Type;

export const CreateOriginEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      authorization: Schema_optionalKey(optionalRestJsonMember(Authorization)),
      channelId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      cmafPackage: Schema_optionalKey(optionalRestJsonMember(CmafPackage)),
      createdAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      dashPackage: Schema_optionalKey(optionalRestJsonMember(DashPackage)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      hlsPackage: Schema_optionalKey(optionalRestJsonMember(HlsPackage)),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      manifestName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      mssPackage: Schema_optionalKey(optionalRestJsonMember(MssPackage)),
      origination: Schema_optionalKey(optionalRestJsonMember(Origination)),
      startoverWindowSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
      timeDelaySeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      whitelist: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
  );

export type CreateOriginEndpointResponseContent =
  typeof CreateOriginEndpointResponseContent.Type;

export const DescribeOriginEndpointResponseContent =
  CreateOriginEndpointResponseContent;

export type DescribeOriginEndpointResponseContent =
  typeof DescribeOriginEndpointResponseContent.Type;

export const UpdateOriginEndpointRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      authorization: Schema_optionalKey(optionalRestJsonMember(Authorization)),
      cmafPackage: Schema_optionalKey(
        optionalRestJsonMember(CmafPackageCreateOrUpdateParameters),
      ),
      dashPackage: Schema_optionalKey(optionalRestJsonMember(DashPackage)),
      description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      hlsPackage: Schema_optionalKey(optionalRestJsonMember(HlsPackage)),
      Id: Schema_String,
      manifestName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      mssPackage: Schema_optionalKey(optionalRestJsonMember(MssPackage)),
      origination: Schema_optionalKey(optionalRestJsonMember(Origination)),
      startoverWindowSeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      timeDelaySeconds: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      whitelist: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Schema_String)),
      ),
    }),
);

export type UpdateOriginEndpointRequest =
  typeof UpdateOriginEndpointRequest.Type;

export const UpdateOriginEndpointResponseContent =
  CreateOriginEndpointResponseContent;

export type UpdateOriginEndpointResponseContent =
  typeof UpdateOriginEndpointResponseContent.Type;

export const OriginEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    authorization: Schema_optionalKey(optionalRestJsonMember(Authorization)),
    channelId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    cmafPackage: Schema_optionalKey(optionalRestJsonMember(CmafPackage)),
    createdAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    dashPackage: Schema_optionalKey(optionalRestJsonMember(DashPackage)),
    description: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    hlsPackage: Schema_optionalKey(optionalRestJsonMember(HlsPackage)),
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    manifestName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    mssPackage: Schema_optionalKey(optionalRestJsonMember(MssPackage)),
    origination: Schema_optionalKey(optionalRestJsonMember(Origination)),
    startoverWindowSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    timeDelaySeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    whitelist: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "OriginEndpoint" }),
);

export type OriginEndpoint = typeof OriginEndpoint.Type;

export const ListOriginEndpointsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      originEndpoints: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(OriginEndpoint)),
      ),
    }),
  );

export type ListOriginEndpointsResponseContent =
  typeof ListOriginEndpointsResponseContent.Type;
