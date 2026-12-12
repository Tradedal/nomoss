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

export const DeleteAssetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_String,
  }),
);

export type DeleteAssetRequest = typeof DeleteAssetRequest.Type;

export const DeletePackagingConfigurationRequest = DeleteAssetRequest;

export type DeletePackagingConfigurationRequest =
  typeof DeletePackagingConfigurationRequest.Type;

export const DeletePackagingGroupRequest = DeleteAssetRequest;

export type DeletePackagingGroupRequest =
  typeof DeletePackagingGroupRequest.Type;

export const DescribeAssetRequest = DeleteAssetRequest;

export type DescribeAssetRequest = typeof DescribeAssetRequest.Type;

export const DescribePackagingConfigurationRequest = DeleteAssetRequest;

export type DescribePackagingConfigurationRequest =
  typeof DescribePackagingConfigurationRequest.Type;

export const DescribePackagingGroupRequest = DeleteAssetRequest;

export type DescribePackagingGroupRequest =
  typeof DescribePackagingGroupRequest.Type;

export const ListAssetsRequest = /* @__PURE__ */ initializeSchema(() =>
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
    PackagingGroupId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAssetsRequest = typeof ListAssetsRequest.Type;

export const ListPackagingConfigurationsRequest = ListAssetsRequest;

export type ListPackagingConfigurationsRequest =
  typeof ListPackagingConfigurationsRequest.Type;

export const ListPackagingGroupsRequest = /* @__PURE__ */ initializeSchema(() =>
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

export type ListPackagingGroupsRequest = typeof ListPackagingGroupsRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String,
    TagKeys: Schema_Array(Schema_String),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const EgressAccessLogs = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logGroupName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EgressAccessLogs" }),
);

export type EgressAccessLogs = typeof EgressAccessLogs.Type;

export const Authorization = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    cdnIdentifierSecret: Schema_String,
    secretsRoleArn: Schema_String,
  }).annotate({ identifier: "Authorization" }),
);

export type Authorization = typeof Authorization.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Tags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Tags = typeof Tags.Type;

export const EgressEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    packagingConfigurationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    url: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "EgressEndpoint" }),
);

export type EgressEndpoint = typeof EgressEndpoint.Type;

export const __mapOf__string = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_String).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "__mapOf__string",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type __mapOf__string = typeof __mapOf__string.Type;

export const __PeriodTriggersElement = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "__PeriodTriggersElement" }),
);

export type __PeriodTriggersElement = typeof __PeriodTriggersElement.Type;

export const SegmentTemplateFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SegmentTemplateFormat" }),
);

export type SegmentTemplateFormat = typeof SegmentTemplateFormat.Type;

export const AdMarkers = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AdMarkers" }),
);

export type AdMarkers = typeof AdMarkers.Type;

export const ManifestLayout = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ManifestLayout" }),
);

export type ManifestLayout = typeof ManifestLayout.Type;

export const Profile = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Profile" }),
);

export type Profile = typeof Profile.Type;

export const ScteMarkersSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ScteMarkersSource" }),
);

export type ScteMarkersSource = typeof ScteMarkersSource.Type;

export const EncryptionMethod = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionMethod" }),
);

export type EncryptionMethod = typeof EncryptionMethod.Type;

export const StreamOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StreamOrder" }),
);

export type StreamOrder = typeof StreamOrder.Type;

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
  }),
);

export type ConfigureLogsRequest = typeof ConfigureLogsRequest.Type;

export const UpdatePackagingGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      authorization: Schema_optionalKey(optionalRestJsonMember(Authorization)),
      Id: Schema_String,
    }),
);

export type UpdatePackagingGroupRequest =
  typeof UpdatePackagingGroupRequest.Type;

export const ConfigureLogsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      authorization: Schema_optionalKey(optionalRestJsonMember(Authorization)),
      createdAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      domainName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      egressAccessLogs: Schema_optionalKey(
        optionalRestJsonMember(EgressAccessLogs),
      ),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type ConfigureLogsResponseContent =
  typeof ConfigureLogsResponseContent.Type;

