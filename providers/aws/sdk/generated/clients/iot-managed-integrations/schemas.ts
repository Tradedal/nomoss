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
  Json as Schema_Json,
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9=_-]+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9-_]+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9-_ ]+$", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^$|^(https):\\/\\/.*$", "u")),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:iotmanagedintegrations:[0-9a-zA-Z-]+:[0-9]+:account-association\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z_\\- ]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]*$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:iotmanagedintegrations:[0-9a-zA-Z-]+:[0-9]+:credential-locker\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:[0-9a-zA-Z]+:[0-9a-zA-Z-]+:[0-9]+:[0-9a-zA-Z]+\\/[0-9a-zA-Z._-]+$",
      "u",
    ),
  ),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\p{L}\\p{N} ._-]+$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[*]$|^(managed-thing|credential-locker|provisioning-profile|ota-task|account-association)$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9+*]*$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_.,@-]+$", "u")),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      '^[0-9A-Za-z!#$%&()*\\+\\-;<=>?@^_`{|}~\\/: {},\\\\"]+$',
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9\\s'\\u0022,.:\\\\\\/{$}\\[\\]=_\\-\\+]+$",
      "u",
    ),
  ),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:_-]*$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:iotmanagedintegrations:[0-9a-zA-Z-]+:[0-9]+:managed-thing\\/([0-9a-zA-Z:_-])+$",
      "u",
    ),
  ),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:iotmanagedintegrations:[0-9a-zA-Z-]+:[0-9]+:ota-task\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_21 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^-----BEGIN CERTIFICATE-----.*(.|\\n)*-----END CERTIFICATE-----\\n?$",
      "u",
    ),
  ),
);

const schemaPattern_22 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z_-]+$", "u")),
);

const schemaPattern_23 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:iotmanagedintegrations:[0-9a-zA-Z-]+:[0-9]+:provisioning-profile\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_24 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(http|https):\\/\\/.*$", "u")),
);

const schemaPattern_25 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9._@-]+$", "u")),
);

const schemaPattern_26 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:kms:[0-9a-zA-Z-]+:[0-9]+:key\\/[0-9a-zA-Z-]+$",
      "u",
    ),
  ),
);

const schemaPattern_27 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:iotmanagedintegrations:[0-9a-zA-Z-]+:[0-9]+:device-discovery\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_28 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^([A-Za-z0-9!#$%&()*\\+\\-;<=>?@^_`{|}~])+$", "u"),
  ),
);

const schemaPattern_29 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9]+$", "u")),
);

const schemaPattern_30 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9=_.,@\\+\\-]+$", "u")),
);

const schemaPattern_31 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\s\\S]*$", "u")),
);

const schemaPattern_32 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-zA-Z0-9.]+@(\\d+\\.\\d+(\\.\\d+)?|\\$latest)$",
      "u",
    ),
  ),
);

const schemaPattern_33 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9.]+$", "u")),
);

const schemaPattern_34 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9.,/ -]+$", "u")),
);

const schemaPattern_35 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-z0-9]+$", "u")),
);

const schemaPattern_36 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^(\\d+\\.\\d+(\\.\\d+)?|\\$latest)$", "u"),
  ),
);

const schemaPattern_37 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(arn:aws:lambda:[0-9a-zA-Z-]+:[0-9]+:function:)?([a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?)$",
      "u",
    ),
  ),
);

const schemaPattern_38 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^[a-zA-Z0-9./]+(@\\d+\\.\\d+)?$", "u"),
  ),
);

const schemaPattern_39 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9=_+/-]+$", "u")),
);

const schemaPattern_40 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:iotmanagedintegrations:[0-9a-zA-Z-]+:[0-9]+:(managed-thing|provisioning-profile|ota-task|credential-locker|account-association)\\/[0-9a-zA-Z]+$",
      "u",
    ),
  ),
);

const schemaPattern_41 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9.]+$", "u")),
);

const schemaPattern_42 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\sa-zA-Z0-9_.,@-]+$", "u")),
);

const schemaPattern_43 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9:=_-]+$", "u")),
);

const schemaPattern_44 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Za-z_\\-\\+=\\/:; ]+$", "u")),
);

const schemaPattern_45 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:secretsmanager:[0-9a-zA-Z-]{1,32}:\\d{12}:secret:[A-Za-z0-9/_+=.@-]{8,520}$",
      "u",
    ),
  ),
);

const schemaPattern_46 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-_]+$", "u")),
);

const schemaPattern_47 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^1\\.0\\.0$", "u")),
);

const schemaPattern_48 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9=_.,@\\+\\-/]+$", "u")),
);

const schemaPattern_49 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^0[xX][0-9a-fA-F]+$|^[0-9]+$", "u")),
);

const schemaPattern_50 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[a-zA-Z0-9_.,@/:#-]*", "u")),
);

const schemaPattern_51 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("[a-zA-Z0-9_.,@/:#-]+", "u")),
);

const schemaPattern_52 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9=_. ,@\\+\\-/]+$", "u")),
);

const schemaPattern_53 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp('^[a-zA-Z0-9 _.{}:"-]+$', "u")),
);

const schemaPattern_54 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _.-]+$", "u")),
);

const schemaPattern_55 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^https?:\\/\\/(www\\.)?[-a-zA-Z0-9@:%._\\+~#=]{1,256}\\.[a-zA-Z0-9()]{1,6}([-a-zA-Z0-9()@:%_\\+.~#?&\\/=]*)$",
      "u",
    ),
  ),
);

const schemaPattern_56 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]+$", "u")),
);

const schemaPattern_57 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9\\-._,]+$", "u")),
);

const schemaPattern_58 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[/a-zA-Z0-9\\._ -]+$", "u")),
);

const schemaPattern_59 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(0|[1-9][0-9]*)$", "u")),
);

const schemaPattern_60 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9a-zA-Z._-]+$", "u")),
);

const schemaPattern_61 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[/a-zA-Z]+$", "u")),
);

const schemaPattern_62 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z.]+$", "u")),
);

const schemaPattern_63 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9]+=(?:_[0-9]+)?$", "u")),
);

const schemaPattern_64 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\d+\\.\\d+$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ResourceNotFoundException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceId: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ResourceType: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const ServiceUnavailableException = AccessDeniedException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const ThrottlingException = AccessDeniedException;

export type ThrottlingException = typeof ThrottlingException.Type;

export const UnauthorizedException = AccessDeniedException;

export type UnauthorizedException = typeof UnauthorizedException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const CreateCloudConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type CreateCloudConnectorResponseContent =
  typeof CreateCloudConnectorResponseContent.Type;

export const CreateConnectorDestinationResponseContent =
  CreateCloudConnectorResponseContent;

export type CreateConnectorDestinationResponseContent =
  typeof CreateConnectorDestinationResponseContent.Type;

export const CreateCredentialLockerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_8,
          ),
        ),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(1011),
            schemaPattern_9,
          ),
        ),
      ),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateCredentialLockerResponseContent =
  typeof CreateCredentialLockerResponseContent.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const CreateDestinationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type CreateDestinationResponseContent =
  typeof CreateDestinationResponseContent.Type;

export const CreateEventLogConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_14,
          ),
        ),
      ),
    }),
  );

export type CreateEventLogConfigurationResponseContent =
  typeof CreateEventLogConfigurationResponseContent.Type;

export const CreateManagedThingResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_18,
          ),
        ),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(1011),
            schemaPattern_19,
          ),
        ),
      ),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type CreateManagedThingResponseContent =
  typeof CreateManagedThingResponseContent.Type;

export const CreateOtaTaskResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TaskId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_14,
          ),
        ),
      ),
      TaskArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(1011),
            schemaPattern_20,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type CreateOtaTaskResponseContent =
  typeof CreateOtaTaskResponseContent.Type;

export const CreateOtaTaskConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TaskConfigurationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_8,
          ),
        ),
      ),
    }),
  );

export type CreateOtaTaskConfigurationResponseContent =
  typeof CreateOtaTaskConfigurationResponseContent.Type;

export const DeleteAccountAssociationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AccountAssociationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
    }),
);

export type DeleteAccountAssociationRequest =
  typeof DeleteAccountAssociationRequest.Type;

export const DeleteCloudConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
    }),
);

export type DeleteCloudConnectorRequest =
  typeof DeleteCloudConnectorRequest.Type;

export const DeleteConnectorDestinationRequest = DeleteCloudConnectorRequest;

export type DeleteConnectorDestinationRequest =
  typeof DeleteConnectorDestinationRequest.Type;

export const DeleteCredentialLockerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_8,
      ),
    }),
);

export type DeleteCredentialLockerRequest =
  typeof DeleteCredentialLockerRequest.Type;

export const DeleteDestinationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_11,
    ),
  }),
);

export type DeleteDestinationRequest = typeof DeleteDestinationRequest.Type;

export const DeleteEventLogConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_14,
      ),
    }),
  );

export type DeleteEventLogConfigurationRequest =
  typeof DeleteEventLogConfigurationRequest.Type;

export const DeleteManagedThingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_18,
    ),
    Force: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }),
);

export type DeleteManagedThingRequest = typeof DeleteManagedThingRequest.Type;

export const DeleteOtaTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern_14,
    ),
  }),
);

export type DeleteOtaTaskRequest = typeof DeleteOtaTaskRequest.Type;

export const LimitExceededException = AccessDeniedException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const DeleteOtaTaskConfigurationRequest = DeleteCredentialLockerRequest;

export type DeleteOtaTaskConfigurationRequest =
  typeof DeleteOtaTaskConfigurationRequest.Type;

export const DeleteProvisioningProfileRequest = DeleteCloudConnectorRequest;

export type DeleteProvisioningProfileRequest =
  typeof DeleteProvisioningProfileRequest.Type;

export const DeregisterAccountAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ManagedThingId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_18,
      ),
      AccountAssociationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
    }),
  );

export type DeregisterAccountAssociationRequest =
  typeof DeregisterAccountAssociationRequest.Type;

export const GetAccountAssociationRequest = DeleteAccountAssociationRequest;

