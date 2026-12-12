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
  Never as Schema_Never,
  Number as Schema_Number,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-z0-9]{21,22}|[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\+?[1-9]\\d{1,14}$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("\\S", "u")),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^$|^[a-zA-Z0-9,\\._\\-]+(\\s+[a-zA-Z0-9,\\._\\-]+)*$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^$|^[a-zA-Z0-9 ]{0,30}$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9 _.-]+$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[-_a-zA-Z0-9]*$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^$|^[a-zA-Z0-9 ]{2,15}$", "u")),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^arn[\\/:\\-_\\.a-zA-Z0-9]+$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^$|^[A-Z]{2,2}$", "u")),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Z]{2}$", "u")),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^8(00|33|44|55|66|77|88)$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^$|^[0-9]{3,3}$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws[a-zA-Z-]*)?:lambda:[a-z]{2}((-gov)|(-iso(b?)))?-[a-z]+-\\d{1}:\\d{12}:function:[a-zA-Z0-9-_]+(:(\\$LATEST|[a-zA-Z0-9-_]+))?$",
      "u",
    ),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(?!(^xn--|.+-s3alias$))^[a-z0-9][a-z0-9-]{1,61}[a-z0-9]$",
      "u",
    ),
  ),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^amzn1\\.application-oa2-client\\.[0-9a-fA-F]{32}$",
      "u",
    ),
  ),
);

export const AssociatePhoneNumbersWithVoiceConnectorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnectorId: Schema_String.check(schemaPattern),
      E164PhoneNumbers: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_2),
      ),
      ForceAssociate: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type AssociatePhoneNumbersWithVoiceConnectorRequest =
  typeof AssociatePhoneNumbersWithVoiceConnectorRequest.Type;

export const AssociatePhoneNumbersWithVoiceConnectorGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnectorGroupId: Schema_String.check(schemaPattern_3),
      E164PhoneNumbers: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_2),
      ),
      ForceAssociate: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type AssociatePhoneNumbersWithVoiceConnectorGroupRequest =
  typeof AssociatePhoneNumbersWithVoiceConnectorGroupRequest.Type;

export const BatchDeletePhoneNumberRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PhoneNumberIds: Schema_Array(Schema_String).check(Schema_isMinLength(1)),
    }),
);

export type BatchDeletePhoneNumberRequest =
  typeof BatchDeletePhoneNumberRequest.Type;

export const CreateVoiceProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SpeakerSearchTaskId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
  }),
);

export type CreateVoiceProfileRequest = typeof CreateVoiceProfileRequest.Type;

export const DeletePhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberId: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_3,
    ),
  }),
);

export type DeletePhoneNumberRequest = typeof DeletePhoneNumberRequest.Type;

export const DeleteProxySessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VoiceConnectorId: Schema_String.check(schemaPattern),
    ProxySessionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
  }),
);

export type DeleteProxySessionRequest = typeof DeleteProxySessionRequest.Type;

export const DeleteSipMediaApplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SipMediaApplicationId: Schema_String.check(schemaPattern_3),
    }),
  );

export type DeleteSipMediaApplicationRequest =
  typeof DeleteSipMediaApplicationRequest.Type;

export const DeleteSipRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SipRuleId: Schema_String.check(schemaPattern_3),
  }),
);

export type DeleteSipRuleRequest = typeof DeleteSipRuleRequest.Type;

export const DeleteVoiceConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VoiceConnectorId: Schema_String.check(schemaPattern),
    }),
);

export type DeleteVoiceConnectorRequest =
  typeof DeleteVoiceConnectorRequest.Type;

export const DeleteVoiceConnectorEmergencyCallingConfigurationRequest =
  DeleteVoiceConnectorRequest;

export type DeleteVoiceConnectorEmergencyCallingConfigurationRequest =
  typeof DeleteVoiceConnectorEmergencyCallingConfigurationRequest.Type;

export const DeleteVoiceConnectorExternalSystemsConfigurationRequest =
  DeleteVoiceConnectorRequest;

export type DeleteVoiceConnectorExternalSystemsConfigurationRequest =
  typeof DeleteVoiceConnectorExternalSystemsConfigurationRequest.Type;

export const DeleteVoiceConnectorGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnectorGroupId: Schema_String.check(schemaPattern_3),
    }),
  );

export type DeleteVoiceConnectorGroupRequest =
  typeof DeleteVoiceConnectorGroupRequest.Type;

export const DeleteVoiceConnectorOriginationRequest =
  DeleteVoiceConnectorRequest;

export type DeleteVoiceConnectorOriginationRequest =
  typeof DeleteVoiceConnectorOriginationRequest.Type;

export const DeleteVoiceConnectorProxyRequest = DeleteVoiceConnectorRequest;

export type DeleteVoiceConnectorProxyRequest =
  typeof DeleteVoiceConnectorProxyRequest.Type;

export const DeleteVoiceConnectorStreamingConfigurationRequest =
  DeleteVoiceConnectorRequest;

export type DeleteVoiceConnectorStreamingConfigurationRequest =
  typeof DeleteVoiceConnectorStreamingConfigurationRequest.Type;

export const DeleteVoiceConnectorTerminationRequest =
  DeleteVoiceConnectorRequest;

export type DeleteVoiceConnectorTerminationRequest =
  typeof DeleteVoiceConnectorTerminationRequest.Type;

export const DeleteVoiceConnectorTerminationCredentialsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnectorId: Schema_String.check(schemaPattern),
      Usernames: Schema_Array(Schema_String.annotate({ format: "password" })),
    }),
  );

export type DeleteVoiceConnectorTerminationCredentialsRequest =
  typeof DeleteVoiceConnectorTerminationCredentialsRequest.Type;

export const DeleteVoiceProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VoiceProfileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
  }),
);

export type DeleteVoiceProfileRequest = typeof DeleteVoiceProfileRequest.Type;

export const DeleteVoiceProfileDomainRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VoiceProfileDomainId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
    }),
);

export type DeleteVoiceProfileDomainRequest =
  typeof DeleteVoiceProfileDomainRequest.Type;

export const DisassociatePhoneNumbersFromVoiceConnectorRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnectorId: Schema_String.check(schemaPattern),
      E164PhoneNumbers: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_2),
      ),
    }),
  );

export type DisassociatePhoneNumbersFromVoiceConnectorRequest =
  typeof DisassociatePhoneNumbersFromVoiceConnectorRequest.Type;

export const DisassociatePhoneNumbersFromVoiceConnectorGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnectorGroupId: Schema_String.check(schemaPattern_3),
      E164PhoneNumbers: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_2),
      ),
    }),
  );

export type DisassociatePhoneNumbersFromVoiceConnectorGroupRequest =
  typeof DisassociatePhoneNumbersFromVoiceConnectorGroupRequest.Type;

export const Unit = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Schema_Never),
);

export type Unit = typeof Unit.Type;

export const GetPhoneNumberRequest = DeletePhoneNumberRequest;

export type GetPhoneNumberRequest = typeof GetPhoneNumberRequest.Type;

export const GetPhoneNumberOrderRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberOrderId: Schema_String.check(schemaPattern_8),
  }),
);

export type GetPhoneNumberOrderRequest = typeof GetPhoneNumberOrderRequest.Type;

export const GetPhoneNumberSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CallingName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern_9),
        ),
      ),
      CallingNameUpdatedTimestamp: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
      ),
    }),
  );

export type GetPhoneNumberSettingsResponseContent =
  typeof GetPhoneNumberSettingsResponseContent.Type;

export const GetProxySessionRequest = DeleteProxySessionRequest;

export type GetProxySessionRequest = typeof GetProxySessionRequest.Type;

export const GetSipMediaApplicationRequest = DeleteSipMediaApplicationRequest;

export type GetSipMediaApplicationRequest =
  typeof GetSipMediaApplicationRequest.Type;

export const GetSipMediaApplicationAlexaSkillConfigurationRequest =
  DeleteSipMediaApplicationRequest;

export type GetSipMediaApplicationAlexaSkillConfigurationRequest =
  typeof GetSipMediaApplicationAlexaSkillConfigurationRequest.Type;

export const GetSipMediaApplicationLoggingConfigurationRequest =
  DeleteSipMediaApplicationRequest;

export type GetSipMediaApplicationLoggingConfigurationRequest =
  typeof GetSipMediaApplicationLoggingConfigurationRequest.Type;

export const GetSipRuleRequest = DeleteSipRuleRequest;

export type GetSipRuleRequest = typeof GetSipRuleRequest.Type;

export const GetSpeakerSearchTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VoiceConnectorId: Schema_String.check(schemaPattern),
      SpeakerSearchTaskId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
    }),
);

export type GetSpeakerSearchTaskRequest =
  typeof GetSpeakerSearchTaskRequest.Type;