export const CreateAssetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String,
    packagingGroupId: Schema_String,
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sourceArn: Schema_String,
    sourceRoleArn: Schema_String,
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateAssetRequest = typeof CreateAssetRequest.Type;

export const CreatePackagingGroupRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      authorization: Schema_optionalKey(optionalRestJsonMember(Authorization)),
      egressAccessLogs: Schema_optionalKey(
        optionalRestJsonMember(EgressAccessLogs),
      ),
      id: Schema_String,
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
);

export type CreatePackagingGroupRequest =
  typeof CreatePackagingGroupRequest.Type;

export const CreatePackagingGroupResponseContent = ConfigureLogsResponseContent;

export type CreatePackagingGroupResponseContent =
  typeof CreatePackagingGroupResponseContent.Type;

export const DescribePackagingGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      approximateAssetCount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
      ),
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      authorization: Schema_optionalKey(optionalRestJsonMember(Authorization)),
      createdAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      domainName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      egressAccessLogs: Schema_optionalKey(
        optionalRestJsonMember(EgressAccessLogs),
      ),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type DescribePackagingGroupResponseContent =
  typeof DescribePackagingGroupResponseContent.Type;

export const UpdatePackagingGroupResponseContent =
  DescribePackagingGroupResponseContent;

export type UpdatePackagingGroupResponseContent =
  typeof UpdatePackagingGroupResponseContent.Type;

export const AssetShallow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    packagingGroupId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sourceRoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "AssetShallow" }),
);

export type AssetShallow = typeof AssetShallow.Type;

export const PackagingGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    approximateAssetCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    authorization: Schema_optionalKey(optionalRestJsonMember(Authorization)),
    createdAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    domainName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    egressAccessLogs: Schema_optionalKey(
      optionalRestJsonMember(EgressAccessLogs),
    ),
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "PackagingGroup" }),
);

export type PackagingGroup = typeof PackagingGroup.Type;

export const CreateAssetResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    createdAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    egressEndpoints: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(EgressEndpoint)),
    ),
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    packagingGroupId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sourceArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    sourceRoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }),
);

export type CreateAssetResponseContent = typeof CreateAssetResponseContent.Type;

export const DescribeAssetResponseContent = CreateAssetResponseContent;

export type DescribeAssetResponseContent =
  typeof DescribeAssetResponseContent.Type;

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

export const ListAssetsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    assets: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AssetShallow)),
    ),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListAssetsResponseContent = typeof ListAssetsResponseContent.Type;

export const ListPackagingGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      packagingGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PackagingGroup)),
      ),
    }),
  );

export type ListPackagingGroupsResponseContent =
  typeof ListPackagingGroupsResponseContent.Type;

export const HlsManifest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    adMarkers: Schema_optionalKey(optionalRestJsonMember(AdMarkers)),
    includeIframeOnlyStream: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    manifestName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    programDateTimeIntervalSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    repeatExtXKey: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    streamSelection: Schema_optionalKey(
      optionalRestJsonMember(StreamSelection),
    ),
  }).annotate({ identifier: "HlsManifest" }),
);

export type HlsManifest = typeof HlsManifest.Type;

export const DashManifest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    manifestLayout: Schema_optionalKey(optionalRestJsonMember(ManifestLayout)),
    manifestName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    minBufferTimeSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    profile: Schema_optionalKey(optionalRestJsonMember(Profile)),
    scteMarkersSource: Schema_optionalKey(
      optionalRestJsonMember(ScteMarkersSource),
    ),
    streamSelection: Schema_optionalKey(
      optionalRestJsonMember(StreamSelection),
    ),
  }).annotate({ identifier: "DashManifest" }),
);

export type DashManifest = typeof DashManifest.Type;

export const MssManifest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    manifestName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    streamSelection: Schema_optionalKey(
      optionalRestJsonMember(StreamSelection),
    ),
  }).annotate({ identifier: "MssManifest" }),
);

export type MssManifest = typeof MssManifest.Type;

