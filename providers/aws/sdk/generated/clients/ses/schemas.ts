// Generated from Smithy's official OpenAPI transformation. Do not edit.
// biome-ignore-all lint/complexity/useRegexLiterals: Smithy patterns can include control characters such as tabs and newlines.

import {
  awsXmlList,
  awsXmlMap,
  awsXmlStruct,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { apply } from "effect/Function";
import {
  Array as Schema_Array,
  Boolean as Schema_Boolean,
  isFinite as Schema_isFinite,
  isGreaterThanOrEqualTo as Schema_isGreaterThanOrEqualTo,
  isLessThanOrEqualTo as Schema_isLessThanOrEqualTo,
  isMaxCodePoints as Schema_isMaxCodePoints,
  isMinCodePoints as Schema_isMinCodePoints,
  isMinLength as Schema_isMinLength,
  isPattern as Schema_isPattern,
  isPropertyNames as Schema_isPropertyNames,
  Json as Schema_Json,
  Literal as Schema_Literal,
  Never as Schema_Never,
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
      "^arn:[\\w-]+:iam::[0-9]+:role(\\u002F)([\\u0021-\\u007E]+\\u002F)?([\\w+=,.@-]+)$",
      "u",
    ),
  ),
);

const schemaPattern_2 = /* @__PURE__ */ initializeSchema(() =>
  Schema_isPattern(
    new globalThis.RegExp(
      "^arn:(aws|aws-us-gov):connect:[a-z]{2}-[a-z]+-[0-9-]{1}:[0-9]{1,20}:instance\\/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$",
      "u",
    ),
  ),
);

export const CloneReceiptRuleSetRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleSetName: Schema_String,
    OriginalRuleSetName: Schema_String,
  }),
);

export type CloneReceiptRuleSetRequest = typeof CloneReceiptRuleSetRequest.Type;

export const CloneReceiptRuleSetResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Record(
      Schema_String,
      Schema_Json.annotate({ expected: "JSON value" }),
    ),
);

export type CloneReceiptRuleSetResponse =
  typeof CloneReceiptRuleSetResponse.Type;

export const AlreadyExistsException = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Name: Schema_optionalKey(Schema_String),
      message: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type AlreadyExistsException = typeof AlreadyExistsException.Type;

export const LimitExceededException = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      message: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type LimitExceededException = typeof LimitExceededException.Type;

export const RuleSetDoesNotExistException = AlreadyExistsException;

export type RuleSetDoesNotExistException =
  typeof RuleSetDoesNotExistException.Type;

export const CreateConfigurationSetResponse = CloneReceiptRuleSetResponse;

export type CreateConfigurationSetResponse =
  typeof CreateConfigurationSetResponse.Type;

export const ConfigurationSetAlreadyExistsException =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ConfigurationSetName: Schema_optionalKey(Schema_String),
        message: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type ConfigurationSetAlreadyExistsException =
  typeof ConfigurationSetAlreadyExistsException.Type;

export const InvalidConfigurationSetException = LimitExceededException;

export type InvalidConfigurationSetException =
  typeof InvalidConfigurationSetException.Type;

export const CreateConfigurationSetEventDestinationResponse =
  CloneReceiptRuleSetResponse;

export type CreateConfigurationSetEventDestinationResponse =
  typeof CreateConfigurationSetEventDestinationResponse.Type;

export const ConfigurationSetDoesNotExistException =
  ConfigurationSetAlreadyExistsException;

export type ConfigurationSetDoesNotExistException =
  typeof ConfigurationSetDoesNotExistException.Type;

export const EventDestinationAlreadyExistsException =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ConfigurationSetName: Schema_optionalKey(Schema_String),
        EventDestinationName: Schema_optionalKey(Schema_String),
        message: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type EventDestinationAlreadyExistsException =
  typeof EventDestinationAlreadyExistsException.Type;

export const InvalidCloudWatchDestinationException =
  EventDestinationAlreadyExistsException;

export type InvalidCloudWatchDestinationException =
  typeof InvalidCloudWatchDestinationException.Type;

export const InvalidFirehoseDestinationException =
  EventDestinationAlreadyExistsException;

export type InvalidFirehoseDestinationException =
  typeof InvalidFirehoseDestinationException.Type;

export const InvalidSNSDestinationException =
  EventDestinationAlreadyExistsException;

export type InvalidSNSDestinationException =
  typeof InvalidSNSDestinationException.Type;

export const CreateConfigurationSetTrackingOptionsResponse =
  CloneReceiptRuleSetResponse;

export type CreateConfigurationSetTrackingOptionsResponse =
  typeof CreateConfigurationSetTrackingOptionsResponse.Type;

export const InvalidTrackingOptionsException = LimitExceededException;

export type InvalidTrackingOptionsException =
  typeof InvalidTrackingOptionsException.Type;

export const TrackingOptionsAlreadyExistsException =
  ConfigurationSetAlreadyExistsException;

export type TrackingOptionsAlreadyExistsException =
  typeof TrackingOptionsAlreadyExistsException.Type;

export const CreateCustomVerificationEmailTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateName: Schema_String,
      FromEmailAddress: Schema_String,
      TemplateSubject: Schema_String,
      TemplateContent: Schema_String,
      SuccessRedirectionURL: Schema_String,
      FailureRedirectionURL: Schema_String,
    }),
  );

export type CreateCustomVerificationEmailTemplateRequest =
  typeof CreateCustomVerificationEmailTemplateRequest.Type;

export const CustomVerificationEmailInvalidContentException =
  LimitExceededException;

export type CustomVerificationEmailInvalidContentException =
  typeof CustomVerificationEmailInvalidContentException.Type;

export const CustomVerificationEmailTemplateAlreadyExistsException =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        CustomVerificationEmailTemplateName: Schema_optionalKey(Schema_String),
        message: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type CustomVerificationEmailTemplateAlreadyExistsException =
  typeof CustomVerificationEmailTemplateAlreadyExistsException.Type;

export const FromEmailAddressNotVerifiedException =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        FromEmailAddress: Schema_optionalKey(Schema_String),
        message: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type FromEmailAddressNotVerifiedException =
  typeof FromEmailAddressNotVerifiedException.Type;

export const CreateReceiptFilterResponse = CloneReceiptRuleSetResponse;

export type CreateReceiptFilterResponse =
  typeof CreateReceiptFilterResponse.Type;

export const CreateReceiptRuleResponse = CloneReceiptRuleSetResponse;

export type CreateReceiptRuleResponse = typeof CreateReceiptRuleResponse.Type;

export const InvalidLambdaFunctionException = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        FunctionArn: Schema_optionalKey(Schema_String),
        message: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type InvalidLambdaFunctionException =
  typeof InvalidLambdaFunctionException.Type;

export const InvalidS3ConfigurationException = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Bucket: Schema_optionalKey(Schema_String),
        message: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type InvalidS3ConfigurationException =
  typeof InvalidS3ConfigurationException.Type;

export const InvalidSnsTopicException = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Topic: Schema_optionalKey(Schema_String),
      message: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type InvalidSnsTopicException = typeof InvalidSnsTopicException.Type;

export const RuleDoesNotExistException = AlreadyExistsException;

export type RuleDoesNotExistException = typeof RuleDoesNotExistException.Type;

export const CreateReceiptRuleSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RuleSetName: Schema_String,
    }),
);

export type CreateReceiptRuleSetRequest =
  typeof CreateReceiptRuleSetRequest.Type;

export const CreateReceiptRuleSetResponse = CloneReceiptRuleSetResponse;

export type CreateReceiptRuleSetResponse =
  typeof CreateReceiptRuleSetResponse.Type;

export const CreateTemplateResponse = CloneReceiptRuleSetResponse;

export type CreateTemplateResponse = typeof CreateTemplateResponse.Type;