export const GetVoiceConnectorRequest = DeleteVoiceConnectorRequest;

export type GetVoiceConnectorRequest = typeof GetVoiceConnectorRequest.Type;

export const GetVoiceConnectorEmergencyCallingConfigurationRequest =
  DeleteVoiceConnectorRequest;

export type GetVoiceConnectorEmergencyCallingConfigurationRequest =
  typeof GetVoiceConnectorEmergencyCallingConfigurationRequest.Type;

export const GetVoiceConnectorExternalSystemsConfigurationRequest =
  DeleteVoiceConnectorRequest;

export type GetVoiceConnectorExternalSystemsConfigurationRequest =
  typeof GetVoiceConnectorExternalSystemsConfigurationRequest.Type;

export const GetVoiceConnectorGroupRequest = DeleteVoiceConnectorGroupRequest;

export type GetVoiceConnectorGroupRequest =
  typeof GetVoiceConnectorGroupRequest.Type;

export const GetVoiceConnectorLoggingConfigurationRequest =
  DeleteVoiceConnectorRequest;

export type GetVoiceConnectorLoggingConfigurationRequest =
  typeof GetVoiceConnectorLoggingConfigurationRequest.Type;

export const GetVoiceConnectorOriginationRequest = DeleteVoiceConnectorRequest;

export type GetVoiceConnectorOriginationRequest =
  typeof GetVoiceConnectorOriginationRequest.Type;

export const GetVoiceConnectorProxyRequest = DeleteVoiceConnectorRequest;

export type GetVoiceConnectorProxyRequest =
  typeof GetVoiceConnectorProxyRequest.Type;

export const GetVoiceConnectorStreamingConfigurationRequest =
  DeleteVoiceConnectorRequest;

export type GetVoiceConnectorStreamingConfigurationRequest =
  typeof GetVoiceConnectorStreamingConfigurationRequest.Type;

export const GetVoiceConnectorTerminationRequest = DeleteVoiceConnectorRequest;

export type GetVoiceConnectorTerminationRequest =
  typeof GetVoiceConnectorTerminationRequest.Type;

export const GetVoiceConnectorTerminationHealthRequest =
  DeleteVoiceConnectorRequest;

export type GetVoiceConnectorTerminationHealthRequest =
  typeof GetVoiceConnectorTerminationHealthRequest.Type;

export const GetVoiceProfileRequest = DeleteVoiceProfileRequest;

export type GetVoiceProfileRequest = typeof GetVoiceProfileRequest.Type;

export const GetVoiceProfileDomainRequest = DeleteVoiceProfileDomainRequest;

export type GetVoiceProfileDomainRequest =
  typeof GetVoiceProfileDomainRequest.Type;

export const GetVoiceToneAnalysisTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VoiceConnectorId: Schema_String.check(schemaPattern),
      VoiceToneAnalysisTaskId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      IsCaller: Schema_Boolean,
    }),
);

export type GetVoiceToneAnalysisTaskRequest =
  typeof GetVoiceToneAnalysisTaskRequest.Type;

export const ListPhoneNumberOrdersRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65535),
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
            Schema_isLessThanOrEqualTo(100).annotate({
              expected: "a value less than or equal to 100",
            }),
          ),
        ),
      ),
    }),
);

export type ListPhoneNumberOrdersRequest =
  typeof ListPhoneNumberOrdersRequest.Type;

export const ListSipMediaApplicationsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
);

export type ListSipMediaApplicationsRequest =
  typeof ListSipMediaApplicationsRequest.Type;

export const ListSipRulesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SipMediaApplicationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65535),
        ),
      ),
    ),
  }),
);

export type ListSipRulesRequest = typeof ListSipRulesRequest.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_10,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ListVoiceConnectorGroupsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      MaxResults: Schema_optionalKey(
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
    }),
);

export type ListVoiceConnectorGroupsRequest =
  typeof ListVoiceConnectorGroupsRequest.Type;

export const ListVoiceConnectorTerminationCredentialsRequest =
  DeleteVoiceConnectorRequest;

export type ListVoiceConnectorTerminationCredentialsRequest =
  typeof ListVoiceConnectorTerminationCredentialsRequest.Type;

export const ListVoiceConnectorTerminationCredentialsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Usernames: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Schema_String.annotate({ format: "password" })),
        ),
      ),
    }),
  );

export type ListVoiceConnectorTerminationCredentialsResponseContent =
  typeof ListVoiceConnectorTerminationCredentialsResponseContent.Type;

export const ListVoiceConnectorsRequest = ListVoiceConnectorGroupsRequest;

export type ListVoiceConnectorsRequest = typeof ListVoiceConnectorsRequest.Type;

export const ListVoiceProfileDomainsRequest = ListVoiceConnectorGroupsRequest;

export type ListVoiceProfileDomainsRequest =
  typeof ListVoiceProfileDomainsRequest.Type;

export const ListVoiceProfilesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VoiceProfileDomainId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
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
  }),
);

export type ListVoiceProfilesRequest = typeof ListVoiceProfilesRequest.Type;

export const PutVoiceConnectorProxyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VoiceConnectorId: Schema_String.check(schemaPattern),
      DefaultSessionExpiryMinutes: Schema_Number.check(Schema_isFinite()),
      PhoneNumberPoolCountries: Schema_Array(
        Schema_String.check(schemaPattern_11),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(100)),
      FallBackPhoneNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern_2),
        ),
      ),
      Disabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    }),
);

export type PutVoiceConnectorProxyRequest =
  typeof PutVoiceConnectorProxyRequest.Type;

export const RestorePhoneNumberRequest = DeletePhoneNumberRequest;

export type RestorePhoneNumberRequest = typeof RestorePhoneNumberRequest.Type;

export const SearchAvailablePhoneNumbersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      E164PhoneNumbers: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.annotate({ format: "password" }).check(
              schemaPattern_2,
            ),
          ),
        ),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type SearchAvailablePhoneNumbersResponseContent =
  typeof SearchAvailablePhoneNumbersResponseContent.Type;

export const StopSpeakerSearchTaskRequest = GetSpeakerSearchTaskRequest;

export type StopSpeakerSearchTaskRequest =
  typeof StopSpeakerSearchTaskRequest.Type;

export const StopVoiceToneAnalysisTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnectorId: Schema_String.check(schemaPattern),
      VoiceToneAnalysisTaskId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
    }),
  );

export type StopVoiceToneAnalysisTaskRequest =
  typeof StopVoiceToneAnalysisTaskRequest.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_10,
    ),
    TagKeys: Schema_Array(
      Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
      ),
    ).check(Schema_isMinLength(1), Schema_isMaxLength(50)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdatePhoneNumberSettingsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CallingName: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_9,
      ),
    }),
  );

export type UpdatePhoneNumberSettingsRequest =
  typeof UpdatePhoneNumberSettingsRequest.Type;

export const UpdateVoiceConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VoiceConnectorId: Schema_String.check(schemaPattern),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_6,
      ),
      RequireEncryption: Schema_Boolean,
    }),
);

export type UpdateVoiceConnectorRequest =
  typeof UpdateVoiceConnectorRequest.Type;

export const UpdateVoiceProfileRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VoiceProfileId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
    SpeakerSearchTaskId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_3,
    ),
  }),
);

export type UpdateVoiceProfileRequest = typeof UpdateVoiceProfileRequest.Type;

export const UpdateVoiceProfileDomainRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VoiceProfileDomainId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
    }),
);

export type UpdateVoiceProfileDomainRequest =
  typeof UpdateVoiceProfileDomainRequest.Type;

export const ValidateE911AddressRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    AwsAccountId: Schema_String.check(schemaPattern_3),
    StreetNumber: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_3,
    ),
    StreetInfo: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_3,
    ),
    City: Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
    State: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_3,
    ),
    Country: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_3,
    ),
    PostalCode: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_3,
    ),
  }),
);

export type ValidateE911AddressRequest = typeof ValidateE911AddressRequest.Type;

export const ErrorCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ErrorCode" }),
);

export type ErrorCode = typeof ErrorCode.Type;

export const PhoneNumberProductType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PhoneNumberProductType" }),
);

export type PhoneNumberProductType = typeof PhoneNumberProductType.Type;

export const Capability = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "Capability" }),
);

export type Capability = typeof Capability.Type;

export const NumberSelectionBehavior = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NumberSelectionBehavior" }),
);

export type NumberSelectionBehavior = typeof NumberSelectionBehavior.Type;

export const GeoMatchLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "GeoMatchLevel" }),
);

export type GeoMatchLevel = typeof GeoMatchLevel.Type;

export const GeoMatchParams = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Country: Schema_String.check(schemaPattern_11),
    AreaCode: Schema_String.check(schemaPattern_14),
  }).annotate({ identifier: "GeoMatchParams" }),
);

export type GeoMatchParams = typeof GeoMatchParams.Type;

