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
      "^arn:aws:chatbot:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:custom-action\\/[a-zA-Z0-9_-]{1,64}$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:(wheatley|chatbot):[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_3 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^https:\\/\\/hooks\\.chime\\.aws\\/incomingwebhooks\\/[A-Za-z0-9\\-]+?\\?token=[A-Za-z0-9\\-]+$",
      "u",
    ),
  ),
);

const schemaPattern_4 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:[A-Za-z0-9][A-Za-z0-9_/.-]{0,62}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
      "u",
    ),
  ),
);

const schemaPattern_5 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9-_]+$", "u")),
);

const schemaPattern_6 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(ERROR|INFO|NONE)$", "u")),
);

const schemaPattern_7 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x21-\\x7F]+$", "u")),
);

const schemaPattern_8 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9_-]{1,64}$", "u")),
);

const schemaPattern_9 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^([a-zA-Z0-9-_=+\\/.,])*%3[aA]([a-zA-Z0-9-_=+\\/.,])*%40([a-zA-Z0-9-_=+\\/.,])*$",
      "u",
    ),
  ),
);

const schemaPattern_10 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(.*)$", "u")),
);

const schemaPattern_11 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^[0-9A-Fa-f]{8}(?:-[0-9A-Fa-f]{4}){3}-[0-9A-Fa-f]{12}$",
      "u",
    ),
  ),
);

const schemaPattern_12 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^(^$|(?!.*\\/aws-service-role\\/.*)arn:aws:iam:[A-Za-z0-9_\\/.-]{0,63}:[A-Za-z0-9_\\/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_\\/+=,@.-]{0,1023})$",
      "u",
    ),
  ),
);

const schemaPattern_13 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[0-9A-Z]{1,255}$", "u")),
);

const schemaPattern_14 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[A-Za-z0-9]+$", "u")),
);

const schemaPattern_15 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp('^[a-zA-Z0-9=\\/+_.\\-,#:\\\\"{}]{4,1276}$', "u"),
  ),
);

const schemaPattern_16 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\x20-\\x7F]+$", "u")),
);

const schemaPattern_17 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^(ENABLED|DISABLED)$", "u")),
);

const schemaPattern_18 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[\\S\\s]+$", "u")),
);

const schemaPattern_19 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(new globalThis.RegExp("^[a-zA-Z0-9-]+$", "u")),
);

const schemaPattern_20 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:aws:(iam|sts)::[A-Za-z0-9_/.-]{0,63}:[A-Za-z0-9][A-Za-z0-9:_/+=,@.-]{0,1023}$",
      "u",
    ),
  ),
);

export const AssociateToConfigurationRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Resource: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
      ChatConfiguration: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(1169),
        schemaPattern_2,
      ),
    }),
);

export type AssociateToConfigurationRequest =
  typeof AssociateToConfigurationRequest.Type;

export const InternalServiceError = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InternalServiceError = typeof InternalServiceError.Type;

export const InvalidRequestException = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    message: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }),
);

export type InvalidRequestException = typeof InvalidRequestException.Type;

export const UnauthorizedException = InvalidRequestException;

export type UnauthorizedException = typeof UnauthorizedException.Type;

export const ConflictException = InvalidRequestException;

export type ConflictException = typeof ConflictException.Type;

export const CreateChimeWebhookConfigurationException = InternalServiceError;

export type CreateChimeWebhookConfigurationException =
  typeof CreateChimeWebhookConfigurationException.Type;

export const InvalidParameterException = InvalidRequestException;

export type InvalidParameterException = typeof InvalidParameterException.Type;

export const LimitExceededException = InvalidRequestException;

export type LimitExceededException = typeof LimitExceededException.Type;

export const CreateCustomActionResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CustomActionArn: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(1011),
        schemaPattern,
      ),
    }),
  );

export type CreateCustomActionResponseContent =
  typeof CreateCustomActionResponseContent.Type;

export const CreateTeamsChannelConfigurationException = InternalServiceError;

export type CreateTeamsChannelConfigurationException =
  typeof CreateTeamsChannelConfigurationException.Type;

export const CreateSlackChannelConfigurationException = InternalServiceError;

export type CreateSlackChannelConfigurationException =
  typeof CreateSlackChannelConfigurationException.Type;

export const DeleteChimeWebhookConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChatConfigurationArn: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(1169),
        schemaPattern_2,
      ),
    }),
  );

export type DeleteChimeWebhookConfigurationRequest =
  typeof DeleteChimeWebhookConfigurationRequest.Type;

export const DeleteChimeWebhookConfigurationException = InternalServiceError;