export type GetAccountAssociationRequest =
  typeof GetAccountAssociationRequest.Type;

export const GetCloudConnectorRequest = DeleteCloudConnectorRequest;

export type GetCloudConnectorRequest = typeof GetCloudConnectorRequest.Type;

export const GetConnectorDestinationRequest = DeleteCloudConnectorRequest;

export type GetConnectorDestinationRequest =
  typeof GetConnectorDestinationRequest.Type;

export const GetCredentialLockerRequest = DeleteCredentialLockerRequest;

export type GetCredentialLockerRequest = typeof GetCredentialLockerRequest.Type;

export const GetCustomEndpointRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type GetCustomEndpointRequest = typeof GetCustomEndpointRequest.Type;

export const GetCustomEndpointResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EndpointAddress: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_25,
      ),
    }),
  );

export type GetCustomEndpointResponseContent =
  typeof GetCustomEndpointResponseContent.Type;

export const GetDefaultEncryptionConfigurationRequest =
  GetCustomEndpointRequest;

export type GetDefaultEncryptionConfigurationRequest =
  typeof GetDefaultEncryptionConfigurationRequest.Type;

export const InternalFailureException = AccessDeniedException;

export type InternalFailureException = typeof InternalFailureException.Type;

export const GetDestinationRequest = DeleteDestinationRequest;

export type GetDestinationRequest = typeof GetDestinationRequest.Type;

export const GetDeviceDiscoveryRequest = DeleteOtaTaskRequest;

export type GetDeviceDiscoveryRequest = typeof GetDeviceDiscoveryRequest.Type;

export const GetEventLogConfigurationRequest =
  DeleteEventLogConfigurationRequest;

export type GetEventLogConfigurationRequest =
  typeof GetEventLogConfigurationRequest.Type;

export const GetHubConfigurationRequest = GetCustomEndpointRequest;

export type GetHubConfigurationRequest = typeof GetHubConfigurationRequest.Type;

export const GetHubConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HubTokenTimerExpirySettingInSeconds: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
      UpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetHubConfigurationResponseContent =
  typeof GetHubConfigurationResponseContent.Type;

export const GetManagedThingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_18,
    ),
  }),
);

export type GetManagedThingRequest = typeof GetManagedThingRequest.Type;

export const GetManagedThingCapabilitiesRequest = GetManagedThingRequest;

export type GetManagedThingCapabilitiesRequest =
  typeof GetManagedThingCapabilitiesRequest.Type;

export const GetManagedThingCertificateRequest = GetManagedThingRequest;

export type GetManagedThingCertificateRequest =
  typeof GetManagedThingCertificateRequest.Type;

export const GetManagedThingCertificateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ManagedThingId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_18,
          ),
        ),
      ),
      CertificatePem: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65536),
            schemaPattern_31,
          ),
        ),
      ),
    }),
  );

export type GetManagedThingCertificateResponseContent =
  typeof GetManagedThingCertificateResponseContent.Type;

export const GetManagedThingConnectivityDataRequest = GetManagedThingRequest;

export type GetManagedThingConnectivityDataRequest =
  typeof GetManagedThingConnectivityDataRequest.Type;

export const GetManagedThingMetaDataRequest = GetManagedThingRequest;

export type GetManagedThingMetaDataRequest =
  typeof GetManagedThingMetaDataRequest.Type;

export const GetManagedThingStateRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ManagedThingId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_18,
      ),
    }),
);

export type GetManagedThingStateRequest =
  typeof GetManagedThingStateRequest.Type;

export const GetOtaTaskRequest = DeleteOtaTaskRequest;

export type GetOtaTaskRequest = typeof GetOtaTaskRequest.Type;

export const GetOtaTaskConfigurationRequest = DeleteCredentialLockerRequest;

export type GetOtaTaskConfigurationRequest =
  typeof GetOtaTaskConfigurationRequest.Type;

export const GetProvisioningProfileRequest = DeleteCloudConnectorRequest;

export type GetProvisioningProfileRequest =
  typeof GetProvisioningProfileRequest.Type;

export const GetRuntimeLogConfigurationRequest = GetManagedThingStateRequest;

export type GetRuntimeLogConfigurationRequest =
  typeof GetRuntimeLogConfigurationRequest.Type;

export const ListAccountAssociationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConnectorDestinationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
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
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type ListAccountAssociationsRequest =
  typeof ListAccountAssociationsRequest.Type;

export const ListConnectorDestinationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CloudConnectorId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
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
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
  );

export type ListConnectorDestinationsRequest =
  typeof ListConnectorDestinationsRequest.Type;

export const ListCredentialLockersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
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
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
);

export type ListCredentialLockersRequest =
  typeof ListCredentialLockersRequest.Type;

export const ListDestinationsRequest = ListCredentialLockersRequest;

export type ListDestinationsRequest = typeof ListDestinationsRequest.Type;

export const ListDiscoveredDevicesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_14,
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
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
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
);

export type ListDiscoveredDevicesRequest =
  typeof ListDiscoveredDevicesRequest.Type;

export const ListEventLogConfigurationsRequest = ListCredentialLockersRequest;

export type ListEventLogConfigurationsRequest =
  typeof ListEventLogConfigurationsRequest.Type;

export const ListManagedThingAccountAssociationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ManagedThingId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_18,
          ),
        ),
      ),
      AccountAssociationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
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
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListManagedThingAccountAssociationsRequest =
  typeof ListManagedThingAccountAssociationsRequest.Type;

export const ListManagedThingSchemasRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_18,
      ),
      EndpointIdFilter: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      CapabilityIdFilter: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_38,
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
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
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
);

export type ListManagedThingSchemasRequest =
  typeof ListManagedThingSchemasRequest.Type;

export const ListNotificationConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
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
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListNotificationConfigurationsRequest =
  typeof ListNotificationConfigurationsRequest.Type;

export const ListOtaTaskConfigurationsRequest = ListCredentialLockersRequest;

export type ListOtaTaskConfigurationsRequest =
  typeof ListOtaTaskConfigurationsRequest.Type;

export const ListOtaTaskExecutionsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_14,
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern_39,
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
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
    }),
);

export type ListOtaTaskExecutionsRequest =
  typeof ListOtaTaskExecutionsRequest.Type;

export const ListOtaTasksRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65535),
          schemaPattern_39,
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
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }),
);

export type ListOtaTasksRequest = typeof ListOtaTasksRequest.Type;

export const ListProvisioningProfilesRequest = ListCredentialLockersRequest;

export type ListProvisioningProfilesRequest =
  typeof ListProvisioningProfilesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern_40,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const InvalidRequestException = AccessDeniedException;

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const PutHubConfigurationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HubTokenTimerExpirySettingInSeconds: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
    ),
  }),
);

export type PutHubConfigurationRequest = typeof PutHubConfigurationRequest.Type;

export const PutHubConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      HubTokenTimerExpirySettingInSeconds: Schema_optionalKey(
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

export type PutHubConfigurationResponseContent =
  typeof PutHubConfigurationResponseContent.Type;

export const RegisterAccountAssociationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ManagedThingId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_18,
      ),
      AccountAssociationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      DeviceDiscoveryId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_14,
      ),
    }),
  );

export type RegisterAccountAssociationRequest =
  typeof RegisterAccountAssociationRequest.Type;

export const RegisterAccountAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountAssociationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      DeviceDiscoveryId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_14,
          ),
        ),
      ),
      ManagedThingId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_18,
          ),
        ),
      ),
    }),
  );

export type RegisterAccountAssociationResponseContent =
  typeof RegisterAccountAssociationResponseContent.Type;

export const RegisterCustomEndpointRequest = GetCustomEndpointRequest;

export type RegisterCustomEndpointRequest =
  typeof RegisterCustomEndpointRequest.Type;

export const RegisterCustomEndpointResponseContent =
  GetCustomEndpointResponseContent;

export type RegisterCustomEndpointResponseContent =
  typeof RegisterCustomEndpointResponseContent.Type;

export const ResetRuntimeLogConfigurationRequest = GetManagedThingStateRequest;

export type ResetRuntimeLogConfigurationRequest =
  typeof ResetRuntimeLogConfigurationRequest.Type;

export const SendConnectorEventResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConnectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
    }),
  );

export type SendConnectorEventResponseContent =
  typeof SendConnectorEventResponseContent.Type;

export const SendManagedThingCommandResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TraceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_43,
          ),
        ),
      ),
    }),
  );

export type SendManagedThingCommandResponseContent =
  typeof SendManagedThingCommandResponseContent.Type;

export const StartAccountAssociationRefreshRequest =
  DeleteAccountAssociationRequest;

export type StartAccountAssociationRefreshRequest =
  typeof StartAccountAssociationRefreshRequest.Type;

export const StartAccountAssociationRefreshResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OAuthAuthorizationUrl: Schema_String.annotate({
        format: "password",
        default: "",
      }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_4,
      ),
    }),
  );

export type StartAccountAssociationRefreshResponseContent =
  typeof StartAccountAssociationRefreshResponseContent.Type;

export const StartDeviceDiscoveryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_14,
          ),
        ),
      ),
      StartedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type StartDeviceDiscoveryResponseContent =
  typeof StartDeviceDiscoveryResponseContent.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern_40,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateAccountAssociationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      AccountAssociationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_3,
          ),
        ),
      ),
    }),
);

export type UpdateAccountAssociationRequest =
  typeof UpdateAccountAssociationRequest.Type;

export const UpdateCloudConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
    }),
);

export type UpdateCloudConnectorRequest =
  typeof UpdateCloudConnectorRequest.Type;

export const UpdateOtaTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern_14,
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    TaskConfigurationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_8,
        ),
      ),
    ),
  }),
);

export type UpdateOtaTaskRequest = typeof UpdateOtaTaskRequest.Type;