export const SpekeKeyProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    encryptionContractConfiguration: Schema_optionalKey(
      optionalRestJsonMember(EncryptionContractConfiguration),
    ),
    roleArn: Schema_String,
    systemIds: Schema_Array(Schema_String),
    url: Schema_String,
  }).annotate({ identifier: "SpekeKeyProvider" }),
);

export type SpekeKeyProvider = typeof SpekeKeyProvider.Type;

export const CmafEncryption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    constantInitializationVector: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    spekeKeyProvider: SpekeKeyProvider,
  }).annotate({ identifier: "CmafEncryption" }),
);

export type CmafEncryption = typeof CmafEncryption.Type;

export const DashEncryption = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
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

export const CmafPackage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    encryption: Schema_optionalKey(optionalRestJsonMember(CmafEncryption)),
    hlsManifests: Schema_Array(HlsManifest),
    includeEncoderConfigurationInSegments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    segmentDurationSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "CmafPackage" }),
);

export type CmafPackage = typeof CmafPackage.Type;

export const DashPackage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dashManifests: Schema_Array(DashManifest),
    encryption: Schema_optionalKey(optionalRestJsonMember(DashEncryption)),
    includeEncoderConfigurationInSegments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    includeIframeOnlyStream: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    periodTriggers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(__PeriodTriggersElement)),
    ),
    segmentDurationSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    segmentTemplateFormat: Schema_optionalKey(
      optionalRestJsonMember(SegmentTemplateFormat),
    ),
  }).annotate({ identifier: "DashPackage" }),
);

export type DashPackage = typeof DashPackage.Type;

export const HlsPackage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    encryption: Schema_optionalKey(optionalRestJsonMember(HlsEncryption)),
    hlsManifests: Schema_Array(HlsManifest),
    includeDvbSubtitles: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    segmentDurationSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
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
    mssManifests: Schema_Array(MssManifest),
    segmentDurationSeconds: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
  }).annotate({ identifier: "MssPackage" }),
);

export type MssPackage = typeof MssPackage.Type;

export const CreatePackagingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      cmafPackage: Schema_optionalKey(optionalRestJsonMember(CmafPackage)),
      dashPackage: Schema_optionalKey(optionalRestJsonMember(DashPackage)),
      hlsPackage: Schema_optionalKey(optionalRestJsonMember(HlsPackage)),
      id: Schema_String,
      mssPackage: Schema_optionalKey(optionalRestJsonMember(MssPackage)),
      packagingGroupId: Schema_String,
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreatePackagingConfigurationRequest =
  typeof CreatePackagingConfigurationRequest.Type;

export const CreatePackagingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      cmafPackage: Schema_optionalKey(optionalRestJsonMember(CmafPackage)),
      createdAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      dashPackage: Schema_optionalKey(optionalRestJsonMember(DashPackage)),
      hlsPackage: Schema_optionalKey(optionalRestJsonMember(HlsPackage)),
      id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      mssPackage: Schema_optionalKey(optionalRestJsonMember(MssPackage)),
      packagingGroupId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type CreatePackagingConfigurationResponseContent =
  typeof CreatePackagingConfigurationResponseContent.Type;

export const DescribePackagingConfigurationResponseContent =
  CreatePackagingConfigurationResponseContent;

export type DescribePackagingConfigurationResponseContent =
  typeof DescribePackagingConfigurationResponseContent.Type;

export const PackagingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    cmafPackage: Schema_optionalKey(optionalRestJsonMember(CmafPackage)),
    createdAt: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    dashPackage: Schema_optionalKey(optionalRestJsonMember(DashPackage)),
    hlsPackage: Schema_optionalKey(optionalRestJsonMember(HlsPackage)),
    id: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    mssPackage: Schema_optionalKey(optionalRestJsonMember(MssPackage)),
    packagingGroupId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
  }).annotate({ identifier: "PackagingConfiguration" }),
);

export type PackagingConfiguration = typeof PackagingConfiguration.Type;

export const ListPackagingConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      packagingConfigurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PackagingConfiguration)),
      ),
    }),
  );

export type ListPackagingConfigurationsResponseContent =
  typeof ListPackagingConfigurationsResponseContent.Type;
