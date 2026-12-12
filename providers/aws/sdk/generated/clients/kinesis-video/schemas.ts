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
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z\\d-]+:kinesisvideo:[a-z0-9-]+:[0-9]+:[a-z]+\\/[a-zA-Z0-9_.-]+\\/[0-9]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[\\w\\-\\.\\+]+\\/[\\w\\-\\.\\+]+(,[\\w\\-\\.\\+]+\\/[\\w\\-\\.\\+]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9+/=]*$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z\\d-]+:iot:[a-z0-9-]+:[0-9]+:thing\\/[a-zA-Z0-9_.-]+$",
      "u",
    ),
  ),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z_0-9]+:(\\/\\/)?([^/]+)\\/?([^*]*)$", "u"),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z]+(-[a-z]+)?-[a-z]+-[0-9]$", "u"),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z_0-9]+$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[a-z\\d-]+:secretsmanager:[a-z0-9-]+:[0-9]+:secret:[a-zA-Z0-9_.-]+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^\\n]{11,100}$", "u")),
);

export const CreateSignalingChannelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelARN: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateSignalingChannelResponseContent =
  typeof CreateSignalingChannelResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const AccountChannelLimitExceededException = AccessDeniedException;

export type AccountChannelLimitExceededException =
  typeof AccountChannelLimitExceededException.Type;

export const ClientLimitExceededException = AccessDeniedException;

export type ClientLimitExceededException =
  typeof ClientLimitExceededException.Type;

export const InvalidArgumentException = AccessDeniedException;

export type InvalidArgumentException = typeof InvalidArgumentException.Type;

export const ResourceInUseException = AccessDeniedException;

export type ResourceInUseException = typeof ResourceInUseException.Type;

export const TagsPerResourceExceededLimitException = AccessDeniedException;

export type TagsPerResourceExceededLimitException =
  typeof TagsPerResourceExceededLimitException.Type;

export const CreateStreamResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StreamARN: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type CreateStreamResponseContent =
  typeof CreateStreamResponseContent.Type;

export const AccountStreamLimitExceededException = AccessDeniedException;

export type AccountStreamLimitExceededException =
  typeof AccountStreamLimitExceededException.Type;

export const DeviceStreamLimitExceededException = AccessDeniedException;

export type DeviceStreamLimitExceededException =
  typeof DeviceStreamLimitExceededException.Type;

export const InvalidDeviceException = AccessDeniedException;

export type InvalidDeviceException = typeof InvalidDeviceException.Type;

export const DeleteEdgeConfigurationInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StreamName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      StreamARN: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
    }),
);

export type DeleteEdgeConfigurationInput =
  typeof DeleteEdgeConfigurationInput.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const StreamEdgeConfigurationNotFoundException = AccessDeniedException;

export type StreamEdgeConfigurationNotFoundException =
  typeof StreamEdgeConfigurationNotFoundException.Type;

export const DeleteSignalingChannelInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChannelARN: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_2,
      ),
      CurrentVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
    }),
);

export type DeleteSignalingChannelInput =
  typeof DeleteSignalingChannelInput.Type;

export const VersionMismatchException = AccessDeniedException;

export type VersionMismatchException = typeof VersionMismatchException.Type;

export const DeleteStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StreamARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_2,
    ),
    CurrentVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
  }),
);

export type DeleteStreamInput = typeof DeleteStreamInput.Type;

export const NotAuthorizedException = AccessDeniedException;

export type NotAuthorizedException = typeof NotAuthorizedException.Type;

export const DescribeEdgeConfigurationInput = DeleteEdgeConfigurationInput;

export type DescribeEdgeConfigurationInput =
  typeof DescribeEdgeConfigurationInput.Type;

export const DescribeImageGenerationConfigurationInput =
  DeleteEdgeConfigurationInput;

export type DescribeImageGenerationConfigurationInput =
  typeof DescribeImageGenerationConfigurationInput.Type;