export const SipMediaApplicationEndpoint = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      LambdaArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(10000),
            schemaPattern_15,
          ),
        ),
      ),
    }).annotate({ identifier: "SipMediaApplicationEndpoint" }),
);

export type SipMediaApplicationEndpoint =
  typeof SipMediaApplicationEndpoint.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Key: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    Value: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const SipHeadersMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.annotate({ format: "password" }),
    ).annotate({
      identifier: "SipHeadersMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SipHeadersMap = typeof SipHeadersMap.Type;

export const SMACreateCallArgumentsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.annotate({ format: "password" }),
    ).annotate({
      identifier: "SMACreateCallArgumentsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SMACreateCallArgumentsMap = typeof SMACreateCallArgumentsMap.Type;

export const SipMediaApplicationCall = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TransactionId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
  }).annotate({ identifier: "SipMediaApplicationCall" }),
);

export type SipMediaApplicationCall = typeof SipMediaApplicationCall.Type;

export const SipRuleTriggerType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "SipRuleTriggerType" }),
);

export type SipRuleTriggerType = typeof SipRuleTriggerType.Type;

export const SipRuleTargetApplication = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SipMediaApplicationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    Priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    AwsRegion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SipRuleTargetApplication" }),
);

export type SipRuleTargetApplication = typeof SipRuleTargetApplication.Type;

export const VoiceConnectorAwsRegion = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "VoiceConnectorAwsRegion" }),
);

export type VoiceConnectorAwsRegion = typeof VoiceConnectorAwsRegion.Type;

export const VoiceConnectorIntegrationType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "VoiceConnectorIntegrationType" }),
);

export type VoiceConnectorIntegrationType =
  typeof VoiceConnectorIntegrationType.Type;

export const NetworkType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NetworkType" }),
);

export type NetworkType = typeof NetworkType.Type;

export const VoiceConnectorItem = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VoiceConnectorId: Schema_String.check(schemaPattern),
    Priority: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ default: 1 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
          Schema_isLessThanOrEqualTo(99).annotate({
            expected: "a value less than or equal to 99",
          }),
        ),
      ),
    ),
  }).annotate({ identifier: "VoiceConnectorItem" }),
);

export type VoiceConnectorItem = typeof VoiceConnectorItem.Type;

export const CallDistributionType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CallDistributionType" }),
);

export type CallDistributionType = typeof CallDistributionType.Type;

export const VoiceProfile = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VoiceProfileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    VoiceProfileArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_10,
        ),
      ),
    ),
    VoiceProfileDomainId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    ExpirationTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "VoiceProfile" }),
);

export type VoiceProfile = typeof VoiceProfile.Type;

export const ServerSideEncryptionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      KmsKeyArn: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1024),
        schemaPattern_10,
      ),
    }).annotate({ identifier: "ServerSideEncryptionConfiguration" }),
  );

export type ServerSideEncryptionConfiguration =
  typeof ServerSideEncryptionConfiguration.Type;

export const VoiceConnectorSettings = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CdrBucket: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_16,
        ),
      ),
    ),
  }).annotate({ identifier: "VoiceConnectorSettings" }),
);

export type VoiceConnectorSettings = typeof VoiceConnectorSettings.Type;

export const SipMediaApplicationLoggingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EnableSipMediaApplicationMessageLogs: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "SipMediaApplicationLoggingConfiguration" }),
  );

export type SipMediaApplicationLoggingConfiguration =
  typeof SipMediaApplicationLoggingConfiguration.Type;

export const LoggingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    EnableSIPLogs: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    EnableMediaMetricLogs: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "LoggingConfiguration" }),
);

export type LoggingConfiguration = typeof LoggingConfiguration.Type;

export const Proxy1 = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DefaultSessionExpiryMinutes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Number.check(Schema_isFinite())),
    ),
    Disabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    FallBackPhoneNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_2),
      ),
    ),
    PhoneNumberCountries: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
  }).annotate({ identifier: "Proxy" }),
);

export type Proxy1 = typeof Proxy1.Type;

export const Termination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CpsLimit: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    DefaultPhoneNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_2),
      ),
    ),
    CallingRegions: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    CidrAllowedList: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Schema_String)),
    ),
    Disabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Termination" }),
);

export type Termination = typeof Termination.Type;

export const TerminationHealth = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Timestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Source: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TerminationHealth" }),
);

export type TerminationHealth = typeof TerminationHealth.Type;

export const PhoneNumberAssociationName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PhoneNumberAssociationName" }),
);

export type PhoneNumberAssociationName = typeof PhoneNumberAssociationName.Type;

export const ProxySessionStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ProxySessionStatus" }),
);

export type ProxySessionStatus = typeof ProxySessionStatus.Type;

export const VoiceProfileDomainSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VoiceProfileDomainId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    VoiceProfileDomainArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_10,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "VoiceProfileDomainSummary" }),
);

export type VoiceProfileDomainSummary = typeof VoiceProfileDomainSummary.Type;

export const VoiceProfileSummary = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VoiceProfileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    VoiceProfileArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_10,
        ),
      ),
    ),
    VoiceProfileDomainId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    ExpirationTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "VoiceProfileSummary" }),
);

export type VoiceProfileSummary = typeof VoiceProfileSummary.Type;

export const SessionBorderControllerType = /* @__PURE__ */ initializeSchema(
  () => Schema_String.annotate({ identifier: "SessionBorderControllerType" }),
);

export type SessionBorderControllerType =
  typeof SessionBorderControllerType.Type;

export const ContactCenterSystemType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "ContactCenterSystemType" }),
);

export type ContactCenterSystemType = typeof ContactCenterSystemType.Type;

export const Credential = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Username: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
    Password: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "password" })),
    ),
  }).annotate({ identifier: "Credential" }),
);

export type Credential = typeof Credential.Type;

export const PhoneNumberType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PhoneNumberType" }),
);

export type PhoneNumberType = typeof PhoneNumberType.Type;

export const CallLegType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CallLegType" }),
);

export type CallLegType = typeof CallLegType.Type;

export const LanguageCode = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "LanguageCode" }),
);

export type LanguageCode = typeof LanguageCode.Type;

export const SMAUpdateCallArgumentsMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_String.annotate({ format: "password" }),
  ).check(
    Schema_isMinProperties(0).annotate({
      expected: "a value with at least 0 entries",
    }),
    Schema_isMaxProperties(20).annotate({
      expected: "a value with at most 20 entries",
    }),
    Schema_isPropertyNames(
      Schema_String.annotate({ format: "password" }),
    ).annotate({
      identifier: "SMAUpdateCallArgumentsMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type SMAUpdateCallArgumentsMap = typeof SMAUpdateCallArgumentsMap.Type;

export const Address = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streetName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    streetSuffix: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    postDirectional: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    preDirectional: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    streetNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    city: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    state: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    postalCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    postalCodePlus4: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    country: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
  }).annotate({ identifier: "Address" }),
);

export type Address = typeof Address.Type;

export const CandidateAddress = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    streetInfo: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    streetNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    city: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    state: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    postalCode: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    postalCodePlus4: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    country: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
  }).annotate({ identifier: "CandidateAddress" }),
);

export type CandidateAddress = typeof CandidateAddress.Type;

export const PhoneNumberOrderStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PhoneNumberOrderStatus" }),
);

export type PhoneNumberOrderStatus = typeof PhoneNumberOrderStatus.Type;

export const PhoneNumberOrderType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PhoneNumberOrderType" }),
);

export type PhoneNumberOrderType = typeof PhoneNumberOrderType.Type;

export const Participant = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_2),
      ),
    ),
    ProxyPhoneNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_2),
      ),
    ),
  }).annotate({ identifier: "Participant" }),
);

export type Participant = typeof Participant.Type;

export const PhoneNumberStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "PhoneNumberStatus" }),
);

export type PhoneNumberStatus = typeof PhoneNumberStatus.Type;

export const PhoneNumberCapabilities = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InboundCall: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    OutboundCall: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    InboundSMS: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    OutboundSMS: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    InboundMMS: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    OutboundMMS: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "PhoneNumberCapabilities" }),
);

export type PhoneNumberCapabilities = typeof PhoneNumberCapabilities.Type;

export const CallingNameStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "CallingNameStatus" }),
);

export type CallingNameStatus = typeof CallingNameStatus.Type;

export const AlexaSkillStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AlexaSkillStatus" }),
);

export type AlexaSkillStatus = typeof AlexaSkillStatus.Type;

export const CallDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VoiceConnectorId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    TransactionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    IsCaller: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "CallDetails" }),
);

export type CallDetails = typeof CallDetails.Type;

export const DNISEmergencyCallingConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmergencyPhoneNumber: Schema_String.annotate({
        format: "password",
      }).check(schemaPattern_2),
      TestPhoneNumber: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern_2),
        ),
      ),
      CallingCountry: Schema_String.check(schemaPattern_12),
    }).annotate({ identifier: "DNISEmergencyCallingConfiguration" }),
  );

