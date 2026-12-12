import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import {
  awsQueryClient as AwsClient,
  awsQueryOperationClient as AwsOperationClient,
  awsQueryOperation,
} from "@nomoss/aws-sdk/rest-xml-codecs";
import { map as FxEffect_map } from "effect/Effect";
import { Void as FxSchema_Void } from "effect/Schema";
import {
  AccountSendingPausedException as Schemas_AccountSendingPausedException,
  AlreadyExistsException as Schemas_AlreadyExistsException,
  CannotDeleteException as Schemas_CannotDeleteException,
  CloneReceiptRuleSetRequest as Schemas_CloneReceiptRuleSetRequest,
  CloneReceiptRuleSetResponse as Schemas_CloneReceiptRuleSetResponse,
  ConfigurationSetAlreadyExistsException as Schemas_ConfigurationSetAlreadyExistsException,
  ConfigurationSetDoesNotExistException as Schemas_ConfigurationSetDoesNotExistException,
  ConfigurationSetSendingPausedException as Schemas_ConfigurationSetSendingPausedException,
  CreateConfigurationSetEventDestinationRequest as Schemas_CreateConfigurationSetEventDestinationRequest,
  CreateConfigurationSetEventDestinationResponse as Schemas_CreateConfigurationSetEventDestinationResponse,
  CreateConfigurationSetRequest as Schemas_CreateConfigurationSetRequest,
  CreateConfigurationSetResponse as Schemas_CreateConfigurationSetResponse,
  CreateConfigurationSetTrackingOptionsRequest as Schemas_CreateConfigurationSetTrackingOptionsRequest,
  CreateConfigurationSetTrackingOptionsResponse as Schemas_CreateConfigurationSetTrackingOptionsResponse,
  CreateCustomVerificationEmailTemplateRequest as Schemas_CreateCustomVerificationEmailTemplateRequest,
  CreateReceiptFilterRequest as Schemas_CreateReceiptFilterRequest,
  CreateReceiptFilterResponse as Schemas_CreateReceiptFilterResponse,
  CreateReceiptRuleRequest as Schemas_CreateReceiptRuleRequest,
  CreateReceiptRuleResponse as Schemas_CreateReceiptRuleResponse,
  CreateReceiptRuleSetRequest as Schemas_CreateReceiptRuleSetRequest,
  CreateReceiptRuleSetResponse as Schemas_CreateReceiptRuleSetResponse,
  CreateTemplateRequest as Schemas_CreateTemplateRequest,
  CreateTemplateResponse as Schemas_CreateTemplateResponse,
  CustomVerificationEmailInvalidContentException as Schemas_CustomVerificationEmailInvalidContentException,
  CustomVerificationEmailTemplateAlreadyExistsException as Schemas_CustomVerificationEmailTemplateAlreadyExistsException,
  CustomVerificationEmailTemplateDoesNotExistException as Schemas_CustomVerificationEmailTemplateDoesNotExistException,
  DeleteConfigurationSetEventDestinationRequest as Schemas_DeleteConfigurationSetEventDestinationRequest,
  DeleteConfigurationSetEventDestinationResponse as Schemas_DeleteConfigurationSetEventDestinationResponse,
  DeleteConfigurationSetRequest as Schemas_DeleteConfigurationSetRequest,
  DeleteConfigurationSetResponse as Schemas_DeleteConfigurationSetResponse,
  DeleteConfigurationSetTrackingOptionsRequest as Schemas_DeleteConfigurationSetTrackingOptionsRequest,
  DeleteConfigurationSetTrackingOptionsResponse as Schemas_DeleteConfigurationSetTrackingOptionsResponse,
  DeleteCustomVerificationEmailTemplateRequest as Schemas_DeleteCustomVerificationEmailTemplateRequest,
  DeleteIdentityPolicyRequest as Schemas_DeleteIdentityPolicyRequest,
  DeleteIdentityPolicyResponse as Schemas_DeleteIdentityPolicyResponse,
  DeleteIdentityRequest as Schemas_DeleteIdentityRequest,
  DeleteIdentityResponse as Schemas_DeleteIdentityResponse,
  DeleteReceiptFilterRequest as Schemas_DeleteReceiptFilterRequest,
  DeleteReceiptFilterResponse as Schemas_DeleteReceiptFilterResponse,
  DeleteReceiptRuleRequest as Schemas_DeleteReceiptRuleRequest,
  DeleteReceiptRuleResponse as Schemas_DeleteReceiptRuleResponse,
  DeleteReceiptRuleSetRequest as Schemas_DeleteReceiptRuleSetRequest,
  DeleteReceiptRuleSetResponse as Schemas_DeleteReceiptRuleSetResponse,
  DeleteTemplateRequest as Schemas_DeleteTemplateRequest,
  DeleteTemplateResponse as Schemas_DeleteTemplateResponse,
  DeleteVerifiedEmailAddressRequest as Schemas_DeleteVerifiedEmailAddressRequest,
  DescribeActiveReceiptRuleSetRequest as Schemas_DescribeActiveReceiptRuleSetRequest,
  DescribeActiveReceiptRuleSetResponse as Schemas_DescribeActiveReceiptRuleSetResponse,
  DescribeConfigurationSetRequest as Schemas_DescribeConfigurationSetRequest,
  DescribeConfigurationSetResponse as Schemas_DescribeConfigurationSetResponse,
  DescribeReceiptRuleRequest as Schemas_DescribeReceiptRuleRequest,
  DescribeReceiptRuleResponse as Schemas_DescribeReceiptRuleResponse,
  DescribeReceiptRuleSetRequest as Schemas_DescribeReceiptRuleSetRequest,
  DescribeReceiptRuleSetResponse as Schemas_DescribeReceiptRuleSetResponse,
  EventDestinationAlreadyExistsException as Schemas_EventDestinationAlreadyExistsException,
  EventDestinationDoesNotExistException as Schemas_EventDestinationDoesNotExistException,
  FromEmailAddressNotVerifiedException as Schemas_FromEmailAddressNotVerifiedException,
  GetAccountSendingEnabledResponse as Schemas_GetAccountSendingEnabledResponse,
  GetCustomVerificationEmailTemplateRequest as Schemas_GetCustomVerificationEmailTemplateRequest,
  GetCustomVerificationEmailTemplateResponse as Schemas_GetCustomVerificationEmailTemplateResponse,
  GetIdentityDkimAttributesRequest as Schemas_GetIdentityDkimAttributesRequest,
  GetIdentityDkimAttributesResponse as Schemas_GetIdentityDkimAttributesResponse,
  GetIdentityMailFromDomainAttributesRequest as Schemas_GetIdentityMailFromDomainAttributesRequest,
  GetIdentityMailFromDomainAttributesResponse as Schemas_GetIdentityMailFromDomainAttributesResponse,
  GetIdentityNotificationAttributesRequest as Schemas_GetIdentityNotificationAttributesRequest,
  GetIdentityNotificationAttributesResponse as Schemas_GetIdentityNotificationAttributesResponse,
  GetIdentityPoliciesRequest as Schemas_GetIdentityPoliciesRequest,
  GetIdentityPoliciesResponse as Schemas_GetIdentityPoliciesResponse,
  GetIdentityVerificationAttributesRequest as Schemas_GetIdentityVerificationAttributesRequest,
  GetIdentityVerificationAttributesResponse as Schemas_GetIdentityVerificationAttributesResponse,
  GetSendQuotaResponse as Schemas_GetSendQuotaResponse,
  GetSendStatisticsResponse as Schemas_GetSendStatisticsResponse,
  GetTemplateRequest as Schemas_GetTemplateRequest,
  GetTemplateResponse as Schemas_GetTemplateResponse,
  InvalidCloudWatchDestinationException as Schemas_InvalidCloudWatchDestinationException,
  InvalidConfigurationSetException as Schemas_InvalidConfigurationSetException,
  InvalidDeliveryOptionsException as Schemas_InvalidDeliveryOptionsException,
  InvalidFirehoseDestinationException as Schemas_InvalidFirehoseDestinationException,
  InvalidLambdaFunctionException as Schemas_InvalidLambdaFunctionException,
  InvalidPolicyException as Schemas_InvalidPolicyException,
  InvalidRenderingParameterException as Schemas_InvalidRenderingParameterException,
  InvalidS3ConfigurationException as Schemas_InvalidS3ConfigurationException,
  InvalidSNSDestinationException as Schemas_InvalidSNSDestinationException,
  InvalidSnsTopicException as Schemas_InvalidSnsTopicException,
  InvalidTemplateException as Schemas_InvalidTemplateException,
  InvalidTrackingOptionsException as Schemas_InvalidTrackingOptionsException,
  LimitExceededException as Schemas_LimitExceededException,
  ListConfigurationSetsRequest as Schemas_ListConfigurationSetsRequest,
  ListConfigurationSetsResponse as Schemas_ListConfigurationSetsResponse,
  ListCustomVerificationEmailTemplatesRequest as Schemas_ListCustomVerificationEmailTemplatesRequest,
  ListCustomVerificationEmailTemplatesResponse as Schemas_ListCustomVerificationEmailTemplatesResponse,
  ListIdentitiesRequest as Schemas_ListIdentitiesRequest,
  ListIdentitiesResponse as Schemas_ListIdentitiesResponse,
  ListIdentityPoliciesRequest as Schemas_ListIdentityPoliciesRequest,
  ListIdentityPoliciesResponse as Schemas_ListIdentityPoliciesResponse,
  ListReceiptFiltersRequest as Schemas_ListReceiptFiltersRequest,
  ListReceiptFiltersResponse as Schemas_ListReceiptFiltersResponse,
  ListReceiptRuleSetsRequest as Schemas_ListReceiptRuleSetsRequest,
  ListReceiptRuleSetsResponse as Schemas_ListReceiptRuleSetsResponse,
  ListTemplatesRequest as Schemas_ListTemplatesRequest,
  ListTemplatesResponse as Schemas_ListTemplatesResponse,
  ListVerifiedEmailAddressesResponse as Schemas_ListVerifiedEmailAddressesResponse,
  MailFromDomainNotVerifiedException as Schemas_MailFromDomainNotVerifiedException,
  MessageRejected as Schemas_MessageRejected,
  MissingRenderingAttributeException as Schemas_MissingRenderingAttributeException,
  ProductionAccessNotGrantedException as Schemas_ProductionAccessNotGrantedException,
  PutConfigurationSetDeliveryOptionsRequest as Schemas_PutConfigurationSetDeliveryOptionsRequest,
  PutConfigurationSetDeliveryOptionsResponse as Schemas_PutConfigurationSetDeliveryOptionsResponse,
  PutIdentityPolicyRequest as Schemas_PutIdentityPolicyRequest,
  PutIdentityPolicyResponse as Schemas_PutIdentityPolicyResponse,
  ReorderReceiptRuleSetRequest as Schemas_ReorderReceiptRuleSetRequest,
  ReorderReceiptRuleSetResponse as Schemas_ReorderReceiptRuleSetResponse,
  RuleDoesNotExistException as Schemas_RuleDoesNotExistException,
  RuleSetDoesNotExistException as Schemas_RuleSetDoesNotExistException,
  SendBounceRequest as Schemas_SendBounceRequest,
  SendBounceResponse as Schemas_SendBounceResponse,
  SendBulkTemplatedEmailRequest as Schemas_SendBulkTemplatedEmailRequest,
  SendBulkTemplatedEmailResponse as Schemas_SendBulkTemplatedEmailResponse,
  SendCustomVerificationEmailRequest as Schemas_SendCustomVerificationEmailRequest,
  SendCustomVerificationEmailResponse as Schemas_SendCustomVerificationEmailResponse,
  SendEmailRequest as Schemas_SendEmailRequest,
  SendEmailResponse as Schemas_SendEmailResponse,
  SendRawEmailRequest as Schemas_SendRawEmailRequest,
  SendRawEmailResponse as Schemas_SendRawEmailResponse,
  SendTemplatedEmailRequest as Schemas_SendTemplatedEmailRequest,
  SendTemplatedEmailResponse as Schemas_SendTemplatedEmailResponse,
  SetActiveReceiptRuleSetRequest as Schemas_SetActiveReceiptRuleSetRequest,
  SetActiveReceiptRuleSetResponse as Schemas_SetActiveReceiptRuleSetResponse,
  SetIdentityDkimEnabledRequest as Schemas_SetIdentityDkimEnabledRequest,
  SetIdentityDkimEnabledResponse as Schemas_SetIdentityDkimEnabledResponse,
  SetIdentityFeedbackForwardingEnabledRequest as Schemas_SetIdentityFeedbackForwardingEnabledRequest,
  SetIdentityFeedbackForwardingEnabledResponse as Schemas_SetIdentityFeedbackForwardingEnabledResponse,
  SetIdentityHeadersInNotificationsEnabledRequest as Schemas_SetIdentityHeadersInNotificationsEnabledRequest,
  SetIdentityHeadersInNotificationsEnabledResponse as Schemas_SetIdentityHeadersInNotificationsEnabledResponse,
  SetIdentityMailFromDomainRequest as Schemas_SetIdentityMailFromDomainRequest,
  SetIdentityMailFromDomainResponse as Schemas_SetIdentityMailFromDomainResponse,
  SetIdentityNotificationTopicRequest as Schemas_SetIdentityNotificationTopicRequest,
  SetIdentityNotificationTopicResponse as Schemas_SetIdentityNotificationTopicResponse,
  SetReceiptRulePositionRequest as Schemas_SetReceiptRulePositionRequest,
  SetReceiptRulePositionResponse as Schemas_SetReceiptRulePositionResponse,
  TemplateDoesNotExistException as Schemas_TemplateDoesNotExistException,
  TestRenderTemplateRequest as Schemas_TestRenderTemplateRequest,
  TestRenderTemplateResponse as Schemas_TestRenderTemplateResponse,
  TrackingOptionsAlreadyExistsException as Schemas_TrackingOptionsAlreadyExistsException,
  TrackingOptionsDoesNotExistException as Schemas_TrackingOptionsDoesNotExistException,
  Unit as Schemas_Unit,
  UpdateAccountSendingEnabledRequest as Schemas_UpdateAccountSendingEnabledRequest,
  UpdateConfigurationSetEventDestinationRequest as Schemas_UpdateConfigurationSetEventDestinationRequest,
  UpdateConfigurationSetEventDestinationResponse as Schemas_UpdateConfigurationSetEventDestinationResponse,
  UpdateConfigurationSetReputationMetricsEnabledRequest as Schemas_UpdateConfigurationSetReputationMetricsEnabledRequest,
  UpdateConfigurationSetSendingEnabledRequest as Schemas_UpdateConfigurationSetSendingEnabledRequest,
  UpdateConfigurationSetTrackingOptionsRequest as Schemas_UpdateConfigurationSetTrackingOptionsRequest,
  UpdateConfigurationSetTrackingOptionsResponse as Schemas_UpdateConfigurationSetTrackingOptionsResponse,
  UpdateCustomVerificationEmailTemplateRequest as Schemas_UpdateCustomVerificationEmailTemplateRequest,
  UpdateReceiptRuleRequest as Schemas_UpdateReceiptRuleRequest,
  UpdateReceiptRuleResponse as Schemas_UpdateReceiptRuleResponse,
  UpdateTemplateRequest as Schemas_UpdateTemplateRequest,
  UpdateTemplateResponse as Schemas_UpdateTemplateResponse,
  VerifyDomainDkimRequest as Schemas_VerifyDomainDkimRequest,
  VerifyDomainDkimResponse as Schemas_VerifyDomainDkimResponse,
  VerifyDomainIdentityRequest as Schemas_VerifyDomainIdentityRequest,
  VerifyDomainIdentityResponse as Schemas_VerifyDomainIdentityResponse,
  VerifyEmailAddressRequest as Schemas_VerifyEmailAddressRequest,
  VerifyEmailIdentityRequest as Schemas_VerifyEmailIdentityRequest,
  VerifyEmailIdentityResponse as Schemas_VerifyEmailIdentityResponse,
} from "./schemas.js";