export const DescribeMappedResourceConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StreamName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      StreamARN: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(1).annotate({
              expected: "a value less than or equal to 1",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type DescribeMappedResourceConfigurationInput =
  typeof DescribeMappedResourceConfigurationInput.Type;

export const DescribeMediaStorageConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      ChannelARN: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type DescribeMediaStorageConfigurationInput =
  typeof DescribeMediaStorageConfigurationInput.Type;

export const DescribeNotificationConfigurationInput =
  DeleteEdgeConfigurationInput;

export type DescribeNotificationConfigurationInput =
  typeof DescribeNotificationConfigurationInput.Type;

export const DescribeSignalingChannelInput =
  DescribeMediaStorageConfigurationInput;

export type DescribeSignalingChannelInput =
  typeof DescribeSignalingChannelInput.Type;

export const DescribeStreamInput = DeleteEdgeConfigurationInput;

export type DescribeStreamInput = typeof DescribeStreamInput.Type;

export const DescribeStreamStorageConfigurationInput =
  DeleteEdgeConfigurationInput;

export type DescribeStreamStorageConfigurationInput =
  typeof DescribeStreamStorageConfigurationInput.Type;

export const GetDataEndpointResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DataEndpoint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type GetDataEndpointResponseContent =
  typeof GetDataEndpointResponseContent.Type;

export const ListEdgeAgentConfigurationsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HubDeviceArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_7,
      ),
      MaxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(10).annotate({
              expected: "a value less than or equal to 10",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type ListEdgeAgentConfigurationsInput =
  typeof ListEdgeAgentConfigurationsInput.Type;

export const ListTagsForResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
    ResourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_2,
    ),
  }),
);

export type ListTagsForResourceInput = typeof ListTagsForResourceInput.Type;

export const ListTagsForStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
    StreamARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    StreamName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type ListTagsForStreamInput = typeof ListTagsForStreamInput.Type;

export const InvalidResourceFormatException = AccessDeniedException;

export type InvalidResourceFormatException =
  typeof InvalidResourceFormatException.Type;

export const NoDataRetentionException = AccessDeniedException;

export type NoDataRetentionException = typeof NoDataRetentionException.Type;

export const UntagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_2,
    ),
    TagKeyList: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_8,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceInput = typeof UntagResourceInput.Type;

export const UntagStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StreamARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    StreamName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    TagKeyList: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_8,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagStreamInput = typeof UntagStreamInput.Type;

export const UpdateStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StreamName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    StreamARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    CurrentVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    DeviceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    MediaType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
  }),
);

export type UpdateStreamInput = typeof UpdateStreamInput.Type;

export const ChannelType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelType" }),
);

export type ChannelType = typeof ChannelType.Type;

export const SingleMasterConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageTtlSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(5).annotate({
            expected: "a value greater than or equal to 5",
          }),
          Schema_isLessThanOrEqualTo(120).annotate({
            expected: "a value less than or equal to 120",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "SingleMasterConfiguration" }),
);

export type SingleMasterConfiguration = typeof SingleMasterConfiguration.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_8,
    ),
    Value: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const ResourceTags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_9,
    ),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_8,
      ),
    ).annotate({
      identifier: "ResourceTags",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ResourceTags = typeof ResourceTags.Type;

export const SyncStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SyncStatus" }),
);

export type SyncStatus = typeof SyncStatus.Type;

export const MappedResourceConfigurationListItem =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Type: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      ARN: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "MappedResourceConfigurationListItem" }),
  );

export type MappedResourceConfigurationListItem =
  typeof MappedResourceConfigurationListItem.Type;

export const APIName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "APIName" }),
);

export type APIName = typeof APIName.Type;

export const UpdateDataRetentionOperation = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "UpdateDataRetentionOperation" }),
);

export type UpdateDataRetentionOperation =
  typeof UpdateDataRetentionOperation.Type;

export const DefaultStorageTier = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DefaultStorageTier" }),
);

export type DefaultStorageTier = typeof DefaultStorageTier.Type;

export const ConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfigurationStatus" }),
);

export type ConfigurationStatus = typeof ConfigurationStatus.Type;

export const ImageSelectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ImageSelectorType" }),
);

export type ImageSelectorType = typeof ImageSelectorType.Type;

export const ImageGenerationDestinationConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Uri: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_10,
      ),
      DestinationRegion: Schema_String.check(
        Schema_isMinCodePoints(9),
        Schema_isMaxCodePoints(14),
        schemaPattern_11,
      ),
    }).annotate({ identifier: "ImageGenerationDestinationConfig" }),
  );

export type ImageGenerationDestinationConfig =
  typeof ImageGenerationDestinationConfig.Type;

export const Format = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Format" }),
);

export type Format = typeof Format.Type;