export const TagsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMinCodePoints(0), Schema_isMaxCodePoints(256)),
  )
    .annotate({ format: "password" })
    .check(
      Schema_isMinProperties(1).annotate({
        expected: "a value with at least 1 entry",
      }),
      Schema_isMaxProperties(50).annotate({
        expected: "a value with at most 50 entries",
      }),
      Schema_isPropertyNames(
        Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
      ).annotate({
        identifier: "TagsMap",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type TagsMap = typeof TagsMap.Type;

export const GeneralAuthorizationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthMaterialName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_39,
        ),
      ),
    ),
  }).annotate({ identifier: "GeneralAuthorizationName" }),
);

export type GeneralAuthorizationName = typeof GeneralAuthorizationName.Type;

export const AssociationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AssociationState" }),
);

export type AssociationState = typeof AssociationState.Type;

export const EndpointType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EndpointType" }),
);

export type EndpointType = typeof EndpointType.Type;

export const AuthType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthType" }),
);

export type AuthType = typeof AuthType.Type;

export const SecretsManager = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_45,
    ),
    versionId: Schema_String.check(
      Schema_isMinCodePoints(32),
      Schema_isMaxCodePoints(64),
      schemaPattern_46,
    ),
  }).annotate({ identifier: "SecretsManager" }),
);

export type SecretsManager = typeof SecretsManager.Type;

export const DeliveryDestinationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeliveryDestinationType" }),
);

export type DeliveryDestinationType = typeof DeliveryDestinationType.Type;

export const LogLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LogLevel" }),
);

export type LogLevel = typeof LogLevel.Type;

export const Role = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Role" }),
);

export type Role = typeof Role.Type;

export const AuthMaterialType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AuthMaterialType" }),
);

export type AuthMaterialType = typeof AuthMaterialType.Type;

export const WiFiSimpleSetupConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      EnableAsProvisioner: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      EnableAsProvisionee: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      TimeoutInMinutes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(5).annotate({
              expected: "a value greater than or equal to 5",
            }),
            Schema_isLessThanOrEqualTo(15).annotate({
              expected: "a value less than or equal to 15",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "WiFiSimpleSetupConfiguration" }),
);

export type WiFiSimpleSetupConfiguration =
  typeof WiFiSimpleSetupConfiguration.Type;

export const MetaData = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(Schema_isMaxCodePoints(800), schemaPattern_50),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMaxCodePoints(128), schemaPattern_51),
    ).annotate({
      identifier: "MetaData",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MetaData = typeof MetaData.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const OtaProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OtaProtocol" }),
);

export type OtaProtocol = typeof OtaProtocol.Type;

export const OtaMechanism = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OtaMechanism" }),
);

export type OtaMechanism = typeof OtaMechanism.Type;

export const OtaType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OtaType" }),
);

export type OtaType = typeof OtaType.Type;

export const ProvisioningType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProvisioningType" }),
);

export type ProvisioningType = typeof ProvisioningType.Type;

export const ProvisioningProfileStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProvisioningProfileStatus" }),
);

export type ProvisioningProfileStatus = typeof ProvisioningProfileStatus.Type;

export const CloudConnectorType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CloudConnectorType" }),
);

export type CloudConnectorType = typeof CloudConnectorType.Type;

export const EncryptionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "EncryptionType" }),
);

export type EncryptionType = typeof EncryptionType.Type;

export const DiscoveryType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DiscoveryType" }),
);

export type DiscoveryType = typeof DiscoveryType.Type;

export const DeviceDiscoveryStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DeviceDiscoveryStatus" }),
);

export type DeviceDiscoveryStatus = typeof DeviceDiscoveryStatus.Type;

export const ProvisioningStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProvisioningStatus" }),
);

export type ProvisioningStatus = typeof ProvisioningStatus.Type;

export const HubNetworkMode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "HubNetworkMode" }),
);

export type HubNetworkMode = typeof HubNetworkMode.Type;

export const DisconnectReasonValue = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DisconnectReasonValue" }),
);

export type DisconnectReasonValue = typeof DisconnectReasonValue.Type;

export const TaskProcessingDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NumberOfCanceledThings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NumberOfFailedThings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    NumberOfInProgressThings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfQueuedThings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfRejectedThings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfRemovedThings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfSucceededThings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    numberOfTimedOutThings: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    processingTargets: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "TaskProcessingDetails" }),
);

export type TaskProcessingDetails = typeof TaskProcessingDetails.Type;

export const OtaStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OtaStatus" }),
);

export type OtaStatus = typeof OtaStatus.Type;

export const SchemaVersionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SchemaVersionType" }),
);

export type SchemaVersionType = typeof SchemaVersionType.Type;

export const SchemaVersionFormat = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SchemaVersionFormat" }),
);

export type SchemaVersionFormat = typeof SchemaVersionFormat.Type;

export const SchemaVersionVisibility = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SchemaVersionVisibility" }),
);

export type SchemaVersionVisibility = typeof SchemaVersionVisibility.Type;

export const ConnectorDestinationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
      CloudConnectorId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
    }).annotate({ identifier: "ConnectorDestinationSummary" }),
);

export type ConnectorDestinationSummary =
  typeof ConnectorDestinationSummary.Type;

export const CredentialLockerSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_8,
        ),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(1011),
          schemaPattern_9,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "CredentialLockerSummary" }),
);

export type CredentialLockerSummary = typeof CredentialLockerSummary.Type;

export const ManagedThingSchemaListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndpointId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    CapabilityId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_38,
        ),
      ),
    ),
    Schema: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "ManagedThingSchemaListItem" }),
);

export type ManagedThingSchemaListItem = typeof ManagedThingSchemaListItem.Type;

export const OtaTaskConfigurationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      TaskConfigurationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_8,
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }).annotate({ identifier: "OtaTaskConfigurationSummary" }),
);

export type OtaTaskConfigurationSummary =
  typeof OtaTaskConfigurationSummary.Type;

export const ConnectorEventOperation = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConnectorEventOperation" }),
);

export type ConnectorEventOperation = typeof ConnectorEventOperation.Type;

export const CustomProtocolDetail = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_53,
    ),
  ).check(
    Schema_isMaxProperties(50).annotate({
      expected: "a value with at most 50 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_54,
      ),
    ).annotate({
      identifier: "CustomProtocolDetail",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type CustomProtocolDetail = typeof CustomProtocolDetail.Type;

export const DiscoveryAuthMaterialType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DiscoveryAuthMaterialType" }),
);

export type DiscoveryAuthMaterialType = typeof DiscoveryAuthMaterialType.Type;

export const ProtocolType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProtocolType" }),
);

export type ProtocolType = typeof ProtocolType.Type;

export const LambdaConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    arn: Schema_String.check(schemaPattern_37),
  }).annotate({ identifier: "LambdaConfig" }),
);

export type LambdaConfig = typeof LambdaConfig.Type;

export const SchedulingConfigEndBehavior = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SchedulingConfigEndBehavior" }),
);

export type SchedulingConfigEndBehavior =
  typeof SchedulingConfigEndBehavior.Type;

export const ScheduleMaintenanceWindow = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DurationInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(1430).annotate({
            expected: "a value less than or equal to 1430",
          }),
        ),
      ),
    ),
    StartTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ScheduleMaintenanceWindow" }),
);

export type ScheduleMaintenanceWindow = typeof ScheduleMaintenanceWindow.Type;

export const OtaTaskTimeoutConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InProgressTimeoutInMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(10080).annotate({
            expected: "a value less than or equal to 10080",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "OtaTaskTimeoutConfig" }),
);

export type OtaTaskTimeoutConfig = typeof OtaTaskTimeoutConfig.Type;

export const ConfigurationError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    code: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_56,
        ),
      ),
    ),
    message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65535),
          schemaPattern_57,
        ),
      ),
    ),
  }).annotate({ identifier: "ConfigurationError" }),
);

export type ConfigurationError = typeof ConfigurationError.Type;

export const ConfigurationState = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ConfigurationState" }),
);

export type ConfigurationState = typeof ConfigurationState.Type;

export const StateCapability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(7),
      Schema_isMaxCodePoints(128),
      schemaPattern_32,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_58,
    ),
    version: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_59,
    ),
    properties: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Json.annotate({ expected: "JSON value", format: "password" }),
      ),
    ),
  }).annotate({ identifier: "StateCapability" }),
);

export type StateCapability = typeof StateCapability.Type;

export const DiscoveryModification = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "DiscoveryModification" }),
);

export type DiscoveryModification = typeof DiscoveryModification.Type;

export const ManagedThingAssociationStatus = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "ManagedThingAssociationStatus" }),
);

export type ManagedThingAssociationStatus =
  typeof ManagedThingAssociationStatus.Type;

export const TokenEndpointAuthenticationScheme =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({ identifier: "TokenEndpointAuthenticationScheme" }),
  );

export type TokenEndpointAuthenticationScheme =
  typeof TokenEndpointAuthenticationScheme.Type;

export const ProactiveRefreshTokenRenewal = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      enabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      DaysBeforeRenewal: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(30).annotate({
              expected: "a value greater than or equal to 30",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "ProactiveRefreshTokenRenewal" }),
);

export type ProactiveRefreshTokenRenewal =
  typeof ProactiveRefreshTokenRenewal.Type;

export const CapabilityReportCapability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(7),
      Schema_isMaxCodePoints(128),
      schemaPattern_32,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_58,
    ),
    version: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_59,
    ),
    properties: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_58,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
    actions: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_58,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
    events: Schema_Array(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_58,
      ),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
  }).annotate({ identifier: "CapabilityReportCapability" }),
);

export type CapabilityReportCapability = typeof CapabilityReportCapability.Type;

export const RetryCriteriaFailureType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "RetryCriteriaFailureType" }),
);

export type RetryCriteriaFailureType = typeof RetryCriteriaFailureType.Type;

export const OtaTaskExecutionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OtaTaskExecutionStatus" }),
);

export type OtaTaskExecutionStatus = typeof OtaTaskExecutionStatus.Type;