export const InvalidTemplateException = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TemplateName: Schema_optionalKey(Schema_String),
      message: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type InvalidTemplateException = typeof InvalidTemplateException.Type;

export const DeleteConfigurationSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
    }),
);

export type DeleteConfigurationSetRequest =
  typeof DeleteConfigurationSetRequest.Type;

export const DeleteConfigurationSetResponse = CloneReceiptRuleSetResponse;

export type DeleteConfigurationSetResponse =
  typeof DeleteConfigurationSetResponse.Type;

export const DeleteConfigurationSetEventDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      EventDestinationName: Schema_String,
    }),
  );

export type DeleteConfigurationSetEventDestinationRequest =
  typeof DeleteConfigurationSetEventDestinationRequest.Type;

export const DeleteConfigurationSetEventDestinationResponse =
  CloneReceiptRuleSetResponse;

export type DeleteConfigurationSetEventDestinationResponse =
  typeof DeleteConfigurationSetEventDestinationResponse.Type;

export const EventDestinationDoesNotExistException =
  EventDestinationAlreadyExistsException;

export type EventDestinationDoesNotExistException =
  typeof EventDestinationDoesNotExistException.Type;

export const DeleteConfigurationSetTrackingOptionsRequest =
  DeleteConfigurationSetRequest;

export type DeleteConfigurationSetTrackingOptionsRequest =
  typeof DeleteConfigurationSetTrackingOptionsRequest.Type;

export const DeleteConfigurationSetTrackingOptionsResponse =
  CloneReceiptRuleSetResponse;

export type DeleteConfigurationSetTrackingOptionsResponse =
  typeof DeleteConfigurationSetTrackingOptionsResponse.Type;

export const TrackingOptionsDoesNotExistException =
  ConfigurationSetAlreadyExistsException;

export type TrackingOptionsDoesNotExistException =
  typeof TrackingOptionsDoesNotExistException.Type;

export const DeleteCustomVerificationEmailTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateName: Schema_String,
    }),
  );

export type DeleteCustomVerificationEmailTemplateRequest =
  typeof DeleteCustomVerificationEmailTemplateRequest.Type;

export const DeleteIdentityRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identity: Schema_String,
  }),
);

export type DeleteIdentityRequest = typeof DeleteIdentityRequest.Type;

export const DeleteIdentityResponse = CloneReceiptRuleSetResponse;

export type DeleteIdentityResponse = typeof DeleteIdentityResponse.Type;

export const DeleteIdentityPolicyResponse = CloneReceiptRuleSetResponse;

export type DeleteIdentityPolicyResponse =
  typeof DeleteIdentityPolicyResponse.Type;

export const DeleteReceiptFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FilterName: Schema_String,
  }),
);

export type DeleteReceiptFilterRequest = typeof DeleteReceiptFilterRequest.Type;

export const DeleteReceiptFilterResponse = CloneReceiptRuleSetResponse;

export type DeleteReceiptFilterResponse =
  typeof DeleteReceiptFilterResponse.Type;

export const DeleteReceiptRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleSetName: Schema_String,
    RuleName: Schema_String,
  }),
);

export type DeleteReceiptRuleRequest = typeof DeleteReceiptRuleRequest.Type;

export const DeleteReceiptRuleResponse = CloneReceiptRuleSetResponse;

export type DeleteReceiptRuleResponse = typeof DeleteReceiptRuleResponse.Type;

export const DeleteReceiptRuleSetRequest = CreateReceiptRuleSetRequest;

export type DeleteReceiptRuleSetRequest =
  typeof DeleteReceiptRuleSetRequest.Type;

export const DeleteReceiptRuleSetResponse = CloneReceiptRuleSetResponse;

export type DeleteReceiptRuleSetResponse =
  typeof DeleteReceiptRuleSetResponse.Type;

export const CannotDeleteException = AlreadyExistsException;

export type CannotDeleteException = typeof CannotDeleteException.Type;

export const DeleteTemplateRequest =
  DeleteCustomVerificationEmailTemplateRequest;

export type DeleteTemplateRequest = typeof DeleteTemplateRequest.Type;

export const DeleteTemplateResponse = CloneReceiptRuleSetResponse;

export type DeleteTemplateResponse = typeof DeleteTemplateResponse.Type;

export const DeleteVerifiedEmailAddressRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailAddress: Schema_String,
    }),
  );

export type DeleteVerifiedEmailAddressRequest =
  typeof DeleteVerifiedEmailAddressRequest.Type;

export const DescribeActiveReceiptRuleSetRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Record(Schema_String, Schema_Never),
  );

export type DescribeActiveReceiptRuleSetRequest =
  typeof DescribeActiveReceiptRuleSetRequest.Type;

export const DescribeReceiptRuleRequest = DeleteReceiptRuleRequest;

export type DescribeReceiptRuleRequest = typeof DescribeReceiptRuleRequest.Type;

export const DescribeReceiptRuleSetRequest = CreateReceiptRuleSetRequest;

export type DescribeReceiptRuleSetRequest =
  typeof DescribeReceiptRuleSetRequest.Type;

export const Unit = DescribeActiveReceiptRuleSetRequest;

export type Unit = typeof Unit.Type;

export const GetAccountSendingEnabledResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        Enabled: Schema_optionalKey(
          Schema_Boolean.annotate({ default: false }),
        ),
      }),
    ),
  );

export type GetAccountSendingEnabledResponse =
  typeof GetAccountSendingEnabledResponse.Type;

export const GetCustomVerificationEmailTemplateRequest =
  DeleteCustomVerificationEmailTemplateRequest;

export type GetCustomVerificationEmailTemplateRequest =
  typeof GetCustomVerificationEmailTemplateRequest.Type;

export const GetCustomVerificationEmailTemplateResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        TemplateName: Schema_optionalKey(Schema_String),
        FromEmailAddress: Schema_optionalKey(Schema_String),
        TemplateSubject: Schema_optionalKey(Schema_String),
        TemplateContent: Schema_optionalKey(Schema_String),
        SuccessRedirectionURL: Schema_optionalKey(Schema_String),
        FailureRedirectionURL: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type GetCustomVerificationEmailTemplateResponse =
  typeof GetCustomVerificationEmailTemplateResponse.Type;

export const CustomVerificationEmailTemplateDoesNotExistException =
  CustomVerificationEmailTemplateAlreadyExistsException;

export type CustomVerificationEmailTemplateDoesNotExistException =
  typeof CustomVerificationEmailTemplateDoesNotExistException.Type;

export const GetIdentityDkimAttributesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Identities: awsXmlList(Schema_Array(Schema_String), "member", true),
    }),
  );

export type GetIdentityDkimAttributesRequest =
  typeof GetIdentityDkimAttributesRequest.Type;

export const GetIdentityMailFromDomainAttributesRequest =
  GetIdentityDkimAttributesRequest;

export type GetIdentityMailFromDomainAttributesRequest =
  typeof GetIdentityMailFromDomainAttributesRequest.Type;

export const GetIdentityNotificationAttributesRequest =
  GetIdentityDkimAttributesRequest;

export type GetIdentityNotificationAttributesRequest =
  typeof GetIdentityNotificationAttributesRequest.Type;

export const GetIdentityVerificationAttributesRequest =
  GetIdentityDkimAttributesRequest;

export type GetIdentityVerificationAttributesRequest =
  typeof GetIdentityVerificationAttributesRequest.Type;

export const GetSendQuotaResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Max24HourSend: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      MaxSendRate: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
      SentLast24Hours: Schema_optionalKey(
        Schema_Number.annotate({ format: "double", default: 0 }).check(
          Schema_isFinite(),
        ),
      ),
    }),
  ),
);

export type GetSendQuotaResponse = typeof GetSendQuotaResponse.Type;

export const GetTemplateRequest = DeleteCustomVerificationEmailTemplateRequest;

