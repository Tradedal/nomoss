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
  isUnique as Schema_isUnique,
  Json as Schema_Json,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
  Union as Schema_Union,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=\\/,.@-]+:[a-zA-Z0-9\\-]+:[a-zA-Z0-9\\-]*:[a-zA-Z0-9]{1,12}:[a-zA-Z]+(\\/[a-fA-F0-9\\-]{36})+$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=\\/,.@-]+:kms:[a-zA-Z0-9\\-]*:[a-zA-Z0-9]{1,12}:key\\/[a-zA-Z0-9-]+$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\{[\\S\\s]*\\}\\s*$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[ _\\-\\d\\w]+$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[^_][\\p{L}\\p{M}\\p{S}\\p{N}\\p{P}][^_]+$", "u"),
  ),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=\\/,.@-]+:[a-zA-Z0-9\\-]+:[a-zA-Z0-9\\-]*:[a-zA-Z0-9]{1,12}:[a-zA-Z]+(\\/[a-fA-F0-9\\-]{36}){2,}$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^vpc-[0-9a-z]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^subnet-([0-9a-f]{8}|[0-9a-f]{17})$", "u"),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w+\\-]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(|[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\\.)+[a-zA-Z0-9]+)$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)+[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:[\\w+=/,.@-]+:kinesis:[a-zA-Z0-9\\-]*:[a-zA-Z0-9]{1,12}:stream\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Fa-f0-9]{64}$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([\\p{L}\\p{Z}\\p{N}_.:/=+\\-@]*)$", "u"),
  ),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((([a-zA-Z][a-zA-Z0-9+.-]*):\\/\\/(\\*|[\\w%._\\-\\+~#=@]+)?(\\/[^@\\s]*)?(?:\\?([^*\\s]+(?:\\*?)))?)|(\\*|[\\w%._\\-\\+~#=@]+\\.[\\w%._\\-\\+~#=@]+)(?::(\\d{1,5}))?(\\/[^@\\s]*)?(?:\\?([^*\\s]+(?:\\*?)))?|(([a-zA-Z][a-zA-Z0-9+.-]*):(\\/\\/)?\\*))$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.*$", "u")),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^((([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5])\\.){3}([0-9]|[1-9][0-9]|1[0-9]{2}|2[0-4][0-9]|25[0-5]))$|^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[_\\-\\d\\w]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-z0-9][\\.\\-a-z0-9]{1,61}[a-z0-9]$", "u"),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\d\\w\\-_/!().*']+$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]{12}$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(\\.?)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\\.)*[a-z0-9][a-z0-9-]{0,61}[a-z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\/(\\S)*$", "u")),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^s3:\\/\\/[a-z0-9][a-z0-9\\.\\-]{1,61}[a-z0-9]\\/.+$",
      "u",
    ),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^\\/((?:[^\\n])+)\\/([gimsuyvd]{0,8})$", "u"),
  ),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[*_\\-\\d\\w]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[^<>&'`~\\\\]*$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(https:\\/\\/|mailto:).*$", "u")),
);

export const AssociateBrowserSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      portalArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      browserSettingsArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
);

export type AssociateBrowserSettingsRequest =
  typeof AssociateBrowserSettingsRequest.Type;

export const AssociateBrowserSettingsResponseContent =
  AssociateBrowserSettingsRequest;

export type AssociateBrowserSettingsResponseContent =
  typeof AssociateBrowserSettingsResponseContent.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = ConflictException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ThrottlingException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    retryAfterSeconds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    ),
  }),
);

export type ThrottlingException = typeof ThrottlingException.Type;

export const AssociateDataProtectionSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      portalArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      dataProtectionSettingsArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
  );

export type AssociateDataProtectionSettingsRequest =
  typeof AssociateDataProtectionSettingsRequest.Type;

export const AssociateDataProtectionSettingsResponseContent =
  AssociateDataProtectionSettingsRequest;

export type AssociateDataProtectionSettingsResponseContent =
  typeof AssociateDataProtectionSettingsResponseContent.Type;

export const AssociateIpAccessSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      portalArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      ipAccessSettingsArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
  );

export type AssociateIpAccessSettingsRequest =
  typeof AssociateIpAccessSettingsRequest.Type;

export const AssociateIpAccessSettingsResponseContent =
  AssociateIpAccessSettingsRequest;

export type AssociateIpAccessSettingsResponseContent =
  typeof AssociateIpAccessSettingsResponseContent.Type;

export const AssociateNetworkSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      portalArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      networkSettingsArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
);

export type AssociateNetworkSettingsRequest =
  typeof AssociateNetworkSettingsRequest.Type;

export const AssociateNetworkSettingsResponseContent =
  AssociateNetworkSettingsRequest;

export type AssociateNetworkSettingsResponseContent =
  typeof AssociateNetworkSettingsResponseContent.Type;

export const AssociateSessionLoggerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      portalArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      sessionLoggerArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
);

export type AssociateSessionLoggerRequest =
  typeof AssociateSessionLoggerRequest.Type;

export const AssociateSessionLoggerResponseContent =
  AssociateSessionLoggerRequest;

export type AssociateSessionLoggerResponseContent =
  typeof AssociateSessionLoggerResponseContent.Type;

export const AssociateTrustStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portalArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    trustStoreArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
  }),
);

export type AssociateTrustStoreRequest = typeof AssociateTrustStoreRequest.Type;

export const AssociateTrustStoreResponseContent = AssociateTrustStoreRequest;

export type AssociateTrustStoreResponseContent =
  typeof AssociateTrustStoreResponseContent.Type;

export const AssociateUserAccessLoggingSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      portalArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      userAccessLoggingSettingsArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
  );

export type AssociateUserAccessLoggingSettingsRequest =
  typeof AssociateUserAccessLoggingSettingsRequest.Type;

export const AssociateUserAccessLoggingSettingsResponseContent =
  AssociateUserAccessLoggingSettingsRequest;

export type AssociateUserAccessLoggingSettingsResponseContent =
  typeof AssociateUserAccessLoggingSettingsResponseContent.Type;

export const AssociateUserSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      portalArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      userSettingsArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
);

export type AssociateUserSettingsRequest =
  typeof AssociateUserSettingsRequest.Type;

export const AssociateUserSettingsResponseContent =
  AssociateUserSettingsRequest;

export type AssociateUserSettingsResponseContent =
  typeof AssociateUserSettingsResponseContent.Type;

export const CreateBrowserSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      browserSettingsArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
  );

export type CreateBrowserSettingsResponseContent =
  typeof CreateBrowserSettingsResponseContent.Type;

export const ServiceQuotaExceededException = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      resourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      serviceCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      quotaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CreateDataProtectionSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dataProtectionSettingsArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
  );

export type CreateDataProtectionSettingsResponseContent =
  typeof CreateDataProtectionSettingsResponseContent.Type;

export const CreateIdentityProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      identityProviderArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_6,
      ),
    }),
  );

export type CreateIdentityProviderResponseContent =
  typeof CreateIdentityProviderResponseContent.Type;

export const CreateIpAccessSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ipAccessSettingsArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
  );