export const sesService: AwsServiceDefinition = {
  service: "com.amazonaws.ses#SimpleEmailService",
  version: "2010-12-01",
  protocol: "awsQuery",
  signingName: "ses",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://email.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://email.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://email.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://email.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://email.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://email.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://email-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://email-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://email-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://email-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://email-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://email-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://email.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://email.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://email.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://email.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://email.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://email.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://email-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://email-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://email-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://email-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://email-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://email-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    custom: [
      {
        locations: [
          "aws",
          "aws-us-gov",
          "aws-cn",
          "aws-iso",
          "aws-iso-b",
          "aws-iso-f",
          "aws-eusc",
        ],
        url: "{url}",
      },
    ],
  },
  xmlNamespace: "http://ses.amazonaws.com/doc/2010-12-01/",
};

const sesErrorAlreadyExistsException = {
  name: "AlreadyExistsException",
  code: "AlreadyExists",
  retryable: null,
  schema: Schemas_AlreadyExistsException,
};

const sesErrorLimitExceededException = {
  name: "LimitExceededException",
  code: "LimitExceeded",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const sesErrorRuleSetDoesNotExistException = {
  name: "RuleSetDoesNotExistException",
  code: "RuleSetDoesNotExist",
  retryable: null,
  schema: Schemas_RuleSetDoesNotExistException,
};

const sesErrorConfigurationSetAlreadyExistsException = {
  name: "ConfigurationSetAlreadyExistsException",
  code: "ConfigurationSetAlreadyExists",
  retryable: null,
  schema: Schemas_ConfigurationSetAlreadyExistsException,
};

const sesErrorInvalidConfigurationSetException = {
  name: "InvalidConfigurationSetException",
  code: "InvalidConfigurationSet",
  retryable: null,
  schema: Schemas_InvalidConfigurationSetException,
};

const sesErrorConfigurationSetDoesNotExistException = {
  name: "ConfigurationSetDoesNotExistException",
  code: "ConfigurationSetDoesNotExist",
  retryable: null,
  schema: Schemas_ConfigurationSetDoesNotExistException,
};

const sesErrorEventDestinationAlreadyExistsException = {
  name: "EventDestinationAlreadyExistsException",
  code: "EventDestinationAlreadyExists",
  retryable: null,
  schema: Schemas_EventDestinationAlreadyExistsException,
};

const sesErrorInvalidCloudWatchDestinationException = {
  name: "InvalidCloudWatchDestinationException",
  code: "InvalidCloudWatchDestination",
  retryable: null,
  schema: Schemas_InvalidCloudWatchDestinationException,
};

const sesErrorInvalidFirehoseDestinationException = {
  name: "InvalidFirehoseDestinationException",
  code: "InvalidFirehoseDestination",
  retryable: null,
  schema: Schemas_InvalidFirehoseDestinationException,
};

const sesErrorInvalidSNSDestinationException = {
  name: "InvalidSNSDestinationException",
  code: "InvalidSNSDestination",
  retryable: null,
  schema: Schemas_InvalidSNSDestinationException,
};

const sesErrorInvalidTrackingOptionsException = {
  name: "InvalidTrackingOptionsException",
  code: "InvalidTrackingOptions",
  retryable: null,
  schema: Schemas_InvalidTrackingOptionsException,
};

const sesErrorTrackingOptionsAlreadyExistsException = {
  name: "TrackingOptionsAlreadyExistsException",
  code: "TrackingOptionsAlreadyExistsException",
  retryable: null,
  schema: Schemas_TrackingOptionsAlreadyExistsException,
};

const sesErrorCustomVerificationEmailInvalidContentException = {
  name: "CustomVerificationEmailInvalidContentException",
  code: "CustomVerificationEmailInvalidContent",
  retryable: null,
  schema: Schemas_CustomVerificationEmailInvalidContentException,
};

const sesErrorCustomVerificationEmailTemplateAlreadyExistsException = {
  name: "CustomVerificationEmailTemplateAlreadyExistsException",
  code: "CustomVerificationEmailTemplateAlreadyExists",
  retryable: null,
  schema: Schemas_CustomVerificationEmailTemplateAlreadyExistsException,
};

const sesErrorFromEmailAddressNotVerifiedException = {
  name: "FromEmailAddressNotVerifiedException",
  code: "FromEmailAddressNotVerified",
  retryable: null,
  schema: Schemas_FromEmailAddressNotVerifiedException,
};

const sesErrorInvalidLambdaFunctionException = {
  name: "InvalidLambdaFunctionException",
  code: "InvalidLambdaFunction",
  retryable: null,
  schema: Schemas_InvalidLambdaFunctionException,
};

const sesErrorInvalidS3ConfigurationException = {
  name: "InvalidS3ConfigurationException",
  code: "InvalidS3Configuration",
  retryable: null,
  schema: Schemas_InvalidS3ConfigurationException,
};

const sesErrorInvalidSnsTopicException = {
  name: "InvalidSnsTopicException",
  code: "InvalidSnsTopic",
  retryable: null,
  schema: Schemas_InvalidSnsTopicException,
};

const sesErrorRuleDoesNotExistException = {
  name: "RuleDoesNotExistException",
  code: "RuleDoesNotExist",
  retryable: null,
  schema: Schemas_RuleDoesNotExistException,
};

const sesErrorInvalidTemplateException = {
  name: "InvalidTemplateException",
  code: "InvalidTemplate",
  retryable: null,
  schema: Schemas_InvalidTemplateException,
};

const sesErrorEventDestinationDoesNotExistException = {
  name: "EventDestinationDoesNotExistException",
  code: "EventDestinationDoesNotExist",
  retryable: null,
  schema: Schemas_EventDestinationDoesNotExistException,
};

const sesErrorTrackingOptionsDoesNotExistException = {
  name: "TrackingOptionsDoesNotExistException",
  code: "TrackingOptionsDoesNotExistException",
  retryable: null,
  schema: Schemas_TrackingOptionsDoesNotExistException,
};

const sesErrorCannotDeleteException = {
  name: "CannotDeleteException",
  code: "CannotDelete",
  retryable: null,
  schema: Schemas_CannotDeleteException,
};

const sesErrorCustomVerificationEmailTemplateDoesNotExistException = {
  name: "CustomVerificationEmailTemplateDoesNotExistException",
  code: "CustomVerificationEmailTemplateDoesNotExist",
  retryable: null,
  schema: Schemas_CustomVerificationEmailTemplateDoesNotExistException,
};

const sesErrorTemplateDoesNotExistException = {
  name: "TemplateDoesNotExistException",
  code: "TemplateDoesNotExist",
  retryable: null,
  schema: Schemas_TemplateDoesNotExistException,
};

const sesErrorInvalidDeliveryOptionsException = {
  name: "InvalidDeliveryOptionsException",
  code: "InvalidDeliveryOptions",
  retryable: null,
  schema: Schemas_InvalidDeliveryOptionsException,
};

const sesErrorInvalidPolicyException = {
  name: "InvalidPolicyException",
  code: "InvalidPolicy",
  retryable: null,
  schema: Schemas_InvalidPolicyException,
};

const sesErrorMessageRejected = {
  name: "MessageRejected",
  code: "MessageRejected",
  retryable: null,
  schema: Schemas_MessageRejected,
};

const sesErrorAccountSendingPausedException = {
  name: "AccountSendingPausedException",
  code: "AccountSendingPausedException",
  retryable: null,
  schema: Schemas_AccountSendingPausedException,
};

const sesErrorConfigurationSetSendingPausedException = {
  name: "ConfigurationSetSendingPausedException",
  code: "ConfigurationSetSendingPausedException",
  retryable: null,
  schema: Schemas_ConfigurationSetSendingPausedException,
};

const sesErrorMailFromDomainNotVerifiedException = {
  name: "MailFromDomainNotVerifiedException",
  code: "MailFromDomainNotVerifiedException",
  retryable: null,
  schema: Schemas_MailFromDomainNotVerifiedException,
};

const sesErrorProductionAccessNotGrantedException = {
  name: "ProductionAccessNotGrantedException",
  code: "ProductionAccessNotGranted",
  retryable: null,
  schema: Schemas_ProductionAccessNotGrantedException,
};

const sesErrorInvalidRenderingParameterException = {
  name: "InvalidRenderingParameterException",
  code: "InvalidRenderingParameter",
  retryable: null,
  schema: Schemas_InvalidRenderingParameterException,
};

const sesErrorMissingRenderingAttributeException = {
  name: "MissingRenderingAttributeException",
  code: "MissingRenderingAttribute",
  retryable: null,
  schema: Schemas_MissingRenderingAttributeException,
};

const cloneReceiptRuleSetOperation = () =>
  queryOperation({
    name: "CloneReceiptRuleSet",
    input: Schemas_CloneReceiptRuleSetRequest,
    output: Schemas_CloneReceiptRuleSetResponse,
    errors: [
      sesErrorAlreadyExistsException,
      sesErrorLimitExceededException,
      sesErrorRuleSetDoesNotExistException,
    ],
  } as const);

const createConfigurationSetOperation = () =>
  queryOperation({
    name: "CreateConfigurationSet",
    input: Schemas_CreateConfigurationSetRequest,
    output: Schemas_CreateConfigurationSetResponse,
    errors: [
      sesErrorConfigurationSetAlreadyExistsException,
      sesErrorInvalidConfigurationSetException,
      sesErrorLimitExceededException,
    ],
  } as const);

const createConfigurationSetEventDestinationOperation = () =>
  queryOperation({
    name: "CreateConfigurationSetEventDestination",
    input: Schemas_CreateConfigurationSetEventDestinationRequest,
    output: Schemas_CreateConfigurationSetEventDestinationResponse,
    errors: [
      sesErrorConfigurationSetDoesNotExistException,
      sesErrorEventDestinationAlreadyExistsException,
      sesErrorInvalidCloudWatchDestinationException,
      sesErrorInvalidFirehoseDestinationException,
      sesErrorInvalidSNSDestinationException,
      sesErrorLimitExceededException,
    ],
  } as const);

const createConfigurationSetTrackingOptionsOperation = () =>
  queryOperation({
    name: "CreateConfigurationSetTrackingOptions",
    input: Schemas_CreateConfigurationSetTrackingOptionsRequest,
    output: Schemas_CreateConfigurationSetTrackingOptionsResponse,
    errors: [
      sesErrorConfigurationSetDoesNotExistException,
      sesErrorInvalidTrackingOptionsException,
      sesErrorTrackingOptionsAlreadyExistsException,
    ],
  } as const);

const createCustomVerificationEmailTemplateOperation = () =>
  queryOperation({
    name: "CreateCustomVerificationEmailTemplate",
    input: Schemas_CreateCustomVerificationEmailTemplateRequest,
    output: FxSchema_Void,
    errors: [
      sesErrorCustomVerificationEmailInvalidContentException,
      sesErrorCustomVerificationEmailTemplateAlreadyExistsException,
      sesErrorFromEmailAddressNotVerifiedException,
      sesErrorLimitExceededException,
    ],
  } as const);

const createReceiptFilterOperation = () =>
  queryOperation({
    name: "CreateReceiptFilter",
    input: Schemas_CreateReceiptFilterRequest,
    output: Schemas_CreateReceiptFilterResponse,
    errors: [sesErrorAlreadyExistsException, sesErrorLimitExceededException],
  } as const);

const createReceiptRuleOperation = () =>
  queryOperation({
    name: "CreateReceiptRule",
    input: Schemas_CreateReceiptRuleRequest,
    output: Schemas_CreateReceiptRuleResponse,
    errors: [
      sesErrorAlreadyExistsException,
      sesErrorInvalidLambdaFunctionException,
      sesErrorInvalidS3ConfigurationException,
      sesErrorInvalidSnsTopicException,
      sesErrorLimitExceededException,
      sesErrorRuleDoesNotExistException,
      sesErrorRuleSetDoesNotExistException,
    ],
  } as const);

const createReceiptRuleSetOperation = () =>
  queryOperation({
    name: "CreateReceiptRuleSet",
    input: Schemas_CreateReceiptRuleSetRequest,
    output: Schemas_CreateReceiptRuleSetResponse,
    errors: [sesErrorAlreadyExistsException, sesErrorLimitExceededException],
  } as const);

const createTemplateOperation = () =>
  queryOperation({
    name: "CreateTemplate",
    input: Schemas_CreateTemplateRequest,
    output: Schemas_CreateTemplateResponse,
    errors: [
      sesErrorAlreadyExistsException,
      sesErrorInvalidTemplateException,
      sesErrorLimitExceededException,
    ],
  } as const);

const deleteConfigurationSetOperation = () =>
  queryOperation({
    name: "DeleteConfigurationSet",
    input: Schemas_DeleteConfigurationSetRequest,
    output: Schemas_DeleteConfigurationSetResponse,
    errors: [sesErrorConfigurationSetDoesNotExistException],
  } as const);

const deleteConfigurationSetEventDestinationOperation = () =>
  queryOperation({
    name: "DeleteConfigurationSetEventDestination",
    input: Schemas_DeleteConfigurationSetEventDestinationRequest,
    output: Schemas_DeleteConfigurationSetEventDestinationResponse,
    errors: [
      sesErrorConfigurationSetDoesNotExistException,
      sesErrorEventDestinationDoesNotExistException,
    ],
  } as const);

const deleteConfigurationSetTrackingOptionsOperation = () =>
  queryOperation({
    name: "DeleteConfigurationSetTrackingOptions",
    input: Schemas_DeleteConfigurationSetTrackingOptionsRequest,
    output: Schemas_DeleteConfigurationSetTrackingOptionsResponse,
    errors: [
      sesErrorConfigurationSetDoesNotExistException,
      sesErrorTrackingOptionsDoesNotExistException,
    ],
  } as const);

const deleteCustomVerificationEmailTemplateOperation = () =>
  queryOperation({
    name: "DeleteCustomVerificationEmailTemplate",
    input: Schemas_DeleteCustomVerificationEmailTemplateRequest,
    output: FxSchema_Void,
    errors: [],
  } as const);

const deleteIdentityOperation = () =>
  queryOperation({
    name: "DeleteIdentity",
    input: Schemas_DeleteIdentityRequest,
    output: Schemas_DeleteIdentityResponse,
    errors: [],
  } as const);

const deleteIdentityPolicyOperation = () =>
  queryOperation({
    name: "DeleteIdentityPolicy",
    input: Schemas_DeleteIdentityPolicyRequest,
    output: Schemas_DeleteIdentityPolicyResponse,
    errors: [],
  } as const);

const deleteReceiptFilterOperation = () =>
  queryOperation({
    name: "DeleteReceiptFilter",
    input: Schemas_DeleteReceiptFilterRequest,
    output: Schemas_DeleteReceiptFilterResponse,
    errors: [],
  } as const);

const deleteReceiptRuleOperation = () =>
  queryOperation({
    name: "DeleteReceiptRule",
    input: Schemas_DeleteReceiptRuleRequest,
    output: Schemas_DeleteReceiptRuleResponse,
    errors: [sesErrorRuleSetDoesNotExistException],
  } as const);

const deleteReceiptRuleSetOperation = () =>
  queryOperation({
    name: "DeleteReceiptRuleSet",
    input: Schemas_DeleteReceiptRuleSetRequest,
    output: Schemas_DeleteReceiptRuleSetResponse,
    errors: [sesErrorCannotDeleteException],
  } as const);

const deleteTemplateOperation = () =>
  queryOperation({
    name: "DeleteTemplate",
    input: Schemas_DeleteTemplateRequest,
    output: Schemas_DeleteTemplateResponse,
    errors: [],
  } as const);

const deleteVerifiedEmailAddressOperation = () =>
  queryOperation({
    name: "DeleteVerifiedEmailAddress",
    input: Schemas_DeleteVerifiedEmailAddressRequest,
    output: FxSchema_Void,
    errors: [],
  } as const);

const describeActiveReceiptRuleSetOperation = () =>
  queryOperation({
    name: "DescribeActiveReceiptRuleSet",
    input: Schemas_DescribeActiveReceiptRuleSetRequest,
    output: Schemas_DescribeActiveReceiptRuleSetResponse,
    errors: [],
  } as const);

const describeConfigurationSetOperation = () =>
  queryOperation({
    name: "DescribeConfigurationSet",
    input: Schemas_DescribeConfigurationSetRequest,
    output: Schemas_DescribeConfigurationSetResponse,
    errors: [sesErrorConfigurationSetDoesNotExistException],
  } as const);

const describeReceiptRuleOperation = () =>
  queryOperation({
    name: "DescribeReceiptRule",
    input: Schemas_DescribeReceiptRuleRequest,
    output: Schemas_DescribeReceiptRuleResponse,
    errors: [
      sesErrorRuleDoesNotExistException,
      sesErrorRuleSetDoesNotExistException,
    ],
  } as const);

const describeReceiptRuleSetOperation = () =>
  queryOperation({
    name: "DescribeReceiptRuleSet",
    input: Schemas_DescribeReceiptRuleSetRequest,
    output: Schemas_DescribeReceiptRuleSetResponse,
    errors: [sesErrorRuleSetDoesNotExistException],
  } as const);

const getAccountSendingEnabledOperation = () =>
  queryOperation({
    name: "GetAccountSendingEnabled",
    input: Schemas_Unit,
    output: Schemas_GetAccountSendingEnabledResponse,
    errors: [],
  } as const);

const getCustomVerificationEmailTemplateOperation = () =>
  queryOperation({
    name: "GetCustomVerificationEmailTemplate",
    input: Schemas_GetCustomVerificationEmailTemplateRequest,
    output: Schemas_GetCustomVerificationEmailTemplateResponse,
    errors: [sesErrorCustomVerificationEmailTemplateDoesNotExistException],
  } as const);

const getIdentityDkimAttributesOperation = () =>
  queryOperation({
    name: "GetIdentityDkimAttributes",
    input: Schemas_GetIdentityDkimAttributesRequest,
    output: Schemas_GetIdentityDkimAttributesResponse,
    errors: [],
  } as const);

const getIdentityMailFromDomainAttributesOperation = () =>
  queryOperation({
    name: "GetIdentityMailFromDomainAttributes",
    input: Schemas_GetIdentityMailFromDomainAttributesRequest,
    output: Schemas_GetIdentityMailFromDomainAttributesResponse,
    errors: [],
  } as const);

const getIdentityNotificationAttributesOperation = () =>
  queryOperation({
    name: "GetIdentityNotificationAttributes",
    input: Schemas_GetIdentityNotificationAttributesRequest,
    output: Schemas_GetIdentityNotificationAttributesResponse,
    errors: [],
  } as const);

const getIdentityPoliciesOperation = () =>
  queryOperation({
    name: "GetIdentityPolicies",
    input: Schemas_GetIdentityPoliciesRequest,
    output: Schemas_GetIdentityPoliciesResponse,
    errors: [],
  } as const);

const getIdentityVerificationAttributesOperation = () =>
  queryOperation({
    name: "GetIdentityVerificationAttributes",
    input: Schemas_GetIdentityVerificationAttributesRequest,
    output: Schemas_GetIdentityVerificationAttributesResponse,
    errors: [],
  } as const);

const getSendQuotaOperation = () =>
  queryOperation({
    name: "GetSendQuota",
    input: Schemas_Unit,
    output: Schemas_GetSendQuotaResponse,
    errors: [],
  } as const);

const getSendStatisticsOperation = () =>
  queryOperation({
    name: "GetSendStatistics",
    input: Schemas_Unit,
    output: Schemas_GetSendStatisticsResponse,
    errors: [],
  } as const);

const getTemplateOperation = () =>
  queryOperation({
    name: "GetTemplate",
    input: Schemas_GetTemplateRequest,
    output: Schemas_GetTemplateResponse,
    errors: [sesErrorTemplateDoesNotExistException],
  } as const);

const listConfigurationSetsOperation = () =>
  queryOperation({
    name: "ListConfigurationSets",
    input: Schemas_ListConfigurationSetsRequest,
    output: Schemas_ListConfigurationSetsResponse,
    errors: [],
  } as const);

const listCustomVerificationEmailTemplatesOperation = () =>
  queryOperation({
    name: "ListCustomVerificationEmailTemplates",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas_ListCustomVerificationEmailTemplatesRequest,
    output: Schemas_ListCustomVerificationEmailTemplatesResponse,
    errors: [],
  } as const);

const listIdentitiesOperation = () =>
  queryOperation({
    name: "ListIdentities",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    input: Schemas_ListIdentitiesRequest,
    output: Schemas_ListIdentitiesResponse,
    errors: [],
  } as const);

const listIdentityPoliciesOperation = () =>
  queryOperation({
    name: "ListIdentityPolicies",
    input: Schemas_ListIdentityPoliciesRequest,
    output: Schemas_ListIdentityPoliciesResponse,
    errors: [],
  } as const);

const listReceiptFiltersOperation = () =>
  queryOperation({
    name: "ListReceiptFilters",
    input: Schemas_ListReceiptFiltersRequest,
    output: Schemas_ListReceiptFiltersResponse,
    errors: [],
  } as const);

const listReceiptRuleSetsOperation = () =>
  queryOperation({
    name: "ListReceiptRuleSets",
    input: Schemas_ListReceiptRuleSetsRequest,
    output: Schemas_ListReceiptRuleSetsResponse,
    errors: [],
  } as const);

const listTemplatesOperation = () =>
  queryOperation({
    name: "ListTemplates",
    input: Schemas_ListTemplatesRequest,
    output: Schemas_ListTemplatesResponse,
    errors: [],
  } as const);

const listVerifiedEmailAddressesOperation = () =>
  queryOperation({
    name: "ListVerifiedEmailAddresses",
    input: Schemas_Unit,
    output: Schemas_ListVerifiedEmailAddressesResponse,
    errors: [],
  } as const);

const putConfigurationSetDeliveryOptionsOperation = () =>
  queryOperation({
    name: "PutConfigurationSetDeliveryOptions",
    input: Schemas_PutConfigurationSetDeliveryOptionsRequest,
    output: Schemas_PutConfigurationSetDeliveryOptionsResponse,
    errors: [
      sesErrorConfigurationSetDoesNotExistException,
      sesErrorInvalidDeliveryOptionsException,
    ],
  } as const);

const putIdentityPolicyOperation = () =>
  queryOperation({
    name: "PutIdentityPolicy",
    input: Schemas_PutIdentityPolicyRequest,
    output: Schemas_PutIdentityPolicyResponse,
    errors: [sesErrorInvalidPolicyException],
  } as const);

const reorderReceiptRuleSetOperation = () =>
  queryOperation({
    name: "ReorderReceiptRuleSet",
    input: Schemas_ReorderReceiptRuleSetRequest,
    output: Schemas_ReorderReceiptRuleSetResponse,
    errors: [
      sesErrorRuleDoesNotExistException,
      sesErrorRuleSetDoesNotExistException,
    ],
  } as const);

const sendBounceOperation = () =>
  queryOperation({
    name: "SendBounce",
    input: Schemas_SendBounceRequest,
    output: Schemas_SendBounceResponse,
    errors: [sesErrorMessageRejected],
  } as const);

const sendBulkTemplatedEmailOperation = () =>
  queryOperation({
    name: "SendBulkTemplatedEmail",
    input: Schemas_SendBulkTemplatedEmailRequest,
    output: Schemas_SendBulkTemplatedEmailResponse,
    errors: [
      sesErrorAccountSendingPausedException,
      sesErrorConfigurationSetDoesNotExistException,
      sesErrorConfigurationSetSendingPausedException,
      sesErrorMailFromDomainNotVerifiedException,
      sesErrorMessageRejected,
      sesErrorTemplateDoesNotExistException,
    ],
  } as const);

const sendCustomVerificationEmailOperation = () =>
  queryOperation({
    name: "SendCustomVerificationEmail",
    input: Schemas_SendCustomVerificationEmailRequest,
    output: Schemas_SendCustomVerificationEmailResponse,
    errors: [
      sesErrorConfigurationSetDoesNotExistException,
      sesErrorCustomVerificationEmailTemplateDoesNotExistException,
      sesErrorFromEmailAddressNotVerifiedException,
      sesErrorMessageRejected,
      sesErrorProductionAccessNotGrantedException,
    ],
  } as const);

const sendEmailOperation = () =>
  queryOperation({
    name: "SendEmail",
    input: Schemas_SendEmailRequest,
    output: Schemas_SendEmailResponse,
    errors: [
      sesErrorAccountSendingPausedException,
      sesErrorConfigurationSetDoesNotExistException,
      sesErrorConfigurationSetSendingPausedException,
      sesErrorMailFromDomainNotVerifiedException,
      sesErrorMessageRejected,
    ],
  } as const);

const sendRawEmailOperation = () =>
  queryOperation({
    name: "SendRawEmail",
    input: Schemas_SendRawEmailRequest,
    output: Schemas_SendRawEmailResponse,
    errors: [
      sesErrorAccountSendingPausedException,
      sesErrorConfigurationSetDoesNotExistException,
      sesErrorConfigurationSetSendingPausedException,
      sesErrorMailFromDomainNotVerifiedException,
      sesErrorMessageRejected,
    ],
  } as const);

const sendTemplatedEmailOperation = () =>
  queryOperation({
    name: "SendTemplatedEmail",
    input: Schemas_SendTemplatedEmailRequest,
    output: Schemas_SendTemplatedEmailResponse,
    errors: [
      sesErrorAccountSendingPausedException,
      sesErrorConfigurationSetDoesNotExistException,
      sesErrorConfigurationSetSendingPausedException,
      sesErrorMailFromDomainNotVerifiedException,
      sesErrorMessageRejected,
      sesErrorTemplateDoesNotExistException,
    ],
  } as const);

const setActiveReceiptRuleSetOperation = () =>
  queryOperation({
    name: "SetActiveReceiptRuleSet",
    input: Schemas_SetActiveReceiptRuleSetRequest,
    output: Schemas_SetActiveReceiptRuleSetResponse,
    errors: [sesErrorRuleSetDoesNotExistException],
  } as const);

const setIdentityDkimEnabledOperation = () =>
  queryOperation({
    name: "SetIdentityDkimEnabled",
    input: Schemas_SetIdentityDkimEnabledRequest,
    output: Schemas_SetIdentityDkimEnabledResponse,
    errors: [],
  } as const);

const setIdentityFeedbackForwardingEnabledOperation = () =>
  queryOperation({
    name: "SetIdentityFeedbackForwardingEnabled",
    input: Schemas_SetIdentityFeedbackForwardingEnabledRequest,
    output: Schemas_SetIdentityFeedbackForwardingEnabledResponse,
    errors: [],
  } as const);

const setIdentityHeadersInNotificationsEnabledOperation = () =>
  queryOperation({
    name: "SetIdentityHeadersInNotificationsEnabled",
    input: Schemas_SetIdentityHeadersInNotificationsEnabledRequest,
    output: Schemas_SetIdentityHeadersInNotificationsEnabledResponse,
    errors: [],
  } as const);

const setIdentityMailFromDomainOperation = () =>
  queryOperation({
    name: "SetIdentityMailFromDomain",
    input: Schemas_SetIdentityMailFromDomainRequest,
    output: Schemas_SetIdentityMailFromDomainResponse,
    errors: [],
  } as const);

const setIdentityNotificationTopicOperation = () =>
  queryOperation({
    name: "SetIdentityNotificationTopic",
    input: Schemas_SetIdentityNotificationTopicRequest,
    output: Schemas_SetIdentityNotificationTopicResponse,
    errors: [],
  } as const);

const setReceiptRulePositionOperation = () =>
  queryOperation({
    name: "SetReceiptRulePosition",
    input: Schemas_SetReceiptRulePositionRequest,
    output: Schemas_SetReceiptRulePositionResponse,
    errors: [
      sesErrorRuleDoesNotExistException,
      sesErrorRuleSetDoesNotExistException,
    ],
  } as const);

const testRenderTemplateOperation = () =>
  queryOperation({
    name: "TestRenderTemplate",
    input: Schemas_TestRenderTemplateRequest,
    output: Schemas_TestRenderTemplateResponse,
    errors: [
      sesErrorInvalidRenderingParameterException,
      sesErrorMissingRenderingAttributeException,
      sesErrorTemplateDoesNotExistException,
    ],
  } as const);

const updateAccountSendingEnabledOperation = () =>
  queryOperation({
    name: "UpdateAccountSendingEnabled",
    input: Schemas_UpdateAccountSendingEnabledRequest,
    output: FxSchema_Void,
    errors: [],
  } as const);

const updateConfigurationSetEventDestinationOperation = () =>
  queryOperation({
    name: "UpdateConfigurationSetEventDestination",
    input: Schemas_UpdateConfigurationSetEventDestinationRequest,
    output: Schemas_UpdateConfigurationSetEventDestinationResponse,
    errors: [
      sesErrorConfigurationSetDoesNotExistException,
      sesErrorEventDestinationDoesNotExistException,
      sesErrorInvalidCloudWatchDestinationException,
      sesErrorInvalidFirehoseDestinationException,
      sesErrorInvalidSNSDestinationException,
    ],
  } as const);

const updateConfigurationSetReputationMetricsEnabledOperation = () =>
  queryOperation({
    name: "UpdateConfigurationSetReputationMetricsEnabled",
    input: Schemas_UpdateConfigurationSetReputationMetricsEnabledRequest,
    output: FxSchema_Void,
    errors: [sesErrorConfigurationSetDoesNotExistException],
  } as const);

const updateConfigurationSetSendingEnabledOperation = () =>
  queryOperation({
    name: "UpdateConfigurationSetSendingEnabled",
    input: Schemas_UpdateConfigurationSetSendingEnabledRequest,
    output: FxSchema_Void,
    errors: [sesErrorConfigurationSetDoesNotExistException],
  } as const);

const updateConfigurationSetTrackingOptionsOperation = () =>
  queryOperation({
    name: "UpdateConfigurationSetTrackingOptions",
    input: Schemas_UpdateConfigurationSetTrackingOptionsRequest,
    output: Schemas_UpdateConfigurationSetTrackingOptionsResponse,
    errors: [
      sesErrorConfigurationSetDoesNotExistException,
      sesErrorInvalidTrackingOptionsException,
      sesErrorTrackingOptionsDoesNotExistException,
    ],
  } as const);

const updateCustomVerificationEmailTemplateOperation = () =>
  queryOperation({
    name: "UpdateCustomVerificationEmailTemplate",
    input: Schemas_UpdateCustomVerificationEmailTemplateRequest,
    output: FxSchema_Void,
    errors: [
      sesErrorCustomVerificationEmailInvalidContentException,
      sesErrorCustomVerificationEmailTemplateDoesNotExistException,
      sesErrorFromEmailAddressNotVerifiedException,
    ],
  } as const);

const updateReceiptRuleOperation = () =>
  queryOperation({
    name: "UpdateReceiptRule",
    input: Schemas_UpdateReceiptRuleRequest,
    output: Schemas_UpdateReceiptRuleResponse,
    errors: [
      sesErrorInvalidLambdaFunctionException,
      sesErrorInvalidS3ConfigurationException,
      sesErrorInvalidSnsTopicException,
      sesErrorLimitExceededException,
      sesErrorRuleDoesNotExistException,
      sesErrorRuleSetDoesNotExistException,
    ],
  } as const);

const updateTemplateOperation = () =>
  queryOperation({
    name: "UpdateTemplate",
    input: Schemas_UpdateTemplateRequest,
    output: Schemas_UpdateTemplateResponse,
    errors: [
      sesErrorInvalidTemplateException,
      sesErrorTemplateDoesNotExistException,
    ],
  } as const);

const verifyDomainDkimOperation = () =>
  queryOperation({
    name: "VerifyDomainDkim",
    input: Schemas_VerifyDomainDkimRequest,
    output: Schemas_VerifyDomainDkimResponse,
    errors: [],
  } as const);

const verifyDomainIdentityOperation = () =>
  queryOperation({
    name: "VerifyDomainIdentity",
    input: Schemas_VerifyDomainIdentityRequest,
    output: Schemas_VerifyDomainIdentityResponse,
    errors: [],
  } as const);

const verifyEmailAddressOperation = () =>
  queryOperation({
    name: "VerifyEmailAddress",
    input: Schemas_VerifyEmailAddressRequest,
    output: FxSchema_Void,
    errors: [],
  } as const);

const verifyEmailIdentityOperation = () =>
  queryOperation({
    name: "VerifyEmailIdentity",
    input: Schemas_VerifyEmailIdentityRequest,
    output: Schemas_VerifyEmailIdentityResponse,
    errors: [],
  } as const);

const queryOperation = /* @__PURE__ */ awsQueryOperation(sesService.version);

/** Creates a receipt rule set by cloning an existing one. All receipt rules and configurations are copied to the new receipt rule set and are completely independent of the source rule set. */
export const makeCloneReceiptRuleSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(cloneReceiptRuleSetOperation()),
  );