export type DNISEmergencyCallingConfiguration =
  typeof DNISEmergencyCallingConfiguration.Type;

export const MediaInsightsConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Disabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    ConfigurationArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_10,
        ),
      ),
    ),
  }).annotate({ identifier: "MediaInsightsConfiguration" }),
);

export type MediaInsightsConfiguration = typeof MediaInsightsConfiguration.Type;

export const OrderedPhoneNumberStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OrderedPhoneNumberStatus" }),
);

export type OrderedPhoneNumberStatus = typeof OrderedPhoneNumberStatus.Type;

export const SpeakerSearchResult = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ConfidenceScore: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.annotate({ format: "float", default: 0 }).check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(1).annotate({
            expected: "a value less than or equal to 1",
          }),
        ),
      ),
    ),
    VoiceProfileId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "SpeakerSearchResult" }),
);

export type SpeakerSearchResult = typeof SpeakerSearchResult.Type;

export const OriginationRouteProtocol = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "OriginationRouteProtocol" }),
);

export type OriginationRouteProtocol = typeof OriginationRouteProtocol.Type;

export const NotificationTarget = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationTarget" }),
);

export type NotificationTarget = typeof NotificationTarget.Type;

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Code: Schema_optionalKey(optionalRestJsonMember(ErrorCode)),
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const BadRequestException = AccessDeniedException;

export type BadRequestException = typeof BadRequestException.Type;

export const ForbiddenException = AccessDeniedException;

export type ForbiddenException = typeof ForbiddenException.Type;

export const NotFoundException = AccessDeniedException;

export type NotFoundException = typeof NotFoundException.Type;

export const ServiceFailureException = AccessDeniedException;

export type ServiceFailureException = typeof ServiceFailureException.Type;

export const ServiceUnavailableException = AccessDeniedException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const ThrottledClientException = AccessDeniedException;

export type ThrottledClientException = typeof ThrottledClientException.Type;

export const UnauthorizedClientException = AccessDeniedException;

export type UnauthorizedClientException =
  typeof UnauthorizedClientException.Type;

export const ResourceLimitExceededException = AccessDeniedException;

export type ResourceLimitExceededException =
  typeof ResourceLimitExceededException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const GoneException = AccessDeniedException;

export type GoneException = typeof GoneException.Type;

export const UnprocessableEntityException = AccessDeniedException;

export type UnprocessableEntityException =
  typeof UnprocessableEntityException.Type;

export const PhoneNumberError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    ErrorCode: Schema_optionalKey(optionalRestJsonMember(ErrorCode)),
    ErrorMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PhoneNumberError" }),
);

export type PhoneNumberError = typeof PhoneNumberError.Type;

export const CreatePhoneNumberOrderRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ProductType: PhoneNumberProductType,
      E164PhoneNumbers: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_2),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type CreatePhoneNumberOrderRequest =
  typeof CreatePhoneNumberOrderRequest.Type;

export const ListSupportedPhoneNumberCountriesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProductType: PhoneNumberProductType,
    }),
  );

export type ListSupportedPhoneNumberCountriesRequest =
  typeof ListSupportedPhoneNumberCountriesRequest.Type;

export const UpdatePhoneNumberRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberId: Schema_String.annotate({ format: "password" }).check(
      schemaPattern_3,
    ),
    ProductType: Schema_optionalKey(
      optionalRestJsonMember(PhoneNumberProductType),
    ),
    CallingName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_9),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
  }),
);

export type UpdatePhoneNumberRequest = typeof UpdatePhoneNumberRequest.Type;

export const UpdatePhoneNumberRequestItem = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PhoneNumberId: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_3,
      ),
      ProductType: Schema_optionalKey(
        optionalRestJsonMember(PhoneNumberProductType),
      ),
      CallingName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(schemaPattern_9),
        ),
      ),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(256),
            schemaPattern_4,
          ),
        ),
      ),
    }).annotate({ identifier: "UpdatePhoneNumberRequestItem" }),
);

export type UpdatePhoneNumberRequestItem =
  typeof UpdatePhoneNumberRequestItem.Type;

export const UpdateProxySessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VoiceConnectorId: Schema_String.check(schemaPattern),
    ProxySessionId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
      schemaPattern_3,
    ),
    Capabilities: Schema_Array(Capability),
    ExpiryMinutes: Schema_optionalKey(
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

export type UpdateProxySessionRequest = typeof UpdateProxySessionRequest.Type;

export const CreateProxySessionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VoiceConnectorId: Schema_String.check(schemaPattern),
    ParticipantPhoneNumbers: Schema_Array(
      Schema_String.annotate({ format: "password" }).check(schemaPattern_2),
    ).check(Schema_isMinLength(2), Schema_isMaxLength(2)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_5),
      ),
    ),
    ExpiryMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Capabilities: Schema_Array(Capability),
    NumberSelectionBehavior: Schema_optionalKey(
      optionalRestJsonMember(NumberSelectionBehavior),
    ),
    GeoMatchLevel: Schema_optionalKey(optionalRestJsonMember(GeoMatchLevel)),
    GeoMatchParams: Schema_optionalKey(optionalRestJsonMember(GeoMatchParams)),
  }),
);

export type CreateProxySessionRequest = typeof CreateProxySessionRequest.Type;

export const UpdateSipMediaApplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SipMediaApplicationId: Schema_String.check(schemaPattern_3),
      Name: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_6,
          ),
        ),
      ),
      Endpoints: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(SipMediaApplicationEndpoint).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(1),
          ),
        ),
      ),
    }),
  );

export type UpdateSipMediaApplicationRequest =
  typeof UpdateSipMediaApplicationRequest.Type;

export const SipMediaApplication = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SipMediaApplicationId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    AwsRegion: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    Endpoints: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SipMediaApplicationEndpoint).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(1),
        ),
      ),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    SipMediaApplicationArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
  }).annotate({ identifier: "SipMediaApplication" }),
);

export type SipMediaApplication = typeof SipMediaApplication.Type;

export const CreateSipMediaApplicationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AwsRegion: Schema_String,
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_6,
      ),
      Endpoints: Schema_Array(SipMediaApplicationEndpoint).check(
        Schema_isMinLength(1),
        Schema_isMaxLength(1),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
    }),
  );

export type CreateSipMediaApplicationRequest =
  typeof CreateSipMediaApplicationRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
    }),
  );

export type ListTagsForResourceResponseContent =
  typeof ListTagsForResourceResponseContent.Type;

export const TagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1024),
      schemaPattern_10,
    ),
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(50),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const CreateSipMediaApplicationCallRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      FromPhoneNumber: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_2,
      ),
      ToPhoneNumber: Schema_String.annotate({ format: "password" }).check(
        schemaPattern_2,
      ),
      SipMediaApplicationId: Schema_String.check(schemaPattern_3),
      SipHeaders: Schema_optionalKey(optionalRestJsonMember(SipHeadersMap)),
      ArgumentsMap: Schema_optionalKey(
        optionalRestJsonMember(SMACreateCallArgumentsMap),
      ),
    }),
  );

export type CreateSipMediaApplicationCallRequest =
  typeof CreateSipMediaApplicationCallRequest.Type;

export const CreateSipMediaApplicationCallResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SipMediaApplicationCall: Schema_optionalKey(
        optionalRestJsonMember(SipMediaApplicationCall),
      ),
    }),
  );

export type CreateSipMediaApplicationCallResponseContent =
  typeof CreateSipMediaApplicationCallResponseContent.Type;

export const UpdateSipMediaApplicationCallResponseContent =
  CreateSipMediaApplicationCallResponseContent;

export type UpdateSipMediaApplicationCallResponseContent =
  typeof UpdateSipMediaApplicationCallResponseContent.Type;

export const CreateSipRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_6,
    ),
    TriggerType: SipRuleTriggerType,
    TriggerValue: Schema_String.check(schemaPattern_3),
    Disabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    TargetApplications: Schema_Array(SipRuleTargetApplication).check(
      Schema_isMinLength(1),
      Schema_isMaxLength(25),
    ),
  }),
);

export type CreateSipRuleRequest = typeof CreateSipRuleRequest.Type;

export const UpdateSipRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SipRuleId: Schema_String.check(schemaPattern_3),
    Name: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern_6,
    ),
    Disabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    TargetApplications: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SipRuleTargetApplication).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
    ),
  }),
);

export type UpdateSipRuleRequest = typeof UpdateSipRuleRequest.Type;

export const SipRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SipRuleId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    Disabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
    TriggerType: Schema_optionalKey(optionalRestJsonMember(SipRuleTriggerType)),
    TriggerValue: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    TargetApplications: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(SipRuleTargetApplication).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(25),
        ),
      ),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "SipRule" }),
);