export type CreateIpAccessSettingsResponseContent =
  typeof CreateIpAccessSettingsResponseContent.Type;

export const CreateNetworkSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkSettingsArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
  );

export type CreateNetworkSettingsResponseContent =
  typeof CreateNetworkSettingsResponseContent.Type;

export const CreatePortalResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      portalArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      portalEndpoint: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(253),
        schemaPattern_12,
      ),
    }),
);

export type CreatePortalResponseContent =
  typeof CreatePortalResponseContent.Type;

export const CreateSessionLoggerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sessionLoggerArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
  );

export type CreateSessionLoggerResponseContent =
  typeof CreateSessionLoggerResponseContent.Type;

export const CreateTrustStoreResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      trustStoreArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
);

export type CreateTrustStoreResponseContent =
  typeof CreateTrustStoreResponseContent.Type;

export const CreateUserAccessLoggingSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userAccessLoggingSettingsArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
  );

export type CreateUserAccessLoggingSettingsResponseContent =
  typeof CreateUserAccessLoggingSettingsResponseContent.Type;

export const CreateUserSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userSettingsArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
  );

export type CreateUserSettingsResponseContent =
  typeof CreateUserSettingsResponseContent.Type;

export const DeleteBrowserSettingsRequest =
  CreateBrowserSettingsResponseContent;

export type DeleteBrowserSettingsRequest =
  typeof DeleteBrowserSettingsRequest.Type;

export const DeleteDataProtectionSettingsRequest =
  CreateDataProtectionSettingsResponseContent;

export type DeleteDataProtectionSettingsRequest =
  typeof DeleteDataProtectionSettingsRequest.Type;

export const DeleteIdentityProviderRequest =
  CreateIdentityProviderResponseContent;

export type DeleteIdentityProviderRequest =
  typeof DeleteIdentityProviderRequest.Type;

export const DeleteIpAccessSettingsRequest =
  CreateIpAccessSettingsResponseContent;

export type DeleteIpAccessSettingsRequest =
  typeof DeleteIpAccessSettingsRequest.Type;

export const DeleteNetworkSettingsRequest =
  CreateNetworkSettingsResponseContent;

export type DeleteNetworkSettingsRequest =
  typeof DeleteNetworkSettingsRequest.Type;

export const DeletePortalRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portalArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
  }),
);

export type DeletePortalRequest = typeof DeletePortalRequest.Type;

export const DeleteSessionLoggerRequest = CreateSessionLoggerResponseContent;

export type DeleteSessionLoggerRequest = typeof DeleteSessionLoggerRequest.Type;

export const DeleteTrustStoreRequest = CreateTrustStoreResponseContent;

export type DeleteTrustStoreRequest = typeof DeleteTrustStoreRequest.Type;

export const DeleteUserAccessLoggingSettingsRequest =
  CreateUserAccessLoggingSettingsResponseContent;

export type DeleteUserAccessLoggingSettingsRequest =
  typeof DeleteUserAccessLoggingSettingsRequest.Type;

export const DeleteUserSettingsRequest = CreateUserSettingsResponseContent;

export type DeleteUserSettingsRequest = typeof DeleteUserSettingsRequest.Type;

export const DisassociateBrowserSettingsRequest = DeletePortalRequest;

export type DisassociateBrowserSettingsRequest =
  typeof DisassociateBrowserSettingsRequest.Type;

export const DisassociateDataProtectionSettingsRequest = DeletePortalRequest;

export type DisassociateDataProtectionSettingsRequest =
  typeof DisassociateDataProtectionSettingsRequest.Type;

export const DisassociateIpAccessSettingsRequest = DeletePortalRequest;

export type DisassociateIpAccessSettingsRequest =
  typeof DisassociateIpAccessSettingsRequest.Type;

export const DisassociateNetworkSettingsRequest = DeletePortalRequest;

export type DisassociateNetworkSettingsRequest =
  typeof DisassociateNetworkSettingsRequest.Type;

export const DisassociateSessionLoggerRequest = DeletePortalRequest;

export type DisassociateSessionLoggerRequest =
  typeof DisassociateSessionLoggerRequest.Type;

export const DisassociateTrustStoreRequest = DeletePortalRequest;

export type DisassociateTrustStoreRequest =
  typeof DisassociateTrustStoreRequest.Type;

export const DisassociateUserAccessLoggingSettingsRequest = DeletePortalRequest;

export type DisassociateUserAccessLoggingSettingsRequest =
  typeof DisassociateUserAccessLoggingSettingsRequest.Type;

export const DisassociateUserSettingsRequest = DeletePortalRequest;

export type DisassociateUserSettingsRequest =
  typeof DisassociateUserSettingsRequest.Type;

export const ExpireSessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portalId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_14,
    ),
    sessionId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_14,
    ),
  }),
);

export type ExpireSessionRequest = typeof ExpireSessionRequest.Type;

export const GetBrowserSettingsRequest = CreateBrowserSettingsResponseContent;

export type GetBrowserSettingsRequest = typeof GetBrowserSettingsRequest.Type;

export const GetDataProtectionSettingsRequest =
  CreateDataProtectionSettingsResponseContent;

export type GetDataProtectionSettingsRequest =
  typeof GetDataProtectionSettingsRequest.Type;

export const GetIdentityProviderRequest = CreateIdentityProviderResponseContent;

export type GetIdentityProviderRequest = typeof GetIdentityProviderRequest.Type;

export const GetIpAccessSettingsRequest = CreateIpAccessSettingsResponseContent;

export type GetIpAccessSettingsRequest = typeof GetIpAccessSettingsRequest.Type;

export const GetNetworkSettingsRequest = CreateNetworkSettingsResponseContent;

export type GetNetworkSettingsRequest = typeof GetNetworkSettingsRequest.Type;

export const GetPortalRequest = DeletePortalRequest;

export type GetPortalRequest = typeof GetPortalRequest.Type;

export const GetPortalServiceProviderMetadataRequest = DeletePortalRequest;

export type GetPortalServiceProviderMetadataRequest =
  typeof GetPortalServiceProviderMetadataRequest.Type;

export const GetPortalServiceProviderMetadataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      portalArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      serviceProviderSamlMetadata: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(204800),
            schemaPattern_7,
          ),
        ),
      ),
    }),
  );

export type GetPortalServiceProviderMetadataResponseContent =
  typeof GetPortalServiceProviderMetadataResponseContent.Type;

export const GetSessionRequest = ExpireSessionRequest;

export type GetSessionRequest = typeof GetSessionRequest.Type;

export const GetSessionLoggerRequest = CreateSessionLoggerResponseContent;

export type GetSessionLoggerRequest = typeof GetSessionLoggerRequest.Type;

export const GetTrustStoreRequest = CreateTrustStoreResponseContent;

export type GetTrustStoreRequest = typeof GetTrustStoreRequest.Type;

export const GetTrustStoreCertificateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      trustStoreArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      thumbprint: Schema_String.check(
        Schema_isMinCodePoints(64),
        Schema_isMaxCodePoints(64),
        schemaPattern_15,
      ),
    }),
);

export type GetTrustStoreCertificateRequest =
  typeof GetTrustStoreCertificateRequest.Type;