export const MatterCommands = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value", format: "password" }),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(5).annotate({
      expected: "a value with at most 5 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(24),
        schemaPattern_49,
      ),
    ).annotate({
      identifier: "MatterCommands",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MatterCommands = typeof MatterCommands.Type;

export const MatterEvents = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value", format: "password" }),
  ).check(
    Schema_isMinProperties(1).annotate({
      expected: "a value with at least 1 entry",
    }),
    Schema_isMaxProperties(5).annotate({
      expected: "a value with at most 5 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(24),
        schemaPattern_49,
      ),
    ).annotate({
      identifier: "MatterEvents",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MatterEvents = typeof MatterEvents.Type;

export const CapabilityAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    name: Schema_String.check(schemaPattern_61),
    ref: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_62)),
    ),
    actionTraceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(16),
          Schema_isMaxCodePoints(20),
          schemaPattern_63,
        ),
      ),
    ),
    parameters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Json.annotate({ expected: "JSON value", format: "password" }),
      ),
    ),
  }).annotate({ identifier: "CapabilityAction" }),
);

export type CapabilityAction = typeof CapabilityAction.Type;

export const AbortCriteriaAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AbortCriteriaAction" }),
);

export type AbortCriteriaAction = typeof AbortCriteriaAction.Type;

export const AbortCriteriaFailureType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AbortCriteriaFailureType" }),
);

export type AbortCriteriaFailureType = typeof AbortCriteriaFailureType.Type;

export const RolloutRateIncreaseCriteria = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      numberOfNotifiedThings: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
      numberOfSucceededThings: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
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
    }).annotate({ identifier: "RolloutRateIncreaseCriteria" }),
);

export type RolloutRateIncreaseCriteria =
  typeof RolloutRateIncreaseCriteria.Type;

export const MatterCapabilityReportAttribute = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(24),
            schemaPattern_49,
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_58,
          ),
        ),
      ),
      value: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
      ),
    }).annotate({ identifier: "MatterCapabilityReportAttribute" }),
);

export type MatterCapabilityReportAttribute =
  typeof MatterCapabilityReportAttribute.Type;

export const CreateCredentialLockerRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
);

export type CreateCredentialLockerRequest =
  typeof CreateCredentialLockerRequest.Type;

export const GetCredentialLockerResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_8,
          ),
        ),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(1011),
            schemaPattern_9,
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type GetCredentialLockerResponseContent =
  typeof GetCredentialLockerResponseContent.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(200),
      schemaPattern_40,
    ),
    Tags: TagsMap,
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateAccountAssociationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      ConnectorDestinationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_3,
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      GeneralAuthorization: Schema_optionalKey(
        optionalRestJsonMember(GeneralAuthorizationName),
      ),
    }),
);

export type CreateAccountAssociationRequest =
  typeof CreateAccountAssociationRequest.Type;

export const CreateAccountAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      OAuthAuthorizationUrl: Schema_String.annotate({
        format: "password",
        default: "",
      }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      AccountAssociationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      AssociationState: AssociationState,
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(67),
            Schema_isMaxCodePoints(1011),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type CreateAccountAssociationResponseContent =
  typeof CreateAccountAssociationResponseContent.Type;

export const GetAccountAssociationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountAssociationId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      AssociationState: AssociationState,
      ErrorMessage: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_3,
          ),
        ),
      ),
      ConnectorDestinationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(4096),
            schemaPattern_3,
          ),
        ),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(67),
            Schema_isMaxCodePoints(1011),
            schemaPattern_6,
          ),
        ),
      ),
      OAuthAuthorizationUrl: Schema_String.annotate({
        format: "password",
        default: "",
      }).check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_4,
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      GeneralAuthorization: Schema_optionalKey(
        optionalRestJsonMember(GeneralAuthorizationName),
      ),
    }),
  );

export type GetAccountAssociationResponseContent =
  typeof GetAccountAssociationResponseContent.Type;

export const AccountAssociationItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AccountAssociationId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    AssociationState: AssociationState,
    ErrorMessage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_3,
        ),
      ),
    ),
    ConnectorDestinationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(4096),
          schemaPattern_3,
        ),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(67),
          Schema_isMaxCodePoints(1011),
          schemaPattern_6,
        ),
      ),
    ),
  }).annotate({ identifier: "AccountAssociationItem" }),
);

export type AccountAssociationItem = typeof AccountAssociationItem.Type;

export const AuthMaterial = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SecretsManager: SecretsManager,
    AuthMaterialName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_39,
    ),
  }).annotate({ identifier: "AuthMaterial" }),
);

export type AuthMaterial = typeof AuthMaterial.Type;

export const CreateDestinationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DeliveryDestinationArn: Schema_String.check(
      Schema_isMinCodePoints(20),
      Schema_isMaxCodePoints(2048),
      schemaPattern_10,
    ),
    DeliveryDestinationType: DeliveryDestinationType,
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_11,
    ),
    RoleArn: Schema_String,
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateDestinationRequest = typeof CreateDestinationRequest.Type;

export const GetDestinationResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
      DeliveryDestinationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(20),
            Schema_isMaxCodePoints(2048),
            schemaPattern_10,
          ),
        ),
      ),
      DeliveryDestinationType: Schema_optionalKey(
        optionalRestJsonMember(DeliveryDestinationType),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_11,
          ),
        ),
      ),
      RoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      UpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
);

export type GetDestinationResponseContent =
  typeof GetDestinationResponseContent.Type;

export const UpdateDestinationRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_11,
    ),
    DeliveryDestinationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
    DeliveryDestinationType: Schema_optionalKey(
      optionalRestJsonMember(DeliveryDestinationType),
    ),
    RoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
  }),
);

export type UpdateDestinationRequest = typeof UpdateDestinationRequest.Type;

export const DestinationSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    DeliveryDestinationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(20),
          Schema_isMaxCodePoints(2048),
          schemaPattern_10,
        ),
      ),
    ),
    DeliveryDestinationType: Schema_optionalKey(
      optionalRestJsonMember(DeliveryDestinationType),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_11,
        ),
      ),
    ),
    RoleArn: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "DestinationSummary" }),
);

export type DestinationSummary = typeof DestinationSummary.Type;

export const CreateEventLogConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ResourceType: Schema_String.check(schemaPattern_12),
      ResourceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_13,
          ),
        ),
      ),
      EventLogLevel: LogLevel,
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type CreateEventLogConfigurationRequest =
  typeof CreateEventLogConfigurationRequest.Type;

export const GetEventLogConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_14,
          ),
        ),
      ),
      ResourceType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      ResourceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_13,
          ),
        ),
      ),
      EventLogLevel: Schema_optionalKey(optionalRestJsonMember(LogLevel)),
    }),
  );

export type GetEventLogConfigurationResponseContent =
  typeof GetEventLogConfigurationResponseContent.Type;

export const UpdateEventLogConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_14,
      ),
      EventLogLevel: LogLevel,
    }),
  );

export type UpdateEventLogConfigurationRequest =
  typeof UpdateEventLogConfigurationRequest.Type;

export const RuntimeLogConfigurations = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    LogLevel: Schema_optionalKey(optionalRestJsonMember(LogLevel)),
    LogFlushLevel: Schema_optionalKey(optionalRestJsonMember(LogLevel)),
    LocalStoreLocation: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    LocalStoreFileRotationMaxFiles: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    LocalStoreFileRotationMaxBytes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    UploadLog: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    UploadPeriodMinutes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    DeleteLocalStoreAfterUpload: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "RuntimeLogConfigurations" }),
);

export type RuntimeLogConfigurations = typeof RuntimeLogConfigurations.Type;

export const EventLogConfigurationSummary = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_14,
          ),
        ),
      ),
      ResourceType: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      ResourceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_13,
          ),
        ),
      ),
      EventLogLevel: Schema_optionalKey(optionalRestJsonMember(LogLevel)),
    }).annotate({ identifier: "EventLogConfigurationSummary" }),
);

export type EventLogConfigurationSummary =
  typeof EventLogConfigurationSummary.Type;

export const GetManagedThingMetaDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ManagedThingId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_18,
          ),
        ),
      ),
      MetaData: Schema_optionalKey(optionalRestJsonMember(MetaData)),
    }),
  );

export type GetManagedThingMetaDataResponseContent =
  typeof GetManagedThingMetaDataResponseContent.Type;

export const CreateNotificationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EventType: EventType,
      DestinationName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_11,
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type CreateNotificationConfigurationRequest =
  typeof CreateNotificationConfigurationRequest.Type;

export const CreateNotificationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EventType: Schema_optionalKey(optionalRestJsonMember(EventType)),
    }),
  );

export type CreateNotificationConfigurationResponseContent =
  typeof CreateNotificationConfigurationResponseContent.Type;

export const DeleteNotificationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EventType: EventType,
    }),
  );

export type DeleteNotificationConfigurationRequest =
  typeof DeleteNotificationConfigurationRequest.Type;

export const GetNotificationConfigurationRequest =
  DeleteNotificationConfigurationRequest;

export type GetNotificationConfigurationRequest =
  typeof GetNotificationConfigurationRequest.Type;

export const GetNotificationConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EventType: Schema_optionalKey(optionalRestJsonMember(EventType)),
      DestinationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_11,
          ),
        ),
      ),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      UpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type GetNotificationConfigurationResponseContent =
  typeof GetNotificationConfigurationResponseContent.Type;

export const UpdateNotificationConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EventType: EventType,
      DestinationName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_11,
      ),
    }),
  );

export type UpdateNotificationConfigurationRequest =
  typeof UpdateNotificationConfigurationRequest.Type;

export const NotificationConfigurationSummary =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EventType: Schema_optionalKey(optionalRestJsonMember(EventType)),
      DestinationName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_11,
          ),
        ),
      ),
    }).annotate({ identifier: "NotificationConfigurationSummary" }),
  );

export type NotificationConfigurationSummary =
  typeof NotificationConfigurationSummary.Type;

export const CreateProvisioningProfileRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProvisioningType: ProvisioningType,
      CaCertificate: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            schemaPattern_21,
          ),
        ),
      ),
      ClaimCertificate: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(36),
            schemaPattern_22,
          ),
        ),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type CreateProvisioningProfileRequest =
  typeof CreateProvisioningProfileRequest.Type;