export type GetTemplateRequest = typeof GetTemplateRequest.Type;

export const TemplateDoesNotExistException = InvalidTemplateException;

export type TemplateDoesNotExistException =
  typeof TemplateDoesNotExistException.Type;

export const ListConfigurationSetsRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        NextToken: Schema_optionalKey(Schema_String),
        MaxItems: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
      }),
    ),
);

export type ListConfigurationSetsRequest =
  typeof ListConfigurationSetsRequest.Type;

export const ListCustomVerificationEmailTemplatesRequest =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        NextToken: Schema_optionalKey(Schema_String),
        MaxResults: Schema_optionalKey(
          Schema_Number.check(
            Schema_isFinite(),
            Schema_isGreaterThanOrEqualTo(1).annotate({
              expected: "a value greater than or equal to 1",
            }),
            Schema_isLessThanOrEqualTo(50).annotate({
              expected: "a value less than or equal to 50",
            }),
          ),
        ),
      }),
    ),
  );

export type ListCustomVerificationEmailTemplatesRequest =
  typeof ListCustomVerificationEmailTemplatesRequest.Type;

export const ListIdentitiesResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identities: awsXmlList(Schema_Array(Schema_String), "member", true),
    NextToken: Schema_optionalKey(Schema_String),
  }),
);

export type ListIdentitiesResponse = typeof ListIdentitiesResponse.Type;

export const ListIdentityPoliciesRequest = DeleteIdentityRequest;

export type ListIdentityPoliciesRequest =
  typeof ListIdentityPoliciesRequest.Type;

export const ListReceiptFiltersRequest = DescribeActiveReceiptRuleSetRequest;

export type ListReceiptFiltersRequest = typeof ListReceiptFiltersRequest.Type;

export const ListReceiptRuleSetsRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      NextToken: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type ListReceiptRuleSetsRequest = typeof ListReceiptRuleSetsRequest.Type;

export const ListTemplatesRequest = ListConfigurationSetsRequest;

export type ListTemplatesRequest = typeof ListTemplatesRequest.Type;

export const ListVerifiedEmailAddressesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        VerifiedEmailAddresses: Schema_optionalKey(
          awsXmlList(Schema_Array(Schema_String), "member", true),
        ),
      }),
    ),
  );

export type ListVerifiedEmailAddressesResponse =
  typeof ListVerifiedEmailAddressesResponse.Type;

export const PutConfigurationSetDeliveryOptionsResponse =
  CloneReceiptRuleSetResponse;

export type PutConfigurationSetDeliveryOptionsResponse =
  typeof PutConfigurationSetDeliveryOptionsResponse.Type;

export const InvalidDeliveryOptionsException = LimitExceededException;

export type InvalidDeliveryOptionsException =
  typeof InvalidDeliveryOptionsException.Type;

export const PutIdentityPolicyResponse = CloneReceiptRuleSetResponse;

export type PutIdentityPolicyResponse = typeof PutIdentityPolicyResponse.Type;

export const InvalidPolicyException = LimitExceededException;

export type InvalidPolicyException = typeof InvalidPolicyException.Type;

export const ReorderReceiptRuleSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RuleSetName: Schema_String,
      RuleNames: awsXmlList(Schema_Array(Schema_String), "member", true),
    }),
);

export type ReorderReceiptRuleSetRequest =
  typeof ReorderReceiptRuleSetRequest.Type;

export const ReorderReceiptRuleSetResponse = CloneReceiptRuleSetResponse;

export type ReorderReceiptRuleSetResponse =
  typeof ReorderReceiptRuleSetResponse.Type;

export const SendBounceResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      MessageId: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type SendBounceResponse = typeof SendBounceResponse.Type;

export const MessageRejected = LimitExceededException;

export type MessageRejected = typeof MessageRejected.Type;

export const AccountSendingPausedException = LimitExceededException;

export type AccountSendingPausedException =
  typeof AccountSendingPausedException.Type;

export const ConfigurationSetSendingPausedException =
  ConfigurationSetAlreadyExistsException;

export type ConfigurationSetSendingPausedException =
  typeof ConfigurationSetSendingPausedException.Type;

export const MailFromDomainNotVerifiedException = LimitExceededException;

export type MailFromDomainNotVerifiedException =
  typeof MailFromDomainNotVerifiedException.Type;

export const SendCustomVerificationEmailRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      EmailAddress: Schema_String,
      TemplateName: Schema_String,
      ConfigurationSetName: Schema_optionalKey(Schema_String),
    }),
  );

export type SendCustomVerificationEmailRequest =
  typeof SendCustomVerificationEmailRequest.Type;

export const SendCustomVerificationEmailResponse = SendBounceResponse;

export type SendCustomVerificationEmailResponse =
  typeof SendCustomVerificationEmailResponse.Type;

export const ProductionAccessNotGrantedException = LimitExceededException;

export type ProductionAccessNotGrantedException =
  typeof ProductionAccessNotGrantedException.Type;

export const SendEmailResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    MessageId: Schema_String,
  }),
);

export type SendEmailResponse = typeof SendEmailResponse.Type;

export const SendRawEmailResponse = SendEmailResponse;

export type SendRawEmailResponse = typeof SendRawEmailResponse.Type;

export const SendTemplatedEmailResponse = SendEmailResponse;

export type SendTemplatedEmailResponse = typeof SendTemplatedEmailResponse.Type;

export const SetActiveReceiptRuleSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        RuleSetName: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type SetActiveReceiptRuleSetRequest =
  typeof SetActiveReceiptRuleSetRequest.Type;

export const SetActiveReceiptRuleSetResponse = CloneReceiptRuleSetResponse;

export type SetActiveReceiptRuleSetResponse =
  typeof SetActiveReceiptRuleSetResponse.Type;

export const SetIdentityDkimEnabledRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identity: Schema_String,
      DkimEnabled: Schema_Boolean.annotate({ default: false }),
    }),
);

export type SetIdentityDkimEnabledRequest =
  typeof SetIdentityDkimEnabledRequest.Type;

export const SetIdentityDkimEnabledResponse = CloneReceiptRuleSetResponse;

export type SetIdentityDkimEnabledResponse =
  typeof SetIdentityDkimEnabledResponse.Type;

export const SetIdentityFeedbackForwardingEnabledRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Identity: Schema_String,
      ForwardingEnabled: Schema_Boolean.annotate({ default: false }),
    }),
  );

export type SetIdentityFeedbackForwardingEnabledRequest =
  typeof SetIdentityFeedbackForwardingEnabledRequest.Type;

export const SetIdentityFeedbackForwardingEnabledResponse =
  CloneReceiptRuleSetResponse;

export type SetIdentityFeedbackForwardingEnabledResponse =
  typeof SetIdentityFeedbackForwardingEnabledResponse.Type;

export const SetIdentityHeadersInNotificationsEnabledResponse =
  CloneReceiptRuleSetResponse;

export type SetIdentityHeadersInNotificationsEnabledResponse =
  typeof SetIdentityHeadersInNotificationsEnabledResponse.Type;

export const SetIdentityMailFromDomainResponse = CloneReceiptRuleSetResponse;

export type SetIdentityMailFromDomainResponse =
  typeof SetIdentityMailFromDomainResponse.Type;

export const SetIdentityNotificationTopicResponse = CloneReceiptRuleSetResponse;

export type SetIdentityNotificationTopicResponse =
  typeof SetIdentityNotificationTopicResponse.Type;

export const SetReceiptRulePositionRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      RuleSetName: Schema_String,
      RuleName: Schema_String,
      After: Schema_optionalKey(Schema_String),
    }),
);

export type SetReceiptRulePositionRequest =
  typeof SetReceiptRulePositionRequest.Type;

export const SetReceiptRulePositionResponse = CloneReceiptRuleSetResponse;

export type SetReceiptRulePositionResponse =
  typeof SetReceiptRulePositionResponse.Type;