export type DeleteChimeWebhookConfigurationException =
  typeof DeleteChimeWebhookConfigurationException.Type;

export const ResourceNotFoundException = InternalServiceError;

export type ResourceNotFoundException = typeof ResourceNotFoundException.Type;

export const DeleteCustomActionRequest = CreateCustomActionResponseContent;

export type DeleteCustomActionRequest = typeof DeleteCustomActionRequest.Type;

export const DeleteTeamsChannelConfigurationRequest =
  DeleteChimeWebhookConfigurationRequest;

export type DeleteTeamsChannelConfigurationRequest =
  typeof DeleteTeamsChannelConfigurationRequest.Type;

export const DeleteTeamsChannelConfigurationException = InternalServiceError;

export type DeleteTeamsChannelConfigurationException =
  typeof DeleteTeamsChannelConfigurationException.Type;

export const DeleteTeamsConfiguredTeamRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TeamId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_11,
      ),
    }),
  );

export type DeleteTeamsConfiguredTeamRequest =
  typeof DeleteTeamsConfiguredTeamRequest.Type;

export const DeleteTeamsConfiguredTeamException = InternalServiceError;

export type DeleteTeamsConfiguredTeamException =
  typeof DeleteTeamsConfiguredTeamException.Type;

export const DeleteMicrosoftTeamsUserIdentityRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChatConfigurationArn: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(1169),
        schemaPattern_2,
      ),
      UserId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_11,
      ),
    }),
  );

export type DeleteMicrosoftTeamsUserIdentityRequest =
  typeof DeleteMicrosoftTeamsUserIdentityRequest.Type;

export const DeleteMicrosoftTeamsUserIdentityException = InternalServiceError;

export type DeleteMicrosoftTeamsUserIdentityException =
  typeof DeleteMicrosoftTeamsUserIdentityException.Type;

export const DeleteSlackChannelConfigurationRequest =
  DeleteChimeWebhookConfigurationRequest;

export type DeleteSlackChannelConfigurationRequest =
  typeof DeleteSlackChannelConfigurationRequest.Type;

export const DeleteSlackChannelConfigurationException = InternalServiceError;

export type DeleteSlackChannelConfigurationException =
  typeof DeleteSlackChannelConfigurationException.Type;

export const DeleteSlackUserIdentityRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ChatConfigurationArn: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(1169),
        schemaPattern_2,
      ),
      SlackTeamId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_13,
      ),
      SlackUserId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_10,
      ),
    }),
);

export type DeleteSlackUserIdentityRequest =
  typeof DeleteSlackUserIdentityRequest.Type;

export const DeleteSlackUserIdentityException = InternalServiceError;

export type DeleteSlackUserIdentityException =
  typeof DeleteSlackUserIdentityException.Type;

export const DeleteSlackWorkspaceAuthorizationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SlackTeamId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_13,
      ),
    }),
  );

export type DeleteSlackWorkspaceAuthorizationRequest =
  typeof DeleteSlackWorkspaceAuthorizationRequest.Type;

export const DeleteSlackWorkspaceAuthorizationFault = InternalServiceError;

export type DeleteSlackWorkspaceAuthorizationFault =
  typeof DeleteSlackWorkspaceAuthorizationFault.Type;

export const DescribeChimeWebhookConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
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
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1276),
            schemaPattern_15,
          ),
        ),
      ),
      ChatConfigurationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(1169),
            schemaPattern_2,
          ),
        ),
      ),
    }),
  );

export type DescribeChimeWebhookConfigurationsRequest =
  typeof DescribeChimeWebhookConfigurationsRequest.Type;

export const DescribeChimeWebhookConfigurationsException = InternalServiceError;

export type DescribeChimeWebhookConfigurationsException =
  typeof DescribeChimeWebhookConfigurationsException.Type;

export const DescribeSlackChannelConfigurationsRequest =
  DescribeChimeWebhookConfigurationsRequest;

export type DescribeSlackChannelConfigurationsRequest =
  typeof DescribeSlackChannelConfigurationsRequest.Type;

export const DescribeSlackChannelConfigurationsException = InternalServiceError;

export type DescribeSlackChannelConfigurationsException =
  typeof DescribeSlackChannelConfigurationsException.Type;

export const DescribeSlackUserIdentitiesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChatConfigurationArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(19),
            Schema_isMaxCodePoints(1169),
            schemaPattern_2,
          ),
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1276),
            schemaPattern_15,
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

export type DescribeSlackUserIdentitiesRequest =
  typeof DescribeSlackUserIdentitiesRequest.Type;

export const DescribeSlackUserIdentitiesException = InternalServiceError;

