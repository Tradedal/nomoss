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
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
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
  Schema_isPattern(new globalThis.RegExp("^(?!aws:)[a-zA-Z+-=._:/]+$", "u")),
);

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

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_String,
    resourceId: Schema_String,
    resourceType: Schema_String,
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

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

export const CreateChannelInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String,
    channelName: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    channelDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
  }),
);

export type CreateChannelInput = typeof CreateChannelInput.Type;

export const CreateChannelResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      channelId: Schema_String.check(
        Schema_isMinCodePoints(24),
        Schema_isMaxCodePoints(24),
      ),
    }),
);

export type CreateChannelResponseContent =
  typeof CreateChannelResponseContent.Type;

export const ConflictException = ResourceNotFoundException;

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

export const CreateSpaceResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String,
  }),
);

export type CreateSpaceResponseContent = typeof CreateSpaceResponseContent.Type;

export const DeleteSpaceInput = CreateSpaceResponseContent;

export type DeleteSpaceInput = typeof DeleteSpaceInput.Type;

export const DeregisterAdminInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String,
    adminId: Schema_String,
  }),
);

export type DeregisterAdminInput = typeof DeregisterAdminInput.Type;

export const GetChannelInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String,
    channelId: Schema_String.check(
      Schema_isMinCodePoints(24),
      Schema_isMaxCodePoints(24),
    ),
  }),
);

export type GetChannelInput = typeof GetChannelInput.Type;

export const GetSpaceInput = CreateSpaceResponseContent;

export type GetSpaceInput = typeof GetSpaceInput.Type;

export const ListChannelsInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String,
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  }),
);

export type ListChannelsInput = typeof ListChannelsInput.Type;

export const ListSpacesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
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
  }),
);

export type ListSpacesInput = typeof ListSpacesInput.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const RegisterAdminInput = DeregisterAdminInput;

export type RegisterAdminInput = typeof RegisterAdminInput.Type;

export const SendInvitesInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String,
    accessorIds: Schema_Array(Schema_String).check(Schema_isMaxLength(1000)),
    title: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
    ),
    body: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(600),
    ),
  }),
);

export type SendInvitesInput = typeof SendInvitesInput.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    tagKeys: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern,
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateChannelInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String,
    channelId: Schema_String.check(
      Schema_isMinCodePoints(24),
      Schema_isMaxCodePoints(24),
    ),
    channelName: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    channelDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
  }),
);

export type UpdateChannelInput = typeof UpdateChannelInput.Type;

export const ChannelRole = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelRole" }),
);

export type ChannelRole = typeof ChannelRole.Type;

export const BatchError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accessorId: Schema_String,
    error: Schema_Number.check(Schema_isFinite()),
    message: Schema_String,
  }).annotate({ identifier: "BatchError" }),
);

export type BatchError = typeof BatchError.Type;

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

export const Role = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Role" }),
);

export type Role = typeof Role.Type;

export const TierLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "TierLevel" }),
);

export type TierLevel = typeof TierLevel.Type;

export const Tags = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(256)),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern,
        ),
      ).annotate({
        identifier: "Tags",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type Tags = typeof Tags.Type;

export const ChannelStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ChannelStatus" }),
);

export type ChannelStatus = typeof ChannelStatus.Type;

export const ConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfigurationStatus" }),
);

export type ConfigurationStatus = typeof ConfigurationStatus.Type;

export const VanityDomainStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VanityDomainStatus" }),
);

export type VanityDomainStatus = typeof VanityDomainStatus.Type;

export const FeatureEnableParameter = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FeatureEnableParameter" }),
);

export type FeatureEnableParameter = typeof FeatureEnableParameter.Type;

export const FeatureEnableStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FeatureEnableStatus" }),
);

export type FeatureEnableStatus = typeof FeatureEnableStatus.Type;

export const BatchAddChannelRoleToAccessorsInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      spaceId: Schema_String,
      channelId: Schema_String.check(
        Schema_isMinCodePoints(24),
        Schema_isMaxCodePoints(24),
      ),
      accessorIds: Schema_Array(Schema_String).check(Schema_isMaxLength(1000)),
      channelRole: ChannelRole,
    }),
  );

export type BatchAddChannelRoleToAccessorsInput =
  typeof BatchAddChannelRoleToAccessorsInput.Type;

export const BatchRemoveChannelRoleFromAccessorsInput =
  BatchAddChannelRoleToAccessorsInput;

export type BatchRemoveChannelRoleFromAccessorsInput =
  typeof BatchRemoveChannelRoleFromAccessorsInput.Type;

export const ChannelRoles = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(ChannelRole)).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "ChannelRoles",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type ChannelRoles = typeof ChannelRoles.Type;

export const BatchAddChannelRoleToAccessorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      addedAccessorIds: Schema_Array(Schema_String).check(
        Schema_isMaxLength(1000),
      ),
      errors: Schema_Array(BatchError),
    }),
  );

export type BatchAddChannelRoleToAccessorsResponseContent =
  typeof BatchAddChannelRoleToAccessorsResponseContent.Type;

export const BatchAddRoleResponseContent =
  BatchAddChannelRoleToAccessorsResponseContent;

export type BatchAddRoleResponseContent =
  typeof BatchAddRoleResponseContent.Type;

export const BatchRemoveChannelRoleFromAccessorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      removedAccessorIds: Schema_Array(Schema_String).check(
        Schema_isMaxLength(1000),
      ),
      errors: Schema_Array(BatchError),
    }),
  );