export type SipRule = typeof SipRule.Type;

export const ListAvailableVoiceConnectorRegionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnectorRegions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VoiceConnectorAwsRegion)),
      ),
    }),
  );

export type ListAvailableVoiceConnectorRegionsResponseContent =
  typeof ListAvailableVoiceConnectorRegionsResponseContent.Type;

export const CreateVoiceConnectorRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_6,
      ),
      AwsRegion: Schema_optionalKey(
        optionalRestJsonMember(VoiceConnectorAwsRegion),
      ),
      RequireEncryption: Schema_Boolean,
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
      IntegrationType: Schema_optionalKey(
        optionalRestJsonMember(VoiceConnectorIntegrationType),
      ),
      NetworkType: Schema_optionalKey(optionalRestJsonMember(NetworkType)),
    }),
);

export type CreateVoiceConnectorRequest =
  typeof CreateVoiceConnectorRequest.Type;

export const VoiceConnector = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VoiceConnectorId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    AwsRegion: Schema_optionalKey(
      optionalRestJsonMember(VoiceConnectorAwsRegion),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    OutboundHostName: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    RequireEncryption: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    VoiceConnectorArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    IntegrationType: Schema_optionalKey(
      optionalRestJsonMember(VoiceConnectorIntegrationType),
    ),
    NetworkType: Schema_optionalKey(optionalRestJsonMember(NetworkType)),
  }).annotate({ identifier: "VoiceConnector" }),
);

export type VoiceConnector = typeof VoiceConnector.Type;

export const CreateVoiceConnectorGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_6,
      ),
      VoiceConnectorItems: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VoiceConnectorItem)),
      ),
      CallDistributionType: Schema_optionalKey(
        optionalRestJsonMember(CallDistributionType),
      ),
    }),
  );

export type CreateVoiceConnectorGroupRequest =
  typeof CreateVoiceConnectorGroupRequest.Type;

export const UpdateVoiceConnectorGroupRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnectorGroupId: Schema_String.check(schemaPattern_3),
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_6,
      ),
      VoiceConnectorItems: Schema_Array(VoiceConnectorItem),
      CallDistributionType: Schema_optionalKey(
        optionalRestJsonMember(CallDistributionType),
      ),
    }),
  );

export type UpdateVoiceConnectorGroupRequest =
  typeof UpdateVoiceConnectorGroupRequest.Type;

export const VoiceConnectorGroup = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VoiceConnectorGroupId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    VoiceConnectorItems: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(VoiceConnectorItem)),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    VoiceConnectorGroupArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    CallDistributionType: Schema_optionalKey(
      optionalRestJsonMember(CallDistributionType),
    ),
  }).annotate({ identifier: "VoiceConnectorGroup" }),
);

export type VoiceConnectorGroup = typeof VoiceConnectorGroup.Type;

export const CreateVoiceProfileResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceProfile: Schema_optionalKey(optionalRestJsonMember(VoiceProfile)),
    }),
  );

export type CreateVoiceProfileResponseContent =
  typeof CreateVoiceProfileResponseContent.Type;

export const GetVoiceProfileResponseContent = CreateVoiceProfileResponseContent;

export type GetVoiceProfileResponseContent =
  typeof GetVoiceProfileResponseContent.Type;

export const UpdateVoiceProfileResponseContent =
  CreateVoiceProfileResponseContent;

export type UpdateVoiceProfileResponseContent =
  typeof UpdateVoiceProfileResponseContent.Type;

export const CreateVoiceProfileDomainRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Name: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_6,
      ),
      Description: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
          ),
        ),
      ),
      ServerSideEncryptionConfiguration: ServerSideEncryptionConfiguration,
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      Tags: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(Tag).check(
            Schema_isMinLength(1),
            Schema_isMaxLength(50),
          ),
        ),
      ),
    }),
);

export type CreateVoiceProfileDomainRequest =
  typeof CreateVoiceProfileDomainRequest.Type;

export const VoiceProfileDomain = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VoiceProfileDomainId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    VoiceProfileDomainArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_10,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_6,
        ),
      ),
    ),
    Description: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(1024),
        ),
      ),
    ),
    ServerSideEncryptionConfiguration: Schema_optionalKey(
      optionalRestJsonMember(ServerSideEncryptionConfiguration),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "VoiceProfileDomain" }),
);

export type VoiceProfileDomain = typeof VoiceProfileDomain.Type;

export const GetGlobalSettingsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnector: Schema_optionalKey(
        optionalRestJsonMember(VoiceConnectorSettings),
      ),
    }),
  );

export type GetGlobalSettingsResponseContent =
  typeof GetGlobalSettingsResponseContent.Type;

export const UpdateGlobalSettingsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VoiceConnector: VoiceConnectorSettings,
    }),
);

export type UpdateGlobalSettingsRequest =
  typeof UpdateGlobalSettingsRequest.Type;

export const GetSipMediaApplicationLoggingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SipMediaApplicationLoggingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SipMediaApplicationLoggingConfiguration),
      ),
    }),
  );

export type GetSipMediaApplicationLoggingConfigurationResponseContent =
  typeof GetSipMediaApplicationLoggingConfigurationResponseContent.Type;

export const PutSipMediaApplicationLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SipMediaApplicationId: Schema_String.check(schemaPattern_3),
      SipMediaApplicationLoggingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SipMediaApplicationLoggingConfiguration),
      ),
    }),
  );

export type PutSipMediaApplicationLoggingConfigurationRequest =
  typeof PutSipMediaApplicationLoggingConfigurationRequest.Type;

export const PutSipMediaApplicationLoggingConfigurationResponseContent =
  GetSipMediaApplicationLoggingConfigurationResponseContent;

export type PutSipMediaApplicationLoggingConfigurationResponseContent =
  typeof PutSipMediaApplicationLoggingConfigurationResponseContent.Type;

export const GetVoiceConnectorLoggingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      LoggingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(LoggingConfiguration),
      ),
    }),
  );

export type GetVoiceConnectorLoggingConfigurationResponseContent =
  typeof GetVoiceConnectorLoggingConfigurationResponseContent.Type;

export const PutVoiceConnectorLoggingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnectorId: Schema_String.check(schemaPattern),
      LoggingConfiguration: LoggingConfiguration,
    }),
  );

export type PutVoiceConnectorLoggingConfigurationRequest =
  typeof PutVoiceConnectorLoggingConfigurationRequest.Type;

export const PutVoiceConnectorLoggingConfigurationResponseContent =
  GetVoiceConnectorLoggingConfigurationResponseContent;

export type PutVoiceConnectorLoggingConfigurationResponseContent =
  typeof PutVoiceConnectorLoggingConfigurationResponseContent.Type;

export const GetVoiceConnectorProxyResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Proxy: Schema_optionalKey(optionalRestJsonMember(Proxy1)),
    }),
  );

export type GetVoiceConnectorProxyResponseContent =
  typeof GetVoiceConnectorProxyResponseContent.Type;

export const PutVoiceConnectorProxyResponseContent =
  GetVoiceConnectorProxyResponseContent;

export type PutVoiceConnectorProxyResponseContent =
  typeof PutVoiceConnectorProxyResponseContent.Type;

export const GetVoiceConnectorTerminationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Termination: Schema_optionalKey(optionalRestJsonMember(Termination)),
    }),
  );

export type GetVoiceConnectorTerminationResponseContent =
  typeof GetVoiceConnectorTerminationResponseContent.Type;

export const PutVoiceConnectorTerminationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnectorId: Schema_String.check(schemaPattern),
      Termination: Termination,
    }),
  );

export type PutVoiceConnectorTerminationRequest =
  typeof PutVoiceConnectorTerminationRequest.Type;

export const PutVoiceConnectorTerminationResponseContent =
  GetVoiceConnectorTerminationResponseContent;

export type PutVoiceConnectorTerminationResponseContent =
  typeof PutVoiceConnectorTerminationResponseContent.Type;

export const GetVoiceConnectorTerminationHealthResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TerminationHealth: Schema_optionalKey(
        optionalRestJsonMember(TerminationHealth),
      ),
    }),
  );

export type GetVoiceConnectorTerminationHealthResponseContent =
  typeof GetVoiceConnectorTerminationHealthResponseContent.Type;

export const ListPhoneNumbersRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Status: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    ProductType: Schema_optionalKey(
      optionalRestJsonMember(PhoneNumberProductType),
    ),
    FilterName: Schema_optionalKey(
      optionalRestJsonMember(PhoneNumberAssociationName),
    ),
    FilterValue: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    MaxResults: Schema_optionalKey(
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
    NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type ListPhoneNumbersRequest = typeof ListPhoneNumbersRequest.Type;

export const PhoneNumberAssociation = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Value: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Name: Schema_optionalKey(
      optionalRestJsonMember(PhoneNumberAssociationName),
    ),
    AssociatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
  }).annotate({ identifier: "PhoneNumberAssociation" }),
);