export const GetUserAccessLoggingSettingsRequest =
  CreateUserAccessLoggingSettingsResponseContent;

export type GetUserAccessLoggingSettingsRequest =
  typeof GetUserAccessLoggingSettingsRequest.Type;

export const GetUserSettingsRequest = CreateUserSettingsResponseContent;

export type GetUserSettingsRequest = typeof GetUserSettingsRequest.Type;

export const ListBrowserSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    ),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
  }),
);

export type ListBrowserSettingsRequest = typeof ListBrowserSettingsRequest.Type;

export const ListDataProtectionSettingsRequest = ListBrowserSettingsRequest;

export type ListDataProtectionSettingsRequest =
  typeof ListDataProtectionSettingsRequest.Type;

export const ListIdentityProvidersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      portalArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
    }),
);

export type ListIdentityProvidersRequest =
  typeof ListIdentityProvidersRequest.Type;

export const ListIpAccessSettingsRequest = ListBrowserSettingsRequest;

export type ListIpAccessSettingsRequest =
  typeof ListIpAccessSettingsRequest.Type;

export const ListNetworkSettingsRequest = ListBrowserSettingsRequest;

export type ListNetworkSettingsRequest = typeof ListNetworkSettingsRequest.Type;

export const ListPortalsRequest = ListBrowserSettingsRequest;

export type ListPortalsRequest = typeof ListPortalsRequest.Type;

export const ListSessionLoggersRequest = ListBrowserSettingsRequest;

export type ListSessionLoggersRequest = typeof ListSessionLoggersRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListTrustStoreCertificatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      trustStoreArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
      maxResults: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }),
  );

export type ListTrustStoreCertificatesRequest =
  typeof ListTrustStoreCertificatesRequest.Type;

export const ListTrustStoresRequest = ListBrowserSettingsRequest;

export type ListTrustStoresRequest = typeof ListTrustStoresRequest.Type;

export const ListUserAccessLoggingSettingsRequest = ListBrowserSettingsRequest;

export type ListUserAccessLoggingSettingsRequest =
  typeof ListUserAccessLoggingSettingsRequest.Type;

export const ListUserSettingsRequest = ListBrowserSettingsRequest;

export type ListUserSettingsRequest = typeof ListUserSettingsRequest.Type;

export const TooManyTagsException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    resourceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    tagKeys: Schema_Array(
      Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_18,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateNetworkSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      networkSettingsArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      vpcId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_8,
          ),
        ),
      ),
      subnetIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(32),
              schemaPattern_9,
            ),
          ).check(Schema_isMinLength(2), Schema_isMaxLength(5)),
        ),
      ),
      securityGroupIds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
              schemaPattern_10,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
    }),
);

export type UpdateNetworkSettingsRequest =
  typeof UpdateNetworkSettingsRequest.Type;

export const UpdateTrustStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    trustStoreArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    certificatesToAdd: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32768),
          ),
        ),
      ),
    ),
    certificatesToDelete: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(64),
            Schema_isMaxCodePoints(64),
            schemaPattern_15,
          ),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
  }),
);

export type UpdateTrustStoreRequest = typeof UpdateTrustStoreRequest.Type;

export const UpdateTrustStoreResponseContent = CreateTrustStoreResponseContent;

export type UpdateTrustStoreResponseContent =
  typeof UpdateTrustStoreResponseContent.Type;

export const UpdateUserAccessLoggingSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userAccessLoggingSettingsArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      kinesisStreamArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_13,
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
    }),
  );

export type UpdateUserAccessLoggingSettingsRequest =
  typeof UpdateUserAccessLoggingSettingsRequest.Type;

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

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_18,
    ),
    Value: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
      schemaPattern_18,
    ),
  }).annotate({ identifier: "Tag", format: "password" }),
);

export type Tag = typeof Tag.Type;

export const EncryptionContextMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(131072),
      schemaPattern_17,
    ),
  ).check(
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(131072),
        schemaPattern_17,
      ),
    ).annotate({
      identifier: "EncryptionContextMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type EncryptionContextMap = typeof EncryptionContextMap.Type;

export const IdentityProviderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "IdentityProviderType" }),
);

export type IdentityProviderType = typeof IdentityProviderType.Type;

export const IdentityProviderDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(131072),
      schemaPattern_17,
    ),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isPropertyNames(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(131072),
          schemaPattern_17,
        ),
      ).annotate({
        identifier: "IdentityProviderDetails",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type IdentityProviderDetails = typeof IdentityProviderDetails.Type;

export const IpRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ipRange: Schema_String.annotate({ format: "password" }),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
  }).annotate({ identifier: "IpRule" }),
);

export type IpRule = typeof IpRule.Type;

export const AuthenticationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthenticationType" }),
);

export type AuthenticationType = typeof AuthenticationType.Type;

export const InstanceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "InstanceType" }),
);

export type InstanceType = typeof InstanceType.Type;

export const EnabledType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EnabledType" }),
);

export type EnabledType = typeof EnabledType.Type;

export const NetworkSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkSettingsArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    associatedPortalArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    ),
    vpcId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_8,
        ),
      ),
    ),
    subnetIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
            schemaPattern_9,
          ),
        ).check(Schema_isMinLength(2), Schema_isMaxLength(5)),
      ),
    ),
    securityGroupIds: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_10,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      ),
    ),
  }).annotate({ identifier: "NetworkSettings" }),
);

export type NetworkSettings = typeof NetworkSettings.Type;

export const TrustStore = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    associatedPortalArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    ),
    trustStoreArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
  }).annotate({ identifier: "TrustStore" }),
);

export type TrustStore = typeof TrustStore.Type;

export const Certificate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thumbprint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(64),
          Schema_isMaxCodePoints(64),
          schemaPattern_15,
        ),
      ),
    ),
    subject: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_16,
        ),
      ),
    ),
    issuer: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_16,
        ),
      ),
    ),
    notValidBefore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    notValidAfter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    body: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32768),
        ),
      ),
    ),
  }).annotate({ identifier: "Certificate" }),
);

export type Certificate = typeof Certificate.Type;

export const UserAccessLoggingSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userAccessLoggingSettingsArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    associatedPortalArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    ),
    kinesisStreamArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_13,
        ),
      ),
    ),
  }).annotate({ identifier: "UserAccessLoggingSettings" }),
);

export type UserAccessLoggingSettings = typeof UserAccessLoggingSettings.Type;

export const BrowserSettingsSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    browserSettingsArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
  }).annotate({ identifier: "BrowserSettingsSummary" }),
);

export type BrowserSettingsSummary = typeof BrowserSettingsSummary.Type;

export const DataProtectionSettingsSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      dataProtectionSettingsArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      displayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      creationDate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "DataProtectionSettingsSummary" }),
);

export type DataProtectionSettingsSummary =
  typeof DataProtectionSettingsSummary.Type;

export const IpAccessSettingsSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ipAccessSettingsArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_7,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "IpAccessSettingsSummary" }),
);

export type IpAccessSettingsSummary = typeof IpAccessSettingsSummary.Type;