export const FormatConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_12,
    ),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(1).annotate({
      expected: "a value with at most 1 entry",
    }),
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "FormatConfig",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type FormatConfig = typeof FormatConfig.Type;

export const MediaStorageConfigurationStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_String.annotate({ identifier: "MediaStorageConfigurationStatus" }),
);

export type MediaStorageConfigurationStatus =
  typeof MediaStorageConfigurationStatus.Type;

export const NotificationDestinationConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Uri: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_10,
      ),
    }).annotate({ identifier: "NotificationDestinationConfig" }),
);

export type NotificationDestinationConfig =
  typeof NotificationDestinationConfig.Type;

export const Status = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Status" }),
);

export type Status = typeof Status.Type;

export const ChannelProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelProtocol" }),
);

export type ChannelProtocol = typeof ChannelProtocol.Type;

export const ChannelRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelRole" }),
);

export type ChannelRole = typeof ChannelRole.Type;

export const ComparisonOperator = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ComparisonOperator" }),
);

export type ComparisonOperator = typeof ComparisonOperator.Type;

export const ScheduleConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ScheduleExpression: Schema_String.check(
      Schema_isMinCodePoints(11),
      Schema_isMaxCodePoints(100),
      schemaPattern_14,
    ),
    DurationInSeconds: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(60).annotate({
        expected: "a value greater than or equal to 60",
      }),
      Schema_isLessThanOrEqualTo(3600).annotate({
        expected: "a value less than or equal to 3600",
      }),
    ),
  }).annotate({ identifier: "ScheduleConfig" }),
);

export type ScheduleConfig = typeof ScheduleConfig.Type;

export const RecorderStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RecorderStatus" }),
);

export type RecorderStatus = typeof RecorderStatus.Type;

export const UploaderStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "UploaderStatus" }),
);

export type UploaderStatus = typeof UploaderStatus.Type;

export const MediaUriType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MediaUriType" }),
);

export type MediaUriType = typeof MediaUriType.Type;

export const StrategyOnFullSize = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "StrategyOnFullSize" }),
);

export type StrategyOnFullSize = typeof StrategyOnFullSize.Type;

export const UpdateSignalingChannelInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChannelARN: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_2,
      ),
      CurrentVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      SingleMasterConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SingleMasterConfiguration),
      ),
    }),
);

export type UpdateSignalingChannelInput =
  typeof UpdateSignalingChannelInput.Type;

export const CreateSignalingChannelInput = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChannelName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      ChannelType: Schema_optionalKey(optionalRestJsonMember(ChannelType)),
      SingleMasterConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SingleMasterConfiguration),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(50),
          ),
        ),
      ),
    }),
);

export type CreateSignalingChannelInput =
  typeof CreateSignalingChannelInput.Type;

export const TagResourceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_2,
    ),
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type TagResourceInput = typeof TagResourceInput.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_6,
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(ResourceTags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const ListTagsForStreamResponseContent =
  ListTagsForResourceResponseContent;

export type ListTagsForStreamResponseContent =
  typeof ListTagsForStreamResponseContent.Type;

export const TagStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StreamARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    StreamName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    Tags: ResourceTags,
  }),
);

export type TagStreamInput = typeof TagStreamInput.Type;

export const DescribeMappedResourceConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MappedResourceConfigurationList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(MappedResourceConfigurationListItem).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(1),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type DescribeMappedResourceConfigurationResponseContent =
  typeof DescribeMappedResourceConfigurationResponseContent.Type;

export const GetDataEndpointInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StreamName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    StreamARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    APIName: APIName,
  }),
);

export type GetDataEndpointInput = typeof GetDataEndpointInput.Type;

export const UpdateDataRetentionInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StreamName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    StreamARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    CurrentVersion: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    Operation: UpdateDataRetentionOperation,
    DataRetentionChangeInHours: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }),
);

export type UpdateDataRetentionInput = typeof UpdateDataRetentionInput.Type;

export const StreamStorageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DefaultStorageTier: DefaultStorageTier,
  }).annotate({ identifier: "StreamStorageConfiguration" }),
);

export type StreamStorageConfiguration = typeof StreamStorageConfiguration.Type;

