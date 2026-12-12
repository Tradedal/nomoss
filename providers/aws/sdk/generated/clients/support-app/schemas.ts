// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import { optionalRestJsonMember } from "@nomoss/aws-sdk-core/json-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  Json as Schema_Json,
  optionalKey as Schema_optionalKey,
  Record as Schema_Record,
  String as Schema_String,
  Struct as Schema_Struct,
} from "effect/Schema";

const initializeSchema = /* @__PURE__ */ apply(undefined);

const schemaPattern = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^\\S+$", "u")),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^.+$", "u")),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp("^arn:aws:iam::[0-9]{12}:role\\/(.+)$", "u"),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\w\\- ]+$", "u")),
);

export const AccessDeniedException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type AccessDeniedException = typeof AccessDeniedException.Type;

export const ConflictException = AccessDeniedException;

export type ConflictException = typeof ConflictException.Type;

export const InternalServerException = AccessDeniedException;

export type InternalServerException = typeof InternalServerException.Type;

export const ServiceQuotaExceededException = AccessDeniedException;

export type ServiceQuotaExceededException =
  typeof ServiceQuotaExceededException.Type;

export const ValidationException = AccessDeniedException;

export type ValidationException = typeof ValidationException.Type;

export const DeleteAccountAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(
    Schema_String,
    Schema_Json.annotate({ expected: "JSON value" }),
  ),
);

export type DeleteAccountAliasRequest = typeof DeleteAccountAliasRequest.Type;

export const ResourceNotFoundException = AccessDeniedException;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DeleteSlackChannelConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      teamId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      channelId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
    }),
  );

export type DeleteSlackChannelConfigurationRequest =
  typeof DeleteSlackChannelConfigurationRequest.Type;

export const DeleteSlackWorkspaceConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      teamId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
    }),
  );

export type DeleteSlackWorkspaceConfigurationRequest =
  typeof DeleteSlackWorkspaceConfigurationRequest.Type;

export const GetAccountAliasRequest = DeleteAccountAliasRequest;

export type GetAccountAliasRequest = typeof GetAccountAliasRequest.Type;

export const GetAccountAliasResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      accountAlias: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(30),
            schemaPattern_4,
          ),
        ),
      ),
    }),
);

export type GetAccountAliasResponseContent =
  typeof GetAccountAliasResponseContent.Type;

export const ListSlackChannelConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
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

export type ListSlackChannelConfigurationsRequest =
  typeof ListSlackChannelConfigurationsRequest.Type;

export const ListSlackWorkspaceConfigurationsRequest =
  ListSlackChannelConfigurationsRequest;

export type ListSlackWorkspaceConfigurationsRequest =
  typeof ListSlackWorkspaceConfigurationsRequest.Type;

export const PutAccountAliasRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    accountAlias: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(30),
      schemaPattern_4,
    ),
  }),
);

export type PutAccountAliasRequest = typeof PutAccountAliasRequest.Type;

export const RegisterSlackWorkspaceForOrganizationRequest =
  DeleteSlackWorkspaceConfigurationRequest;

export type RegisterSlackWorkspaceForOrganizationRequest =
  typeof RegisterSlackWorkspaceForOrganizationRequest.Type;

export const NotificationSeverityLevel = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "NotificationSeverityLevel" }),
);

export type NotificationSeverityLevel = typeof NotificationSeverityLevel.Type;

export const SlackWorkspaceConfiguration = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      teamId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      teamName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      allowOrganizationMemberAccount: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }).annotate({ identifier: "SlackWorkspaceConfiguration" }),
);

export type SlackWorkspaceConfiguration =
  typeof SlackWorkspaceConfiguration.Type;

export const AccountType = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.annotate({ identifier: "AccountType" }),
);

export type AccountType = typeof AccountType.Type;

export const CreateSlackChannelConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      teamId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      channelId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      channelName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      notifyOnCreateOrReopenCase: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      notifyOnAddCorrespondenceToCase: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      notifyOnResolveCase: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      notifyOnCaseSeverity: NotificationSeverityLevel,
      channelRoleArn: Schema_String.check(
        Schema_isMinCodePoints(31),
        Schema_isMaxCodePoints(2048),
        schemaPattern_3,
      ),
    }),
  );

export type CreateSlackChannelConfigurationRequest =
  typeof CreateSlackChannelConfigurationRequest.Type;

export const UpdateSlackChannelConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      teamId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      channelId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(256),
        schemaPattern,
      ),
      channelName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      notifyOnCreateOrReopenCase: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      notifyOnAddCorrespondenceToCase: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      notifyOnResolveCase: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      notifyOnCaseSeverity: Schema_optionalKey(
        optionalRestJsonMember(NotificationSeverityLevel),
      ),
      channelRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(31),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type UpdateSlackChannelConfigurationRequest =
  typeof UpdateSlackChannelConfigurationRequest.Type;

export const UpdateSlackChannelConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      teamId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      channelId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      channelName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      notifyOnCreateOrReopenCase: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      notifyOnAddCorrespondenceToCase: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      notifyOnResolveCase: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      notifyOnCaseSeverity: Schema_optionalKey(
        optionalRestJsonMember(NotificationSeverityLevel),
      ),
      channelRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(31),
            Schema_isMaxCodePoints(2048),
            schemaPattern_3,
          ),
        ),
      ),
    }),
  );

export type UpdateSlackChannelConfigurationResponseContent =
  typeof UpdateSlackChannelConfigurationResponseContent.Type;

export const SlackChannelConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    teamId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    channelId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(256),
      schemaPattern,
    ),
    channelName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(256),
          schemaPattern_2,
        ),
      ),
    ),
    notifyOnCreateOrReopenCase: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    notifyOnAddCorrespondenceToCase: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    notifyOnResolveCase: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    notifyOnCaseSeverity: Schema_optionalKey(
      optionalRestJsonMember(NotificationSeverityLevel),
    ),
    channelRoleArn: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(31),
          Schema_isMaxCodePoints(2048),
          schemaPattern_3,
        ),
      ),
    ),
  }).annotate({ identifier: "SlackChannelConfiguration" }),
);

export type SlackChannelConfiguration = typeof SlackChannelConfiguration.Type;

export const ListSlackWorkspaceConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      slackWorkspaceConfigurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SlackWorkspaceConfiguration)),
      ),
    }),
  );

export type ListSlackWorkspaceConfigurationsResponseContent =
  typeof ListSlackWorkspaceConfigurationsResponseContent.Type;

export const RegisterSlackWorkspaceForOrganizationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      teamId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      teamName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern_2,
          ),
        ),
      ),
      accountType: Schema_optionalKey(optionalRestJsonMember(AccountType)),
    }),
  );

export type RegisterSlackWorkspaceForOrganizationResponseContent =
  typeof RegisterSlackWorkspaceForOrganizationResponseContent.Type;

export const ListSlackChannelConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      nextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(256),
            schemaPattern,
          ),
        ),
      ),
      slackChannelConfigurations: Schema_Array(SlackChannelConfiguration),
    }),
  );

export type ListSlackChannelConfigurationsResponseContent =
  typeof ListSlackChannelConfigurationsResponseContent.Type;