export const NetworkSettingsSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    networkSettingsArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    vpcId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_8,
        ),
      ),
    ),
  }).annotate({ identifier: "NetworkSettingsSummary" }),
);

export type NetworkSettingsSummary = typeof NetworkSettingsSummary.Type;

export const SessionSortBy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SessionSortBy" }),
);

export type SessionSortBy = typeof SessionSortBy.Type;

export const SessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SessionStatus" }),
);

export type SessionStatus = typeof SessionStatus.Type;

export const CertificateSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    thumbprint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(64),
          Schema_isMaxCodePoints(64),
          schemaPattern_15,
        ),
      ),
    ),
    subject: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_16,
        ),
      ),
    ),
    issuer: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_16,
        ),
      ),
    ),
    notValidBefore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    notValidAfter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CertificateSummary" }),
);

export type CertificateSummary = typeof CertificateSummary.Type;

export const TrustStoreSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    trustStoreArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
  }).annotate({ identifier: "TrustStoreSummary" }),
);

export type TrustStoreSummary = typeof TrustStoreSummary.Type;

export const UserAccessLoggingSettingsSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userAccessLoggingSettingsArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      kinesisStreamArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_13,
          ),
        ),
      ),
    }).annotate({ identifier: "UserAccessLoggingSettingsSummary" }),
  );

export type UserAccessLoggingSettingsSummary =
  typeof UserAccessLoggingSettingsSummary.Type;

export const Category = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Category" }),
);

export type Category = typeof Category.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ).annotate({ identifier: "Unit" }),
);

export type Unit = typeof Unit.Type;

export const Event = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Event" }),
);

export type Event = typeof Event.Type;

export const CookieSpecification = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    domain: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(253),
      schemaPattern_26,
    ),
    name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(4096),
        ),
      ),
    ),
    path: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(2000),
          schemaPattern_27,
        ),
      ),
    ),
  }).annotate({ identifier: "CookieSpecification" }),
);

export type CookieSpecification = typeof CookieSpecification.Type;

export const ToolbarType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ToolbarType" }),
);

export type ToolbarType = typeof ToolbarType.Type;

export const VisualMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VisualMode" }),
);

export type VisualMode = typeof VisualMode.Type;

export const ToolbarItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ToolbarItem" }),
);

export type ToolbarItem = typeof ToolbarItem.Type;

export const MaxDisplayResolution = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MaxDisplayResolution" }),
);

export type MaxDisplayResolution = typeof MaxDisplayResolution.Type;

export const IconImageInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        blob: Schema_String.check(Schema_isMaxCodePoints(102400)),
      }).annotate({ title: "blob" }),
      Schema_Struct({
        s3Uri: Schema_String.check(schemaPattern_28),
      }).annotate({ title: "s3Uri" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "IconImageInput" }),
);

export type IconImageInput = typeof IconImageInput.Type;

export const WallpaperImageInput = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        blob: Schema_String.check(Schema_isMaxCodePoints(5242880)),
      }).annotate({ title: "blob" }),
      Schema_Struct({
        s3Uri: Schema_String.check(schemaPattern_28),
      }).annotate({ title: "s3Uri" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "WallpaperImageInput" }),
);

export type WallpaperImageInput = typeof WallpaperImageInput.Type;

export const ColorTheme = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ColorTheme" }),
);

export type ColorTheme = typeof ColorTheme.Type;

export const RendererType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RendererType" }),
);

export type RendererType = typeof RendererType.Type;

export const BrowserType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "BrowserType" }),
);

export type BrowserType = typeof BrowserType.Type;

export const PortalStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PortalStatus" }),
);

export type PortalStatus = typeof PortalStatus.Type;

export const CustomPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    patternName: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(20),
      schemaPattern_22,
    ),
    patternRegex: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(300),
      schemaPattern_29,
    ),
    patternDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    keywordRegex: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(300),
          schemaPattern_29,
        ),
      ),
    ),
  }).annotate({ identifier: "CustomPattern" }),
);

export type CustomPattern = typeof CustomPattern.Type;

export const LogFileFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogFileFormat" }),
);

export type LogFileFormat = typeof LogFileFormat.Type;

export const FolderStructure = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "FolderStructure" }),
);

export type FolderStructure = typeof FolderStructure.Type;

export const LocalizedBrandingStrings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    browserTabTitle: Schema_String.check(
      Schema_isMaxCodePoints(25),
      schemaPattern_31,
    ),
    welcomeText: Schema_String.check(
      Schema_isMaxCodePoints(150),
      schemaPattern_31,
    ),
    loginTitle: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(100), schemaPattern_31),
      ),
    ),
    loginDescription: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(250), schemaPattern_31),
      ),
    ),
    loginButtonText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(30), schemaPattern_31),
      ),
    ),
    contactLink: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_32)),
    ),
    contactButtonText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(30), schemaPattern_31),
      ),
    ),
    loadingText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMaxCodePoints(300), schemaPattern_31),
      ),
    ),
  }).annotate({ identifier: "LocalizedBrandingStrings" }),
);

export type LocalizedBrandingStrings = typeof LocalizedBrandingStrings.Type;

export const RedactionPlaceHolderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RedactionPlaceHolderType" }),
);

export type RedactionPlaceHolderType = typeof RedactionPlaceHolderType.Type;

export const MimeType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "MimeType" }),
);

export type MimeType = typeof MimeType.Type;

export const ValidationException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    reason: Schema_optionalKey(
      optionalRestJsonMember(ValidationExceptionReason),
    ),
    fieldList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ValidationExceptionField)),
    ),
  }),
);

export type ValidationException = typeof ValidationException.Type;

export const CreateNetworkSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      vpcId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_8,
      ),
      subnetIds: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_9,
        ),
      ).check(Schema_isMinLength(2), Schema_isMaxLength(5)),
      securityGroupIds: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_10,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(5)),
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
    }),
);

export type CreateNetworkSettingsRequest =
  typeof CreateNetworkSettingsRequest.Type;

export const CreateTrustStoreRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    certificateList: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(32768)),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
  }),
);

export type CreateTrustStoreRequest = typeof CreateTrustStoreRequest.Type;

export const CreateUserAccessLoggingSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      kinesisStreamArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_13,
      ),
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
    }),
  );

export type CreateUserAccessLoggingSettingsRequest =
  typeof CreateUserAccessLoggingSettingsRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    resourceArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const IdentityProviderSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identityProviderArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    identityProviderName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    identityProviderType: Schema_optionalKey(
      optionalRestJsonMember(IdentityProviderType),
    ),
  }).annotate({ identifier: "IdentityProviderSummary" }),
);

export type IdentityProviderSummary = typeof IdentityProviderSummary.Type;

export const CreateIdentityProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      portalArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      identityProviderName: Schema_String.annotate({
        format: "password",
      }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(32),
        schemaPattern_5,
      ),
      identityProviderType: IdentityProviderType,
      identityProviderDetails: IdentityProviderDetails,
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
    }),
);

export type CreateIdentityProviderRequest =
  typeof CreateIdentityProviderRequest.Type;