export type PhoneNumberAssociation = typeof PhoneNumberAssociation.Type;

export const ListProxySessionsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VoiceConnectorId: Schema_String.check(schemaPattern),
    Status: Schema_optionalKey(optionalRestJsonMember(ProxySessionStatus)),
    NextToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(65535),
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
          Schema_isLessThanOrEqualTo(100).annotate({
            expected: "a value less than or equal to 100",
          }),
        ),
      ),
    ),
  }),
);

export type ListProxySessionsRequest = typeof ListProxySessionsRequest.Type;

export const ListVoiceProfileDomainsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceProfileDomains: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VoiceProfileDomainSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListVoiceProfileDomainsResponseContent =
  typeof ListVoiceProfileDomainsResponseContent.Type;

export const ListVoiceProfilesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceProfiles: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VoiceProfileSummary)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListVoiceProfilesResponseContent =
  typeof ListVoiceProfilesResponseContent.Type;

export const PutVoiceConnectorExternalSystemsConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnectorId: Schema_String.check(schemaPattern),
      SessionBorderControllerTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SessionBorderControllerType)),
      ),
      ContactCenterSystemTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ContactCenterSystemType)),
      ),
    }),
  );

export type PutVoiceConnectorExternalSystemsConfigurationRequest =
  typeof PutVoiceConnectorExternalSystemsConfigurationRequest.Type;

export const ExternalSystemsConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SessionBorderControllerTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SessionBorderControllerType)),
      ),
      ContactCenterSystemTypes: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ContactCenterSystemType)),
      ),
    }).annotate({ identifier: "ExternalSystemsConfiguration" }),
);

export type ExternalSystemsConfiguration =
  typeof ExternalSystemsConfiguration.Type;

export const PutVoiceConnectorTerminationCredentialsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnectorId: Schema_String.check(schemaPattern),
      Credentials: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(Credential)),
      ),
    }),
  );

export type PutVoiceConnectorTerminationCredentialsRequest =
  typeof PutVoiceConnectorTerminationCredentialsRequest.Type;

export const SearchAvailablePhoneNumbersRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AreaCode: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      City: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      Country: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
      ),
      State: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
      TollFreePrefix: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(3),
            Schema_isMaxCodePoints(3),
            schemaPattern_13,
          ),
        ),
      ),
      PhoneNumberType: Schema_optionalKey(
        optionalRestJsonMember(PhoneNumberType),
      ),
      MaxResults: Schema_optionalKey(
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
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type SearchAvailablePhoneNumbersRequest =
  typeof SearchAvailablePhoneNumbersRequest.Type;

export const PhoneNumberCountry = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CountryCode: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    SupportedPhoneNumberTypes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PhoneNumberType)),
    ),
  }).annotate({ identifier: "PhoneNumberCountry" }),
);

export type PhoneNumberCountry = typeof PhoneNumberCountry.Type;

export const StartSpeakerSearchTaskRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VoiceConnectorId: Schema_String.check(schemaPattern),
      TransactionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      VoiceProfileDomainId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
      CallLeg: Schema_optionalKey(optionalRestJsonMember(CallLegType)),
    }),
);

export type StartSpeakerSearchTaskRequest =
  typeof StartSpeakerSearchTaskRequest.Type;

export const StartVoiceToneAnalysisTaskRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnectorId: Schema_String.check(schemaPattern),
      TransactionId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern_3,
      ),
      LanguageCode: LanguageCode,
      ClientRequestToken: Schema_optionalKey(
        optionalRestJsonMember(Schema_String.check(schemaPattern_7)),
      ),
    }),
  );

export type StartVoiceToneAnalysisTaskRequest =
  typeof StartVoiceToneAnalysisTaskRequest.Type;

export const UpdateSipMediaApplicationCallRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SipMediaApplicationId: Schema_String.check(schemaPattern_3),
      TransactionId: Schema_String.check(schemaPattern_3),
      Arguments: SMAUpdateCallArgumentsMap,
    }),
  );

export type UpdateSipMediaApplicationCallRequest =
  typeof UpdateSipMediaApplicationCallRequest.Type;

export const ValidateE911AddressResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ValidationResult: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Number.annotate({ default: 0 }).check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(0).annotate({
              expected: "a value greater than or equal to 0",
            }),
            Schema_isLessThanOrEqualTo(2).annotate({
              expected: "a value less than or equal to 2",
            }),
          ),
        ),
      ),
      AddressExternalId: Schema_optionalKey(
        optionalRestJsonMember(Schema_String),
      ),
      Address: Schema_optionalKey(optionalRestJsonMember(Address)),
      CandidateAddressList: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(CandidateAddress)),
      ),
    }),
  );

export type ValidateE911AddressResponseContent =
  typeof ValidateE911AddressResponseContent.Type;

export const ProxySession = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VoiceConnectorId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern)),
    ),
    ProxySessionId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_3,
        ),
      ),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(128),
        ),
      ),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(ProxySessionStatus)),
    ExpiryMinutes: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(1).annotate({
            expected: "a value greater than or equal to 1",
          }),
        ),
      ),
    ),
    Capabilities: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Capability)),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    EndedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    Participants: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(Participant)),
    ),
    NumberSelectionBehavior: Schema_optionalKey(
      optionalRestJsonMember(NumberSelectionBehavior),
    ),
    GeoMatchLevel: Schema_optionalKey(optionalRestJsonMember(GeoMatchLevel)),
    GeoMatchParams: Schema_optionalKey(optionalRestJsonMember(GeoMatchParams)),
  }).annotate({ identifier: "ProxySession" }),
);

export type ProxySession = typeof ProxySession.Type;

export const SipMediaApplicationAlexaSkillConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AlexaSkillStatus: AlexaSkillStatus,
      AlexaSkillIds: Schema_Array(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(64),
          schemaPattern_17,
        ),
      ).check(Schema_isMinLength(1), Schema_isMaxLength(1)),
    }).annotate({ identifier: "SipMediaApplicationAlexaSkillConfiguration" }),
  );

export type SipMediaApplicationAlexaSkillConfiguration =
  typeof SipMediaApplicationAlexaSkillConfiguration.Type;

export const VoiceToneAnalysisTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    VoiceToneAnalysisTaskId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    VoiceToneAnalysisTaskStatus: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    CallDetails: Schema_optionalKey(optionalRestJsonMember(CallDetails)),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    StartedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "VoiceToneAnalysisTask" }),
);

export type VoiceToneAnalysisTask = typeof VoiceToneAnalysisTask.Type;

export const EmergencyCallingConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      DNIS: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(DNISEmergencyCallingConfiguration)),
      ),
    }).annotate({ identifier: "EmergencyCallingConfiguration" }),
);

export type EmergencyCallingConfiguration =
  typeof EmergencyCallingConfiguration.Type;

export const OrderedPhoneNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    E164PhoneNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_2),
      ),
    ),
    Status: Schema_optionalKey(
      optionalRestJsonMember(OrderedPhoneNumberStatus),
    ),
  }).annotate({ identifier: "OrderedPhoneNumber" }),
);

export type OrderedPhoneNumber = typeof OrderedPhoneNumber.Type;

export const SpeakerSearchDetails = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Results: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(SpeakerSearchResult)),
    ),
    VoiceprintGenerationStatus: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "SpeakerSearchDetails" }),
);

export type SpeakerSearchDetails = typeof SpeakerSearchDetails.Type;

export const OriginationRoute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Host: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    Port: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Number.check(
          Schema_isFinite(),
          Schema_isGreaterThanOrEqualTo(0).annotate({
            expected: "a value greater than or equal to 0",
          }),
          Schema_isLessThanOrEqualTo(65535).annotate({
            expected: "a value less than or equal to 65535",
          }),
        ),
      ),
    ),
    Protocol: Schema_optionalKey(
      optionalRestJsonMember(OriginationRouteProtocol),
    ),
    Priority: Schema_optionalKey(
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
    Weight: Schema_optionalKey(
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
  }).annotate({ identifier: "OriginationRoute" }),
);

export type OriginationRoute = typeof OriginationRoute.Type;

export const StreamingNotificationTarget = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      NotificationTarget: Schema_optionalKey(
        optionalRestJsonMember(NotificationTarget),
      ),
    }).annotate({ identifier: "StreamingNotificationTarget" }),
);

export type StreamingNotificationTarget =
  typeof StreamingNotificationTarget.Type;

export const AssociatePhoneNumbersWithVoiceConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PhoneNumberErrors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PhoneNumberError)),
      ),
    }),
  );

export type AssociatePhoneNumbersWithVoiceConnectorResponseContent =
  typeof AssociatePhoneNumbersWithVoiceConnectorResponseContent.Type;