export const TestRenderTemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      RenderedTemplate: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type TestRenderTemplateResponse = typeof TestRenderTemplateResponse.Type;

export const InvalidRenderingParameterException = InvalidTemplateException;

export type InvalidRenderingParameterException =
  typeof InvalidRenderingParameterException.Type;

export const MissingRenderingAttributeException = InvalidTemplateException;

export type MissingRenderingAttributeException =
  typeof MissingRenderingAttributeException.Type;

export const UpdateAccountSendingEnabledRequest =
  GetAccountSendingEnabledResponse;

export type UpdateAccountSendingEnabledRequest =
  typeof UpdateAccountSendingEnabledRequest.Type;

export const UpdateConfigurationSetEventDestinationResponse =
  CloneReceiptRuleSetResponse;

export type UpdateConfigurationSetEventDestinationResponse =
  typeof UpdateConfigurationSetEventDestinationResponse.Type;

export const UpdateConfigurationSetReputationMetricsEnabledRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      Enabled: Schema_Boolean.annotate({ default: false }),
    }),
  );

export type UpdateConfigurationSetReputationMetricsEnabledRequest =
  typeof UpdateConfigurationSetReputationMetricsEnabledRequest.Type;

export const UpdateConfigurationSetSendingEnabledRequest =
  UpdateConfigurationSetReputationMetricsEnabledRequest;

export type UpdateConfigurationSetSendingEnabledRequest =
  typeof UpdateConfigurationSetSendingEnabledRequest.Type;

export const UpdateConfigurationSetTrackingOptionsResponse =
  CloneReceiptRuleSetResponse;

export type UpdateConfigurationSetTrackingOptionsResponse =
  typeof UpdateConfigurationSetTrackingOptionsResponse.Type;

export const UpdateCustomVerificationEmailTemplateRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      TemplateName: Schema_String,
      FromEmailAddress: Schema_optionalKey(Schema_String),
      TemplateSubject: Schema_optionalKey(Schema_String),
      TemplateContent: Schema_optionalKey(Schema_String),
      SuccessRedirectionURL: Schema_optionalKey(Schema_String),
      FailureRedirectionURL: Schema_optionalKey(Schema_String),
    }),
  );

export type UpdateCustomVerificationEmailTemplateRequest =
  typeof UpdateCustomVerificationEmailTemplateRequest.Type;

export const UpdateReceiptRuleResponse = CloneReceiptRuleSetResponse;

export type UpdateReceiptRuleResponse = typeof UpdateReceiptRuleResponse.Type;

export const UpdateTemplateResponse = CloneReceiptRuleSetResponse;

export type UpdateTemplateResponse = typeof UpdateTemplateResponse.Type;

export const VerifyDomainDkimRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Domain: Schema_String,
  }),
);

export type VerifyDomainDkimRequest = typeof VerifyDomainDkimRequest.Type;

export const VerifyDomainDkimResponse = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DkimTokens: awsXmlList(Schema_Array(Schema_String), "member", true),
  }),
);

export type VerifyDomainDkimResponse = typeof VerifyDomainDkimResponse.Type;

export const VerifyDomainIdentityRequest = VerifyDomainDkimRequest;

export type VerifyDomainIdentityRequest =
  typeof VerifyDomainIdentityRequest.Type;

export const VerifyDomainIdentityResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VerificationToken: Schema_String,
    }),
);

export type VerifyDomainIdentityResponse =
  typeof VerifyDomainIdentityResponse.Type;

export const VerifyEmailAddressRequest = DeleteVerifiedEmailAddressRequest;

export type VerifyEmailAddressRequest = typeof VerifyEmailAddressRequest.Type;

export const VerifyEmailIdentityRequest = DeleteVerifiedEmailAddressRequest;

export type VerifyEmailIdentityRequest = typeof VerifyEmailIdentityRequest.Type;

export const VerifyEmailIdentityResponse = CloneReceiptRuleSetResponse;

export type VerifyEmailIdentityResponse =
  typeof VerifyEmailIdentityResponse.Type;

export const ConfigurationSet = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
  }).annotate({ identifier: "ConfigurationSet" }),
);

export type ConfigurationSet = typeof ConfigurationSet.Type;

export const TrackingOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      CustomRedirectDomain: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "TrackingOptions" }),
  ),
);

export type TrackingOptions = typeof TrackingOptions.Type;

export const Template = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TemplateName: Schema_String,
    SubjectPart: Schema_optionalKey(Schema_String),
    TextPart: Schema_optionalKey(Schema_String),
    HtmlPart: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Template" }),
);

export type Template = typeof Template.Type;

export const PolicyName = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinLength(1),
    Schema_isMaxCodePoints(64).annotate({ identifier: "PolicyName" }),
  ),
);

export type PolicyName = typeof PolicyName.Type;

export const ReceiptRuleSetMetadata = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Name: Schema_optionalKey(Schema_String),
      CreatedTimestamp: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "ReceiptRuleSetMetadata" }),
  ),
);

export type ReceiptRuleSetMetadata = typeof ReceiptRuleSetMetadata.Type;

export const ConfigurationSetAttribute = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("eventDestinations"),
    Schema_Literal("trackingOptions"),
    Schema_Literal("deliveryOptions"),
    Schema_Literal("reputationOptions"),
  ]).annotate({ identifier: "ConfigurationSetAttribute" }),
);

export type ConfigurationSetAttribute = typeof ConfigurationSetAttribute.Type;

export const ReputationOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SendingEnabled: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      ReputationMetricsEnabled: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      LastFreshStart: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "ReputationOptions" }),
  ),
);

export type ReputationOptions = typeof ReputationOptions.Type;

export const SendDataPoint = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Timestamp: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
      DeliveryAttempts: Schema_optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
      Bounces: Schema_optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
      Complaints: Schema_optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
      Rejects: Schema_optionalKey(
        Schema_Number.annotate({ default: 0 }).check(Schema_isFinite()),
      ),
    }).annotate({ identifier: "SendDataPoint" }),
  ),
);

export type SendDataPoint = typeof SendDataPoint.Type;

export const CustomVerificationEmailTemplate = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        TemplateName: Schema_optionalKey(Schema_String),
        FromEmailAddress: Schema_optionalKey(Schema_String),
        TemplateSubject: Schema_optionalKey(Schema_String),
        SuccessRedirectionURL: Schema_optionalKey(Schema_String),
        FailureRedirectionURL: Schema_optionalKey(Schema_String),
      }).annotate({ identifier: "CustomVerificationEmailTemplate" }),
    ),
);

export type CustomVerificationEmailTemplate =
  typeof CustomVerificationEmailTemplate.Type;

export const IdentityType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("EmailAddress"),
    Schema_Literal("Domain"),
  ]).annotate({ identifier: "IdentityType" }),
);

export type IdentityType = typeof IdentityType.Type;

export const TemplateMetadata = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Name: Schema_optionalKey(Schema_String),
      CreatedTimestamp: Schema_optionalKey(
        Schema_String.annotate({ format: "date-time" }),
      ),
    }).annotate({ identifier: "TemplateMetadata" }),
  ),
);

export type TemplateMetadata = typeof TemplateMetadata.Type;

export const Policy = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(Schema_isMinLength(1).annotate({ identifier: "Policy" })),
);

export type Policy = typeof Policy.Type;

export const MessageTag = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "MessageTag" }),
);

export type MessageTag = typeof MessageTag.Type;

export const TemplateData = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(0),
    Schema_isMaxCodePoints(262144).annotate({ identifier: "TemplateData" }),
  ),
);

export type TemplateData = typeof TemplateData.Type;

export const Destination = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      ToAddresses: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      CcAddresses: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      BccAddresses: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
    }).annotate({ identifier: "Destination" }),
  ),
);

export type Destination = typeof Destination.Type;