export const UpdateIdentityProviderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      identityProviderArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern_6,
      ),
      identityProviderName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(32),
            schemaPattern_5,
          ),
        ),
      ),
      identityProviderType: Schema_optionalKey(
        optionalRestJsonMember(IdentityProviderType),
      ),
      identityProviderDetails: Schema_optionalKey(
        optionalRestJsonMember(IdentityProviderDetails),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
    }),
);

export type UpdateIdentityProviderRequest =
  typeof UpdateIdentityProviderRequest.Type;

export const IdentityProvider = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    identityProviderArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_6,
    ),
    identityProviderName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(32),
          schemaPattern_5,
        ),
      ),
    ),
    identityProviderType: Schema_optionalKey(
      optionalRestJsonMember(IdentityProviderType),
    ),
    identityProviderDetails: Schema_optionalKey(
      optionalRestJsonMember(IdentityProviderDetails),
    ),
  }).annotate({ identifier: "IdentityProvider" }),
);

export type IdentityProvider = typeof IdentityProvider.Type;

export const CreateIpAccessSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      displayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_7,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      customerManagedKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      additionalEncryptionContext: Schema_optionalKey(
        optionalRestJsonMember(EncryptionContextMap),
      ),
      ipRules: Schema_Array(IpRule)
        .annotate({ format: "password" })
        .check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
    }),
);

export type CreateIpAccessSettingsRequest =
  typeof CreateIpAccessSettingsRequest.Type;

export const UpdateIpAccessSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ipAccessSettingsArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      displayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_7,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
      ipRules: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(IpRule)
            .annotate({ format: "password" })
            .check(Schema_isMinLength(1), Schema_isMaxLength(100)),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
    }),
);

export type UpdateIpAccessSettingsRequest =
  typeof UpdateIpAccessSettingsRequest.Type;

export const IpAccessSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ipAccessSettingsArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    associatedPortalArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    ),
    ipRules: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(IpRule)
          .annotate({ format: "password" })
          .check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      ),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_7,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    customerManagedKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    additionalEncryptionContext: Schema_optionalKey(
      optionalRestJsonMember(EncryptionContextMap),
    ),
  }).annotate({ identifier: "IpAccessSettings" }),
);

export type IpAccessSettings = typeof IpAccessSettings.Type;

export const CreatePortalRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_7,
        ),
      ),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    customerManagedKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    additionalEncryptionContext: Schema_optionalKey(
      optionalRestJsonMember(EncryptionContextMap),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    authenticationType: Schema_optionalKey(
      optionalRestJsonMember(AuthenticationType),
    ),
    instanceType: Schema_optionalKey(optionalRestJsonMember(InstanceType)),
    maxConcurrentSessions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
    portalCustomDomain: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type CreatePortalRequest = typeof CreatePortalRequest.Type;

export const UpdatePortalRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portalArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_7,
        ),
      ),
    ),
    authenticationType: Schema_optionalKey(
      optionalRestJsonMember(AuthenticationType),
    ),
    instanceType: Schema_optionalKey(optionalRestJsonMember(InstanceType)),
    maxConcurrentSessions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
    portalCustomDomain: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_11,
        ),
      ),
    ),
  }),
);

export type UpdatePortalRequest = typeof UpdatePortalRequest.Type;

export const GetNetworkSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkSettings: Schema_optionalKey(
        optionalRestJsonMember(NetworkSettings),
      ),
    }),
  );

export type GetNetworkSettingsResponseContent =
  typeof GetNetworkSettingsResponseContent.Type;

export const UpdateNetworkSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkSettings: NetworkSettings,
    }),
  );

export type UpdateNetworkSettingsResponseContent =
  typeof UpdateNetworkSettingsResponseContent.Type;

export const GetTrustStoreResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      trustStore: Schema_optionalKey(optionalRestJsonMember(TrustStore)),
    }),
);

export type GetTrustStoreResponseContent =
  typeof GetTrustStoreResponseContent.Type;

export const GetTrustStoreCertificateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      trustStoreArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      certificate: Schema_optionalKey(optionalRestJsonMember(Certificate)),
    }),
  );

export type GetTrustStoreCertificateResponseContent =
  typeof GetTrustStoreCertificateResponseContent.Type;

export const GetUserAccessLoggingSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userAccessLoggingSettings: Schema_optionalKey(
        optionalRestJsonMember(UserAccessLoggingSettings),
      ),
    }),
  );

export type GetUserAccessLoggingSettingsResponseContent =
  typeof GetUserAccessLoggingSettingsResponseContent.Type;

export const UpdateUserAccessLoggingSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userAccessLoggingSettings: UserAccessLoggingSettings,
    }),
  );

export type UpdateUserAccessLoggingSettingsResponseContent =
  typeof UpdateUserAccessLoggingSettingsResponseContent.Type;

export const ListBrowserSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      browserSettings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(BrowserSettingsSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
    }),
  );

export type ListBrowserSettingsResponseContent =
  typeof ListBrowserSettingsResponseContent.Type;

export const ListDataProtectionSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dataProtectionSettings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DataProtectionSettingsSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
    }),
  );

export type ListDataProtectionSettingsResponseContent =
  typeof ListDataProtectionSettingsResponseContent.Type;

export const ListIpAccessSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ipAccessSettings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(IpAccessSettingsSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
    }),
  );

export type ListIpAccessSettingsResponseContent =
  typeof ListIpAccessSettingsResponseContent.Type;

export const ListNetworkSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      networkSettings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(NetworkSettingsSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
    }),
  );

export type ListNetworkSettingsResponseContent =
  typeof ListNetworkSettingsResponseContent.Type;

export const ListSessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portalId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_14,
    ),
    username: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_17,
        ),
      ),
    ),
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_14,
        ),
      ),
    ),
    sortBy: Schema_optionalKey(optionalRestJsonMember(SessionSortBy)),
    status: Schema_optionalKey(optionalRestJsonMember(SessionStatus)),
    maxResults: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    ),
  }),
);

export type ListSessionsRequest = typeof ListSessionsRequest.Type;

export const Session = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portalArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(131072),
          schemaPattern_17,
        ),
      ),
    ),
    username: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_17,
        ),
      ),
    ),
    clientIpAddresses: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(15),
            schemaPattern_21,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(45)),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(SessionStatus)),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "Session" }),
);

export type Session = typeof Session.Type;

export const SessionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portalArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    sessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(131072),
          schemaPattern_17,
        ),
      ),
    ),
    username: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_17,
        ),
      ),
    ),
    status: Schema_optionalKey(optionalRestJsonMember(SessionStatus)),
    startTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    endTime: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SessionSummary" }),
);

export type SessionSummary = typeof SessionSummary.Type;

export const ListTrustStoreCertificatesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      certificateList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CertificateSummary)),
      ),
      trustStoreArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
    }),
  );

export type ListTrustStoreCertificatesResponseContent =
  typeof ListTrustStoreCertificatesResponseContent.Type;

export const ListTrustStoresResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      trustStores: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TrustStoreSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
    }),
);

export type ListTrustStoresResponseContent =
  typeof ListTrustStoresResponseContent.Type;

export const ListUserAccessLoggingSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userAccessLoggingSettings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UserAccessLoggingSettingsSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
    }),
  );