export const CreateProvisioningProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(64),
            schemaPattern_23,
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(36),
            schemaPattern_22,
          ),
        ),
      ),
      ProvisioningType: Schema_optionalKey(
        optionalRestJsonMember(ProvisioningType),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(ProvisioningProfileStatus),
      ),
      ClaimCertificate: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      ClaimCertificatePrivateKey: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
    }),
  );

export type CreateProvisioningProfileResponseContent =
  typeof CreateProvisioningProfileResponseContent.Type;

export const GetProvisioningProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(64),
            schemaPattern_23,
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(36),
            schemaPattern_22,
          ),
        ),
      ),
      ProvisioningType: Schema_optionalKey(
        optionalRestJsonMember(ProvisioningType),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      Status: Schema_optionalKey(
        optionalRestJsonMember(ProvisioningProfileStatus),
      ),
      ClaimCertificate: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type GetProvisioningProfileResponseContent =
  typeof GetProvisioningProfileResponseContent.Type;

export const ProvisioningProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(36),
          schemaPattern_22,
        ),
      ),
    ),
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(64),
          schemaPattern_23,
        ),
      ),
    ),
    ProvisioningType: Schema_optionalKey(
      optionalRestJsonMember(ProvisioningType),
    ),
    Status: Schema_optionalKey(
      optionalRestJsonMember(ProvisioningProfileStatus),
    ),
  }).annotate({ identifier: "ProvisioningProfileSummary" }),
);

export type ProvisioningProfileSummary = typeof ProvisioningProfileSummary.Type;

export const ListCloudConnectorsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: Schema_optionalKey(optionalRestJsonMember(CloudConnectorType)),
    LambdaArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_37)),
    ),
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
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65535),
          schemaPattern,
        ),
      ),
    ),
  }),
);

export type ListCloudConnectorsRequest = typeof ListCloudConnectorsRequest.Type;

export const PutDefaultEncryptionConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      encryptionType: EncryptionType,
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_26,
          ),
        ),
      ),
    }),
  );

export type PutDefaultEncryptionConfigurationRequest =
  typeof PutDefaultEncryptionConfigurationRequest.Type;

export const GetDeviceDiscoveryResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(200),
        schemaPattern_14,
      ),
      Arn: Schema_String.check(schemaPattern_27),
      DiscoveryType: DiscoveryType,
      Status: DeviceDiscoveryStatus,
      StartedAt: Schema_Number.annotate({ format: "double" }).check(
        Schema_isFinite(),
      ),
      ControllerId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_18,
          ),
        ),
      ),
      ConnectorAssociationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      AccountAssociationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      FinishedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    }),
  );

export type GetDeviceDiscoveryResponseContent =
  typeof GetDeviceDiscoveryResponseContent.Type;

export const ListDeviceDiscoveriesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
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
            Schema_isLessThanOrEqualTo(1000).annotate({
              expected: "a value less than or equal to 1000",
            }),
          ),
        ),
      ),
      TypeFilter: Schema_optionalKey(optionalRestJsonMember(DiscoveryType)),
      StatusFilter: Schema_optionalKey(
        optionalRestJsonMember(DeviceDiscoveryStatus),
      ),
    }),
);

export type ListDeviceDiscoveriesRequest =
  typeof ListDeviceDiscoveriesRequest.Type;

export const DeviceDiscoverySummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
          schemaPattern_14,
        ),
      ),
    ),
    DiscoveryType: Schema_optionalKey(optionalRestJsonMember(DiscoveryType)),
    Status: Schema_optionalKey(optionalRestJsonMember(DeviceDiscoveryStatus)),
  }).annotate({ identifier: "DeviceDiscoverySummary" }),
);

export type DeviceDiscoverySummary = typeof DeviceDiscoverySummary.Type;

export const ListManagedThingsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OwnerFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_15,
        ),
      ),
    ),
    CredentialLockerFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_8,
        ),
      ),
    ),
    RoleFilter: Schema_optionalKey(optionalRestJsonMember(Role)),
    ParentControllerIdentifierFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_14,
        ),
      ),
    ),
    ConnectorPolicyIdFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    ConnectorDestinationIdFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    ConnectorDeviceIdFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_15,
        ),
      ),
    ),
    SerialNumberFilter: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    ProvisioningStatusFilter: Schema_optionalKey(
      optionalRestJsonMember(ProvisioningStatus),
    ),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65535),
          schemaPattern,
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
          Schema_isLessThanOrEqualTo(1000).annotate({
            expected: "a value less than or equal to 1000",
          }),
        ),
      ),
    ),
  }),
);

export type ListManagedThingsRequest = typeof ListManagedThingsRequest.Type;

export const ManagedThingSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_18,
        ),
      ),
    ),
    Arn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(1011),
          schemaPattern_19,
        ),
      ),
    ),
    AdvertisedProductId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(5),
          Schema_isMaxCodePoints(5),
          schemaPattern_28,
        ),
      ),
    ),
    Brand: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    Classification: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    ConnectorDeviceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_15,
        ),
      ),
    ),
    ConnectorPolicyId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    ConnectorDestinationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    Model: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_11,
        ),
      ),
    ),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_15,
        ),
      ),
    ),
    CredentialLockerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_8,
        ),
      ),
    ),
    ParentControllerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_14,
        ),
      ),
    ),
    ProvisioningStatus: Schema_optionalKey(
      optionalRestJsonMember(ProvisioningStatus),
    ),
    Role: Schema_optionalKey(optionalRestJsonMember(Role)),
    SerialNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    UpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    ActivatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
  }).annotate({ identifier: "ManagedThingSummary" }),
);

export type ManagedThingSummary = typeof ManagedThingSummary.Type;

export const GetManagedThingResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_18,
          ),
        ),
      ),
      Arn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(32),
            Schema_isMaxCodePoints(1011),
            schemaPattern_19,
          ),
        ),
      ),
      Owner: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_15,
          ),
        ),
      ),
      CredentialLockerId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_8,
          ),
        ),
      ),
      AdvertisedProductId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(5),
            Schema_isMaxCodePoints(5),
            schemaPattern_28,
          ),
        ),
      ),
      Role: Schema_optionalKey(optionalRestJsonMember(Role)),
      ProvisioningStatus: Schema_optionalKey(
        optionalRestJsonMember(ProvisioningStatus),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_11,
          ),
        ),
      ),
      Model: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      Brand: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      SerialNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      UniversalProductCode: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(12),
            schemaPattern_29,
          ),
        ),
      ),
      InternationalArticleNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(8),
            Schema_isMaxCodePoints(13),
            schemaPattern_29,
          ),
        ),
      ),
      ConnectorPolicyId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      ConnectorDestinationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      ConnectorDeviceId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_15,
          ),
        ),
      ),
      DeviceSpecificKey: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_30,
          ),
        ),
      ),
      MacAddress: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
          ),
        ),
      ),
      ParentControllerId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_14,
          ),
        ),
      ),
      Classification: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
          ),
        ),
      ),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      UpdatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      ActivatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      HubNetworkMode: Schema_optionalKey(
        optionalRestJsonMember(HubNetworkMode),
      ),
      MetaData: Schema_optionalKey(optionalRestJsonMember(MetaData)),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      WiFiSimpleSetupConfiguration: Schema_optionalKey(
        optionalRestJsonMember(WiFiSimpleSetupConfiguration),
      ),
    }),
);

export type GetManagedThingResponseContent =
  typeof GetManagedThingResponseContent.Type;

export const GetManagedThingConnectivityDataResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ManagedThingId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_18,
          ),
        ),
      ),
      Connected: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
      Timestamp: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
      DisconnectReason: Schema_optionalKey(
        optionalRestJsonMember(DisconnectReasonValue),
      ),
    }),
  );

export type GetManagedThingConnectivityDataResponseContent =
  typeof GetManagedThingConnectivityDataResponseContent.Type;

export const OtaTaskSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TaskId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
          schemaPattern_14,
        ),
      ),
    ),
    TaskArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(1011),
          schemaPattern_20,
        ),
      ),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    TaskConfigurationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_8,
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(OtaStatus)),
  }).annotate({ identifier: "OtaTaskSummary" }),
);

export type OtaTaskSummary = typeof OtaTaskSummary.Type;

export const GetSchemaVersionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: SchemaVersionType,
    SchemaVersionedId: Schema_String.check(
      Schema_isMinCodePoints(7),
      Schema_isMaxCodePoints(128),
      schemaPattern_32,
    ),
    Format: Schema_optionalKey(optionalRestJsonMember(SchemaVersionFormat)),
  }),
);

export type GetSchemaVersionRequest = typeof GetSchemaVersionRequest.Type;

export const CapabilitySchemaItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Format: SchemaVersionFormat,
    CapabilityId: Schema_String.check(
      Schema_isMinCodePoints(7),
      Schema_isMaxCodePoints(128),
      schemaPattern_32,
    ),
    ExtrinsicId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_49,
    ),
    ExtrinsicVersion: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(1).annotate({
        expected: "a value greater than or equal to 1",
      }),
      Schema_isLessThanOrEqualTo(10).annotate({
        expected: "a value less than or equal to 10",
      }),
    ),
    Schema: Schema_Json.annotate({ expected: "JSON value" }),
  }).annotate({ identifier: "CapabilitySchemaItem" }),
);

export type CapabilitySchemaItem = typeof CapabilitySchemaItem.Type;

export const GetSchemaVersionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SchemaId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(128),
            schemaPattern_33,
          ),
        ),
      ),
      Type: Schema_optionalKey(optionalRestJsonMember(SchemaVersionType)),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(10),
            Schema_isMaxCodePoints(2048),
            schemaPattern_34,
          ),
        ),
      ),
      Namespace: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(12),
            schemaPattern_35,
          ),
        ),
      ),
      SemanticVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(12),
            schemaPattern_36,
          ),
        ),
      ),
      Visibility: Schema_optionalKey(
        optionalRestJsonMember(SchemaVersionVisibility),
      ),
      Schema: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Json.annotate({ expected: "JSON value" }),
        ),
      ),
    }),
);