export const RawMessage = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Data: Schema_String,
  }).annotate({ identifier: "RawMessage" }),
);

export type RawMessage = typeof RawMessage.Type;

export const NotificationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Bounce"),
    Schema_Literal("Complaint"),
    Schema_Literal("Delivery"),
  ]).annotate({ identifier: "NotificationType" }),
);

export type NotificationType = typeof NotificationType.Type;

export const BehaviorOnMXFailure = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("UseDefaultValue"),
    Schema_Literal("RejectMessage"),
  ]).annotate({ identifier: "BehaviorOnMXFailure" }),
);

export type BehaviorOnMXFailure = typeof BehaviorOnMXFailure.Type;

export const EventType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("send"),
    Schema_Literal("reject"),
    Schema_Literal("bounce"),
    Schema_Literal("complaint"),
    Schema_Literal("delivery"),
    Schema_Literal("open"),
    Schema_Literal("click"),
    Schema_Literal("renderingFailure"),
  ]).annotate({ identifier: "EventType" }),
);

export type EventType = typeof EventType.Type;

export const KinesisFirehoseDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    IAMRoleARN: Schema_String,
    DeliveryStreamARN: Schema_String,
  }).annotate({ identifier: "KinesisFirehoseDestination" }),
);

export type KinesisFirehoseDestination = typeof KinesisFirehoseDestination.Type;

export const SNSDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TopicARN: Schema_String,
  }).annotate({ identifier: "SNSDestination" }),
);

export type SNSDestination = typeof SNSDestination.Type;

export const TlsPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Require"),
    Schema_Literal("Optional"),
  ]).annotate({ identifier: "TlsPolicy" }),
);

export type TlsPolicy = typeof TlsPolicy.Type;

export const IdentityNotificationAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      BounceTopic: Schema_String,
      ComplaintTopic: Schema_String,
      DeliveryTopic: Schema_String,
      ForwardingEnabled: Schema_Boolean.annotate({ default: false }),
      HeadersInBounceNotificationsEnabled: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      HeadersInComplaintNotificationsEnabled: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
      HeadersInDeliveryNotificationsEnabled: Schema_optionalKey(
        Schema_Boolean.annotate({ default: false }),
      ),
    }).annotate({ identifier: "IdentityNotificationAttributes" }),
);

export type IdentityNotificationAttributes =
  typeof IdentityNotificationAttributes.Type;

export const ExtensionField = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Value: Schema_String,
  }).annotate({ identifier: "ExtensionField" }),
);

export type ExtensionField = typeof ExtensionField.Type;

export const BounceType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("DoesNotExist"),
    Schema_Literal("MessageTooLarge"),
    Schema_Literal("ExceededQuota"),
    Schema_Literal("ContentRejected"),
    Schema_Literal("Undefined"),
    Schema_Literal("TemporaryFailure"),
  ]).annotate({ identifier: "BounceType" }),
);

export type BounceType = typeof BounceType.Type;

export const BulkEmailStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Success"),
    Schema_Literal("MessageRejected"),
    Schema_Literal("MailFromDomainNotVerified"),
    Schema_Literal("ConfigurationSetDoesNotExist"),
    Schema_Literal("TemplateDoesNotExist"),
    Schema_Literal("AccountSuspended"),
    Schema_Literal("AccountThrottled"),
    Schema_Literal("AccountDailyQuotaExceeded"),
    Schema_Literal("InvalidSendingPoolName"),
    Schema_Literal("AccountSendingPaused"),
    Schema_Literal("ConfigurationSetSendingPaused"),
    Schema_Literal("InvalidParameterValue"),
    Schema_Literal("TransientFailure"),
    Schema_Literal("Failed"),
  ]).annotate({ identifier: "BulkEmailStatus" }),
);

export type BulkEmailStatus = typeof BulkEmailStatus.Type;

export const Content = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Data: Schema_String,
    Charset: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "Content" }),
);

export type Content = typeof Content.Type;

export const ReceiptFilterPolicy = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("Block"), Schema_Literal("Allow")]).annotate({
    identifier: "ReceiptFilterPolicy",
  }),
);

export type ReceiptFilterPolicy = typeof ReceiptFilterPolicy.Type;

export const BounceAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TopicArn: Schema_optionalKey(Schema_String),
    SmtpReplyCode: Schema_String,
    StatusCode: Schema_optionalKey(Schema_String),
    Message: Schema_String,
    Sender: Schema_String,
  }).annotate({ identifier: "BounceAction" }),
);

export type BounceAction = typeof BounceAction.Type;

export const WorkmailAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TopicArn: Schema_optionalKey(Schema_String),
    OrganizationArn: Schema_String,
  }).annotate({ identifier: "WorkmailAction" }),
);

export type WorkmailAction = typeof WorkmailAction.Type;

export const AddHeaderAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    HeaderName: Schema_String,
    HeaderValue: Schema_String,
  }).annotate({ identifier: "AddHeaderAction" }),
);

export type AddHeaderAction = typeof AddHeaderAction.Type;

export const VerificationStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Pending"),
    Schema_Literal("Success"),
    Schema_Literal("Failed"),
    Schema_Literal("TemporaryFailure"),
    Schema_Literal("NotStarted"),
  ]).annotate({ identifier: "VerificationStatus" }),
);

export type VerificationStatus = typeof VerificationStatus.Type;

export const CustomMailFromStatus = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Pending"),
    Schema_Literal("Success"),
    Schema_Literal("Failed"),
    Schema_Literal("TemporaryFailure"),
  ]).annotate({ identifier: "CustomMailFromStatus" }),
);

export type CustomMailFromStatus = typeof CustomMailFromStatus.Type;

export const DsnAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("failed"),
    Schema_Literal("delayed"),
    Schema_Literal("delivered"),
    Schema_Literal("relayed"),
    Schema_Literal("expanded"),
  ]).annotate({ identifier: "DsnAction" }),
);

export type DsnAction = typeof DsnAction.Type;

export const DimensionValueSource = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("messageTag"),
    Schema_Literal("emailHeader"),
    Schema_Literal("linkTag"),
  ]).annotate({ identifier: "DimensionValueSource" }),
);

export type DimensionValueSource = typeof DimensionValueSource.Type;

export const IAMRoleARN = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    Schema_isMinCodePoints(20),
    Schema_isMaxCodePoints(2048),
    schemaPattern.annotate({ identifier: "IAMRoleARN" }),
  ),
);

export type IAMRoleARN = typeof IAMRoleARN.Type;

export const InvocationType = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([
    Schema_Literal("Event"),
    Schema_Literal("RequestResponse"),
  ]).annotate({ identifier: "InvocationType" }),
);

export type InvocationType = typeof InvocationType.Type;

export const StopScope = /* @__PURE__ */ initializeSchema(() =>
  Schema_Literal("RuleSet").annotate({ identifier: "StopScope" }),
);

export type StopScope = typeof StopScope.Type;

export const SNSActionEncoding = /* @__PURE__ */ initializeSchema(() =>
  Schema_Union([Schema_Literal("UTF-8"), Schema_Literal("Base64")]).annotate({
    identifier: "SNSActionEncoding",
  }),
);

export type SNSActionEncoding = typeof SNSActionEncoding.Type;

export const ConnectInstanceArn = /* @__PURE__ */ initializeSchema(() =>
  Schema_String.check(
    schemaPattern_2.annotate({ identifier: "ConnectInstanceArn" }),
  ),
);

export type ConnectInstanceArn = typeof ConnectInstanceArn.Type;

export const CreateConfigurationSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationSet: ConfigurationSet,
    }),
);

export type CreateConfigurationSetRequest =
  typeof CreateConfigurationSetRequest.Type;

export const ListConfigurationSetsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        ConfigurationSets: Schema_optionalKey(
          awsXmlList(Schema_Array(ConfigurationSet), "member", true),
        ),
        NextToken: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type ListConfigurationSetsResponse =
  typeof ListConfigurationSetsResponse.Type;

export const CreateConfigurationSetTrackingOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      TrackingOptions: TrackingOptions,
    }),
  );

export type CreateConfigurationSetTrackingOptionsRequest =
  typeof CreateConfigurationSetTrackingOptionsRequest.Type;

export const UpdateConfigurationSetTrackingOptionsRequest =
  CreateConfigurationSetTrackingOptionsRequest;

export type UpdateConfigurationSetTrackingOptionsRequest =
  typeof UpdateConfigurationSetTrackingOptionsRequest.Type;

export const CreateTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Template: Template,
  }),
);

export type CreateTemplateRequest = typeof CreateTemplateRequest.Type;

export const GetTemplateResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Template: Schema_optionalKey(Template),
    }),
  ),
);

export type GetTemplateResponse = typeof GetTemplateResponse.Type;

export const UpdateTemplateRequest = CreateTemplateRequest;

export type UpdateTemplateRequest = typeof UpdateTemplateRequest.Type;

export const DeleteIdentityPolicyRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Identity: Schema_String,
      PolicyName: PolicyName,
    }),
);

export type DeleteIdentityPolicyRequest =
  typeof DeleteIdentityPolicyRequest.Type;

export const GetIdentityPoliciesRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identity: Schema_String,
    PolicyNames: awsXmlList(Schema_Array(PolicyName), "member", true),
  }),
);

export type GetIdentityPoliciesRequest = typeof GetIdentityPoliciesRequest.Type;

export const ListIdentityPoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      PolicyNames: awsXmlList(Schema_Array(PolicyName), "member", true),
    }),
);

export type ListIdentityPoliciesResponse =
  typeof ListIdentityPoliciesResponse.Type;

export const ListReceiptRuleSetsResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        RuleSets: Schema_optionalKey(
          awsXmlList(Schema_Array(ReceiptRuleSetMetadata), "member", true),
        ),
        NextToken: Schema_optionalKey(Schema_String),
      }),
    ),
);

export type ListReceiptRuleSetsResponse =
  typeof ListReceiptRuleSetsResponse.Type;

export const DescribeConfigurationSetRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      ConfigurationSetAttributeNames: Schema_optionalKey(
        awsXmlList(Schema_Array(ConfigurationSetAttribute), "member", true),
      ),
    }),
);

export type DescribeConfigurationSetRequest =
  typeof DescribeConfigurationSetRequest.Type;

export const GetSendStatisticsResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      SendDataPoints: Schema_optionalKey(
        awsXmlList(Schema_Array(SendDataPoint), "member", true),
      ),
    }),
  ),
);

export type GetSendStatisticsResponse = typeof GetSendStatisticsResponse.Type;

export const ListCustomVerificationEmailTemplatesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        CustomVerificationEmailTemplates: Schema_optionalKey(
          awsXmlList(
            Schema_Array(CustomVerificationEmailTemplate),
            "member",
            true,
          ),
        ),
        NextToken: Schema_optionalKey(Schema_String),
      }),
    ),
  );

export type ListCustomVerificationEmailTemplatesResponse =
  typeof ListCustomVerificationEmailTemplatesResponse.Type;

export const ListIdentitiesRequest = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      IdentityType: Schema_optionalKey(IdentityType),
      NextToken: Schema_optionalKey(Schema_String),
      MaxItems: Schema_optionalKey(Schema_Number.check(Schema_isFinite())),
    }),
  ),
);

export type ListIdentitiesRequest = typeof ListIdentitiesRequest.Type;

export const ListTemplatesResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TemplatesMetadata: Schema_optionalKey(
        awsXmlList(Schema_Array(TemplateMetadata), "member", true),
      ),
      NextToken: Schema_optionalKey(Schema_String),
    }),
  ),
);

export type ListTemplatesResponse = typeof ListTemplatesResponse.Type;

export const PutIdentityPolicyRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Identity: Schema_String,
    PolicyName: PolicyName,
    Policy: Policy,
  }),
);

export type PutIdentityPolicyRequest = typeof PutIdentityPolicyRequest.Type;

export const PolicyMap = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, Policy).check(
    Schema_isPropertyNames(
      Schema_String.check(Schema_isMinLength(1), Schema_isMaxCodePoints(64)),
    ).annotate({
      identifier: "PolicyMap",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type PolicyMap = typeof PolicyMap.Type;

export const TestRenderTemplateRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TemplateName: Schema_String,
    TemplateData: TemplateData,
  }),
);

export type TestRenderTemplateRequest = typeof TestRenderTemplateRequest.Type;

export const SendTemplatedEmailRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Source: Schema_String,
    Destination: Destination,
    ReplyToAddresses: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    ReturnPath: Schema_optionalKey(Schema_String),
    SourceArn: Schema_optionalKey(Schema_String),
    ReturnPathArn: Schema_optionalKey(Schema_String),
    Tags: Schema_optionalKey(
      awsXmlList(Schema_Array(MessageTag), "member", true),
    ),
    ConfigurationSetName: Schema_optionalKey(Schema_String),
    Template: Schema_String,
    TemplateArn: Schema_optionalKey(Schema_String),
    TemplateData: TemplateData,
  }),
);

export type SendTemplatedEmailRequest = typeof SendTemplatedEmailRequest.Type;

export const BulkEmailDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Destination: Destination,
    ReplacementTags: Schema_optionalKey(
      awsXmlList(Schema_Array(MessageTag), "member", true),
    ),
    ReplacementTemplateData: Schema_optionalKey(TemplateData),
  }).annotate({ identifier: "BulkEmailDestination" }),
);

export type BulkEmailDestination = typeof BulkEmailDestination.Type;

export const SendRawEmailRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Source: Schema_optionalKey(Schema_String),
    Destinations: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    RawMessage: RawMessage,
    FromArn: Schema_optionalKey(Schema_String),
    SourceArn: Schema_optionalKey(Schema_String),
    ReturnPathArn: Schema_optionalKey(Schema_String),
    Tags: Schema_optionalKey(
      awsXmlList(Schema_Array(MessageTag), "member", true),
    ),
    ConfigurationSetName: Schema_optionalKey(Schema_String),
  }),
);

export type SendRawEmailRequest = typeof SendRawEmailRequest.Type;

export const SetIdentityHeadersInNotificationsEnabledRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Identity: Schema_String,
      NotificationType: NotificationType,
      Enabled: Schema_Boolean.annotate({ default: false }),
    }),
  );

export type SetIdentityHeadersInNotificationsEnabledRequest =
  typeof SetIdentityHeadersInNotificationsEnabledRequest.Type;

export const SetIdentityNotificationTopicRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Identity: Schema_String,
      NotificationType: NotificationType,
      SnsTopic: Schema_optionalKey(Schema_String),
    }),
  );

export type SetIdentityNotificationTopicRequest =
  typeof SetIdentityNotificationTopicRequest.Type;

export const SetIdentityMailFromDomainRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      Identity: Schema_String,
      MailFromDomain: Schema_optionalKey(Schema_String),
      BehaviorOnMXFailure: Schema_optionalKey(BehaviorOnMXFailure),
    }),
  );

export type SetIdentityMailFromDomainRequest =
  typeof SetIdentityMailFromDomainRequest.Type;

export const DeliveryOptions = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      TlsPolicy: Schema_optionalKey(TlsPolicy),
    }).annotate({ identifier: "DeliveryOptions" }),
  ),
);

export type DeliveryOptions = typeof DeliveryOptions.Type;

export const NotificationAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, IdentityNotificationAttributes).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "NotificationAttributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type NotificationAttributes = typeof NotificationAttributes.Type;