export type DescribeSlackUserIdentitiesException =
  typeof DescribeSlackUserIdentitiesException.Type;

export const DescribeSlackWorkspacesRequest = /* @__PURE__ */ initializeSchema(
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
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1276),
            schemaPattern_15,
          ),
        ),
      ),
    }),
);

export type DescribeSlackWorkspacesRequest =
  typeof DescribeSlackWorkspacesRequest.Type;

export const DescribeSlackWorkspacesException = InternalServiceError;

export type DescribeSlackWorkspacesException =
  typeof DescribeSlackWorkspacesException.Type;

export const DisassociateFromConfigurationRequest =
  AssociateToConfigurationRequest;

export type DisassociateFromConfigurationRequest =
  typeof DisassociateFromConfigurationRequest.Type;

export const GetAccountPreferencesRequest = /* @__PURE__ */ initializeSchema(
  () => Schema_Record(Schema_String, Schema_Never),
);

export type GetAccountPreferencesRequest =
  typeof GetAccountPreferencesRequest.Type;

export const GetAccountPreferencesException = InternalServiceError;

export type GetAccountPreferencesException =
  typeof GetAccountPreferencesException.Type;

export const GetCustomActionRequest = CreateCustomActionResponseContent;

export type GetCustomActionRequest = typeof GetCustomActionRequest.Type;

export const GetTeamsChannelConfigurationRequest =
  DeleteChimeWebhookConfigurationRequest;

export type GetTeamsChannelConfigurationRequest =
  typeof GetTeamsChannelConfigurationRequest.Type;

export const GetTeamsChannelConfigurationException = InternalServiceError;

export type GetTeamsChannelConfigurationException =
  typeof GetTeamsChannelConfigurationException.Type;

export const ListAssociationsRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChatConfiguration: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(1169),
      schemaPattern_2,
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
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_16,
        ),
      ),
    ),
  }),
);

export type ListAssociationsRequest = typeof ListAssociationsRequest.Type;

export const ListCustomActionsRequest = /* @__PURE__ */ initializeSchema(() =>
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
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1024),
          schemaPattern_16,
        ),
      ),
    ),
  }),
);

export type ListCustomActionsRequest = typeof ListCustomActionsRequest.Type;

export const ListCustomActionsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      CustomActions: Schema_Array(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1011),
          schemaPattern,
        ),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_16,
          ),
        ),
      ),
    }),
  );

export type ListCustomActionsResponseContent =
  typeof ListCustomActionsResponseContent.Type;

export const ListTeamsChannelConfigurationsRequest =
  /* @__PURE__ */ initializeSchema(() =>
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
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1276),
            schemaPattern_15,
          ),
        ),
      ),
      TeamId: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(36),
            Schema_isMaxCodePoints(36),
            schemaPattern_11,
          ),
        ),
      ),
    }),
  );

export type ListTeamsChannelConfigurationsRequest =
  typeof ListTeamsChannelConfigurationsRequest.Type;

export const ListTeamsChannelConfigurationsException = InternalServiceError;

export type ListTeamsChannelConfigurationsException =
  typeof ListTeamsChannelConfigurationsException.Type;

export const ListMicrosoftTeamsConfiguredTeamsRequest =
  DescribeSlackWorkspacesRequest;

export type ListMicrosoftTeamsConfiguredTeamsRequest =
  typeof ListMicrosoftTeamsConfiguredTeamsRequest.Type;

export const ListMicrosoftTeamsConfiguredTeamsException = InternalServiceError;

export type ListMicrosoftTeamsConfiguredTeamsException =
  typeof ListMicrosoftTeamsConfiguredTeamsException.Type;

export const ListMicrosoftTeamsUserIdentitiesRequest =
  DescribeSlackUserIdentitiesRequest;

export type ListMicrosoftTeamsUserIdentitiesRequest =
  typeof ListMicrosoftTeamsUserIdentitiesRequest.Type;

export const ListMicrosoftTeamsUserIdentitiesException = InternalServiceError;

export type ListMicrosoftTeamsUserIdentitiesException =
  typeof ListMicrosoftTeamsUserIdentitiesException.Type;

export const ListTagsForResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_2,
    ),
  }),
);

export type ListTagsForResourceRequest = typeof ListTagsForResourceRequest.Type;

export const ServiceUnavailableException = InvalidRequestException;

export type ServiceUnavailableException =
  typeof ServiceUnavailableException.Type;

export const TooManyTagsException = InvalidRequestException;

export type TooManyTagsException = typeof TooManyTagsException.Type;

export const UntagResourceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ResourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_2,
    ),
    TagKeys: Schema_Array(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(128)),
    ).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
  }),
);