export type GetSchemaVersionResponseContent =
  typeof GetSchemaVersionResponseContent.Type;

export const ListSchemaVersionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Type: SchemaVersionType,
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
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65535),
          schemaPattern,
        ),
      ),
    ),
    SchemaId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(128),
          schemaPattern_33,
        ),
      ),
    ),
    Namespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(12),
          schemaPattern_35,
        ),
      ),
    ),
    Visibility: Schema_optionalKey(
      optionalRestJsonMember(SchemaVersionVisibility),
    ),
    SemanticVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(12),
          schemaPattern_36,
        ),
      ),
    ),
  }),
);

export type ListSchemaVersionsRequest = typeof ListSchemaVersionsRequest.Type;

export const SchemaVersionListItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SchemaId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(128),
          schemaPattern_33,
        ),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(SchemaVersionType)),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(10),
          Schema_isMaxCodePoints(2048),
          schemaPattern_34,
        ),
      ),
    ),
    Namespace: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(12),
          schemaPattern_35,
        ),
      ),
    ),
    SemanticVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(3),
          Schema_isMaxCodePoints(12),
          schemaPattern_36,
        ),
      ),
    ),
    Visibility: Schema_optionalKey(
      optionalRestJsonMember(SchemaVersionVisibility),
    ),
  }).annotate({ identifier: "SchemaVersionListItem" }),
);

export type SchemaVersionListItem = typeof SchemaVersionListItem.Type;

export const ListConnectorDestinationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConnectorDestinationList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConnectorDestinationSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListConnectorDestinationsResponseContent =
  typeof ListConnectorDestinationsResponseContent.Type;

export const ListCredentialLockersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CredentialLockerSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListCredentialLockersResponseContent =
  typeof ListCredentialLockersResponseContent.Type;

export const ListManagedThingSchemasResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ManagedThingSchemaListItem)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListManagedThingSchemasResponseContent =
  typeof ListManagedThingSchemasResponseContent.Type;

export const ListOtaTaskConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(OtaTaskConfigurationSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListOtaTaskConfigurationsResponseContent =
  typeof ListOtaTaskConfigurationsResponseContent.Type;

export const StartDeviceDiscoveryRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DiscoveryType: DiscoveryType,
      CustomProtocolDetail: Schema_optionalKey(
        optionalRestJsonMember(CustomProtocolDetail),
      ),
      ControllerIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_18,
          ),
        ),
      ),
      ConnectorAssociationIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      AccountAssociationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      AuthenticationMaterial: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_44,
          ),
        ),
      ),
      AuthenticationMaterialType: Schema_optionalKey(
        optionalRestJsonMember(DiscoveryAuthMaterialType),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
      ConnectorDeviceIdList: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(256),
              schemaPattern_15,
            ),
          ).check(Schema_isMaxLength(100)),
        ),
      ),
      Protocol: Schema_optionalKey(optionalRestJsonMember(ProtocolType)),
      EndDeviceIdentifier: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_18,
          ),
        ),
      ),
    }),
);

export type StartDeviceDiscoveryRequest =
  typeof StartDeviceDiscoveryRequest.Type;

export const EndpointConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    lambda: Schema_optionalKey(optionalRestJsonMember(LambdaConfig)),
  }).annotate({ identifier: "EndpointConfig" }),
);

export type EndpointConfig = typeof EndpointConfig.Type;

export const OtaTaskSchedulingConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EndBehavior: Schema_optionalKey(
      optionalRestJsonMember(SchedulingConfigEndBehavior),
    ),
    EndTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaintenanceWindows: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(ScheduleMaintenanceWindow)),
    ),
    StartTime: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "OtaTaskSchedulingConfig" }),
);

export type OtaTaskSchedulingConfig = typeof OtaTaskSchedulingConfig.Type;

export const ConfigurationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    error: Schema_optionalKey(optionalRestJsonMember(ConfigurationError)),
    state: ConfigurationState,
  }).annotate({ identifier: "ConfigurationStatus" }),
);

export type ConfigurationStatus = typeof ConfigurationStatus.Type;

export const StateEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    endpointId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    capabilities: Schema_Array(StateCapability).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
  }).annotate({ identifier: "StateEndpoint" }),
);

export type StateEndpoint = typeof StateEndpoint.Type;

export const DiscoveredDeviceSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectorDeviceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_15,
        ),
      ),
    ),
    ConnectorDeviceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_11,
        ),
      ),
    ),
    DeviceTypes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_52),
        ),
      ),
    ),
    ManagedThingId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_18,
        ),
      ),
    ),
    Modification: Schema_optionalKey(
      optionalRestJsonMember(DiscoveryModification),
    ),
    DiscoveredAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Brand: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    Model: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    AuthenticationMaterial: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(512),
          schemaPattern_16,
        ),
      ),
    ),
  }).annotate({ identifier: "DiscoveredDeviceSummary" }),
);

export type DiscoveredDeviceSummary = typeof DiscoveredDeviceSummary.Type;

export const ManagedThingAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ManagedThingId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_18,
        ),
      ),
    ),
    AccountAssociationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    ManagedThingAssociationStatus: Schema_optionalKey(
      optionalRestJsonMember(ManagedThingAssociationStatus),
    ),
  }).annotate({ identifier: "ManagedThingAssociation" }),
);

export type ManagedThingAssociation = typeof ManagedThingAssociation.Type;

export const OAuthConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    authUrl: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_55,
    ),
    tokenUrl: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_55,
    ),
    scope: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    tokenEndpointAuthenticationScheme: TokenEndpointAuthenticationScheme,
    oAuthCompleteRedirectUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    proactiveRefreshTokenRenewal: Schema_optionalKey(
      optionalRestJsonMember(ProactiveRefreshTokenRenewal),
    ),
  }).annotate({ identifier: "OAuthConfig" }),
);

export type OAuthConfig = typeof OAuthConfig.Type;

export const OAuthUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    oAuthCompleteRedirectUrl: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    proactiveRefreshTokenRenewal: Schema_optionalKey(
      optionalRestJsonMember(ProactiveRefreshTokenRenewal),
    ),
  }).annotate({ identifier: "OAuthUpdate" }),
);

export type OAuthUpdate = typeof OAuthUpdate.Type;

export const CapabilityReportEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    deviceTypes: Schema_Array(
      Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_52),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
    capabilities: Schema_Array(CapabilityReportCapability).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(40),
    ),
  }).annotate({ identifier: "CapabilityReportEndpoint" }),
);

export type CapabilityReportEndpoint = typeof CapabilityReportEndpoint.Type;

export const RetryConfigCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FailureType: Schema_optionalKey(
      optionalRestJsonMember(RetryCriteriaFailureType),
    ),
    MinNumberOfRetries: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(10).annotate({
            expected: "a value less than or equal to 10",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "RetryConfigCriteria" }),
);

export type RetryConfigCriteria = typeof RetryConfigCriteria.Type;

export const OtaTaskExecutionSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ExecutionNumber: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    LastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    QueuedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    RetryAttempt: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    StartedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(OtaTaskExecutionStatus)),
  }).annotate({ identifier: "OtaTaskExecutionSummary" }),
);

export type OtaTaskExecutionSummary = typeof OtaTaskExecutionSummary.Type;

export const MatterCluster = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(24),
          schemaPattern_49,
        ),
      ),
    ),
    attributes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Json.annotate({ expected: "JSON value", format: "password" }),
      ),
    ),
    commands: Schema_optionalKey(optionalRestJsonMember(MatterCommands)),
    events: Schema_optionalKey(optionalRestJsonMember(MatterEvents)),
  }).annotate({ identifier: "MatterCluster" }),
);

export type MatterCluster = typeof MatterCluster.Type;

export const CommandCapability = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_String.check(
      Schema_isMinCodePoints(7),
      Schema_isMaxCodePoints(128),
      schemaPattern_32,
    ),
    name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_58,
    ),
    version: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_59,
    ),
    actions: Schema_Array(CapabilityAction).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
  }).annotate({ identifier: "CommandCapability" }),
);

export type CommandCapability = typeof CommandCapability.Type;

export const AbortConfigCriteria = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Action: Schema_optionalKey(optionalRestJsonMember(AbortCriteriaAction)),
    FailureType: Schema_optionalKey(
      optionalRestJsonMember(AbortCriteriaFailureType),
    ),
    MinNumberOfExecutedThings: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    ThresholdPercentage: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "AbortConfigCriteria" }),
);

export type AbortConfigCriteria = typeof AbortConfigCriteria.Type;

export const ExponentialRolloutRate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    BaseRatePerMinute: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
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
    IncrementFactor: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1.1).annotate({
            expected: "a value greater than or equal to 1.1",
          }),
          Schema_isLessThanOrEqualTo(5).annotate({
            expected: "a value less than or equal to 5",
          }),
        ),
      ),
    ),
    RateIncreaseCriteria: Schema_optionalKey(
      optionalRestJsonMember(RolloutRateIncreaseCriteria),
    ),
  }).annotate({ identifier: "ExponentialRolloutRate" }),
);

export type ExponentialRolloutRate = typeof ExponentialRolloutRate.Type;

export const MatterCapabilityReportCluster = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(24),
        schemaPattern_49,
      ),
      revision: Schema_Number.check(
        Schema_isFinite(),
        Schema_isGreaterThanOrEqualTo(1).annotate({
          expected: "a value greater than or equal to 1",
        }),
        Schema_isLessThanOrEqualTo(10).annotate({
          expected: "a value less than or equal to 10",
        }),
      ),
      publicId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(7),
            Schema_isMaxCodePoints(128),
            schemaPattern_32,
          ),
        ),
      ),
      name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_58,
          ),
        ),
      ),
      specVersion: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_64,
          ),
        ),
      ),
      attributes: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(MatterCapabilityReportAttribute).check(
            Schema_isMinLength(0),
            Schema_isMaxLength(100),
          ),
        ),
      ),
      commands: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(24),
              schemaPattern_49,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
        ),
      ),
      events: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(24),
              schemaPattern_49,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(100)),
        ),
      ),
      featureMap: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(4294967295).annotate({
              expected: "a value less than or equal to 4294967295",
            }),
          ),
        ),
      ),
      generatedCommands: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(24),
              schemaPattern_49,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
        ),
      ),
      fabricIndex: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(4096).annotate({
              expected: "a value less than or equal to 4096",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "MatterCapabilityReportCluster" }),
);