export type ListUserAccessLoggingSettingsResponseContent =
  typeof ListUserAccessLoggingSettingsResponseContent.Type;

export const WebContentFilteringPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    blockedCategories: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Category).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      ),
    ),
    allowedUrls: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            schemaPattern_19,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1000)),
      ),
    ),
    blockedUrls: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            schemaPattern_19,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(1000)),
      ),
    ),
  }).annotate({ identifier: "WebContentFilteringPolicy" }),
);

export type WebContentFilteringPolicy = typeof WebContentFilteringPolicy.Type;

export const EventFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union(
    [
      Schema_Struct({
        all: Unit,
      }).annotate({ title: "all" }),
      Schema_Struct({
        include: Schema_Array(Event).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(100),
          Schema_isUnique().annotate({
            expected: "an array with unique items",
          }),
        ),
      }).annotate({ title: "include" }),
    ],
    {
      mode: "oneOf",
    },
  ).annotate({ identifier: "EventFilter" }),
);

export type EventFilter = typeof EventFilter.Type;

export const CookieSynchronizationConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      allowlist: Schema_Array(CookieSpecification).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(10),
      ),
      blocklist: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(CookieSpecification).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(10),
          ),
        ),
      ),
    }).annotate({
      identifier: "CookieSynchronizationConfiguration",
      format: "password",
    }),
  );

export type CookieSynchronizationConfiguration =
  typeof CookieSynchronizationConfiguration.Type;

export const ToolbarConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    toolbarType: Schema_optionalKey(optionalRestJsonMember(ToolbarType)),
    visualMode: Schema_optionalKey(optionalRestJsonMember(VisualMode)),
    hiddenToolbarItems: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ToolbarItem)),
    ),
    maxDisplayResolution: Schema_optionalKey(
      optionalRestJsonMember(MaxDisplayResolution),
    ),
  }).annotate({ identifier: "ToolbarConfiguration" }),
);

export type ToolbarConfiguration = typeof ToolbarConfiguration.Type;

export const Portal = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portalArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    rendererType: Schema_optionalKey(optionalRestJsonMember(RendererType)),
    browserType: Schema_optionalKey(optionalRestJsonMember(BrowserType)),
    portalStatus: Schema_optionalKey(optionalRestJsonMember(PortalStatus)),
    portalEndpoint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(253),
          schemaPattern_12,
        ),
      ),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_7,
        ),
      ),
    ),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    browserSettingsArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    dataProtectionSettingsArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    userSettingsArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    networkSettingsArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    sessionLoggerArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    trustStoreArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    statusReason: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_20,
        ),
      ),
    ),
    userAccessLoggingSettingsArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    authenticationType: Schema_optionalKey(
      optionalRestJsonMember(AuthenticationType),
    ),
    ipAccessSettingsArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    customerManagedKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    additionalEncryptionContext: Schema_optionalKey(
      optionalRestJsonMember(EncryptionContextMap),
    ),
    instanceType: Schema_optionalKey(optionalRestJsonMember(InstanceType)),
    maxConcurrentSessions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
    portalCustomDomain: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_11,
        ),
      ),
    ),
  }).annotate({ identifier: "Portal" }),
);

export type Portal = typeof Portal.Type;

export const PortalSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portalArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    rendererType: Schema_optionalKey(optionalRestJsonMember(RendererType)),
    browserType: Schema_optionalKey(optionalRestJsonMember(BrowserType)),
    portalStatus: Schema_optionalKey(optionalRestJsonMember(PortalStatus)),
    portalEndpoint: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(253),
          schemaPattern_12,
        ),
      ),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_7,
        ),
      ),
    ),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    browserSettingsArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    dataProtectionSettingsArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    userSettingsArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    networkSettingsArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    sessionLoggerArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    trustStoreArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    userAccessLoggingSettingsArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    authenticationType: Schema_optionalKey(
      optionalRestJsonMember(AuthenticationType),
    ),
    ipAccessSettingsArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern,
        ),
      ),
    ),
    instanceType: Schema_optionalKey(optionalRestJsonMember(InstanceType)),
    maxConcurrentSessions: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(5000).annotate({
            expected: "a value less than or equal to 5000",
          }),
        ),
      ),
    ),
    portalCustomDomain: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
          schemaPattern_11,
        ),
      ),
    ),
  }).annotate({ identifier: "PortalSummary" }),
);

export type PortalSummary = typeof PortalSummary.Type;

export const S3LogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    bucket: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_23,
    ),
    keyPrefix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_24,
        ),
      ),
    ),
    bucketOwner: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_25)),
    ),
    logFileFormat: LogFileFormat,
    folderStructure: FolderStructure,
  }).annotate({ identifier: "S3LogConfiguration" }),
);

export type S3LogConfiguration = typeof S3LogConfiguration.Type;

export const LocalizedBrandingStringMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, LocalizedBrandingStrings).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "LocalizedBrandingStringMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type LocalizedBrandingStringMap = typeof LocalizedBrandingStringMap.Type;

export const RedactionPlaceHolder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    redactionPlaceHolderType: RedactionPlaceHolderType,
    redactionPlaceHolderText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(20),
          schemaPattern_30,
        ),
      ),
    ),
  }).annotate({ identifier: "RedactionPlaceHolder" }),
);

export type RedactionPlaceHolder = typeof RedactionPlaceHolder.Type;

export const ImageMetadata = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    mimeType: MimeType,
    fileExtension: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(131072),
      schemaPattern_17,
    ),
    lastUploadTimestamp: Schema_Number.annotate({ format: "double" }).check(
      Schema_isFinite(),
    ),
  }).annotate({ identifier: "ImageMetadata" }),
);

export type ImageMetadata = typeof ImageMetadata.Type;

export const ListIdentityProvidersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
      identityProviders: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(IdentityProviderSummary)),
      ),
    }),
  );

export type ListIdentityProvidersResponseContent =
  typeof ListIdentityProvidersResponseContent.Type;

export const GetIdentityProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      identityProvider: Schema_optionalKey(
        optionalRestJsonMember(IdentityProvider),
      ),
    }),
  );

export type GetIdentityProviderResponseContent =
  typeof GetIdentityProviderResponseContent.Type;

export const UpdateIdentityProviderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      identityProvider: IdentityProvider,
    }),
  );

export type UpdateIdentityProviderResponseContent =
  typeof UpdateIdentityProviderResponseContent.Type;

export const GetIpAccessSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ipAccessSettings: Schema_optionalKey(
        optionalRestJsonMember(IpAccessSettings),
      ),
    }),
  );

export type GetIpAccessSettingsResponseContent =
  typeof GetIpAccessSettingsResponseContent.Type;

export const UpdateIpAccessSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ipAccessSettings: IpAccessSettings,
    }),
  );

export type UpdateIpAccessSettingsResponseContent =
  typeof UpdateIpAccessSettingsResponseContent.Type;

export const GetSessionResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    session: Schema_optionalKey(optionalRestJsonMember(Session)),
  }),
);

export type GetSessionResponseContent = typeof GetSessionResponseContent.Type;