/** Creates a configuration set. */
export const makeCreateConfigurationSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(createConfigurationSetOperation()),
  );

/** Creates a configuration set event destination. */
export const makeCreateConfigurationSetEventDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(
      createConfigurationSetEventDestinationOperation(),
    ),
  );

/** Creates an association between a configuration set and a custom domain for open and click event tracking. */
export const makeCreateConfigurationSetTrackingOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(
      createConfigurationSetTrackingOptionsOperation(),
    ),
  );

/** Creates a new custom verification email template. Success means AWS accepted the request. */
export const makeCreateCustomVerificationEmailTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(
      createCustomVerificationEmailTemplateOperation(),
    ),
  );

/** Creates a new IP address filter. */
export const makeCreateReceiptFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(createReceiptFilterOperation()),
  );

/** Creates a receipt rule. */
export const makeCreateReceiptRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(createReceiptRuleOperation()),
  );

/** Creates an empty receipt rule set. */
export const makeCreateReceiptRuleSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(createReceiptRuleSetOperation()),
  );

/** Creates an email template. Email templates enable you to send personalized email to one or more destinations in a single operation. For more information, see the Amazon SES Developer Guide. */
export const makeCreateTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(createTemplateOperation()),
  );

/** Deletes a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the Amazon SES Developer Guide. */
export const makeDeleteConfigurationSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(deleteConfigurationSetOperation()),
  );