export type MatterCapabilityReportCluster =
  typeof MatterCapabilityReportCluster.Type;

export const ListAccountAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(AccountAssociationItem)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListAccountAssociationsResponseContent =
  typeof ListAccountAssociationsResponseContent.Type;

export const GeneralAuthorizationUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AuthMaterialsToAdd: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AuthMaterial).check(Schema_isMaxLength(3)),
      ),
    ),
    AuthMaterialsToUpdate: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AuthMaterial).check(Schema_isMaxLength(3)),
      ),
    ),
  }).annotate({ identifier: "GeneralAuthorizationUpdate" }),
);

export type GeneralAuthorizationUpdate = typeof GeneralAuthorizationUpdate.Type;

export const ListDestinationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DestinationList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DestinationSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type ListDestinationsResponseContent =
  typeof ListDestinationsResponseContent.Type;

export const GetRuntimeLogConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ManagedThingId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_18,
          ),
        ),
      ),
      RuntimeLogConfigurations: Schema_optionalKey(
        optionalRestJsonMember(RuntimeLogConfigurations),
      ),
    }),
  );

export type GetRuntimeLogConfigurationResponseContent =
  typeof GetRuntimeLogConfigurationResponseContent.Type;

export const PutRuntimeLogConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ManagedThingId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_18,
      ),
      RuntimeLogConfigurations: RuntimeLogConfigurations,
    }),
  );

export type PutRuntimeLogConfigurationRequest =
  typeof PutRuntimeLogConfigurationRequest.Type;

export const ListEventLogConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EventLogConfigurationList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(EventLogConfigurationSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListEventLogConfigurationsResponseContent =
  typeof ListEventLogConfigurationsResponseContent.Type;

export const ListNotificationConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NotificationConfigurationList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(NotificationConfigurationSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListNotificationConfigurationsResponseContent =
  typeof ListNotificationConfigurationsResponseContent.Type;

export const ListProvisioningProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ProvisioningProfileSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListProvisioningProfilesResponseContent =
  typeof ListProvisioningProfilesResponseContent.Type;

export const ListDeviceDiscoveriesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DeviceDiscoverySummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListDeviceDiscoveriesResponseContent =
  typeof ListDeviceDiscoveriesResponseContent.Type;

export const ListManagedThingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ManagedThingSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListManagedThingsResponseContent =
  typeof ListManagedThingsResponseContent.Type;

export const ListOtaTasksResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Tasks: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(OtaTaskSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern_39,
          ),
        ),
      ),
    }),
);

export type ListOtaTasksResponseContent =
  typeof ListOtaTasksResponseContent.Type;

export const ListSchemaVersionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SchemaVersionListItem)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListSchemaVersionsResponseContent =
  typeof ListSchemaVersionsResponseContent.Type;

export const CreateCloudConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_3,
      ),
      EndpointConfig: EndpointConfig,
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
      EndpointType: Schema_optionalKey(optionalRestJsonMember(EndpointType)),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    }),
);

export type CreateCloudConnectorRequest =
  typeof CreateCloudConnectorRequest.Type;

export const GetCloudConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_3,
      ),
      EndpointConfig: EndpointConfig,
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
      EndpointType: Schema_optionalKey(optionalRestJsonMember(EndpointType)),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      Type: Schema_optionalKey(optionalRestJsonMember(CloudConnectorType)),
    }),
  );

export type GetCloudConnectorResponseContent =
  typeof GetCloudConnectorResponseContent.Type;

export const ConnectorItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    EndpointConfig: EndpointConfig,
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    EndpointType: Schema_optionalKey(optionalRestJsonMember(EndpointType)),
    Id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_2,
        ),
      ),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(CloudConnectorType)),
  }).annotate({ identifier: "ConnectorItem" }),
);

export type ConnectorItem = typeof ConnectorItem.Type;

export const GetDefaultEncryptionConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      configurationStatus: ConfigurationStatus,
      encryptionType: EncryptionType,
      kmsKeyArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(200),
            schemaPattern_26,
          ),
        ),
      ),
    }),
  );

export type GetDefaultEncryptionConfigurationResponseContent =
  typeof GetDefaultEncryptionConfigurationResponseContent.Type;

export const PutDefaultEncryptionConfigurationResponseContent =
  GetDefaultEncryptionConfigurationResponseContent;

export type PutDefaultEncryptionConfigurationResponseContent =
  typeof PutDefaultEncryptionConfigurationResponseContent.Type;

export const GetManagedThingStateResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Endpoints: Schema_Array(StateEndpoint).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(5),
      ),
    }),
  );

export type GetManagedThingStateResponseContent =
  typeof GetManagedThingStateResponseContent.Type;

export const ListDiscoveredDevicesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DiscoveredDeviceSummary)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListDiscoveredDevicesResponseContent =
  typeof ListDiscoveredDevicesResponseContent.Type;

export const ListManagedThingAccountAssociationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ManagedThingAssociation)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListManagedThingAccountAssociationsResponseContent =
  typeof ListManagedThingAccountAssociationsResponseContent.Type;

export const AuthConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    oAuth: Schema_optionalKey(optionalRestJsonMember(OAuthConfig)),
    GeneralAuthorization: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(AuthMaterial).check(Schema_isMaxLength(3)),
      ),
    ),
  }).annotate({ identifier: "AuthConfig" }),
);

export type AuthConfig = typeof AuthConfig.Type;

export const CapabilityReport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_47,
    ),
    nodeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_48,
        ),
      ),
    ),
    endpoints: Schema_Array(CapabilityReportEndpoint).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(40),
    ),
  }).annotate({ identifier: "CapabilityReport" }),
);

export type CapabilityReport = typeof CapabilityReport.Type;

export const OtaTaskExecutionRetryConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RetryConfigCriteria: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(RetryConfigCriteria)),
      ),
    }).annotate({ identifier: "OtaTaskExecutionRetryConfig" }),
);

export type OtaTaskExecutionRetryConfig =
  typeof OtaTaskExecutionRetryConfig.Type;

export const OtaTaskExecutionSummaries = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TaskExecutionSummary: Schema_optionalKey(
      optionalRestJsonMember(OtaTaskExecutionSummary),
    ),
    ManagedThingId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_18,
        ),
      ),
    ),
  }).annotate({ identifier: "OtaTaskExecutionSummaries" }),
);

export type OtaTaskExecutionSummaries = typeof OtaTaskExecutionSummaries.Type;

export const MatterEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    id: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_5,
        ),
      ),
    ),
    clusters: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(MatterCluster).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
    ),
  }).annotate({ identifier: "MatterEndpoint" }),
);

export type MatterEndpoint = typeof MatterEndpoint.Type;

export const CommandEndpoint = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    endpointId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_5,
    ),
    capabilities: Schema_Array(CommandCapability).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(5),
    ),
  }).annotate({ identifier: "CommandEndpoint" }),
);

export type CommandEndpoint = typeof CommandEndpoint.Type;

export const OtaTaskAbortConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AbortConfigCriteriaList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(AbortConfigCriteria)),
    ),
  }).annotate({ identifier: "OtaTaskAbortConfig" }),
);

export type OtaTaskAbortConfig = typeof OtaTaskAbortConfig.Type;

export const OtaTaskExecutionRolloutConfig = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ExponentialRolloutRate: Schema_optionalKey(
        optionalRestJsonMember(ExponentialRolloutRate),
      ),
      MaximumPerMinute: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
          ),
        ),
      ),
    }).annotate({ identifier: "OtaTaskExecutionRolloutConfig" }),
);

export type OtaTaskExecutionRolloutConfig =
  typeof OtaTaskExecutionRolloutConfig.Type;

export const MatterCapabilityReportEndpoint = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      id: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_5,
      ),
      deviceTypes: Schema_Array(
        Schema_String.check(Schema_isMaxCodePoints(256), schemaPattern_52),
      ).check(Schema_isMinLength(0), Schema_isMaxLength(50)),
      clusters: Schema_Array(MatterCapabilityReportCluster).check(
        Schema_isMinLength(0),
        Schema_isMaxLength(50),
      ),
      parts: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(64),
              schemaPattern_5,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(32)),
        ),
      ),
      semanticTags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(128),
              schemaPattern_60,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(32)),
        ),
      ),
      clientClusters: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinLength(1),
              Schema_isMaxCodePoints(24),
              schemaPattern_49,
            ),
          ).check(Schema_isMinLength(0), Schema_isMaxLength(32)),
        ),
      ),
    }).annotate({ identifier: "MatterCapabilityReportEndpoint" }),
);

export type MatterCapabilityReportEndpoint =
  typeof MatterCapabilityReportEndpoint.Type;

export const AuthConfigUpdate = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    oAuthUpdate: Schema_optionalKey(optionalRestJsonMember(OAuthUpdate)),
    GeneralAuthorizationUpdate: Schema_optionalKey(
      optionalRestJsonMember(GeneralAuthorizationUpdate),
    ),
  }).annotate({ identifier: "AuthConfigUpdate" }),
);

export type AuthConfigUpdate = typeof AuthConfigUpdate.Type;

export const ListCloudConnectorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Items: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConnectorItem)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type ListCloudConnectorsResponseContent =
  typeof ListCloudConnectorsResponseContent.Type;

export const CreateConnectorDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
      CloudConnectorId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      AuthType: Schema_optionalKey(optionalRestJsonMember(AuthType)),
      AuthConfig: AuthConfig,
      SecretsManager: Schema_optionalKey(
        optionalRestJsonMember(SecretsManager),
      ),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type CreateConnectorDestinationRequest =
  typeof CreateConnectorDestinationRequest.Type;