export const ListSessionsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sessions: Schema_Array(SessionSummary),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
    }),
);

export type ListSessionsResponseContent =
  typeof ListSessionsResponseContent.Type;

export const CreateBrowserSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      customerManagedKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      additionalEncryptionContext: Schema_optionalKey(
        optionalRestJsonMember(EncryptionContextMap),
      ),
      browserPolicy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(131072),
            schemaPattern_3,
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      webContentFilteringPolicy: Schema_optionalKey(
        optionalRestJsonMember(WebContentFilteringPolicy),
      ),
    }),
);

export type CreateBrowserSettingsRequest =
  typeof CreateBrowserSettingsRequest.Type;

export const UpdateBrowserSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      browserSettingsArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      browserPolicy: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(2),
            Schema_isMaxCodePoints(131072),
            schemaPattern_3,
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
      webContentFilteringPolicy: Schema_optionalKey(
        optionalRestJsonMember(WebContentFilteringPolicy),
      ),
    }),
);

export type UpdateBrowserSettingsRequest =
  typeof UpdateBrowserSettingsRequest.Type;

export const BrowserSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    browserSettingsArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    associatedPortalArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    ),
    browserPolicy: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(2),
          Schema_isMaxCodePoints(131072),
          schemaPattern_3,
        ),
      ),
    ),
    customerManagedKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    additionalEncryptionContext: Schema_optionalKey(
      optionalRestJsonMember(EncryptionContextMap),
    ),
    webContentFilteringPolicy: Schema_optionalKey(
      optionalRestJsonMember(WebContentFilteringPolicy),
    ),
  }).annotate({ identifier: "BrowserSettings" }),
);

export type BrowserSettings = typeof BrowserSettings.Type;

export const GetPortalResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portal: Schema_optionalKey(optionalRestJsonMember(Portal)),
  }),
);

export type GetPortalResponseContent = typeof GetPortalResponseContent.Type;

export const UpdatePortalResponseContent = GetPortalResponseContent;

export type UpdatePortalResponseContent =
  typeof UpdatePortalResponseContent.Type;

export const ListPortalsResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    portals: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PortalSummary)),
    ),
    nextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(2048),
          schemaPattern_16,
        ),
      ),
    ),
  }),
);

export type ListPortalsResponseContent = typeof ListPortalsResponseContent.Type;

export const LogConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    s3: Schema_optionalKey(optionalRestJsonMember(S3LogConfiguration)),
  }).annotate({ identifier: "LogConfiguration" }),
);

export type LogConfiguration = typeof LogConfiguration.Type;

export const BrandingConfigurationCreateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      logo: IconImageInput,
      wallpaper: Schema_optionalKey(
        optionalRestJsonMember(WallpaperImageInput),
      ),
      favicon: IconImageInput,
      localizedStrings: LocalizedBrandingStringMap,
      colorTheme: ColorTheme,
      termsOfService: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(153600),
          ),
        ),
      ),
    }).annotate({ identifier: "BrandingConfigurationCreateInput" }),
  );

export type BrandingConfigurationCreateInput =
  typeof BrandingConfigurationCreateInput.Type;

export const BrandingConfigurationUpdateInput =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      logo: Schema_optionalKey(optionalRestJsonMember(IconImageInput)),
      wallpaper: Schema_optionalKey(
        optionalRestJsonMember(WallpaperImageInput),
      ),
      favicon: Schema_optionalKey(optionalRestJsonMember(IconImageInput)),
      localizedStrings: Schema_optionalKey(
        optionalRestJsonMember(LocalizedBrandingStringMap),
      ),
      colorTheme: Schema_optionalKey(optionalRestJsonMember(ColorTheme)),
      termsOfService: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMaxCodePoints(153600),
          ),
        ),
      ),
    }).annotate({ identifier: "BrandingConfigurationUpdateInput" }),
  );

export type BrandingConfigurationUpdateInput =
  typeof BrandingConfigurationUpdateInput.Type;

export const InlineRedactionPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    builtInPatternId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_22,
        ),
      ),
    ),
    customPattern: Schema_optionalKey(optionalRestJsonMember(CustomPattern)),
    redactionPlaceHolder: RedactionPlaceHolder,
    enforcedUrls: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            schemaPattern_19,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
      ),
    ),
    exemptUrls: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.annotate({ format: "password" }).check(
            schemaPattern_19,
          ),
        ).check(Schema_isMinLength(1), Schema_isMaxLength(20)),
      ),
    ),
    confidenceLevel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(3).annotate({
            expected: "a value less than or equal to 3",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "InlineRedactionPattern" }),
);

export type InlineRedactionPattern = typeof InlineRedactionPattern.Type;

export const BrandingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    logo: ImageMetadata,
    wallpaper: Schema_optionalKey(optionalRestJsonMember(ImageMetadata)),
    favicon: ImageMetadata,
    localizedStrings: LocalizedBrandingStringMap,
    colorTheme: ColorTheme,
    termsOfService: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMaxCodePoints(153600),
        ),
      ),
    ),
  }).annotate({ identifier: "BrandingConfiguration" }),
);

export type BrandingConfiguration = typeof BrandingConfiguration.Type;

export const GetBrowserSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      browserSettings: Schema_optionalKey(
        optionalRestJsonMember(BrowserSettings),
      ),
    }),
  );

export type GetBrowserSettingsResponseContent =
  typeof GetBrowserSettingsResponseContent.Type;

export const UpdateBrowserSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      browserSettings: BrowserSettings,
    }),
  );

export type UpdateBrowserSettingsResponseContent =
  typeof UpdateBrowserSettingsResponseContent.Type;

export const CreateSessionLoggerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    eventFilter: EventFilter,
    logConfiguration: LogConfiguration,
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    customerManagedKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    additionalEncryptionContext: Schema_optionalKey(
      optionalRestJsonMember(EncryptionContextMap),
    ),
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
  }),
);

export type CreateSessionLoggerRequest = typeof CreateSessionLoggerRequest.Type;

export const UpdateSessionLoggerRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionLoggerArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    eventFilter: Schema_optionalKey(optionalRestJsonMember(EventFilter)),
    logConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LogConfiguration),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type UpdateSessionLoggerRequest = typeof UpdateSessionLoggerRequest.Type;

export const SessionLogger = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionLoggerArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    eventFilter: Schema_optionalKey(optionalRestJsonMember(EventFilter)),
    logConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LogConfiguration),
    ),
    customerManagedKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    additionalEncryptionContext: Schema_optionalKey(
      optionalRestJsonMember(EncryptionContextMap),
    ),
    associatedPortalArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SessionLogger" }),
);

export type SessionLogger = typeof SessionLogger.Type;

export const SessionLoggerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    sessionLoggerArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    logConfiguration: Schema_optionalKey(
      optionalRestJsonMember(LogConfiguration),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "SessionLoggerSummary" }),
);

export type SessionLoggerSummary = typeof SessionLoggerSummary.Type;