export type UntagResourceRequest = typeof UntagResourceRequest.Type;

export const UpdateAccountPreferencesRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      UserAuthorizationRequired: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      TrainingDataCollectionEnabled: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
);

export type UpdateAccountPreferencesRequest =
  typeof UpdateAccountPreferencesRequest.Type;

export const UpdateAccountPreferencesException = InternalServiceError;

export type UpdateAccountPreferencesException =
  typeof UpdateAccountPreferencesException.Type;

export const UpdateChimeWebhookConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChatConfigurationArn: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(1169),
        schemaPattern_2,
      ),
      WebhookDescription: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      WebhookUrl: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_3,
          ),
        ),
      ),
      SnsTopicArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(1224),
              schemaPattern_4,
            ),
          ),
        ),
      ),
      IamRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(1224),
            schemaPattern_4,
          ),
        ),
      ),
      LoggingLevel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(5),
            schemaPattern_6,
          ),
        ),
      ),
    }),
  );

export type UpdateChimeWebhookConfigurationRequest =
  typeof UpdateChimeWebhookConfigurationRequest.Type;

export const UpdateChimeWebhookConfigurationException = InternalServiceError;

export type UpdateChimeWebhookConfigurationException =
  typeof UpdateChimeWebhookConfigurationException.Type;

export const UpdateCustomActionResponseContent =
  CreateCustomActionResponseContent;

export type UpdateCustomActionResponseContent =
  typeof UpdateCustomActionResponseContent.Type;

export const UpdateTeamsChannelConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChatConfigurationArn: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(1169),
        schemaPattern_2,
      ),
      ChannelId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_9,
      ),
      ChannelName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
      SnsTopicArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(1224),
              schemaPattern_4,
            ),
          ),
        ),
      ),
      IamRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(1224),
            schemaPattern_4,
          ),
        ),
      ),
      LoggingLevel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(5),
            schemaPattern_6,
          ),
        ),
      ),
      GuardrailPolicyArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(11),
              Schema_isMaxCodePoints(1163),
              schemaPattern_12,
            ),
          ),
        ),
      ),
      UserAuthorizationRequired: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type UpdateTeamsChannelConfigurationRequest =
  typeof UpdateTeamsChannelConfigurationRequest.Type;

export const UpdateTeamsChannelConfigurationException = InternalServiceError;

export type UpdateTeamsChannelConfigurationException =
  typeof UpdateTeamsChannelConfigurationException.Type;

export const UpdateSlackChannelConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChatConfigurationArn: Schema_String.check(
        Schema_isMinCodePoints(19),
        Schema_isMaxCodePoints(1169),
        schemaPattern_2,
      ),
      SlackChannelId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_14,
      ),
      SlackChannelName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      SnsTopicArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(1224),
              schemaPattern_4,
            ),
          ),
        ),
      ),
      IamRoleArn: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(12),
            Schema_isMaxCodePoints(1224),
            schemaPattern_4,
          ),
        ),
      ),
      LoggingLevel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(5),
            schemaPattern_6,
          ),
        ),
      ),
      GuardrailPolicyArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(11),
              Schema_isMaxCodePoints(1163),
              schemaPattern_12,
            ),
          ),
        ),
      ),
      UserAuthorizationRequired: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
    }),
  );

export type UpdateSlackChannelConfigurationRequest =
  typeof UpdateSlackChannelConfigurationRequest.Type;

export const UpdateSlackChannelConfigurationException = InternalServiceError;

export type UpdateSlackChannelConfigurationException =
  typeof UpdateSlackChannelConfigurationException.Type;

export const Tag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TagKey: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(128),
    ),
    TagValue: Schema_String.check(
      Schema_isMinCodePoints(0),
      Schema_isMaxCodePoints(256),
    ),
  }).annotate({ identifier: "Tag" }),
);

export type Tag = typeof Tag.Type;

export const CustomActionDefinition = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CommandText: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(100),
      schemaPattern_18,
    ),
  }).annotate({ identifier: "CustomActionDefinition" }),
);

export type CustomActionDefinition = typeof CustomActionDefinition.Type;

export const SlackUserIdentity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IamRoleArn: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(1224),
      schemaPattern_4,
    ),
    ChatConfigurationArn: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(1169),
      schemaPattern_2,
    ),
    SlackTeamId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_13,
    ),
    SlackUserId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_10,
    ),
    AwsUserIdentity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(15),
          Schema_isMaxCodePoints(1101),
          schemaPattern_20,
        ),
      ),
    ),
  }).annotate({ identifier: "SlackUserIdentity" }),
);