export const GetConnectorDestinationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
      CloudConnectorId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      Id: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_2,
          ),
        ),
      ),
      AuthType: Schema_optionalKey(optionalRestJsonMember(AuthType)),
      AuthConfig: Schema_optionalKey(optionalRestJsonMember(AuthConfig)),
      SecretsManager: Schema_optionalKey(
        optionalRestJsonMember(SecretsManager),
      ),
      OAuthCompleteRedirectUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_24,
          ),
        ),
      ),
    }),
  );

export type GetConnectorDestinationResponseContent =
  typeof GetConnectorDestinationResponseContent.Type;

export const CreateManagedThingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Role: Role,
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_15,
        ),
      ),
    ),
    CredentialLockerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_8,
        ),
      ),
    ),
    AuthenticationMaterial: Schema_String.annotate({
      format: "password",
    }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(512),
      schemaPattern_16,
    ),
    AuthenticationMaterialType: AuthMaterialType,
    WiFiSimpleSetupConfiguration: Schema_optionalKey(
      optionalRestJsonMember(WiFiSimpleSetupConfiguration),
    ),
    SerialNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    Brand: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    Model: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_11,
        ),
      ),
    ),
    CapabilityReport: Schema_optionalKey(
      optionalRestJsonMember(CapabilityReport),
    ),
    CapabilitySchemas: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CapabilitySchemaItem).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(40),
        ),
      ),
    ),
    Capabilities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65535),
          schemaPattern_17,
        ),
      ),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    Classification: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
    MetaData: Schema_optionalKey(optionalRestJsonMember(MetaData)),
  }),
);

export type CreateManagedThingRequest = typeof CreateManagedThingRequest.Type;

export const GetManagedThingCapabilitiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ManagedThingId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_18,
          ),
        ),
      ),
      Capabilities: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern_17,
          ),
        ),
      ),
      CapabilityReport: Schema_optionalKey(
        optionalRestJsonMember(CapabilityReport),
      ),
    }),
  );

export type GetManagedThingCapabilitiesResponseContent =
  typeof GetManagedThingCapabilitiesResponseContent.Type;

export const UpdateManagedThingRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identifier: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_18,
    ),
    Owner: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_15,
        ),
      ),
    ),
    CredentialLockerId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_8,
        ),
      ),
    ),
    SerialNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    WiFiSimpleSetupConfiguration: Schema_optionalKey(
      optionalRestJsonMember(WiFiSimpleSetupConfiguration),
    ),
    Brand: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    Model: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_11,
        ),
      ),
    ),
    CapabilityReport: Schema_optionalKey(
      optionalRestJsonMember(CapabilityReport),
    ),
    CapabilitySchemas: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CapabilitySchemaItem).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(40),
        ),
      ),
    ),
    Capabilities: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(65535),
          schemaPattern_17,
        ),
      ),
    ),
    Classification: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
        ),
      ),
    ),
    HubNetworkMode: Schema_optionalKey(optionalRestJsonMember(HubNetworkMode)),
    MetaData: Schema_optionalKey(optionalRestJsonMember(MetaData)),
  }),
);

export type UpdateManagedThingRequest = typeof UpdateManagedThingRequest.Type;

export const CreateOtaTaskRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    S3Url: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1000),
    ),
    Protocol: Schema_optionalKey(optionalRestJsonMember(OtaProtocol)),
    Target: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    TaskConfigurationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_8,
        ),
      ),
    ),
    OtaMechanism: Schema_optionalKey(optionalRestJsonMember(OtaMechanism)),
    OtaType: OtaType,
    OtaTargetQueryString: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern,
        ),
      ),
    ),
    OtaSchedulingConfig: Schema_optionalKey(
      optionalRestJsonMember(OtaTaskSchedulingConfig),
    ),
    OtaTaskExecutionRetryConfig: Schema_optionalKey(
      optionalRestJsonMember(OtaTaskExecutionRetryConfig),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type CreateOtaTaskRequest = typeof CreateOtaTaskRequest.Type;

export const GetOtaTaskResponseContent = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TaskId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
          schemaPattern_14,
        ),
      ),
    ),
    TaskArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(32),
          Schema_isMaxCodePoints(1011),
          schemaPattern_20,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_7,
        ),
      ),
    ),
    S3Url: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
        ),
      ),
    ),
    Protocol: Schema_optionalKey(optionalRestJsonMember(OtaProtocol)),
    OtaType: Schema_optionalKey(optionalRestJsonMember(OtaType)),
    OtaTargetQueryString: Schema_optionalKey(
      optionalRestJsonMember(Schema_String),
    ),
    OtaMechanism: Schema_optionalKey(optionalRestJsonMember(OtaMechanism)),
    Target: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    CreatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    LastUpdatedAt: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
      ),
    ),
    TaskConfigurationId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_8,
        ),
      ),
    ),
    TaskProcessingDetails: Schema_optionalKey(
      optionalRestJsonMember(TaskProcessingDetails),
    ),
    OtaSchedulingConfig: Schema_optionalKey(
      optionalRestJsonMember(OtaTaskSchedulingConfig),
    ),
    OtaTaskExecutionRetryConfig: Schema_optionalKey(
      optionalRestJsonMember(OtaTaskExecutionRetryConfig),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(OtaStatus)),
    Tags: Schema_optionalKey(optionalRestJsonMember(TagsMap)),
  }),
);

export type GetOtaTaskResponseContent = typeof GetOtaTaskResponseContent.Type;

export const ListOtaTaskExecutionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExecutionSummaries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(OtaTaskExecutionSummaries)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(65535),
            schemaPattern_39,
          ),
        ),
      ),
    }),
  );

export type ListOtaTaskExecutionsResponseContent =
  typeof ListOtaTaskExecutionsResponseContent.Type;

export const SendManagedThingCommandRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ManagedThingId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_18,
      ),
      Endpoints: Schema_Array(CommandEndpoint).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(5),
      ),
      ConnectorAssociationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_5,
          ),
        ),
      ),
      AccountAssociationId: Schema_optionalKey(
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

export type SendManagedThingCommandRequest =
  typeof SendManagedThingCommandRequest.Type;

export const PushConfig = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AbortConfig: Schema_optionalKey(optionalRestJsonMember(OtaTaskAbortConfig)),
    RolloutConfig: Schema_optionalKey(
      optionalRestJsonMember(OtaTaskExecutionRolloutConfig),
    ),
    TimeoutConfig: Schema_optionalKey(
      optionalRestJsonMember(OtaTaskTimeoutConfig),
    ),
  }).annotate({ identifier: "PushConfig" }),
);

export type PushConfig = typeof PushConfig.Type;

export const MatterCapabilityReport = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    version: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(10),
      schemaPattern_47,
    ),
    nodeId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_48,
        ),
      ),
    ),
    endpoints: Schema_Array(MatterCapabilityReportEndpoint).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(50),
    ),
  }).annotate({ identifier: "MatterCapabilityReport" }),
);

export type MatterCapabilityReport = typeof MatterCapabilityReport.Type;

export const UpdateConnectorDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Identifier: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(64),
        schemaPattern_2,
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      AuthType: Schema_optionalKey(optionalRestJsonMember(AuthType)),
      AuthConfig: Schema_optionalKey(optionalRestJsonMember(AuthConfigUpdate)),
      SecretsManager: Schema_optionalKey(
        optionalRestJsonMember(SecretsManager),
      ),
    }),
  );

export type UpdateConnectorDestinationRequest =
  typeof UpdateConnectorDestinationRequest.Type;

export const CreateOtaTaskConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      PushConfig: Schema_optionalKey(optionalRestJsonMember(PushConfig)),
      ClientToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern,
          ),
        ),
      ),
    }),
  );

export type CreateOtaTaskConfigurationRequest =
  typeof CreateOtaTaskConfigurationRequest.Type;

export const GetOtaTaskConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TaskConfigurationId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(64),
            schemaPattern_8,
          ),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(128),
            schemaPattern_3,
          ),
        ),
      ),
      PushConfig: Schema_optionalKey(optionalRestJsonMember(PushConfig)),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_7,
          ),
        ),
      ),
      CreatedAt: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ format: "double" }).check(Schema_isFinite()),
        ),
      ),
    }),
  );

export type GetOtaTaskConfigurationResponseContent =
  typeof GetOtaTaskConfigurationResponseContent.Type;

export const Device = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectorDeviceId: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_15,
    ),
    ConnectorDeviceName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_11,
        ),
      ),
    ),
    CapabilityReport: MatterCapabilityReport,
    CapabilitySchemas: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CapabilitySchemaItem).check(
          Schema_isMinLength(0),
          Schema_isMaxLength(40),
        ),
      ),
    ),
    DeviceMetadata: Schema_optionalKey(
      optionalRestJsonMember(Schema_Json.annotate({ expected: "JSON value" })),
    ),
  }).annotate({ identifier: "Device" }),
);

export type Device = typeof Device.Type;

export const SendConnectorEventRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConnectorId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_2,
    ),
    UserId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_15,
        ),
      ),
    ),
    Operation: ConnectorEventOperation,
    OperationVersion: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(6),
          schemaPattern_41,
        ),
      ),
    ),
    StatusCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(100).annotate({
            expected: "a value greater than or equal to 100",
          }),
          Schema_isLessThanOrEqualTo(550).annotate({
            expected: "a value less than or equal to 550",
          }),
        ),
      ),
    ),
    Message: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_42,
        ),
      ),
    ),
    DeviceDiscoveryId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(200),
          schemaPattern_14,
        ),
      ),
    ),
    ConnectorDeviceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_15,
        ),
      ),
    ),
    TraceId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_43,
        ),
      ),
    ),
    Devices: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Device))),
    MatterEndpoint: Schema_optionalKey(optionalRestJsonMember(MatterEndpoint)),
  }),
);

export type SendConnectorEventRequest = typeof SendConnectorEventRequest.Type;