export const MessageDsn = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    ReportingMta: Schema_String,
    ArrivalDate: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    ExtensionFields: Schema_optionalKey(
      awsXmlList(Schema_Array(ExtensionField), "member", true),
    ),
  }).annotate({ identifier: "MessageDsn" }),
);

export type MessageDsn = typeof MessageDsn.Type;

export const BulkEmailDestinationStatus = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Status: Schema_optionalKey(BulkEmailStatus),
      Error: Schema_optionalKey(Schema_String),
      MessageId: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "BulkEmailDestinationStatus" }),
  ),
);

export type BulkEmailDestinationStatus = typeof BulkEmailDestinationStatus.Type;

export const Body = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Text: Schema_optionalKey(Content),
      Html: Schema_optionalKey(Content),
    }).annotate({ identifier: "Body" }),
  ),
);

export type Body = typeof Body.Type;

export const ReceiptIpFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Policy: ReceiptFilterPolicy,
    Cidr: Schema_String,
  }).annotate({ identifier: "ReceiptIpFilter" }),
);

export type ReceiptIpFilter = typeof ReceiptIpFilter.Type;

export const IdentityDkimAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DkimEnabled: Schema_Boolean.annotate({ default: false }),
    DkimVerificationStatus: VerificationStatus,
    DkimTokens: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
  }).annotate({ identifier: "IdentityDkimAttributes" }),
);

export type IdentityDkimAttributes = typeof IdentityDkimAttributes.Type;

export const IdentityVerificationAttributes = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      VerificationStatus: VerificationStatus,
      VerificationToken: Schema_optionalKey(Schema_String),
    }).annotate({ identifier: "IdentityVerificationAttributes" }),
);

export type IdentityVerificationAttributes =
  typeof IdentityVerificationAttributes.Type;

export const IdentityMailFromDomainAttributes =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MailFromDomain: Schema_String,
      MailFromDomainStatus: CustomMailFromStatus,
      BehaviorOnMXFailure: BehaviorOnMXFailure,
    }).annotate({ identifier: "IdentityMailFromDomainAttributes" }),
  );

export type IdentityMailFromDomainAttributes =
  typeof IdentityMailFromDomainAttributes.Type;

export const RecipientDsnFields = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    FinalRecipient: Schema_optionalKey(Schema_String),
    Action: DsnAction,
    RemoteMta: Schema_optionalKey(Schema_String),
    Status: Schema_String,
    DiagnosticCode: Schema_optionalKey(Schema_String),
    LastAttemptDate: Schema_optionalKey(
      Schema_String.annotate({ format: "date-time" }),
    ),
    ExtensionFields: Schema_optionalKey(
      awsXmlList(Schema_Array(ExtensionField), "member", true),
    ),
  }).annotate({ identifier: "RecipientDsnFields" }),
);

export type RecipientDsnFields = typeof RecipientDsnFields.Type;

export const CloudWatchDimensionConfiguration =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DimensionName: Schema_String,
      DimensionValueSource: DimensionValueSource,
      DefaultDimensionValue: Schema_String,
    }).annotate({ identifier: "CloudWatchDimensionConfiguration" }),
  );

export type CloudWatchDimensionConfiguration =
  typeof CloudWatchDimensionConfiguration.Type;

export const S3Action = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TopicArn: Schema_optionalKey(Schema_String),
    BucketName: Schema_String,
    ObjectKeyPrefix: Schema_optionalKey(Schema_String),
    KmsKeyArn: Schema_optionalKey(Schema_String),
    IamRoleArn: Schema_optionalKey(IAMRoleARN),
  }).annotate({ identifier: "S3Action" }),
);

export type S3Action = typeof S3Action.Type;

export const LambdaAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TopicArn: Schema_optionalKey(Schema_String),
    FunctionArn: Schema_String,
    InvocationType: Schema_optionalKey(InvocationType),
  }).annotate({ identifier: "LambdaAction" }),
);

export type LambdaAction = typeof LambdaAction.Type;

export const StopAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Scope: StopScope,
    TopicArn: Schema_optionalKey(Schema_String),
  }).annotate({ identifier: "StopAction" }),
);

export type StopAction = typeof StopAction.Type;

export const SNSAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    TopicArn: Schema_String,
    Encoding: Schema_optionalKey(SNSActionEncoding),
  }).annotate({ identifier: "SNSAction" }),
);

export type SNSAction = typeof SNSAction.Type;

export const ConnectAction = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    InstanceARN: ConnectInstanceArn,
    IAMRoleARN: IAMRoleARN,
  }).annotate({ identifier: "ConnectAction" }),
);

export type ConnectAction = typeof ConnectAction.Type;

export const GetIdentityPoliciesResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Policies: awsXmlMap(PolicyMap, "key", "value", false, true),
    }),
);

export type GetIdentityPoliciesResponse =
  typeof GetIdentityPoliciesResponse.Type;

export const SendBulkTemplatedEmailRequest = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Source: Schema_String,
      SourceArn: Schema_optionalKey(Schema_String),
      ReplyToAddresses: Schema_optionalKey(
        awsXmlList(Schema_Array(Schema_String), "member", true),
      ),
      ReturnPath: Schema_optionalKey(Schema_String),
      ReturnPathArn: Schema_optionalKey(Schema_String),
      ConfigurationSetName: Schema_optionalKey(Schema_String),
      DefaultTags: Schema_optionalKey(
        awsXmlList(Schema_Array(MessageTag), "member", true),
      ),
      Template: Schema_String,
      TemplateArn: Schema_optionalKey(Schema_String),
      DefaultTemplateData: TemplateData,
      Destinations: awsXmlList(
        Schema_Array(BulkEmailDestination),
        "member",
        true,
      ),
    }),
);

export type SendBulkTemplatedEmailRequest =
  typeof SendBulkTemplatedEmailRequest.Type;

export const PutConfigurationSetDeliveryOptionsRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      DeliveryOptions: Schema_optionalKey(DeliveryOptions),
    }),
  );

export type PutConfigurationSetDeliveryOptionsRequest =
  typeof PutConfigurationSetDeliveryOptionsRequest.Type;

export const GetIdentityNotificationAttributesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      NotificationAttributes: awsXmlMap(
        NotificationAttributes,
        "key",
        "value",
        false,
        true,
      ),
    }),
  );

export type GetIdentityNotificationAttributesResponse =
  typeof GetIdentityNotificationAttributesResponse.Type;

export const SendBulkTemplatedEmailResponse = /* @__PURE__ */ initializeSchema(
  () =>
    Schema_Struct({
      Status: awsXmlList(
        Schema_Array(BulkEmailDestinationStatus),
        "member",
        true,
      ),
    }),
);

export type SendBulkTemplatedEmailResponse =
  typeof SendBulkTemplatedEmailResponse.Type;

export const Message = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Subject: Content,
    Body: Body,
  }).annotate({ identifier: "Message" }),
);

export type Message = typeof Message.Type;

export const ReceiptFilter = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    IpFilter: ReceiptIpFilter,
  }).annotate({ identifier: "ReceiptFilter" }),
);

export type ReceiptFilter = typeof ReceiptFilter.Type;

export const DkimAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, IdentityDkimAttributes).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "DkimAttributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type DkimAttributes = typeof DkimAttributes.Type;

export const VerificationAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, IdentityVerificationAttributes).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "VerificationAttributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type VerificationAttributes = typeof VerificationAttributes.Type;

export const MailFromDomainAttributes = /* @__PURE__ */ initializeSchema(() =>
  Schema_Record(Schema_String, IdentityMailFromDomainAttributes).check(
    Schema_isPropertyNames(Schema_String).annotate({
      identifier: "MailFromDomainAttributes",
      expected: "an object with property names matching the schema",
    }),
  ),
);

export type MailFromDomainAttributes = typeof MailFromDomainAttributes.Type;