/** Deletes a configuration set event destination. Configuration set event destinations are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the Amazon SES Developer Guide. */
export const makeDeleteConfigurationSetEventDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(
      deleteConfigurationSetEventDestinationOperation(),
    ),
  );

/** Deletes an association between a configuration set and a custom domain for open and click event tracking. */
export const makeDeleteConfigurationSetTrackingOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(
      deleteConfigurationSetTrackingOptionsOperation(),
    ),
  );

/** Deletes an existing custom verification email template. Success means AWS accepted the request. */
export const makeDeleteCustomVerificationEmailTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(
      deleteCustomVerificationEmailTemplateOperation(),
    ),
  );

/** Deletes the specified identity (an email address or a domain) from the list of verified identities. */
export const makeDeleteIdentity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(deleteIdentityOperation()),
  );

/** Deletes the specified sending authorization policy for the given identity (an email address or a domain). This operation returns successfully even if a policy with the specified name does not exist. */
export const makeDeleteIdentityPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(deleteIdentityPolicyOperation()),
  );

/** Deletes the specified IP address filter. */
export const makeDeleteReceiptFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(deleteReceiptFilterOperation()),
  );

/** Deletes the specified receipt rule. */
export const makeDeleteReceiptRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(deleteReceiptRuleOperation()),
  );