export const ImageGenerationConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: ConfigurationStatus,
      ImageSelectorType: ImageSelectorType,
      DestinationConfig: ImageGenerationDestinationConfig,
      SamplingInterval: Schema_Number.check(Schema_isFinite()),
      Format: Format,
      FormatConfig: Schema_optionalKey(optionalRestJsonMember(FormatConfig)),
      WidthPixels: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(3840).annotate({
              expected: "a value less than or equal to 3840",
            }),
          ),
        ),
      ),
      HeightPixels: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(2160).annotate({
              expected: "a value less than or equal to 2160",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "ImageGenerationConfiguration" }),
);

export type ImageGenerationConfiguration =
  typeof ImageGenerationConfiguration.Type;

export const MediaStorageConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StreamARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    Status: MediaStorageConfigurationStatus,
  }).annotate({ identifier: "MediaStorageConfiguration" }),
);

export type MediaStorageConfiguration = typeof MediaStorageConfiguration.Type;

export const NotificationConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: ConfigurationStatus,
    DestinationConfig: NotificationDestinationConfig,
  }).annotate({ identifier: "NotificationConfiguration" }),
);

export type NotificationConfiguration = typeof NotificationConfiguration.Type;

export const ChannelInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    ChannelARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    ChannelType: Schema_optionalKey(optionalRestJsonMember(ChannelType)),
    ChannelStatus: Schema_optionalKey(optionalRestJsonMember(Status)),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    SingleMasterConfiguration: Schema_optionalKey(
      optionalRestJsonMember(SingleMasterConfiguration),
    ),
    Version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
  }).annotate({ identifier: "ChannelInfo" }),
);

export type ChannelInfo = typeof ChannelInfo.Type;

export const StreamInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    StreamName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
    StreamARN: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_2,
        ),
      ),
    ),
    MediaType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    KmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    Version: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(Status)),
    CreationTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    DataRetentionInHours: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "StreamInfo" }),
);

export type StreamInfo = typeof StreamInfo.Type;

export const ResourceEndpointListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Protocol: Schema_optionalKey(optionalRestJsonMember(ChannelProtocol)),
    ResourceEndpoint: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ResourceEndpointListItem" }),
);

export type ResourceEndpointListItem = typeof ResourceEndpointListItem.Type;

export const SingleMasterChannelEndpointConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Protocols: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ChannelProtocol).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(5),
          ),
        ),
      ),
      Role: Schema_optionalKey(optionalRestJsonMember(ChannelRole)),
    }).annotate({ identifier: "SingleMasterChannelEndpointConfiguration" }),
  );

export type SingleMasterChannelEndpointConfiguration =
  typeof SingleMasterChannelEndpointConfiguration.Type;

export const ChannelNameCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ComparisonOperator: Schema_optionalKey(
      optionalRestJsonMember(ComparisonOperator),
    ),
    ComparisonValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "ChannelNameCondition" }),
);

export type ChannelNameCondition = typeof ChannelNameCondition.Type;

export const StreamNameCondition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ComparisonOperator: Schema_optionalKey(
      optionalRestJsonMember(ComparisonOperator),
    ),
    ComparisonValue: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "StreamNameCondition" }),
);

export type StreamNameCondition = typeof StreamNameCondition.Type;

export const UploaderConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ScheduleConfig: ScheduleConfig,
  }).annotate({ identifier: "UploaderConfig" }),
);

export type UploaderConfig = typeof UploaderConfig.Type;

export const LastRecorderStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobStatusDetails: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastCollectedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    RecorderStatus: Schema_optionalKey(optionalRestJsonMember(RecorderStatus)),
  }).annotate({ identifier: "LastRecorderStatus" }),
);

export type LastRecorderStatus = typeof LastRecorderStatus.Type;

export const LastUploaderStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    JobStatusDetails: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    LastCollectedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UploaderStatus: Schema_optionalKey(optionalRestJsonMember(UploaderStatus)),
  }).annotate({ identifier: "LastUploaderStatus" }),
);

export type LastUploaderStatus = typeof LastUploaderStatus.Type;

export const MediaSourceConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MediaUriSecretArn: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_13,
    ),
    MediaUriType: MediaUriType,
  }).annotate({ identifier: "MediaSourceConfig" }),
);

export type MediaSourceConfig = typeof MediaSourceConfig.Type;

export const LocalSizeConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxLocalMediaSizeInMB: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(64).annotate({
            expected: "a value greater than or equal to 64",
          }),
          Schema_isLessThanOrEqualTo(2000000).annotate({
            expected: "a value less than or equal to 2000000",
          }),
        ),
      ),
    ),
    StrategyOnFullSize: Schema_optionalKey(
      optionalRestJsonMember(StrategyOnFullSize),
    ),
  }).annotate({ identifier: "LocalSizeConfig" }),
);