export const AssociatePhoneNumbersWithVoiceConnectorGroupResponseContent =
  AssociatePhoneNumbersWithVoiceConnectorResponseContent;

export type AssociatePhoneNumbersWithVoiceConnectorGroupResponseContent =
  typeof AssociatePhoneNumbersWithVoiceConnectorGroupResponseContent.Type;

export const BatchDeletePhoneNumberResponseContent =
  AssociatePhoneNumbersWithVoiceConnectorResponseContent;

export type BatchDeletePhoneNumberResponseContent =
  typeof BatchDeletePhoneNumberResponseContent.Type;

export const BatchUpdatePhoneNumberResponseContent =
  AssociatePhoneNumbersWithVoiceConnectorResponseContent;

export type BatchUpdatePhoneNumberResponseContent =
  typeof BatchUpdatePhoneNumberResponseContent.Type;

export const DisassociatePhoneNumbersFromVoiceConnectorResponseContent =
  AssociatePhoneNumbersWithVoiceConnectorResponseContent;

export type DisassociatePhoneNumbersFromVoiceConnectorResponseContent =
  typeof DisassociatePhoneNumbersFromVoiceConnectorResponseContent.Type;

export const DisassociatePhoneNumbersFromVoiceConnectorGroupResponseContent =
  AssociatePhoneNumbersWithVoiceConnectorResponseContent;

export type DisassociatePhoneNumbersFromVoiceConnectorGroupResponseContent =
  typeof DisassociatePhoneNumbersFromVoiceConnectorGroupResponseContent.Type;

export const BatchUpdatePhoneNumberRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UpdatePhoneNumberRequestItems: Schema_Array(UpdatePhoneNumberRequestItem),
    }),
);

export type BatchUpdatePhoneNumberRequest =
  typeof BatchUpdatePhoneNumberRequest.Type;

export const CreateSipMediaApplicationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SipMediaApplication: Schema_optionalKey(
        optionalRestJsonMember(SipMediaApplication),
      ),
    }),
  );

export type CreateSipMediaApplicationResponseContent =
  typeof CreateSipMediaApplicationResponseContent.Type;

export const GetSipMediaApplicationResponseContent =
  CreateSipMediaApplicationResponseContent;

export type GetSipMediaApplicationResponseContent =
  typeof GetSipMediaApplicationResponseContent.Type;

export const ListSipMediaApplicationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SipMediaApplications: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SipMediaApplication)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListSipMediaApplicationsResponseContent =
  typeof ListSipMediaApplicationsResponseContent.Type;

export const UpdateSipMediaApplicationResponseContent =
  CreateSipMediaApplicationResponseContent;

export type UpdateSipMediaApplicationResponseContent =
  typeof UpdateSipMediaApplicationResponseContent.Type;

export const CreateSipRuleResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SipRule: Schema_optionalKey(optionalRestJsonMember(SipRule)),
    }),
);

export type CreateSipRuleResponseContent =
  typeof CreateSipRuleResponseContent.Type;

export const GetSipRuleResponseContent = CreateSipRuleResponseContent;

export type GetSipRuleResponseContent = typeof GetSipRuleResponseContent.Type;

export const ListSipRulesResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      SipRules: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SipRule)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
);

export type ListSipRulesResponseContent =
  typeof ListSipRulesResponseContent.Type;

export const UpdateSipRuleResponseContent = CreateSipRuleResponseContent;

export type UpdateSipRuleResponseContent =
  typeof UpdateSipRuleResponseContent.Type;

export const CreateVoiceConnectorResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnector: Schema_optionalKey(
        optionalRestJsonMember(VoiceConnector),
      ),
    }),
  );

export type CreateVoiceConnectorResponseContent =
  typeof CreateVoiceConnectorResponseContent.Type;

export const GetVoiceConnectorResponseContent =
  CreateVoiceConnectorResponseContent;

export type GetVoiceConnectorResponseContent =
  typeof GetVoiceConnectorResponseContent.Type;

export const ListVoiceConnectorsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnectors: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VoiceConnector)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListVoiceConnectorsResponseContent =
  typeof ListVoiceConnectorsResponseContent.Type;

export const UpdateVoiceConnectorResponseContent =
  CreateVoiceConnectorResponseContent;

export type UpdateVoiceConnectorResponseContent =
  typeof UpdateVoiceConnectorResponseContent.Type;

export const CreateVoiceConnectorGroupResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnectorGroup: Schema_optionalKey(
        optionalRestJsonMember(VoiceConnectorGroup),
      ),
    }),
  );

export type CreateVoiceConnectorGroupResponseContent =
  typeof CreateVoiceConnectorGroupResponseContent.Type;

export const GetVoiceConnectorGroupResponseContent =
  CreateVoiceConnectorGroupResponseContent;

export type GetVoiceConnectorGroupResponseContent =
  typeof GetVoiceConnectorGroupResponseContent.Type;

export const ListVoiceConnectorGroupsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnectorGroups: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(VoiceConnectorGroup)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListVoiceConnectorGroupsResponseContent =
  typeof ListVoiceConnectorGroupsResponseContent.Type;

export const UpdateVoiceConnectorGroupResponseContent =
  CreateVoiceConnectorGroupResponseContent;

export type UpdateVoiceConnectorGroupResponseContent =
  typeof UpdateVoiceConnectorGroupResponseContent.Type;

export const CreateVoiceProfileDomainResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceProfileDomain: Schema_optionalKey(
        optionalRestJsonMember(VoiceProfileDomain),
      ),
    }),
  );

export type CreateVoiceProfileDomainResponseContent =
  typeof CreateVoiceProfileDomainResponseContent.Type;

export const GetVoiceProfileDomainResponseContent =
  CreateVoiceProfileDomainResponseContent;

export type GetVoiceProfileDomainResponseContent =
  typeof GetVoiceProfileDomainResponseContent.Type;

export const UpdateVoiceProfileDomainResponseContent =
  CreateVoiceProfileDomainResponseContent;

export type UpdateVoiceProfileDomainResponseContent =
  typeof UpdateVoiceProfileDomainResponseContent.Type;

export const PhoneNumber = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_3),
      ),
    ),
    E164PhoneNumber: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_2),
      ),
    ),
    PhoneNumberArn: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    Country: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_12)),
    ),
    Type: Schema_optionalKey(optionalRestJsonMember(PhoneNumberType)),
    ProductType: Schema_optionalKey(
      optionalRestJsonMember(PhoneNumberProductType),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(PhoneNumberStatus)),
    Capabilities: Schema_optionalKey(
      optionalRestJsonMember(PhoneNumberCapabilities),
    ),
    Associations: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(PhoneNumberAssociation)),
    ),
    CallingName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(schemaPattern_9),
      ),
    ),
    CallingNameStatus: Schema_optionalKey(
      optionalRestJsonMember(CallingNameStatus),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    DeletionTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    OrderId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    Name: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinCodePoints(0),
          Schema_isMaxCodePoints(256),
          schemaPattern_4,
        ),
      ),
    ),
  }).annotate({ identifier: "PhoneNumber" }),
);

export type PhoneNumber = typeof PhoneNumber.Type;

export const GetVoiceConnectorExternalSystemsConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ExternalSystemsConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ExternalSystemsConfiguration),
      ),
    }),
  );

export type GetVoiceConnectorExternalSystemsConfigurationResponseContent =
  typeof GetVoiceConnectorExternalSystemsConfigurationResponseContent.Type;

export const PutVoiceConnectorExternalSystemsConfigurationResponseContent =
  GetVoiceConnectorExternalSystemsConfigurationResponseContent;

export type PutVoiceConnectorExternalSystemsConfigurationResponseContent =
  typeof PutVoiceConnectorExternalSystemsConfigurationResponseContent.Type;

export const ListSupportedPhoneNumberCountriesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PhoneNumberCountries: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PhoneNumberCountry)),
      ),
    }),
  );

export type ListSupportedPhoneNumberCountriesResponseContent =
  typeof ListSupportedPhoneNumberCountriesResponseContent.Type;

export const CreateProxySessionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProxySession: Schema_optionalKey(optionalRestJsonMember(ProxySession)),
    }),
  );

export type CreateProxySessionResponseContent =
  typeof CreateProxySessionResponseContent.Type;

export const GetProxySessionResponseContent = CreateProxySessionResponseContent;

export type GetProxySessionResponseContent =
  typeof GetProxySessionResponseContent.Type;

export const ListProxySessionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ProxySessions: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ProxySession)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(65535),
          ),
        ),
      ),
    }),
  );

export type ListProxySessionsResponseContent =
  typeof ListProxySessionsResponseContent.Type;

export const UpdateProxySessionResponseContent =
  CreateProxySessionResponseContent;