/** Deletes the specified receipt rule set and all of the receipt rules it contains. */
export const makeDeleteReceiptRuleSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(deleteReceiptRuleSetOperation()),
  );

/** Deletes an email template. */
export const makeDeleteTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(deleteTemplateOperation()),
  );

/** Deprecated. Use the DeleteIdentity operation to delete email addresses and domains. Success means AWS accepted the request. */
export const makeDeleteVerifiedEmailAddress = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(deleteVerifiedEmailAddressOperation()),
  );

/** Returns the metadata and receipt rules for the receipt rule set that is currently active. */
export const makeDescribeActiveReceiptRuleSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(describeActiveReceiptRuleSetOperation()),
  );

/** Returns the details of the specified configuration set. For information about using configuration sets, see the Amazon SES Developer Guide. */
export const makeDescribeConfigurationSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(describeConfigurationSetOperation()),
  );

/** Returns the details of the specified receipt rule. */
export const makeDescribeReceiptRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(describeReceiptRuleOperation()),
  );

/** Returns the details of the specified receipt rule set. */
export const makeDescribeReceiptRuleSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(describeReceiptRuleSetOperation()),
  );

/** Returns the email sending status of the Amazon SES account for the current Region. */
export const makeGetAccountSendingEnabled = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(getAccountSendingEnabledOperation()),
  );