export const CreateUserSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    copyAllowed: EnabledType,
    pasteAllowed: EnabledType,
    downloadAllowed: EnabledType,
    uploadAllowed: EnabledType,
    printAllowed: EnabledType,
    tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    disconnectTimeoutInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
    ),
    idleDisconnectTimeoutInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    cookieSynchronizationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CookieSynchronizationConfiguration),
    ),
    customerManagedKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    additionalEncryptionContext: Schema_optionalKey(
      optionalRestJsonMember(EncryptionContextMap),
    ),
    deepLinkAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
    toolbarConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ToolbarConfiguration),
    ),
    brandingConfigurationInput: Schema_optionalKey(
      optionalRestJsonMember(BrandingConfigurationCreateInput),
    ),
    webAuthnAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
  }),
);

export type CreateUserSettingsRequest = typeof CreateUserSettingsRequest.Type;

export const UpdateUserSettingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userSettingsArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    copyAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
    pasteAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
    downloadAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
    uploadAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
    printAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
    disconnectTimeoutInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
    ),
    idleDisconnectTimeoutInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
    ),
    clientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(512)),
      ),
    ),
    cookieSynchronizationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CookieSynchronizationConfiguration),
    ),
    deepLinkAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
    toolbarConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ToolbarConfiguration),
    ),
    brandingConfigurationInput: Schema_optionalKey(
      optionalRestJsonMember(BrandingConfigurationUpdateInput),
    ),
    webAuthnAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
  }),
);

export type UpdateUserSettingsRequest = typeof UpdateUserSettingsRequest.Type;

export const InlineRedactionConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      inlineRedactionPatterns: Schema_Array(InlineRedactionPattern).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(150),
      ),
      globalEnforcedUrls: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              schemaPattern_19,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
        ),
      ),
      globalExemptUrls: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              schemaPattern_19,
            ),
          ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
        ),
      ),
      globalConfidenceLevel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(3).annotate({
              expected: "a value less than or equal to 3",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "InlineRedactionConfiguration" }),
);

export type InlineRedactionConfiguration =
  typeof InlineRedactionConfiguration.Type;

export const UserSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userSettingsArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    associatedPortalArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    ),
    copyAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
    pasteAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
    downloadAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
    uploadAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
    printAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
    disconnectTimeoutInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
    ),
    idleDisconnectTimeoutInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
    ),
    cookieSynchronizationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CookieSynchronizationConfiguration),
    ),
    customerManagedKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    additionalEncryptionContext: Schema_optionalKey(
      optionalRestJsonMember(EncryptionContextMap),
    ),
    deepLinkAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
    toolbarConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ToolbarConfiguration),
    ),
    brandingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(BrandingConfiguration),
    ),
    webAuthnAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
  }).annotate({ identifier: "UserSettings" }),
);

export type UserSettings = typeof UserSettings.Type;

export const UserSettingsSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    userSettingsArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    copyAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
    pasteAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
    downloadAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
    uploadAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
    printAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
    disconnectTimeoutInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(600).annotate({
            expected: "a value less than or equal to 600",
          }),
        ),
      ),
    ),
    idleDisconnectTimeoutInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(60).annotate({
            expected: "a value less than or equal to 60",
          }),
        ),
      ),
    ),
    cookieSynchronizationConfiguration: Schema_optionalKey(
      optionalRestJsonMember(CookieSynchronizationConfiguration),
    ),
    deepLinkAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
    toolbarConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ToolbarConfiguration),
    ),
    brandingConfiguration: Schema_optionalKey(
      optionalRestJsonMember(BrandingConfiguration),
    ),
    webAuthnAllowed: Schema_optionalKey(optionalRestJsonMember(EnabledType)),
  }).annotate({ identifier: "UserSettingsSummary" }),
);

export type UserSettingsSummary = typeof UserSettingsSummary.Type;

export const GetSessionLoggerResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      sessionLogger: Schema_optionalKey(optionalRestJsonMember(SessionLogger)),
    }),
);

export type GetSessionLoggerResponseContent =
  typeof GetSessionLoggerResponseContent.Type;

export const UpdateSessionLoggerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sessionLogger: SessionLogger,
    }),
  );

export type UpdateSessionLoggerResponseContent =
  typeof UpdateSessionLoggerResponseContent.Type;

export const ListSessionLoggersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      sessionLoggers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SessionLoggerSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
    }),
  );

export type ListSessionLoggersResponseContent =
  typeof ListSessionLoggersResponseContent.Type;

export const CreateDataProtectionSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      displayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(200),
          ),
        ),
      ),
      customerManagedKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_2,
          ),
        ),
      ),
      additionalEncryptionContext: Schema_optionalKey(
        optionalRestJsonMember(EncryptionContextMap),
      ),
      inlineRedactionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(InlineRedactionConfiguration),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
    }),
  );

export type CreateDataProtectionSettingsRequest =
  typeof CreateDataProtectionSettingsRequest.Type;

export const UpdateDataProtectionSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dataProtectionSettingsArn: Schema_String.check(
        Schema_isMinCodePoints(20),
        Schema_isMaxCodePoints(2048),
        schemaPattern,
      ),
      inlineRedactionConfiguration: Schema_optionalKey(
        optionalRestJsonMember(InlineRedactionConfiguration),
      ),
      displayName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_4,
          ),
        ),
      ),
      description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
      clientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(512),
          ),
        ),
      ),
    }),
  );

export type UpdateDataProtectionSettingsRequest =
  typeof UpdateDataProtectionSettingsRequest.Type;

export const DataProtectionSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    dataProtectionSettingsArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern,
    ),
    inlineRedactionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(InlineRedactionConfiguration),
    ),
    associatedPortalArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern,
          ),
        ),
      ),
    ),
    displayName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_4,
        ),
      ),
    ),
    description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
    creationDate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    customerManagedKey: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_2,
        ),
      ),
    ),
    additionalEncryptionContext: Schema_optionalKey(
      optionalRestJsonMember(EncryptionContextMap),
    ),
  }).annotate({ identifier: "DataProtectionSettings" }),
);

export type DataProtectionSettings = typeof DataProtectionSettings.Type;

export const GetUserSettingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      userSettings: Schema_optionalKey(optionalRestJsonMember(UserSettings)),
    }),
);

export type GetUserSettingsResponseContent =
  typeof GetUserSettingsResponseContent.Type;

export const UpdateUserSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      userSettings: UserSettings,
    }),
  );

export type UpdateUserSettingsResponseContent =
  typeof UpdateUserSettingsResponseContent.Type;

export const ListUserSettingsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      userSettings: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(UserSettingsSummary)),
      ),
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(2048),
            schemaPattern_16,
          ),
        ),
      ),
    }),
);

export type ListUserSettingsResponseContent =
  typeof ListUserSettingsResponseContent.Type;

export const GetDataProtectionSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dataProtectionSettings: Schema_optionalKey(
        optionalRestJsonMember(DataProtectionSettings),
      ),
    }),
  );

export type GetDataProtectionSettingsResponseContent =
  typeof GetDataProtectionSettingsResponseContent.Type;

export const UpdateDataProtectionSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      dataProtectionSettings: DataProtectionSettings,
    }),
  );

export type UpdateDataProtectionSettingsResponseContent =
  typeof UpdateDataProtectionSettingsResponseContent.Type;