export type SlackUserIdentity = typeof SlackUserIdentity.Type;

export const SlackWorkspace = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SlackTeamId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_13,
    ),
    SlackTeamName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    State: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
    ),
    StateReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SlackWorkspace" }),
);

export type SlackWorkspace = typeof SlackWorkspace.Type;

export const AccountPreferences = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    UserAuthorizationRequired: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    TrainingDataCollectionEnabled: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
  }).annotate({ identifier: "AccountPreferences" }),
);

export type AccountPreferences = typeof AccountPreferences.Type;

export const AssociationListing = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Resource: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(1224),
      schemaPattern_4,
    ),
  }).annotate({ identifier: "AssociationListing" }),
);

export type AssociationListing = typeof AssociationListing.Type;

export const ConfiguredTeam = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TenantId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_11,
    ),
    TeamId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_11,
    ),
    TeamName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_11,
        ),
      ),
    ),
    State: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
    ),
    StateReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ConfiguredTeam" }),
);

export type ConfiguredTeam = typeof ConfiguredTeam.Type;

export const TeamsUserIdentity = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IamRoleArn: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(1224),
      schemaPattern_4,
    ),
    ChatConfigurationArn: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(1169),
      schemaPattern_2,
    ),
    TeamId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_11,
    ),
    UserId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_11,
        ),
      ),
    ),
    AwsUserIdentity: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(15),
          Schema_isMaxCodePoints(1101),
          schemaPattern_20,
        ),
      ),
    ),
    TeamsChannelId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_9,
        ),
      ),
    ),
    TeamsTenantId: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(36),
          Schema_isMaxCodePoints(36),
          schemaPattern_11,
        ),
      ),
    ),
  }).annotate({ identifier: "TeamsUserIdentity" }),
);

export type TeamsUserIdentity = typeof TeamsUserIdentity.Type;

export const CustomActionAttachmentVariables = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_String.check(
        Schema_isMinCodePoints(0),
        Schema_isMaxCodePoints(1024),
        schemaPattern_7,
      ),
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
          Schema_isMaxCodePoints(100),
          schemaPattern_5,
        ),
      ).annotate({
        identifier: "CustomActionAttachmentVariables",
        expected: "an object with property names matching the schema",
      }),
    ),
);

export type CustomActionAttachmentVariables =
  typeof CustomActionAttachmentVariables.Type;

export const CustomActionAttachmentCriteriaOperator =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_String.annotate({
      identifier: "CustomActionAttachmentCriteriaOperator",
    }),
  );

export type CustomActionAttachmentCriteriaOperator =
  typeof CustomActionAttachmentCriteriaOperator.Type;

export const CreateChimeWebhookConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WebhookDescription: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
      ),
      WebhookUrl: Schema_String.annotate({ format: "password" }).check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_3,
      ),
      SnsTopicArns: Schema_Array(
        Schema_String.check(
          Schema_isMinCodePoints(12),
          Schema_isMaxCodePoints(1224),
          schemaPattern_4,
        ),
      ),
      IamRoleArn: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(1224),
        schemaPattern_4,
      ),
      ConfigurationName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
      LoggingLevel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(5),
            schemaPattern_6,
          ),
        ),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
  );

export type CreateChimeWebhookConfigurationRequest =
  typeof CreateChimeWebhookConfigurationRequest.Type;

export const CreateTeamsChannelConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_9,
      ),
      ChannelName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1000),
            schemaPattern_10,
          ),
        ),
      ),
      TeamId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_11,
      ),
      TeamName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
            schemaPattern_10,
          ),
        ),
      ),
      TenantId: Schema_String.check(
        Schema_isMinCodePoints(36),
        Schema_isMaxCodePoints(36),
        schemaPattern_11,
      ),
      SnsTopicArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(1224),
              schemaPattern_4,
            ),
          ),
        ),
      ),
      IamRoleArn: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(1224),
        schemaPattern_4,
      ),
      ConfigurationName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
      LoggingLevel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(5),
            schemaPattern_6,
          ),
        ),
      ),
      GuardrailPolicyArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(11),
              Schema_isMaxCodePoints(1163),
              schemaPattern_12,
            ),
          ),
        ),
      ),
      UserAuthorizationRequired: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
  );

export type CreateTeamsChannelConfigurationRequest =
  typeof CreateTeamsChannelConfigurationRequest.Type;

export const CreateSlackChannelConfigurationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SlackTeamId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_13,
      ),
      SlackChannelId: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(255),
        schemaPattern_14,
      ),
      SlackChannelName: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.annotate({ format: "password" }).check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(255),
          ),
        ),
      ),
      SnsTopicArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(12),
              Schema_isMaxCodePoints(1224),
              schemaPattern_4,
            ),
          ),
        ),
      ),
      IamRoleArn: Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(1224),
        schemaPattern_4,
      ),
      ConfigurationName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(128),
        schemaPattern_5,
      ),
      LoggingLevel: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(4),
            Schema_isMaxCodePoints(5),
            schemaPattern_6,
          ),
        ),
      ),
      GuardrailPolicyArns: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_Array(
            Schema_String.check(
              Schema_isMinCodePoints(11),
              Schema_isMaxCodePoints(1163),
              schemaPattern_12,
            ),
          ),
        ),
      ),
      UserAuthorizationRequired: Schema_optionalKey(
        optionalRestJsonMember(Schema_Boolean),
      ),
      Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    }),
  );

export type CreateSlackChannelConfigurationRequest =
  typeof CreateSlackChannelConfigurationRequest.Type;

export const ListTagsForResourceResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Tags: Schema_optionalKey(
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
    ResourceARN: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern_2,
    ),
    Tags: Schema_Array(Tag).check(
      Schema_isMinLength(0),
      Schema_isMaxLength(200),
    ),
  }),
);

export type TagResourceRequest = typeof TagResourceRequest.Type;

export const ChimeWebhookConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    WebhookDescription: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    ChatConfigurationArn: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(1169),
      schemaPattern_2,
    ),
    IamRoleArn: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(1224),
      schemaPattern_4,
    ),
    SnsTopicArns: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(1224),
        schemaPattern_4,
      ),
    ),
    ConfigurationName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    LoggingLevel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(4),
          Schema_isMaxCodePoints(5),
          schemaPattern_6,
        ),
      ),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    State: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
    ),
    StateReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "ChimeWebhookConfiguration" }),
);

export type ChimeWebhookConfiguration = typeof ChimeWebhookConfiguration.Type;

export const TeamsChannelConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ChannelId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_9,
    ),
    ChannelName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(1000),
          schemaPattern_10,
        ),
      ),
    ),
    TeamId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_11,
    ),
    TeamName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.annotate({ format: "password" }).check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(255),
          schemaPattern_10,
        ),
      ),
    ),
    TenantId: Schema_String.check(
      Schema_isMinCodePoints(36),
      Schema_isMaxCodePoints(36),
      schemaPattern_11,
    ),
    ChatConfigurationArn: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(1169),
      schemaPattern_2,
    ),
    IamRoleArn: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(1224),
      schemaPattern_4,
    ),
    SnsTopicArns: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(1224),
        schemaPattern_4,
      ),
    ),
    ConfigurationName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    LoggingLevel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(4),
          Schema_isMaxCodePoints(5),
          schemaPattern_6,
        ),
      ),
    ),
    GuardrailPolicyArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(11),
            Schema_isMaxCodePoints(1163),
            schemaPattern_12,
          ),
        ),
      ),
    ),
    UserAuthorizationRequired: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    State: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
    ),
    StateReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "TeamsChannelConfiguration" }),
);

export type TeamsChannelConfiguration = typeof TeamsChannelConfiguration.Type;

export const SlackChannelConfiguration = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    SlackTeamName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    SlackTeamId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_13,
    ),
    SlackChannelId: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
      schemaPattern_14,
    ),
    SlackChannelName: Schema_String.annotate({ format: "password" }).check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(255),
    ),
    ChatConfigurationArn: Schema_String.check(
      Schema_isMinCodePoints(19),
      Schema_isMaxCodePoints(1169),
      schemaPattern_2,
    ),
    IamRoleArn: Schema_String.check(
      Schema_isMinCodePoints(12),
      Schema_isMaxCodePoints(1224),
      schemaPattern_4,
    ),
    SnsTopicArns: Schema_Array(
      Schema_String.check(
        Schema_isMinCodePoints(12),
        Schema_isMaxCodePoints(1224),
        schemaPattern_4,
      ),
    ),
    ConfigurationName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(128),
          schemaPattern_5,
        ),
      ),
    ),
    LoggingLevel: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(4),
          Schema_isMaxCodePoints(5),
          schemaPattern_6,
        ),
      ),
    ),
    GuardrailPolicyArns: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(
          Schema_String.check(
            Schema_isMinCodePoints(11),
            Schema_isMaxCodePoints(1163),
            schemaPattern_12,
          ),
        ),
      ),
    ),
    UserAuthorizationRequired: Schema_optionalKey(
      optionalRestJsonMember(Schema_Boolean),
    ),
    Tags: Schema_optionalKey(optionalRestJsonMember(Schema_Array(Tag))),
    State: Schema_optionalKey(
      optionalRestJsonMember(Schema_String.check(schemaPattern_17)),
    ),
    StateReason: Schema_optionalKey(optionalRestJsonMember(Schema_String)),
  }).annotate({ identifier: "SlackChannelConfiguration" }),
);