export const BouncedRecipientInfo = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Recipient: Schema_String,
    RecipientArn: Schema_optionalKey(Schema_String),
    BounceType: Schema_optionalKey(BounceType),
    RecipientDsnFields: Schema_optionalKey(RecipientDsnFields),
  }).annotate({ identifier: "BouncedRecipientInfo" }),
);

export type BouncedRecipientInfo = typeof BouncedRecipientInfo.Type;

export const CloudWatchDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    DimensionConfigurations: awsXmlList(
      Schema_Array(CloudWatchDimensionConfiguration),
      "member",
      true,
    ),
  }).annotate({ identifier: "CloudWatchDestination" }),
);

export type CloudWatchDestination = typeof CloudWatchDestination.Type;

export const ReceiptAction = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      S3Action: Schema_optionalKey(S3Action),
      BounceAction: Schema_optionalKey(BounceAction),
      WorkmailAction: Schema_optionalKey(WorkmailAction),
      LambdaAction: Schema_optionalKey(LambdaAction),
      StopAction: Schema_optionalKey(StopAction),
      AddHeaderAction: Schema_optionalKey(AddHeaderAction),
      SNSAction: Schema_optionalKey(SNSAction),
      ConnectAction: Schema_optionalKey(ConnectAction),
    }).annotate({ identifier: "ReceiptAction" }),
  ),
);

export type ReceiptAction = typeof ReceiptAction.Type;

export const SendEmailRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Source: Schema_String,
    Destination: Destination,
    Message: Message,
    ReplyToAddresses: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    ReturnPath: Schema_optionalKey(Schema_String),
    SourceArn: Schema_optionalKey(Schema_String),
    ReturnPathArn: Schema_optionalKey(Schema_String),
    Tags: Schema_optionalKey(
      awsXmlList(Schema_Array(MessageTag), "member", true),
    ),
    ConfigurationSetName: Schema_optionalKey(Schema_String),
  }),
);

export type SendEmailRequest = typeof SendEmailRequest.Type;

export const CreateReceiptFilterRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Filter: ReceiptFilter,
  }),
);

export type CreateReceiptFilterRequest = typeof CreateReceiptFilterRequest.Type;

export const ListReceiptFiltersResponse = /* @__PURE__ */ initializeSchema(() =>
  awsXmlStruct(
    Schema_Struct({
      Filters: Schema_optionalKey(
        awsXmlList(Schema_Array(ReceiptFilter), "member", true),
      ),
    }),
  ),
);

export type ListReceiptFiltersResponse = typeof ListReceiptFiltersResponse.Type;

export const GetIdentityDkimAttributesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      DkimAttributes: awsXmlMap(DkimAttributes, "key", "value", false, true),
    }),
  );

export type GetIdentityDkimAttributesResponse =
  typeof GetIdentityDkimAttributesResponse.Type;

export const GetIdentityVerificationAttributesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      VerificationAttributes: awsXmlMap(
        VerificationAttributes,
        "key",
        "value",
        false,
        true,
      ),
    }),
  );

export type GetIdentityVerificationAttributesResponse =
  typeof GetIdentityVerificationAttributesResponse.Type;

export const GetIdentityMailFromDomainAttributesResponse =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      MailFromDomainAttributes: awsXmlMap(
        MailFromDomainAttributes,
        "key",
        "value",
        false,
        true,
      ),
    }),
  );

export type GetIdentityMailFromDomainAttributesResponse =
  typeof GetIdentityMailFromDomainAttributesResponse.Type;

export const SendBounceRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    OriginalMessageId: Schema_String,
    BounceSender: Schema_String,
    Explanation: Schema_optionalKey(Schema_String),
    MessageDsn: Schema_optionalKey(MessageDsn),
    BouncedRecipientInfoList: awsXmlList(
      Schema_Array(BouncedRecipientInfo),
      "member",
      true,
    ),
    BounceSenderArn: Schema_optionalKey(Schema_String),
  }),
);

export type SendBounceRequest = typeof SendBounceRequest.Type;

export const EventDestination = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Enabled: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    MatchingEventTypes: awsXmlList(Schema_Array(EventType), "member", true),
    KinesisFirehoseDestination: Schema_optionalKey(KinesisFirehoseDestination),
    CloudWatchDestination: Schema_optionalKey(CloudWatchDestination),
    SNSDestination: Schema_optionalKey(SNSDestination),
  }).annotate({ identifier: "EventDestination" }),
);

export type EventDestination = typeof EventDestination.Type;

export const ReceiptRule = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    Name: Schema_String,
    Enabled: Schema_optionalKey(Schema_Boolean.annotate({ default: false })),
    TlsPolicy: Schema_optionalKey(TlsPolicy),
    Recipients: Schema_optionalKey(
      awsXmlList(Schema_Array(Schema_String), "member", true),
    ),
    Actions: Schema_optionalKey(
      awsXmlList(Schema_Array(ReceiptAction), "member", true),
    ),
    ScanEnabled: Schema_optionalKey(
      Schema_Boolean.annotate({ default: false }),
    ),
  }).annotate({ identifier: "ReceiptRule" }),
);

export type ReceiptRule = typeof ReceiptRule.Type;

export const CreateConfigurationSetEventDestinationRequest =
  /* @__PURE__ */ initializeSchema(() =>
    Schema_Struct({
      ConfigurationSetName: Schema_String,
      EventDestination: EventDestination,
    }),
  );

export type CreateConfigurationSetEventDestinationRequest =
  typeof CreateConfigurationSetEventDestinationRequest.Type;

export const DescribeConfigurationSetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        ConfigurationSet: Schema_optionalKey(ConfigurationSet),
        EventDestinations: Schema_optionalKey(
          awsXmlList(Schema_Array(EventDestination), "member", true),
        ),
        TrackingOptions: Schema_optionalKey(TrackingOptions),
        DeliveryOptions: Schema_optionalKey(DeliveryOptions),
        ReputationOptions: Schema_optionalKey(ReputationOptions),
      }),
    ),
  );

export type DescribeConfigurationSetResponse =
  typeof DescribeConfigurationSetResponse.Type;

export const UpdateConfigurationSetEventDestinationRequest =
  CreateConfigurationSetEventDestinationRequest;

export type UpdateConfigurationSetEventDestinationRequest =
  typeof UpdateConfigurationSetEventDestinationRequest.Type;

export const CreateReceiptRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleSetName: Schema_String,
    After: Schema_optionalKey(Schema_String),
    Rule: ReceiptRule,
  }),
);

export type CreateReceiptRuleRequest = typeof CreateReceiptRuleRequest.Type;

export const DescribeActiveReceiptRuleSetResponse =
  /* @__PURE__ */ initializeSchema(() =>
    awsXmlStruct(
      Schema_Struct({
        Metadata: Schema_optionalKey(ReceiptRuleSetMetadata),
        Rules: Schema_optionalKey(
          awsXmlList(Schema_Array(ReceiptRule), "member", true),
        ),
      }),
    ),
  );

export type DescribeActiveReceiptRuleSetResponse =
  typeof DescribeActiveReceiptRuleSetResponse.Type;

export const DescribeReceiptRuleResponse = /* @__PURE__ */ initializeSchema(
  () =>
    awsXmlStruct(
      Schema_Struct({
        Rule: Schema_optionalKey(ReceiptRule),
      }),
    ),
);

export type DescribeReceiptRuleResponse =
  typeof DescribeReceiptRuleResponse.Type;

export const DescribeReceiptRuleSetResponse =
  DescribeActiveReceiptRuleSetResponse;

export type DescribeReceiptRuleSetResponse =
  typeof DescribeReceiptRuleSetResponse.Type;

export const UpdateReceiptRuleRequest = /* @__PURE__ */ initializeSchema(() =>
  Schema_Struct({
    RuleSetName: Schema_String,
    Rule: ReceiptRule,
  }),
);

export type UpdateReceiptRuleRequest = typeof UpdateReceiptRuleRequest.Type;