export type BatchRemoveChannelRoleFromAccessorsResponseContent =
  typeof BatchRemoveChannelRoleFromAccessorsResponseContent.Type;

export const BatchRemoveRoleResponseContent =
  BatchRemoveChannelRoleFromAccessorsResponseContent;

export type BatchRemoveRoleResponseContent =
  typeof BatchRemoveRoleResponseContent.Type;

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

export const BatchAddRoleInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String,
    accessorIds: Schema_Array(Schema_String).check(Schema_isMaxLength(1000)),
    role: Role,
  }),
);

export type BatchAddRoleInput = typeof BatchAddRoleInput.Type;

export const BatchRemoveRoleInput = BatchAddRoleInput;

export type BatchRemoveRoleInput = typeof BatchRemoveRoleInput.Type;

export const Roles = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Array(Role)).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "Roles",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type Roles = typeof Roles.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    tags: Tags,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ChannelData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String,
    channelId: Schema_String.check(
      Schema_isMinCodePoints(24),
      Schema_isMaxCodePoints(24),
    ),
    channelName: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    channelDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    createDateTime: Schema_String.annotate({ format: "date-time" }),
    deleteDateTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    channelStatus: ChannelStatus,
    userCount: Schema_Number.check(Schema_isFinite()),
    groupCount: Schema_Number.check(Schema_isFinite()),
  }).annotate({ identifier: "ChannelData" }),
);

export type ChannelData = typeof ChannelData.Type;

export const SupportedEmailDomainsParameters = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      enabled: Schema_optionalKey(
        optionalRestJsonMember(FeatureEnableParameter),
      ),
      allowedDomains: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "SupportedEmailDomainsParameters" }),
);

export type SupportedEmailDomainsParameters =
  typeof SupportedEmailDomainsParameters.Type;

export const SupportedEmailDomainsStatus = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      enabled: Schema_optionalKey(optionalRestJsonMember(FeatureEnableStatus)),
      allowedDomains: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(255),
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(10)),
        ),
      ),
    }).annotate({ identifier: "SupportedEmailDomainsStatus" }),
);

export type SupportedEmailDomainsStatus =
  typeof SupportedEmailDomainsStatus.Type;

export const GetChannelResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String,
    channelId: Schema_String.check(
      Schema_isMinCodePoints(24),
      Schema_isMaxCodePoints(24),
    ),
    channelName: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
    ),
    channelDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    createDateTime: Schema_String.annotate({ format: "date-time" }),
    deleteDateTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    channelRoles: Schema_optionalKey(optionalRestJsonMember(ChannelRoles)),
    channelStatus: ChannelStatus,
  }),
);

export type GetChannelResponseContent = typeof GetChannelResponseContent.Type;

export const ListChannelsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      channels: Schema_Array(ChannelData),
      nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListChannelsResponseContent =
  typeof ListChannelsResponseContent.Type;

export const CreateSpaceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(30),
    ),
    subdomain: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(63),
    ),
    tier: TierLevel,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    userKMSKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tags: Schema_optionalKey(optionalRestJsonMember(Tags)),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    supportedEmailDomains: Schema_optionalKey(
      optionalRestJsonMember(SupportedEmailDomainsParameters),
    ),
  }),
);

export type CreateSpaceInput = typeof CreateSpaceInput.Type;

export const UpdateSpaceInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String,
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    tier: Schema_optionalKey(optionalRestJsonMember(TierLevel)),
    roleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    supportedEmailDomains: Schema_optionalKey(
      optionalRestJsonMember(SupportedEmailDomainsParameters),
    ),
  }),
);

export type UpdateSpaceInput = typeof UpdateSpaceInput.Type;

export const GetSpaceResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String,
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(30),
    ),
    status: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(30),
    ),
    configurationStatus: ConfigurationStatus,
    clientId: Schema_String,
    identityStoreId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    applicationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    vanityDomainStatus: VanityDomainStatus,
    vanityDomain: Schema_String,
    randomDomain: Schema_String,
    customerRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
        ),
      ),
    ),
    createDateTime: Schema_String.annotate({ format: "date-time" }),
    deleteDateTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    tier: TierLevel,
    storageLimit: Schema_Number.check(Schema_isFinite()),
    userAdmins: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    groupAdmins: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    roles: Schema_optionalKey(optionalRestJsonMember(Roles)),
    userKMSKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    userCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    contentSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    supportedEmailDomains: Schema_optionalKey(
      optionalRestJsonMember(SupportedEmailDomainsStatus),
    ),
  }),
);

export type GetSpaceResponseContent = typeof GetSpaceResponseContent.Type;

export const SpaceData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaceId: Schema_String,
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
    ),
    name: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(30),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
        ),
      ),
    ),
    status: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(30),
    ),
    configurationStatus: ConfigurationStatus,
    vanityDomainStatus: VanityDomainStatus,
    vanityDomain: Schema_String,
    randomDomain: Schema_String,
    tier: TierLevel,
    storageLimit: Schema_Number.check(Schema_isFinite()),
    createDateTime: Schema_String.annotate({ format: "date-time" }),
    deleteDateTime: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    userKMSKey: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    userCount: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    contentSize: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    supportedEmailDomains: Schema_optionalKey(
      optionalRestJsonMember(SupportedEmailDomainsStatus),
    ),
  }).annotate({ identifier: "SpaceData" }),
);

export type SpaceData = typeof SpaceData.Type;

export const ListSpacesResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    spaces: Schema_Array(SpaceData),
    nextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListSpacesResponseContent = typeof ListSpacesResponseContent.Type;