export type UpdateProxySessionResponseContent =
  typeof UpdateProxySessionResponseContent.Type;

export const GetSipMediaApplicationAlexaSkillConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SipMediaApplicationAlexaSkillConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SipMediaApplicationAlexaSkillConfiguration),
      ),
    }),
  );

export type GetSipMediaApplicationAlexaSkillConfigurationResponseContent =
  typeof GetSipMediaApplicationAlexaSkillConfigurationResponseContent.Type;

export const PutSipMediaApplicationAlexaSkillConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SipMediaApplicationId: Schema_String.check(schemaPattern_3),
      SipMediaApplicationAlexaSkillConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SipMediaApplicationAlexaSkillConfiguration),
      ),
    }),
  );

export type PutSipMediaApplicationAlexaSkillConfigurationRequest =
  typeof PutSipMediaApplicationAlexaSkillConfigurationRequest.Type;

export const PutSipMediaApplicationAlexaSkillConfigurationResponseContent =
  GetSipMediaApplicationAlexaSkillConfigurationResponseContent;

export type PutSipMediaApplicationAlexaSkillConfigurationResponseContent =
  typeof PutSipMediaApplicationAlexaSkillConfigurationResponseContent.Type;

export const GetVoiceToneAnalysisTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceToneAnalysisTask: Schema_optionalKey(
        optionalRestJsonMember(VoiceToneAnalysisTask),
      ),
    }),
  );

export type GetVoiceToneAnalysisTaskResponseContent =
  typeof GetVoiceToneAnalysisTaskResponseContent.Type;

export const StartVoiceToneAnalysisTaskResponseContent =
  GetVoiceToneAnalysisTaskResponseContent;

export type StartVoiceToneAnalysisTaskResponseContent =
  typeof StartVoiceToneAnalysisTaskResponseContent.Type;

export const GetVoiceConnectorEmergencyCallingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmergencyCallingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(EmergencyCallingConfiguration),
      ),
    }),
  );

export type GetVoiceConnectorEmergencyCallingConfigurationResponseContent =
  typeof GetVoiceConnectorEmergencyCallingConfigurationResponseContent.Type;

export const PutVoiceConnectorEmergencyCallingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnectorId: Schema_String.check(schemaPattern),
      EmergencyCallingConfiguration: EmergencyCallingConfiguration,
    }),
  );

export type PutVoiceConnectorEmergencyCallingConfigurationRequest =
  typeof PutVoiceConnectorEmergencyCallingConfigurationRequest.Type;

export const PutVoiceConnectorEmergencyCallingConfigurationResponseContent =
  GetVoiceConnectorEmergencyCallingConfigurationResponseContent;

export type PutVoiceConnectorEmergencyCallingConfigurationResponseContent =
  typeof PutVoiceConnectorEmergencyCallingConfigurationResponseContent.Type;

export const PhoneNumberOrder = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    PhoneNumberOrderId: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_8)),
    ),
    ProductType: Schema_optionalKey(
      optionalRestJsonMember(PhoneNumberProductType),
    ),
    Status: Schema_optionalKey(optionalRestJsonMember(PhoneNumberOrderStatus)),
    OrderType: Schema_optionalKey(optionalRestJsonMember(PhoneNumberOrderType)),
    OrderedPhoneNumbers: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(OrderedPhoneNumber)),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    FocDate: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "PhoneNumberOrder" }),
);

export type PhoneNumberOrder = typeof PhoneNumberOrder.Type;

export const SpeakerSearchTask = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SpeakerSearchTaskId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_3,
        ),
      ),
    ),
    SpeakerSearchTaskStatus: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_3)),
    ),
    CallDetails: Schema_optionalKey(optionalRestJsonMember(CallDetails)),
    SpeakerSearchDetails: Schema_optionalKey(
      optionalRestJsonMember(SpeakerSearchDetails),
    ),
    CreatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    UpdatedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    StartedTimestamp: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.annotate({ format: "date-time" })),
    ),
    StatusMessage: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SpeakerSearchTask" }),
);

export type SpeakerSearchTask = typeof SpeakerSearchTask.Type;

export const Origination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Routes: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(OriginationRoute)),
    ),
    Disabled: Schema_optionalKey(optionalRestJsonMember(Schema_Boolean)),
  }).annotate({ identifier: "Origination" }),
);

export type Origination = typeof Origination.Type;

export const StreamingConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DataRetentionInHours: Schema_Number.check(
      Schema_isFinite(),
      Schema_isGreaterThanOrEqualTo(0).annotate({
        expected: "a value greater than or equal to 0",
      }),
    ),
    Disabled: Schema_Boolean,
    StreamingNotificationTargets: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(StreamingNotificationTarget).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(3),
        ),
      ),
    ),
    MediaInsightsConfiguration: Schema_optionalKey(
      optionalRestJsonMember(MediaInsightsConfiguration),
    ),
  }).annotate({ identifier: "StreamingConfiguration" }),
);

export type StreamingConfiguration = typeof StreamingConfiguration.Type;

export const GetPhoneNumberResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PhoneNumber: Schema_optionalKey(optionalRestJsonMember(PhoneNumber)),
    }),
);

export type GetPhoneNumberResponseContent =
  typeof GetPhoneNumberResponseContent.Type;

export const ListPhoneNumbersResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PhoneNumbers: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PhoneNumber)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
);

export type ListPhoneNumbersResponseContent =
  typeof ListPhoneNumbersResponseContent.Type;

export const RestorePhoneNumberResponseContent = GetPhoneNumberResponseContent;

export type RestorePhoneNumberResponseContent =
  typeof RestorePhoneNumberResponseContent.Type;

export const UpdatePhoneNumberResponseContent = GetPhoneNumberResponseContent;

export type UpdatePhoneNumberResponseContent =
  typeof UpdatePhoneNumberResponseContent.Type;

export const CreatePhoneNumberOrderResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PhoneNumberOrder: Schema_optionalKey(
        optionalRestJsonMember(PhoneNumberOrder),
      ),
    }),
  );

export type CreatePhoneNumberOrderResponseContent =
  typeof CreatePhoneNumberOrderResponseContent.Type;

export const GetPhoneNumberOrderResponseContent =
  CreatePhoneNumberOrderResponseContent;

export type GetPhoneNumberOrderResponseContent =
  typeof GetPhoneNumberOrderResponseContent.Type;

export const ListPhoneNumberOrdersResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      PhoneNumberOrders: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(PhoneNumberOrder)),
      ),
      NextToken: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
    }),
  );

export type ListPhoneNumberOrdersResponseContent =
  typeof ListPhoneNumberOrdersResponseContent.Type;

export const GetSpeakerSearchTaskResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SpeakerSearchTask: Schema_optionalKey(
        optionalRestJsonMember(SpeakerSearchTask),
      ),
    }),
  );

export type GetSpeakerSearchTaskResponseContent =
  typeof GetSpeakerSearchTaskResponseContent.Type;

export const StartSpeakerSearchTaskResponseContent =
  GetSpeakerSearchTaskResponseContent;

export type StartSpeakerSearchTaskResponseContent =
  typeof StartSpeakerSearchTaskResponseContent.Type;

export const GetVoiceConnectorOriginationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Origination: Schema_optionalKey(optionalRestJsonMember(Origination)),
    }),
  );

export type GetVoiceConnectorOriginationResponseContent =
  typeof GetVoiceConnectorOriginationResponseContent.Type;

export const PutVoiceConnectorOriginationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnectorId: Schema_String.check(schemaPattern),
      Origination: Origination,
    }),
  );

export type PutVoiceConnectorOriginationRequest =
  typeof PutVoiceConnectorOriginationRequest.Type;

export const PutVoiceConnectorOriginationResponseContent =
  GetVoiceConnectorOriginationResponseContent;

export type PutVoiceConnectorOriginationResponseContent =
  typeof PutVoiceConnectorOriginationResponseContent.Type;

export const GetVoiceConnectorStreamingConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      StreamingConfiguration: Schema_optionalKey(
        optionalRestJsonMember(StreamingConfiguration),
      ),
    }),
  );

export type GetVoiceConnectorStreamingConfigurationResponseContent =
  typeof GetVoiceConnectorStreamingConfigurationResponseContent.Type;

export const PutVoiceConnectorStreamingConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VoiceConnectorId: Schema_String.check(schemaPattern),
      StreamingConfiguration: StreamingConfiguration,
    }),
  );

export type PutVoiceConnectorStreamingConfigurationRequest =
  typeof PutVoiceConnectorStreamingConfigurationRequest.Type;

export const PutVoiceConnectorStreamingConfigurationResponseContent =
  GetVoiceConnectorStreamingConfigurationResponseContent;

export type PutVoiceConnectorStreamingConfigurationResponseContent =
  typeof PutVoiceConnectorStreamingConfigurationResponseContent.Type;