/** Returns the custom email verification template for the template name you specify. */
export const makeGetCustomVerificationEmailTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(
      getCustomVerificationEmailTemplateOperation(),
    ),
  );

/** Returns the current status of Easy DKIM signing for an entity. For domain name identities, this operation also returns the DKIM tokens that are required for Easy DKIM signing, and whether Amazon SES has successfully verified that these tokens have been published. */
export const makeGetIdentityDkimAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(getIdentityDkimAttributesOperation()),
  );

/** Returns the custom MAIL FROM attributes for a list of identities (email addresses : domains). */
export const makeGetIdentityMailFromDomainAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(
      getIdentityMailFromDomainAttributesOperation(),
    ),
  );

/** Given a list of verified identities (email addresses and/or domains), returns a structure describing identity notification attributes. */
export const makeGetIdentityNotificationAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(getIdentityNotificationAttributesOperation()),
  );

/** Returns the requested sending authorization policies for the given identity (an email address or a domain). The policies are returned as a map of policy names to policy contents. You can retrieve a maximum of 20 policies at a time. */
export const makeGetIdentityPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(getIdentityPoliciesOperation()),
  );

/** Given a list of identities (email addresses and/or domains), returns the verification status and (for domain identities) the verification token for each identity. */
export const makeGetIdentityVerificationAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(getIdentityVerificationAttributesOperation()),
  );

/** Provides the sending limits for the Amazon SES account. */
export const makeGetSendQuota = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(getSendQuotaOperation()),
  );

/** Provides sending statistics for the current Amazon Web Services Region. The result is a list of data points, representing the last two weeks of sending activity. Each data point in the list contains statistics for a 15-minute period of time. */
export const makeGetSendStatistics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(getSendStatisticsOperation()),
  );

/** Displays the template object (which includes the Subject line, HTML part and text part) for the template you specify. */
export const makeGetTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(getTemplateOperation()),
  );

/** Provides a list of the configuration sets associated with your Amazon SES account in the current Amazon Web Services Region. For information about using configuration sets, see Monitoring Your Amazon SES Sending Activity in the Amazon SES Developer Guide. */
export const makeListConfigurationSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(listConfigurationSetsOperation()),
  );

/** Lists the existing custom verification email templates for your account in the current Amazon Web Services Region. This call returns one page. Use listCustomVerificationEmailTemplatesPages to read subsequent pages. */
export const makeListCustomVerificationEmailTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(
      listCustomVerificationEmailTemplatesOperation(),
    ),
  );

/** Returns a list containing all of the identities (email addresses and domains) for your Amazon Web Services account in the current Amazon Web Services Region, regardless of verification status. This call returns one page. Use listIdentitiesPages to read subsequent pages. */
export const makeListIdentities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(listIdentitiesOperation()),
  );

/** Returns a list of sending authorization policies that are attached to the given identity (an email address or a domain). This operation returns only a list. To get the actual policy content, use GetIdentityPolicies. */
export const makeListIdentityPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(listIdentityPoliciesOperation()),
  );

/** Lists the IP address filters associated with your Amazon Web Services account in the current Amazon Web Services Region. */
export const makeListReceiptFilters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(listReceiptFiltersOperation()),
  );

/** Lists the receipt rule sets that exist under your Amazon Web Services account in the current Amazon Web Services Region. If there are additional receipt rule sets to be retrieved, you receive a NextToken that you can provide to the next call to ListReceiptRuleSets to retrieve the additional entries. */
export const makeListReceiptRuleSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(listReceiptRuleSetsOperation()),
  );

/** Lists the email templates present in your Amazon SES account in the current Amazon Web Services Region. */
export const makeListTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(listTemplatesOperation()),
  );

/** Deprecated. Use the ListIdentities operation to list the email addresses and domains associated with your account. */
export const makeListVerifiedEmailAddresses = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(listVerifiedEmailAddressesOperation()),
  );

/** Adds or updates the delivery options for a configuration set. */
export const makePutConfigurationSetDeliveryOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(
      putConfigurationSetDeliveryOptionsOperation(),
    ),
  );

/** Adds or updates a sending authorization policy for the specified identity (an email address or a domain). */
export const makePutIdentityPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(putIdentityPolicyOperation()),
  );

/** Reorders the receipt rules within a receipt rule set. */
export const makeReorderReceiptRuleSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(reorderReceiptRuleSetOperation()),
  );

/** Generates and sends a bounce message to the sender of an email you received through Amazon SES. You can only use this operation on an email up to 24 hours after you receive it. */
export const makeSendBounce = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(sendBounceOperation()),
  );

/** Composes an email message to multiple destinations. The message body is created using an email template. */
export const makeSendBulkTemplatedEmail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(sendBulkTemplatedEmailOperation()),
  );

/** Adds an email address to the list of identities for your Amazon SES account in the current Amazon Web Services Region and attempts to verify it. As a result of executing this operation, a customized verification email is sent to the specified address. */
export const makeSendCustomVerificationEmail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(sendCustomVerificationEmailOperation()),
  );

/** Composes an email message and immediately queues it for sending. To send email using this operation, your message must meet the following requirements: */
export const makeSendEmail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(sendEmailOperation()),
  );

/** Composes an email message and immediately queues it for sending. */
export const makeSendRawEmail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(sendRawEmailOperation()),
  );

/** Composes an email message using an email template and immediately queues it for sending. */
export const makeSendTemplatedEmail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(sendTemplatedEmailOperation()),
  );

/** Sets the specified receipt rule set as the active receipt rule set. */
export const makeSetActiveReceiptRuleSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(setActiveReceiptRuleSetOperation()),
  );

/** Enables or disables Easy DKIM signing of email sent from an identity. If Easy DKIM signing is enabled for a domain, then Amazon SES uses DKIM to sign all email that it sends from addresses on that domain. If Easy DKIM signing is enabled for an email address, then Amazon SES uses DKIM to sign all email it sends from that address. */
export const makeSetIdentityDkimEnabled = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(setIdentityDkimEnabledOperation()),
  );

/** Given an identity (an email address or a domain), enables or disables whether Amazon SES forwards bounce and complaint notifications as email. Feedback forwarding can only be disabled when Amazon Simple Notification Service (Amazon SNS) topics are specified for both bounces and complaints. */
export const makeSetIdentityFeedbackForwardingEnabled = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(
      setIdentityFeedbackForwardingEnabledOperation(),
    ),
  );

/** Given an identity (an email address or a domain), sets whether Amazon SES includes the original email headers in the Amazon Simple Notification Service (Amazon SNS) notifications of a specified type. */
export const makeSetIdentityHeadersInNotificationsEnabled = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(
      setIdentityHeadersInNotificationsEnabledOperation(),
    ),
  );

/** Enables or disables the custom MAIL FROM domain setup for a verified identity (an email address or a domain). */
export const makeSetIdentityMailFromDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(setIdentityMailFromDomainOperation()),
  );