export type LocalSizeConfig = typeof LocalSizeConfig.Type;

export const CreateStreamInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeviceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ),
    ),
    StreamName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    MediaType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    KmsKeyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_4,
        ),
      ),
    ),
    DataRetentionInHours: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(ResourceTags)),
    StreamStorageConfiguration: Schema_optionalKey(
      optionalRestJsonMember(StreamStorageConfiguration),
    ),
  }),
);

export type CreateStreamInput = typeof CreateStreamInput.Type;

export const DescribeStreamStorageConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StreamName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      StreamARN: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      StreamStorageConfiguration: Schema_optionalKey(
        optionalRestJsonMember(StreamStorageConfiguration),
      ),
    }),
  );

export type DescribeStreamStorageConfigurationResponseContent =
  typeof DescribeStreamStorageConfigurationResponseContent.Type;

export const UpdateStreamStorageConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StreamName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      StreamARN: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      CurrentVersion: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      StreamStorageConfiguration: StreamStorageConfiguration,
    }),
  );

export type UpdateStreamStorageConfigurationInput =
  typeof UpdateStreamStorageConfigurationInput.Type;

export const DescribeImageGenerationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ImageGenerationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ImageGenerationConfiguration),
      ),
    }),
  );

export type DescribeImageGenerationConfigurationResponseContent =
  typeof DescribeImageGenerationConfigurationResponseContent.Type;

export const UpdateImageGenerationConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StreamName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      StreamARN: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      ImageGenerationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ImageGenerationConfiguration),
      ),
    }),
  );

export type UpdateImageGenerationConfigurationInput =
  typeof UpdateImageGenerationConfigurationInput.Type;

export const DescribeMediaStorageConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MediaStorageConfiguration: Schema_optionalKey(
        optionalRestJsonMember(MediaStorageConfiguration),
      ),
    }),
  );

export type DescribeMediaStorageConfigurationResponseContent =
  typeof DescribeMediaStorageConfigurationResponseContent.Type;

export const UpdateMediaStorageConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelARN: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_2,
      ),
      MediaStorageConfiguration: MediaStorageConfiguration,
    }),
  );

export type UpdateMediaStorageConfigurationInput =
  typeof UpdateMediaStorageConfigurationInput.Type;

export const DescribeNotificationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NotificationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(NotificationConfiguration),
      ),
    }),
  );

export type DescribeNotificationConfigurationResponseContent =
  typeof DescribeNotificationConfigurationResponseContent.Type;

export const UpdateNotificationConfigurationInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StreamName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      StreamARN: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      NotificationConfiguration: Schema_optionalKey(
        optionalRestJsonMember(NotificationConfiguration),
      ),
    }),
  );

export type UpdateNotificationConfigurationInput =
  typeof UpdateNotificationConfigurationInput.Type;

export const DescribeSignalingChannelResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelInfo: Schema_optionalKey(optionalRestJsonMember(ChannelInfo)),
    }),
  );

export type DescribeSignalingChannelResponseContent =
  typeof DescribeSignalingChannelResponseContent.Type;

export const ListSignalingChannelsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelInfoList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ChannelInfo)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type ListSignalingChannelsResponseContent =
  typeof ListSignalingChannelsResponseContent.Type;

export const DescribeStreamResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      StreamInfo: Schema_optionalKey(optionalRestJsonMember(StreamInfo)),
    }),
);

export type DescribeStreamResponseContent =
  typeof DescribeStreamResponseContent.Type;

export const ListStreamsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    StreamInfoList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(StreamInfo)),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
  }),
);

export type ListStreamsResponseContent = typeof ListStreamsResponseContent.Type;

export const GetSignalingChannelEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceEndpointList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ResourceEndpointListItem)),
      ),
    }),
  );

export type GetSignalingChannelEndpointResponseContent =
  typeof GetSignalingChannelEndpointResponseContent.Type;

export const GetSignalingChannelEndpointInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelARN: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_2,
      ),
      SingleMasterChannelEndpointConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SingleMasterChannelEndpointConfiguration),
      ),
    }),
  );

export type GetSignalingChannelEndpointInput =
  typeof GetSignalingChannelEndpointInput.Type;