export type SlackChannelConfiguration = typeof SlackChannelConfiguration.Type;

export const DescribeSlackUserIdentitiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SlackUserIdentities: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SlackUserIdentity)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1276),
            schemaPattern_15,
          ),
        ),
      ),
    }),
  );

export type DescribeSlackUserIdentitiesResponseContent =
  typeof DescribeSlackUserIdentitiesResponseContent.Type;

export const DescribeSlackWorkspacesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      SlackWorkspaces: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SlackWorkspace)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1276),
            schemaPattern_15,
          ),
        ),
      ),
    }),
  );

export type DescribeSlackWorkspacesResponseContent =
  typeof DescribeSlackWorkspacesResponseContent.Type;

export const GetAccountPreferencesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      AccountPreferences: Schema_optionalKey(
        optionalRestJsonMember(AccountPreferences),
      ),
    }),
  );

export type GetAccountPreferencesResponseContent =
  typeof GetAccountPreferencesResponseContent.Type;

export const UpdateAccountPreferencesResponseContent =
  GetAccountPreferencesResponseContent;

export type UpdateAccountPreferencesResponseContent =
  typeof UpdateAccountPreferencesResponseContent.Type;

export const ListAssociationsResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Associations: Schema_Array(AssociationListing),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1024),
            schemaPattern_16,
          ),
        ),
      ),
    }),
);

export type ListAssociationsResponseContent =
  typeof ListAssociationsResponseContent.Type;

export const ListMicrosoftTeamsConfiguredTeamsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfiguredTeams: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ConfiguredTeam)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1276),
            schemaPattern_15,
          ),
        ),
      ),
    }),
  );

export type ListMicrosoftTeamsConfiguredTeamsResponseContent =
  typeof ListMicrosoftTeamsConfiguredTeamsResponseContent.Type;

export const ListMicrosoftTeamsUserIdentitiesResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TeamsUserIdentities: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TeamsUserIdentity)),
      ),
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1276),
            schemaPattern_15,
          ),
        ),
      ),
    }),
  );

export type ListMicrosoftTeamsUserIdentitiesResponseContent =
  typeof ListMicrosoftTeamsUserIdentitiesResponseContent.Type;

export const CustomActionAttachmentCriteria = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Operator: CustomActionAttachmentCriteriaOperator,
      VariableName: Schema_String.check(
        Schema_isMinLength(1),
        Schema_isMaxCodePoints(100),
        schemaPattern_5,
      ),
      Value: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinCodePoints(0),
            Schema_isMaxCodePoints(1024),
            schemaPattern_18,
          ),
        ),
      ),
    }).annotate({ identifier: "CustomActionAttachmentCriteria" }),
);

export type CustomActionAttachmentCriteria =
  typeof CustomActionAttachmentCriteria.Type;

export const CreateChimeWebhookConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      WebhookConfiguration: Schema_optionalKey(
        optionalRestJsonMember(ChimeWebhookConfiguration),
      ),
    }),
  );

export type CreateChimeWebhookConfigurationResponseContent =
  typeof CreateChimeWebhookConfigurationResponseContent.Type;

export const DescribeChimeWebhookConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1276),
            schemaPattern_15,
          ),
        ),
      ),
      WebhookConfigurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(ChimeWebhookConfiguration)),
      ),
    }),
  );

export type DescribeChimeWebhookConfigurationsResponseContent =
  typeof DescribeChimeWebhookConfigurationsResponseContent.Type;

export const UpdateChimeWebhookConfigurationResponseContent =
  CreateChimeWebhookConfigurationResponseContent;

export type UpdateChimeWebhookConfigurationResponseContent =
  typeof UpdateChimeWebhookConfigurationResponseContent.Type;

export const CreateMicrosoftTeamsChannelConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelConfiguration: Schema_optionalKey(
        optionalRestJsonMember(TeamsChannelConfiguration),
      ),
    }),
  );

export type CreateMicrosoftTeamsChannelConfigurationResponseContent =
  typeof CreateMicrosoftTeamsChannelConfigurationResponseContent.Type;

export const GetMicrosoftTeamsChannelConfigurationResponseContent =
  CreateMicrosoftTeamsChannelConfigurationResponseContent;

export type GetMicrosoftTeamsChannelConfigurationResponseContent =
  typeof GetMicrosoftTeamsChannelConfigurationResponseContent.Type;

export const ListMicrosoftTeamsChannelConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1276),
            schemaPattern_15,
          ),
        ),
      ),
      TeamChannelConfigurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(TeamsChannelConfiguration)),
      ),
    }),
  );

export type ListMicrosoftTeamsChannelConfigurationsResponseContent =
  typeof ListMicrosoftTeamsChannelConfigurationsResponseContent.Type;

export const UpdateMicrosoftTeamsChannelConfigurationResponseContent =
  CreateMicrosoftTeamsChannelConfigurationResponseContent;

export type UpdateMicrosoftTeamsChannelConfigurationResponseContent =
  typeof UpdateMicrosoftTeamsChannelConfigurationResponseContent.Type;

export const CreateSlackChannelConfigurationResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ChannelConfiguration: Schema_optionalKey(
        optionalRestJsonMember(SlackChannelConfiguration),
      ),
    }),
  );

export type CreateSlackChannelConfigurationResponseContent =
  typeof CreateSlackChannelConfigurationResponseContent.Type;

export const DescribeSlackChannelConfigurationsResponseContent =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NextToken: Schema_optionalKey(
        optionalRestJsonMember(
          Schema_String.check(
            Schema_isMinLength(1),
            Schema_isMaxCodePoints(1276),
            schemaPattern_15,
          ),
        ),
      ),
      SlackChannelConfigurations: Schema_optionalKey(
        optionalRestJsonMember(Schema_Array(SlackChannelConfiguration)),
      ),
    }),
  );

export type DescribeSlackChannelConfigurationsResponseContent =
  typeof DescribeSlackChannelConfigurationsResponseContent.Type;

export const UpdateSlackChannelConfigurationResponseContent =
  CreateSlackChannelConfigurationResponseContent;

export type UpdateSlackChannelConfigurationResponseContent =
  typeof UpdateSlackChannelConfigurationResponseContent.Type;

export const CustomActionAttachment = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    NotificationType: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(100),
          schemaPattern_19,
        ),
      ),
    ),
    ButtonText: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(50),
          schemaPattern_18,
        ),
      ),
    ),
    Criteria: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(CustomActionAttachmentCriteria).check(
          Schema_isMinLength(1),
          Schema_isMaxLength(5),
        ),
      ),
    ),
    Variables: Schema_optionalKey(
      optionalRestJsonMember(CustomActionAttachmentVariables),
    ),
  }).annotate({ identifier: "CustomActionAttachment" }),
);

export type CustomActionAttachment = typeof CustomActionAttachment.Type;

export const CreateCustomActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Definition: CustomActionDefinition,
    AliasName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(30),
          schemaPattern_5,
        ),
      ),
    ),
    Attachments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CustomActionAttachment)),
    ),
    Tags: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_Array(Tag).check(Schema_isMinLength(0), Schema_isMaxLength(200)),
      ),
    ),
    ClientToken: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinCodePoints(33),
          Schema_isMaxCodePoints(126),
          schemaPattern_7,
        ),
      ),
    ),
    ActionName: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(64),
      schemaPattern_8,
    ),
  }),
);

export type CreateCustomActionRequest = typeof CreateCustomActionRequest.Type;

export const UpdateCustomActionRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CustomActionArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern,
    ),
    Definition: CustomActionDefinition,
    AliasName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(30),
          schemaPattern_5,
        ),
      ),
    ),
    Attachments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CustomActionAttachment)),
    ),
  }),
);

export type UpdateCustomActionRequest = typeof UpdateCustomActionRequest.Type;

export const CustomAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    CustomActionArn: Schema_String.check(
      Schema_isMinLength(1),
      Schema_isMaxCodePoints(1011),
      schemaPattern,
    ),
    Definition: CustomActionDefinition,
    AliasName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(30),
          schemaPattern_5,
        ),
      ),
    ),
    Attachments: Schema_optionalKey(
      optionalRestJsonMember(Schema_Array(CustomActionAttachment)),
    ),
    ActionName: Schema_optionalKey(
      optionalRestJsonMember(
        Schema_String.check(
          Schema_isMinLength(1),
          Schema_isMaxCodePoints(64),
          schemaPattern_8,
        ),
      ),
    ),
  }).annotate({ identifier: "CustomAction" }),
);

export type CustomAction = typeof CustomAction.Type;

export const GetCustomActionResponseContent = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      CustomAction: Schema_optionalKey(optionalRestJsonMember(CustomAction)),
    }),
);

export type GetCustomActionResponseContent =
  typeof GetCustomActionResponseContent.Type;