/** Sets an Amazon Simple Notification Service (Amazon SNS) topic to use when delivering notifications. When you use this operation, you specify a verified identity, such as an email address or domain. When you send an email that uses the chosen identity in the Source field, Amazon SES sends notifications to the topic you specified. You can send bounce, complaint, or delivery notifications (or any combination of the three) to the Amazon SNS topic that you specify. */
export const makeSetIdentityNotificationTopic = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(setIdentityNotificationTopicOperation()),
  );

/** Sets the position of the specified receipt rule in the receipt rule set. */
export const makeSetReceiptRulePosition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(setReceiptRulePositionOperation()),
  );

/** Creates a preview of the MIME content of an email when provided with a template and a set of replacement data. */
export const makeTestRenderTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(testRenderTemplateOperation()),
  );

/** Enables or disables email sending across your entire Amazon SES account in the current Amazon Web Services Region. You can use this operation in conjunction with Amazon CloudWatch alarms to temporarily pause email sending across your Amazon SES account in a given Amazon Web Services Region when reputation metrics (such as your bounce or complaint rates) reach certain thresholds. Success means AWS accepted the request. */
export const makeUpdateAccountSendingEnabled = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(updateAccountSendingEnabledOperation()),
  );

/** Updates the event destination of a configuration set. Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see Monitoring Your Amazon SES Sending Activity in the Amazon SES Developer Guide. */
export const makeUpdateConfigurationSetEventDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(
      updateConfigurationSetEventDestinationOperation(),
    ),
  );

/** Enables or disables the publishing of reputation metrics for emails sent using a specific configuration set in a given Amazon Web Services Region. Reputation metrics include bounce and complaint rates. These metrics are published to Amazon CloudWatch. By using CloudWatch, you can create alarms when bounce or complaint rates exceed certain thresholds. Success means AWS accepted the request. */
export const makeUpdateConfigurationSetReputationMetricsEnabled = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(
      updateConfigurationSetReputationMetricsEnabledOperation(),
    ),
  );

/** Enables or disables email sending for messages sent using a specific configuration set in a given Amazon Web Services Region. You can use this operation in conjunction with Amazon CloudWatch alarms to temporarily pause email sending for a configuration set when the reputation metrics for that configuration set (such as your bounce on complaint rate) exceed certain thresholds. Success means AWS accepted the request. */
export const makeUpdateConfigurationSetSendingEnabled = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(
      updateConfigurationSetSendingEnabledOperation(),
    ),
  );

/** Modifies an association between a configuration set and a custom domain for open and click event tracking. */
export const makeUpdateConfigurationSetTrackingOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(
      updateConfigurationSetTrackingOptionsOperation(),
    ),
  );

/** Updates an existing custom verification email template. Success means AWS accepted the request. */
export const makeUpdateCustomVerificationEmailTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(
      updateCustomVerificationEmailTemplateOperation(),
    ),
  );

/** Updates a receipt rule. */
export const makeUpdateReceiptRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(updateReceiptRuleOperation()),
  );

/** Updates an email template. Email templates enable you to send personalized email to one or more destinations in a single operation. For more information, see the Amazon SES Developer Guide. */
export const makeUpdateTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(updateTemplateOperation()),
  );

/** Returns a set of DKIM tokens for a domain identity. */
export const makeVerifyDomainDkim = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(verifyDomainDkimOperation()),
  );

/** Adds a domain to the list of identities for your Amazon SES account in the current Amazon Web Services Region and attempts to verify it. For more information about verifying domains, see Verifying Email Addresses and Domains in the Amazon SES Developer Guide. */
export const makeVerifyDomainIdentity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(verifyDomainIdentityOperation()),
  );

/** Deprecated. Use the VerifyEmailIdentity operation to verify a new email address. Success means AWS accepted the request. */
export const makeVerifyEmailAddress = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(verifyEmailAddressOperation()),
  );

/** Adds an email address to the list of identities for your Amazon SES account in the current Amazon Web Services Region and attempts to verify it. As a result of executing this operation, a verification email is sent to the specified address. */
export const makeVerifyEmailIdentity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(sesService)(verifyEmailIdentityOperation()),
  );