export const ListSignalingChannelsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
    ChannelNameCondition: Schema_optionalKey(
      optionalRestJsonMember(ChannelNameCondition),
    ),
  }),
);

export type ListSignalingChannelsInput = typeof ListSignalingChannelsInput.Type;

export const ListStreamsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MaxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10000).annotate({
            expected: "a value less than or equal to 10000",
          }),
        ),
      ),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
          schemaPattern_6,
        ),
      ),
    ),
    StreamNameCondition: Schema_optionalKey(
      optionalRestJsonMember(StreamNameCondition),
    ),
  }),
);

export type ListStreamsInput = typeof ListStreamsInput.Type;

export const EdgeAgentStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LastRecorderStatus: Schema_optionalKey(
      optionalRestJsonMember(LastRecorderStatus),
    ),
    LastUploaderStatus: Schema_optionalKey(
      optionalRestJsonMember(LastUploaderStatus),
    ),
  }).annotate({ identifier: "EdgeAgentStatus" }),
);

export type EdgeAgentStatus = typeof EdgeAgentStatus.Type;

export const RecorderConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MediaSourceConfig: MediaSourceConfig,
    ScheduleConfig: Schema_optionalKey(optionalRestJsonMember(ScheduleConfig)),
  }).annotate({ identifier: "RecorderConfig" }),
);

export type RecorderConfig = typeof RecorderConfig.Type;

export const DeletionConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EdgeRetentionInHours: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(720).annotate({
            expected: "a value less than or equal to 720",
          }),
        ),
      ),
    ),
    LocalSizeConfig: Schema_optionalKey(
      optionalRestJsonMember(LocalSizeConfig),
    ),
    DeleteAfterUpload: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "DeletionConfig" }),
);

export type DeletionConfig = typeof DeletionConfig.Type;

export const EdgeConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HubDeviceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_7,
    ),
    RecorderConfig: RecorderConfig,
    UploaderConfig: Schema_optionalKey(optionalRestJsonMember(UploaderConfig)),
    DeletionConfig: Schema_optionalKey(optionalRestJsonMember(DeletionConfig)),
  }).annotate({ identifier: "EdgeConfig" }),
);

export type EdgeConfig = typeof EdgeConfig.Type;

export const DescribeEdgeConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StreamName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      StreamARN: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      CreationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      SyncStatus: Schema_optionalKey(optionalRestJsonMember(SyncStatus)),
      FailedStatusDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      EdgeConfig: Schema_optionalKey(optionalRestJsonMember(EdgeConfig)),
      EdgeAgentStatus: Schema_optionalKey(
        optionalRestJsonMember(EdgeAgentStatus),
      ),
    }),
  );

export type DescribeEdgeConfigurationResponseContent =
  typeof DescribeEdgeConfigurationResponseContent.Type;

export const StartEdgeConfigurationUpdateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StreamName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      StreamARN: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      EdgeConfig: EdgeConfig,
    }),
  );

export type StartEdgeConfigurationUpdateInput =
  typeof StartEdgeConfigurationUpdateInput.Type;

export const StartEdgeConfigurationUpdateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StreamName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      StreamARN: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      CreationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      SyncStatus: Schema_optionalKey(optionalRestJsonMember(SyncStatus)),
      FailedStatusDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      EdgeConfig: Schema_optionalKey(optionalRestJsonMember(EdgeConfig)),
    }),
  );

export type StartEdgeConfigurationUpdateResponseContent =
  typeof StartEdgeConfigurationUpdateResponseContent.Type;

export const ListEdgeAgentConfigurationsEdgeConfig =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StreamName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      StreamARN: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_2,
          ),
        ),
      ),
      CreationTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      LastUpdatedTime: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      SyncStatus: Schema_optionalKey(optionalRestJsonMember(SyncStatus)),
      FailedStatusDetails: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      EdgeConfig: Schema_optionalKey(optionalRestJsonMember(EdgeConfig)),
    }).annotate({ identifier: "ListEdgeAgentConfigurationsEdgeConfig" }),
  );

export type ListEdgeAgentConfigurationsEdgeConfig =
  typeof ListEdgeAgentConfigurationsEdgeConfig.Type;

export const ListEdgeAgentConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EdgeConfigs: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(ListEdgeAgentConfigurationsEdgeConfig),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type ListEdgeAgentConfigurationsResponseContent =
  typeof ListEdgeAgentConfigurationsResponseContent.Type;