/** The makeSESClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSESClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(sesService);
  const bindOperationPages = aws.bindOperationPages(sesService);
  const listCustomVerificationEmailTemplatesOperationDefinition =
    listCustomVerificationEmailTemplatesOperation();
  const listIdentitiesOperationDefinition = listIdentitiesOperation();
  return {
    /** Creates a receipt rule set by cloning an existing one. All receipt rules and configurations are copied to the new receipt rule set and are completely independent of the source rule set. */
    cloneReceiptRuleSet: bindOperation(cloneReceiptRuleSetOperation()),
    /** Creates a configuration set. */
    createConfigurationSet: bindOperation(createConfigurationSetOperation()),
    /** Creates a configuration set event destination. */
    createConfigurationSetEventDestination: bindOperation(
      createConfigurationSetEventDestinationOperation(),
    ),
    /** Creates an association between a configuration set and a custom domain for open and click event tracking. */
    createConfigurationSetTrackingOptions: bindOperation(
      createConfigurationSetTrackingOptionsOperation(),
    ),
    /** Creates a new custom verification email template. Success means AWS accepted the request. */
    createCustomVerificationEmailTemplate: bindOperation(
      createCustomVerificationEmailTemplateOperation(),
    ),
    /** Creates a new IP address filter. */
    createReceiptFilter: bindOperation(createReceiptFilterOperation()),
    /** Creates a receipt rule. */
    createReceiptRule: bindOperation(createReceiptRuleOperation()),
    /** Creates an empty receipt rule set. */
    createReceiptRuleSet: bindOperation(createReceiptRuleSetOperation()),
    /** Creates an email template. Email templates enable you to send personalized email to one or more destinations in a single operation. For more information, see the Amazon SES Developer Guide. */
    createTemplate: bindOperation(createTemplateOperation()),
    /** Deletes a configuration set. Configuration sets enable you to publish email sending events. For information about using configuration sets, see the Amazon SES Developer Guide. */
    deleteConfigurationSet: bindOperation(deleteConfigurationSetOperation()),
    /** Deletes a configuration set event destination. Configuration set event destinations are associated with configuration sets, which enable you to publish email sending events. For information about using configuration sets, see the Amazon SES Developer Guide. */
    deleteConfigurationSetEventDestination: bindOperation(
      deleteConfigurationSetEventDestinationOperation(),
    ),
    /** Deletes an association between a configuration set and a custom domain for open and click event tracking. */
    deleteConfigurationSetTrackingOptions: bindOperation(
      deleteConfigurationSetTrackingOptionsOperation(),
    ),
    /** Deletes an existing custom verification email template. Success means AWS accepted the request. */
    deleteCustomVerificationEmailTemplate: bindOperation(
      deleteCustomVerificationEmailTemplateOperation(),
    ),
    /** Deletes the specified identity (an email address or a domain) from the list of verified identities. */
    deleteIdentity: bindOperation(deleteIdentityOperation()),
    /** Deletes the specified sending authorization policy for the given identity (an email address or a domain). This operation returns successfully even if a policy with the specified name does not exist. */
    deleteIdentityPolicy: bindOperation(deleteIdentityPolicyOperation()),
    /** Deletes the specified IP address filter. */
    deleteReceiptFilter: bindOperation(deleteReceiptFilterOperation()),
    /** Deletes the specified receipt rule. */
    deleteReceiptRule: bindOperation(deleteReceiptRuleOperation()),
    /** Deletes the specified receipt rule set and all of the receipt rules it contains. */
    deleteReceiptRuleSet: bindOperation(deleteReceiptRuleSetOperation()),
    /** Deletes an email template. */
    deleteTemplate: bindOperation(deleteTemplateOperation()),
    /** Deprecated. Use the DeleteIdentity operation to delete email addresses and domains. Success means AWS accepted the request. */
    deleteVerifiedEmailAddress: bindOperation(
      deleteVerifiedEmailAddressOperation(),
    ),
    /** Returns the metadata and receipt rules for the receipt rule set that is currently active. */
    describeActiveReceiptRuleSet: bindOperation(
      describeActiveReceiptRuleSetOperation(),
    ),
    /** Returns the details of the specified configuration set. For information about using configuration sets, see the Amazon SES Developer Guide. */
    describeConfigurationSet: bindOperation(
      describeConfigurationSetOperation(),
    ),
    /** Returns the details of the specified receipt rule. */
    describeReceiptRule: bindOperation(describeReceiptRuleOperation()),
    /** Returns the details of the specified receipt rule set. */
    describeReceiptRuleSet: bindOperation(describeReceiptRuleSetOperation()),
    /** Returns the email sending status of the Amazon SES account for the current Region. */
    getAccountSendingEnabled: bindOperation(
      getAccountSendingEnabledOperation(),
    ),
    /** Returns the custom email verification template for the template name you specify. */
    getCustomVerificationEmailTemplate: bindOperation(
      getCustomVerificationEmailTemplateOperation(),
    ),
    /** Returns the current status of Easy DKIM signing for an entity. For domain name identities, this operation also returns the DKIM tokens that are required for Easy DKIM signing, and whether Amazon SES has successfully verified that these tokens have been published. */
    getIdentityDkimAttributes: bindOperation(
      getIdentityDkimAttributesOperation(),
    ),
    /** Returns the custom MAIL FROM attributes for a list of identities (email addresses : domains). */
    getIdentityMailFromDomainAttributes: bindOperation(
      getIdentityMailFromDomainAttributesOperation(),
    ),
    /** Given a list of verified identities (email addresses and/or domains), returns a structure describing identity notification attributes. */
    getIdentityNotificationAttributes: bindOperation(
      getIdentityNotificationAttributesOperation(),
    ),
    /** Returns the requested sending authorization policies for the given identity (an email address or a domain). The policies are returned as a map of policy names to policy contents. You can retrieve a maximum of 20 policies at a time. */
    getIdentityPolicies: bindOperation(getIdentityPoliciesOperation()),
    /** Given a list of identities (email addresses and/or domains), returns the verification status and (for domain identities) the verification token for each identity. */
    getIdentityVerificationAttributes: bindOperation(
      getIdentityVerificationAttributesOperation(),
    ),
    /** Provides the sending limits for the Amazon SES account. */
    getSendQuota: bindOperation(getSendQuotaOperation()),
    /** Provides sending statistics for the current Amazon Web Services Region. The result is a list of data points, representing the last two weeks of sending activity. Each data point in the list contains statistics for a 15-minute period of time. */
    getSendStatistics: bindOperation(getSendStatisticsOperation()),
    /** Displays the template object (which includes the Subject line, HTML part and text part) for the template you specify. */
    getTemplate: bindOperation(getTemplateOperation()),
    /** Provides a list of the configuration sets associated with your Amazon SES account in the current Amazon Web Services Region. For information about using configuration sets, see Monitoring Your Amazon SES Sending Activity in the Amazon SES Developer Guide. */
    listConfigurationSets: bindOperation(listConfigurationSetsOperation()),
    /** Lists the existing custom verification email templates for your account in the current Amazon Web Services Region. This call returns one page. Use listCustomVerificationEmailTemplatesPages to read subsequent pages. */
    listCustomVerificationEmailTemplates: bindOperation(
      listCustomVerificationEmailTemplatesOperationDefinition,
    ),
    /** Returns a list containing all of the identities (email addresses and domains) for your Amazon Web Services account in the current Amazon Web Services Region, regardless of verification status. This call returns one page. Use listIdentitiesPages to read subsequent pages. */
    listIdentities: bindOperation(listIdentitiesOperationDefinition),
    /** Returns a list of sending authorization policies that are attached to the given identity (an email address or a domain). This operation returns only a list. To get the actual policy content, use GetIdentityPolicies. */
    listIdentityPolicies: bindOperation(listIdentityPoliciesOperation()),
    /** Lists the IP address filters associated with your Amazon Web Services account in the current Amazon Web Services Region. */
    listReceiptFilters: bindOperation(listReceiptFiltersOperation()),
    /** Lists the receipt rule sets that exist under your Amazon Web Services account in the current Amazon Web Services Region. If there are additional receipt rule sets to be retrieved, you receive a NextToken that you can provide to the next call to ListReceiptRuleSets to retrieve the additional entries. */
    listReceiptRuleSets: bindOperation(listReceiptRuleSetsOperation()),
    /** Lists the email templates present in your Amazon SES account in the current Amazon Web Services Region. */
    listTemplates: bindOperation(listTemplatesOperation()),
    /** Deprecated. Use the ListIdentities operation to list the email addresses and domains associated with your account. */
    listVerifiedEmailAddresses: bindOperation(
      listVerifiedEmailAddressesOperation(),
    ),
    /** Adds or updates the delivery options for a configuration set. */
    putConfigurationSetDeliveryOptions: bindOperation(
      putConfigurationSetDeliveryOptionsOperation(),
    ),
    /** Adds or updates a sending authorization policy for the specified identity (an email address or a domain). */
    putIdentityPolicy: bindOperation(putIdentityPolicyOperation()),
    /** Reorders the receipt rules within a receipt rule set. */
    reorderReceiptRuleSet: bindOperation(reorderReceiptRuleSetOperation()),
    /** Generates and sends a bounce message to the sender of an email you received through Amazon SES. You can only use this operation on an email up to 24 hours after you receive it. */
    sendBounce: bindOperation(sendBounceOperation()),
    /** Composes an email message to multiple destinations. The message body is created using an email template. */
    sendBulkTemplatedEmail: bindOperation(sendBulkTemplatedEmailOperation()),
    /** Adds an email address to the list of identities for your Amazon SES account in the current Amazon Web Services Region and attempts to verify it. As a result of executing this operation, a customized verification email is sent to the specified address. */
    sendCustomVerificationEmail: bindOperation(
      sendCustomVerificationEmailOperation(),
    ),
    /** Composes an email message and immediately queues it for sending. To send email using this operation, your message must meet the following requirements: */
    sendEmail: bindOperation(sendEmailOperation()),
    /** Composes an email message and immediately queues it for sending. */
    sendRawEmail: bindOperation(sendRawEmailOperation()),
    /** Composes an email message using an email template and immediately queues it for sending. */
    sendTemplatedEmail: bindOperation(sendTemplatedEmailOperation()),
    /** Sets the specified receipt rule set as the active receipt rule set. */
    setActiveReceiptRuleSet: bindOperation(setActiveReceiptRuleSetOperation()),
    /** Enables or disables Easy DKIM signing of email sent from an identity. If Easy DKIM signing is enabled for a domain, then Amazon SES uses DKIM to sign all email that it sends from addresses on that domain. If Easy DKIM signing is enabled for an email address, then Amazon SES uses DKIM to sign all email it sends from that address. */
    setIdentityDkimEnabled: bindOperation(setIdentityDkimEnabledOperation()),
    /** Given an identity (an email address or a domain), enables or disables whether Amazon SES forwards bounce and complaint notifications as email. Feedback forwarding can only be disabled when Amazon Simple Notification Service (Amazon SNS) topics are specified for both bounces and complaints. */
    setIdentityFeedbackForwardingEnabled: bindOperation(
      setIdentityFeedbackForwardingEnabledOperation(),
    ),
    /** Given an identity (an email address or a domain), sets whether Amazon SES includes the original email headers in the Amazon Simple Notification Service (Amazon SNS) notifications of a specified type. */
    setIdentityHeadersInNotificationsEnabled: bindOperation(
      setIdentityHeadersInNotificationsEnabledOperation(),
    ),
    /** Enables or disables the custom MAIL FROM domain setup for a verified identity (an email address or a domain). */
    setIdentityMailFromDomain: bindOperation(
      setIdentityMailFromDomainOperation(),
    ),
    /** Sets an Amazon Simple Notification Service (Amazon SNS) topic to use when delivering notifications. When you use this operation, you specify a verified identity, such as an email address or domain. When you send an email that uses the chosen identity in the Source field, Amazon SES sends notifications to the topic you specified. You can send bounce, complaint, or delivery notifications (or any combination of the three) to the Amazon SNS topic that you specify. */
    setIdentityNotificationTopic: bindOperation(
      setIdentityNotificationTopicOperation(),
    ),
    /** Sets the position of the specified receipt rule in the receipt rule set. */
    setReceiptRulePosition: bindOperation(setReceiptRulePositionOperation()),
    /** Creates a preview of the MIME content of an email when provided with a template and a set of replacement data. */
    testRenderTemplate: bindOperation(testRenderTemplateOperation()),
    /** Enables or disables email sending across your entire Amazon SES account in the current Amazon Web Services Region. You can use this operation in conjunction with Amazon CloudWatch alarms to temporarily pause email sending across your Amazon SES account in a given Amazon Web Services Region when reputation metrics (such as your bounce or complaint rates) reach certain thresholds. Success means AWS accepted the request. */
    updateAccountSendingEnabled: bindOperation(
      updateAccountSendingEnabledOperation(),
    ),
    /** Updates the event destination of a configuration set. Event destinations are associated with configuration sets, which enable you to publish email sending events to Amazon CloudWatch, Amazon Kinesis Firehose, or Amazon Simple Notification Service (Amazon SNS). For information about using configuration sets, see Monitoring Your Amazon SES Sending Activity in the Amazon SES Developer Guide. */
    updateConfigurationSetEventDestination: bindOperation(
      updateConfigurationSetEventDestinationOperation(),
    ),
    /** Enables or disables the publishing of reputation metrics for emails sent using a specific configuration set in a given Amazon Web Services Region. Reputation metrics include bounce and complaint rates. These metrics are published to Amazon CloudWatch. By using CloudWatch, you can create alarms when bounce or complaint rates exceed certain thresholds. Success means AWS accepted the request. */
    updateConfigurationSetReputationMetricsEnabled: bindOperation(
      updateConfigurationSetReputationMetricsEnabledOperation(),
    ),
    /** Enables or disables email sending for messages sent using a specific configuration set in a given Amazon Web Services Region. You can use this operation in conjunction with Amazon CloudWatch alarms to temporarily pause email sending for a configuration set when the reputation metrics for that configuration set (such as your bounce on complaint rate) exceed certain thresholds. Success means AWS accepted the request. */
    updateConfigurationSetSendingEnabled: bindOperation(
      updateConfigurationSetSendingEnabledOperation(),
    ),
    /** Modifies an association between a configuration set and a custom domain for open and click event tracking. */
    updateConfigurationSetTrackingOptions: bindOperation(
      updateConfigurationSetTrackingOptionsOperation(),
    ),
    /** Updates an existing custom verification email template. Success means AWS accepted the request. */
    updateCustomVerificationEmailTemplate: bindOperation(
      updateCustomVerificationEmailTemplateOperation(),
    ),
    /** Updates a receipt rule. */
    updateReceiptRule: bindOperation(updateReceiptRuleOperation()),
    /** Updates an email template. Email templates enable you to send personalized email to one or more destinations in a single operation. For more information, see the Amazon SES Developer Guide. */
    updateTemplate: bindOperation(updateTemplateOperation()),
    /** Returns a set of DKIM tokens for a domain identity. */
    verifyDomainDkim: bindOperation(verifyDomainDkimOperation()),
    /** Adds a domain to the list of identities for your Amazon SES account in the current Amazon Web Services Region and attempts to verify it. For more information about verifying domains, see Verifying Email Addresses and Domains in the Amazon SES Developer Guide. */
    verifyDomainIdentity: bindOperation(verifyDomainIdentityOperation()),
    /** Deprecated. Use the VerifyEmailIdentity operation to verify a new email address. Success means AWS accepted the request. */
    verifyEmailAddress: bindOperation(verifyEmailAddressOperation()),
    /** Adds an email address to the list of identities for your Amazon SES account in the current Amazon Web Services Region and attempts to verify it. As a result of executing this operation, a verification email is sent to the specified address. */
    verifyEmailIdentity: bindOperation(verifyEmailIdentityOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCustomVerificationEmailTemplatesPages: bindOperationPages(
      listCustomVerificationEmailTemplatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIdentitiesPages: bindOperationPages(listIdentitiesOperationDefinition),
  };
});
