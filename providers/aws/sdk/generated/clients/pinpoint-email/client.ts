import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccountSuspendedException as Schemas_AccountSuspendedException,
  AlreadyExistsException as Schemas_AlreadyExistsException,
  BadRequestException as Schemas_BadRequestException,
  ConcurrentModificationException as Schemas_ConcurrentModificationException,
  CreateConfigurationSetEventDestinationRequest as Schemas_CreateConfigurationSetEventDestinationRequest,
  CreateConfigurationSetRequest as Schemas_CreateConfigurationSetRequest,
  CreateDedicatedIpPoolRequest as Schemas_CreateDedicatedIpPoolRequest,
  CreateDeliverabilityTestReportRequest as Schemas_CreateDeliverabilityTestReportRequest,
  CreateDeliverabilityTestReportResponseContent as Schemas_CreateDeliverabilityTestReportResponseContent,
  CreateEmailIdentityRequest as Schemas_CreateEmailIdentityRequest,
  CreateEmailIdentityResponseContent as Schemas_CreateEmailIdentityResponseContent,
  DeleteConfigurationSetEventDestinationRequest as Schemas_DeleteConfigurationSetEventDestinationRequest,
  DeleteConfigurationSetRequest as Schemas_DeleteConfigurationSetRequest,
  DeleteDedicatedIpPoolRequest as Schemas_DeleteDedicatedIpPoolRequest,
  DeleteEmailIdentityRequest as Schemas_DeleteEmailIdentityRequest,
  GetAccountRequest as Schemas_GetAccountRequest,
  GetAccountResponseContent as Schemas_GetAccountResponseContent,
  GetBlacklistReportsRequest as Schemas_GetBlacklistReportsRequest,
  GetBlacklistReportsResponseContent as Schemas_GetBlacklistReportsResponseContent,
  GetConfigurationSetEventDestinationsRequest as Schemas_GetConfigurationSetEventDestinationsRequest,
  GetConfigurationSetEventDestinationsResponseContent as Schemas_GetConfigurationSetEventDestinationsResponseContent,
  GetConfigurationSetRequest as Schemas_GetConfigurationSetRequest,
  GetConfigurationSetResponseContent as Schemas_GetConfigurationSetResponseContent,
  GetDedicatedIpRequest as Schemas_GetDedicatedIpRequest,
  GetDedicatedIpResponseContent as Schemas_GetDedicatedIpResponseContent,
  GetDedicatedIpsRequest as Schemas_GetDedicatedIpsRequest,
  GetDedicatedIpsResponseContent as Schemas_GetDedicatedIpsResponseContent,
  GetDeliverabilityDashboardOptionsRequest as Schemas_GetDeliverabilityDashboardOptionsRequest,
  GetDeliverabilityDashboardOptionsResponseContent as Schemas_GetDeliverabilityDashboardOptionsResponseContent,
  GetDeliverabilityTestReportRequest as Schemas_GetDeliverabilityTestReportRequest,
  GetDeliverabilityTestReportResponseContent as Schemas_GetDeliverabilityTestReportResponseContent,
  GetDomainDeliverabilityCampaignRequest as Schemas_GetDomainDeliverabilityCampaignRequest,
  GetDomainDeliverabilityCampaignResponseContent as Schemas_GetDomainDeliverabilityCampaignResponseContent,
  GetDomainStatisticsReportRequest as Schemas_GetDomainStatisticsReportRequest,
  GetDomainStatisticsReportResponseContent as Schemas_GetDomainStatisticsReportResponseContent,
  GetEmailIdentityRequest as Schemas_GetEmailIdentityRequest,
  GetEmailIdentityResponseContent as Schemas_GetEmailIdentityResponseContent,
  LimitExceededException as Schemas_LimitExceededException,
  ListConfigurationSetsRequest as Schemas_ListConfigurationSetsRequest,
  ListConfigurationSetsResponseContent as Schemas_ListConfigurationSetsResponseContent,
  ListDedicatedIpPoolsRequest as Schemas_ListDedicatedIpPoolsRequest,
  ListDedicatedIpPoolsResponseContent as Schemas_ListDedicatedIpPoolsResponseContent,
  ListDeliverabilityTestReportsRequest as Schemas_ListDeliverabilityTestReportsRequest,
  ListDeliverabilityTestReportsResponseContent as Schemas_ListDeliverabilityTestReportsResponseContent,
  ListDomainDeliverabilityCampaignsRequest as Schemas_ListDomainDeliverabilityCampaignsRequest,
  ListDomainDeliverabilityCampaignsResponseContent as Schemas_ListDomainDeliverabilityCampaignsResponseContent,
  ListEmailIdentitiesRequest as Schemas_ListEmailIdentitiesRequest,
  ListEmailIdentitiesResponseContent as Schemas_ListEmailIdentitiesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  MailFromDomainNotVerifiedException as Schemas_MailFromDomainNotVerifiedException,
  MessageRejected as Schemas_MessageRejected,
  NotFoundException as Schemas_NotFoundException,
  PutAccountDedicatedIpWarmupAttributesRequest as Schemas_PutAccountDedicatedIpWarmupAttributesRequest,
  PutAccountSendingAttributesRequest as Schemas_PutAccountSendingAttributesRequest,
  PutConfigurationSetDeliveryOptionsRequest as Schemas_PutConfigurationSetDeliveryOptionsRequest,
  PutConfigurationSetReputationOptionsRequest as Schemas_PutConfigurationSetReputationOptionsRequest,
  PutConfigurationSetSendingOptionsRequest as Schemas_PutConfigurationSetSendingOptionsRequest,
  PutConfigurationSetTrackingOptionsRequest as Schemas_PutConfigurationSetTrackingOptionsRequest,
  PutDedicatedIpInPoolRequest as Schemas_PutDedicatedIpInPoolRequest,
  PutDedicatedIpWarmupAttributesRequest as Schemas_PutDedicatedIpWarmupAttributesRequest,
  PutDeliverabilityDashboardOptionRequest as Schemas_PutDeliverabilityDashboardOptionRequest,
  PutEmailIdentityDkimAttributesRequest as Schemas_PutEmailIdentityDkimAttributesRequest,
  PutEmailIdentityFeedbackAttributesRequest as Schemas_PutEmailIdentityFeedbackAttributesRequest,
  PutEmailIdentityMailFromAttributesRequest as Schemas_PutEmailIdentityMailFromAttributesRequest,
  SendEmailRequest as Schemas_SendEmailRequest,
  SendEmailResponseContent as Schemas_SendEmailResponseContent,
  SendingPausedException as Schemas_SendingPausedException,
  TagResourceRequest as Schemas_TagResourceRequest,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateConfigurationSetEventDestinationRequest as Schemas_UpdateConfigurationSetEventDestinationRequest,
} from "./schemas.js";

export const pinpointEmailService: AwsServiceDefinition = {
  service: "com.amazonaws.pinpointemail#AmazonPinpointEmailService",
  version: "2018-07-26",
  protocol: "restJson1",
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
};

const pinpointEmailErrorAlreadyExistsException = {
  name: "AlreadyExistsException",
  retryable: null,
  schema: Schemas_AlreadyExistsException,
};

const pinpointEmailErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const pinpointEmailErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas_ConcurrentModificationException,
};

const pinpointEmailErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const pinpointEmailErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const pinpointEmailErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const pinpointEmailErrorAccountSuspendedException = {
  name: "AccountSuspendedException",
  retryable: null,
  schema: Schemas_AccountSuspendedException,
};

const pinpointEmailErrorMailFromDomainNotVerifiedException = {
  name: "MailFromDomainNotVerifiedException",
  retryable: null,
  schema: Schemas_MailFromDomainNotVerifiedException,
};

const pinpointEmailErrorMessageRejected = {
  name: "MessageRejected",
  retryable: null,
  schema: Schemas_MessageRejected,
};

const pinpointEmailErrorSendingPausedException = {
  name: "SendingPausedException",
  retryable: null,
  schema: Schemas_SendingPausedException,
};

const createConfigurationSetOperation = () =>
  ({
    name: "CreateConfigurationSet",
    method: "POST",
    path: "/v1/email/configuration-sets",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateConfigurationSetRequest.mapFields(
        FxStruct_pick([
          "SendingOptions",
          "TrackingOptions",
          "ConfigurationSetName",
          "ReputationOptions",
          "DeliveryOptions",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateConfigurationSetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorAlreadyExistsException,
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorConcurrentModificationException,
      pinpointEmailErrorLimitExceededException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const createConfigurationSetEventDestinationOperation = () =>
  ({
    name: "CreateConfigurationSetEventDestination",
    method: "POST",
    path: "/v1/email/configuration-sets/:ConfigurationSetName/event-destinations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateConfigurationSetEventDestinationRequest.mapFields(
        FxStruct_pick(["ConfigurationSetName"]),
      ),
      payload: Schemas_CreateConfigurationSetEventDestinationRequest.mapFields(
        FxStruct_pick(["EventDestinationName", "EventDestination"]),
      ),
    },
    input: Schemas_CreateConfigurationSetEventDestinationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorAlreadyExistsException,
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorLimitExceededException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const createDedicatedIpPoolOperation = () =>
  ({
    name: "CreateDedicatedIpPool",
    method: "POST",
    path: "/v1/email/dedicated-ip-pools",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateDedicatedIpPoolRequest.mapFields(
        FxStruct_pick(["PoolName", "Tags"]),
      ),
    },
    input: Schemas_CreateDedicatedIpPoolRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorAlreadyExistsException,
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorConcurrentModificationException,
      pinpointEmailErrorLimitExceededException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const createDeliverabilityTestReportOperation = () =>
  ({
    name: "CreateDeliverabilityTestReport",
    method: "POST",
    path: "/v1/email/deliverability-dashboard/test",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateDeliverabilityTestReportRequest.mapFields(
        FxStruct_pick(["FromEmailAddress", "ReportName", "Content", "Tags"]),
      ),
    },
    input: Schemas_CreateDeliverabilityTestReportRequest,
    output: Schemas_CreateDeliverabilityTestReportResponseContent,
    errors: [
      pinpointEmailErrorAccountSuspendedException,
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorConcurrentModificationException,
      pinpointEmailErrorLimitExceededException,
      pinpointEmailErrorMailFromDomainNotVerifiedException,
      pinpointEmailErrorMessageRejected,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorSendingPausedException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const createEmailIdentityOperation = () =>
  ({
    name: "CreateEmailIdentity",
    method: "POST",
    path: "/v1/email/identities",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateEmailIdentityRequest.mapFields(
        FxStruct_pick(["EmailIdentity", "Tags"]),
      ),
    },
    input: Schemas_CreateEmailIdentityRequest,
    output: Schemas_CreateEmailIdentityResponseContent,
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorConcurrentModificationException,
      pinpointEmailErrorLimitExceededException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const deleteConfigurationSetOperation = () =>
  ({
    name: "DeleteConfigurationSet",
    method: "DELETE",
    path: "/v1/email/configuration-sets/:ConfigurationSetName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConfigurationSetRequest.mapFields(
        FxStruct_pick(["ConfigurationSetName"]),
      ),
    },
    input: Schemas_DeleteConfigurationSetRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorConcurrentModificationException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const deleteConfigurationSetEventDestinationOperation = () =>
  ({
    name: "DeleteConfigurationSetEventDestination",
    method: "DELETE",
    path: "/v1/email/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteConfigurationSetEventDestinationRequest.mapFields(
        FxStruct_pick(["EventDestinationName", "ConfigurationSetName"]),
      ),
    },
    input: Schemas_DeleteConfigurationSetEventDestinationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const deleteDedicatedIpPoolOperation = () =>
  ({
    name: "DeleteDedicatedIpPool",
    method: "DELETE",
    path: "/v1/email/dedicated-ip-pools/:PoolName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDedicatedIpPoolRequest.mapFields(
        FxStruct_pick(["PoolName"]),
      ),
    },
    input: Schemas_DeleteDedicatedIpPoolRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorConcurrentModificationException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const deleteEmailIdentityOperation = () =>
  ({
    name: "DeleteEmailIdentity",
    method: "DELETE",
    path: "/v1/email/identities/:EmailIdentity",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteEmailIdentityRequest.mapFields(
        FxStruct_pick(["EmailIdentity"]),
      ),
    },
    input: Schemas_DeleteEmailIdentityRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorConcurrentModificationException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const getAccountOperation = () =>
  ({
    name: "GetAccount",
    method: "GET",
    path: "/v1/email/account",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetAccountRequest,
    output: Schemas_GetAccountResponseContent,
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const getBlacklistReportsOperation = () =>
  ({
    name: "GetBlacklistReports",
    method: "GET",
    path: "/v1/email/deliverability-dashboard/blacklist-report",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetBlacklistReportsRequest.mapFields(
        FxStruct_pick(["BlacklistItemNames"]),
      ),
    },
    input: Schemas_GetBlacklistReportsRequest,
    output: Schemas_GetBlacklistReportsResponseContent,
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const getConfigurationSetOperation = () =>
  ({
    name: "GetConfigurationSet",
    method: "GET",
    path: "/v1/email/configuration-sets/:ConfigurationSetName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConfigurationSetRequest.mapFields(
        FxStruct_pick(["ConfigurationSetName"]),
      ),
    },
    input: Schemas_GetConfigurationSetRequest,
    output: Schemas_GetConfigurationSetResponseContent,
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const getConfigurationSetEventDestinationsOperation = () =>
  ({
    name: "GetConfigurationSetEventDestinations",
    method: "GET",
    path: "/v1/email/configuration-sets/:ConfigurationSetName/event-destinations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConfigurationSetEventDestinationsRequest.mapFields(
        FxStruct_pick(["ConfigurationSetName"]),
      ),
    },
    input: Schemas_GetConfigurationSetEventDestinationsRequest,
    output: Schemas_GetConfigurationSetEventDestinationsResponseContent,
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const getDedicatedIpOperation = () =>
  ({
    name: "GetDedicatedIp",
    method: "GET",
    path: "/v1/email/dedicated-ips/:Ip",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDedicatedIpRequest.mapFields(FxStruct_pick(["Ip"])),
    },
    input: Schemas_GetDedicatedIpRequest,
    output: Schemas_GetDedicatedIpResponseContent,
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const getDedicatedIpsOperation = () =>
  ({
    name: "GetDedicatedIps",
    method: "GET",
    path: "/v1/email/dedicated-ips",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetDedicatedIpsRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize", "PoolName"]),
      ),
    },
    input: Schemas_GetDedicatedIpsRequest,
    output: Schemas_GetDedicatedIpsResponseContent,
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const getDeliverabilityDashboardOptionsOperation = () =>
  ({
    name: "GetDeliverabilityDashboardOptions",
    method: "GET",
    path: "/v1/email/deliverability-dashboard",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetDeliverabilityDashboardOptionsRequest,
    output: Schemas_GetDeliverabilityDashboardOptionsResponseContent,
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorLimitExceededException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const getDeliverabilityTestReportOperation = () =>
  ({
    name: "GetDeliverabilityTestReport",
    method: "GET",
    path: "/v1/email/deliverability-dashboard/test-reports/:ReportId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDeliverabilityTestReportRequest.mapFields(
        FxStruct_pick(["ReportId"]),
      ),
    },
    input: Schemas_GetDeliverabilityTestReportRequest,
    output: Schemas_GetDeliverabilityTestReportResponseContent,
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const getDomainDeliverabilityCampaignOperation = () =>
  ({
    name: "GetDomainDeliverabilityCampaign",
    method: "GET",
    path: "/v1/email/deliverability-dashboard/campaigns/:CampaignId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDomainDeliverabilityCampaignRequest.mapFields(
        FxStruct_pick(["CampaignId"]),
      ),
    },
    input: Schemas_GetDomainDeliverabilityCampaignRequest,
    output: Schemas_GetDomainDeliverabilityCampaignResponseContent,
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const getDomainStatisticsReportOperation = () =>
  ({
    name: "GetDomainStatisticsReport",
    method: "GET",
    path: "/v1/email/deliverability-dashboard/statistics-report/:Domain",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDomainStatisticsReportRequest.mapFields(
        FxStruct_pick(["Domain"]),
      ),
      query: Schemas_GetDomainStatisticsReportRequest.mapFields(
        FxStruct_pick(["StartDate", "EndDate"]),
      ),
    },
    input: Schemas_GetDomainStatisticsReportRequest,
    output: Schemas_GetDomainStatisticsReportResponseContent,
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const getEmailIdentityOperation = () =>
  ({
    name: "GetEmailIdentity",
    method: "GET",
    path: "/v1/email/identities/:EmailIdentity",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEmailIdentityRequest.mapFields(
        FxStruct_pick(["EmailIdentity"]),
      ),
    },
    input: Schemas_GetEmailIdentityRequest,
    output: Schemas_GetEmailIdentityResponseContent,
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const listConfigurationSetsOperation = () =>
  ({
    name: "ListConfigurationSets",
    method: "GET",
    path: "/v1/email/configuration-sets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListConfigurationSetsRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize"]),
      ),
    },
    input: Schemas_ListConfigurationSetsRequest,
    output: Schemas_ListConfigurationSetsResponseContent,
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const listDedicatedIpPoolsOperation = () =>
  ({
    name: "ListDedicatedIpPools",
    method: "GET",
    path: "/v1/email/dedicated-ip-pools",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDedicatedIpPoolsRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize"]),
      ),
    },
    input: Schemas_ListDedicatedIpPoolsRequest,
    output: Schemas_ListDedicatedIpPoolsResponseContent,
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const listDeliverabilityTestReportsOperation = () =>
  ({
    name: "ListDeliverabilityTestReports",
    method: "GET",
    path: "/v1/email/deliverability-dashboard/test-reports",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDeliverabilityTestReportsRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize"]),
      ),
    },
    input: Schemas_ListDeliverabilityTestReportsRequest,
    output: Schemas_ListDeliverabilityTestReportsResponseContent,
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const listDomainDeliverabilityCampaignsOperation = () =>
  ({
    name: "ListDomainDeliverabilityCampaigns",
    method: "GET",
    path: "/v1/email/deliverability-dashboard/domains/:SubscribedDomain/campaigns",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDomainDeliverabilityCampaignsRequest.mapFields(
        FxStruct_pick(["SubscribedDomain"]),
      ),
      query: Schemas_ListDomainDeliverabilityCampaignsRequest.mapFields(
        FxStruct_pick(["StartDate", "NextToken", "PageSize", "EndDate"]),
      ),
    },
    input: Schemas_ListDomainDeliverabilityCampaignsRequest,
    output: Schemas_ListDomainDeliverabilityCampaignsResponseContent,
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const listEmailIdentitiesOperation = () =>
  ({
    name: "ListEmailIdentities",
    method: "GET",
    path: "/v1/email/identities",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListEmailIdentitiesRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize"]),
      ),
    },
    input: Schemas_ListEmailIdentitiesRequest,
    output: Schemas_ListEmailIdentitiesResponseContent,
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/v1/email/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const putAccountDedicatedIpWarmupAttributesOperation = () =>
  ({
    name: "PutAccountDedicatedIpWarmupAttributes",
    method: "PUT",
    path: "/v1/email/account/dedicated-ips/warmup",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutAccountDedicatedIpWarmupAttributesRequest.mapFields(
        FxStruct_pick(["AutoWarmupEnabled"]),
      ),
    },
    input: Schemas_PutAccountDedicatedIpWarmupAttributesRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const putAccountSendingAttributesOperation = () =>
  ({
    name: "PutAccountSendingAttributes",
    method: "PUT",
    path: "/v1/email/account/sending",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutAccountSendingAttributesRequest.mapFields(
        FxStruct_pick(["SendingEnabled"]),
      ),
    },
    input: Schemas_PutAccountSendingAttributesRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const putConfigurationSetDeliveryOptionsOperation = () =>
  ({
    name: "PutConfigurationSetDeliveryOptions",
    method: "PUT",
    path: "/v1/email/configuration-sets/:ConfigurationSetName/delivery-options",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutConfigurationSetDeliveryOptionsRequest.mapFields(
        FxStruct_pick(["ConfigurationSetName"]),
      ),
      payload: Schemas_PutConfigurationSetDeliveryOptionsRequest.mapFields(
        FxStruct_pick(["SendingPoolName", "TlsPolicy"]),
      ),
    },
    input: Schemas_PutConfigurationSetDeliveryOptionsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const putConfigurationSetReputationOptionsOperation = () =>
  ({
    name: "PutConfigurationSetReputationOptions",
    method: "PUT",
    path: "/v1/email/configuration-sets/:ConfigurationSetName/reputation-options",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutConfigurationSetReputationOptionsRequest.mapFields(
        FxStruct_pick(["ConfigurationSetName"]),
      ),
      payload: Schemas_PutConfigurationSetReputationOptionsRequest.mapFields(
        FxStruct_pick(["ReputationMetricsEnabled"]),
      ),
    },
    input: Schemas_PutConfigurationSetReputationOptionsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const putConfigurationSetSendingOptionsOperation = () =>
  ({
    name: "PutConfigurationSetSendingOptions",
    method: "PUT",
    path: "/v1/email/configuration-sets/:ConfigurationSetName/sending",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutConfigurationSetSendingOptionsRequest.mapFields(
        FxStruct_pick(["ConfigurationSetName"]),
      ),
      payload: Schemas_PutConfigurationSetSendingOptionsRequest.mapFields(
        FxStruct_pick(["SendingEnabled"]),
      ),
    },
    input: Schemas_PutConfigurationSetSendingOptionsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const putConfigurationSetTrackingOptionsOperation = () =>
  ({
    name: "PutConfigurationSetTrackingOptions",
    method: "PUT",
    path: "/v1/email/configuration-sets/:ConfigurationSetName/tracking-options",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutConfigurationSetTrackingOptionsRequest.mapFields(
        FxStruct_pick(["ConfigurationSetName"]),
      ),
      payload: Schemas_PutConfigurationSetTrackingOptionsRequest.mapFields(
        FxStruct_pick(["CustomRedirectDomain"]),
      ),
    },
    input: Schemas_PutConfigurationSetTrackingOptionsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const putDedicatedIpInPoolOperation = () =>
  ({
    name: "PutDedicatedIpInPool",
    method: "PUT",
    path: "/v1/email/dedicated-ips/:Ip/pool",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutDedicatedIpInPoolRequest.mapFields(
        FxStruct_pick(["Ip"]),
      ),
      payload: Schemas_PutDedicatedIpInPoolRequest.mapFields(
        FxStruct_pick(["DestinationPoolName"]),
      ),
    },
    input: Schemas_PutDedicatedIpInPoolRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const putDedicatedIpWarmupAttributesOperation = () =>
  ({
    name: "PutDedicatedIpWarmupAttributes",
    method: "PUT",
    path: "/v1/email/dedicated-ips/:Ip/warmup",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutDedicatedIpWarmupAttributesRequest.mapFields(
        FxStruct_pick(["Ip"]),
      ),
      payload: Schemas_PutDedicatedIpWarmupAttributesRequest.mapFields(
        FxStruct_pick(["WarmupPercentage"]),
      ),
    },
    input: Schemas_PutDedicatedIpWarmupAttributesRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const putDeliverabilityDashboardOptionOperation = () =>
  ({
    name: "PutDeliverabilityDashboardOption",
    method: "PUT",
    path: "/v1/email/deliverability-dashboard",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutDeliverabilityDashboardOptionRequest.mapFields(
        FxStruct_pick(["SubscribedDomains", "DashboardEnabled"]),
      ),
    },
    input: Schemas_PutDeliverabilityDashboardOptionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorAlreadyExistsException,
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorLimitExceededException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const putEmailIdentityDkimAttributesOperation = () =>
  ({
    name: "PutEmailIdentityDkimAttributes",
    method: "PUT",
    path: "/v1/email/identities/:EmailIdentity/dkim",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutEmailIdentityDkimAttributesRequest.mapFields(
        FxStruct_pick(["EmailIdentity"]),
      ),
      payload: Schemas_PutEmailIdentityDkimAttributesRequest.mapFields(
        FxStruct_pick(["SigningEnabled"]),
      ),
    },
    input: Schemas_PutEmailIdentityDkimAttributesRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const putEmailIdentityFeedbackAttributesOperation = () =>
  ({
    name: "PutEmailIdentityFeedbackAttributes",
    method: "PUT",
    path: "/v1/email/identities/:EmailIdentity/feedback",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutEmailIdentityFeedbackAttributesRequest.mapFields(
        FxStruct_pick(["EmailIdentity"]),
      ),
      payload: Schemas_PutEmailIdentityFeedbackAttributesRequest.mapFields(
        FxStruct_pick(["EmailForwardingEnabled"]),
      ),
    },
    input: Schemas_PutEmailIdentityFeedbackAttributesRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const putEmailIdentityMailFromAttributesOperation = () =>
  ({
    name: "PutEmailIdentityMailFromAttributes",
    method: "PUT",
    path: "/v1/email/identities/:EmailIdentity/mail-from",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutEmailIdentityMailFromAttributesRequest.mapFields(
        FxStruct_pick(["EmailIdentity"]),
      ),
      payload: Schemas_PutEmailIdentityMailFromAttributesRequest.mapFields(
        FxStruct_pick(["MailFromDomain", "BehaviorOnMxFailure"]),
      ),
    },
    input: Schemas_PutEmailIdentityMailFromAttributesRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const sendEmailOperation = () =>
  ({
    name: "SendEmail",
    method: "POST",
    path: "/v1/email/outbound-emails",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_SendEmailRequest.mapFields(
        FxStruct_pick([
          "FromEmailAddress",
          "FeedbackForwardingEmailAddress",
          "Destination",
          "EmailTags",
          "Content",
          "ReplyToAddresses",
          "ConfigurationSetName",
        ]),
      ),
    },
    input: Schemas_SendEmailRequest,
    output: Schemas_SendEmailResponseContent,
    errors: [
      pinpointEmailErrorAccountSuspendedException,
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorLimitExceededException,
      pinpointEmailErrorMailFromDomainNotVerifiedException,
      pinpointEmailErrorMessageRejected,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorSendingPausedException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/v1/email/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn", "Tags"]),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorConcurrentModificationException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/v1/email/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn", "TagKeys"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorConcurrentModificationException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

const updateConfigurationSetEventDestinationOperation = () =>
  ({
    name: "UpdateConfigurationSetEventDestination",
    method: "PUT",
    path: "/v1/email/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateConfigurationSetEventDestinationRequest.mapFields(
        FxStruct_pick(["EventDestinationName", "ConfigurationSetName"]),
      ),
      payload: Schemas_UpdateConfigurationSetEventDestinationRequest.mapFields(
        FxStruct_pick(["EventDestination"]),
      ),
    },
    input: Schemas_UpdateConfigurationSetEventDestinationRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      pinpointEmailErrorBadRequestException,
      pinpointEmailErrorNotFoundException,
      pinpointEmailErrorTooManyRequestsException,
    ],
  }) as const;

/** Create a configuration set. Configuration sets are groups of rules that you can apply to the emails you send using Amazon Pinpoint. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email. Success means AWS accepted the request. */
export const makeCreateConfigurationSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(createConfigurationSetOperation()),
  );

/** Create an event destination. In Amazon Pinpoint, events include message sends, deliveries, opens, clicks, bounces, and complaints. Event destinations are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage. Success means AWS accepted the request. */
export const makeCreateConfigurationSetEventDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      createConfigurationSetEventDestinationOperation(),
    ),
  );

/** Create a new pool of dedicated IP addresses. A pool can include one or more dedicated IP addresses that are associated with your Amazon Pinpoint account. You can associate a pool with a configuration set. When you send an email that uses that configuration set, Amazon Pinpoint sends it using only the IP addresses in the associated pool. Success means AWS accepted the request. */
export const makeCreateDedicatedIpPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(createDedicatedIpPoolOperation()),
  );

/** Create a new predictive inbox placement test. Predictive inbox placement tests can help you predict how your messages will be handled by various email providers around the world. When you perform a predictive inbox placement test, you provide a sample message that contains the content that you plan to send to your customers. Amazon Pinpoint then sends that message to special email addresses spread across several major email providers. After about 24 hours, the test is complete, and you can use the GetDeliverabilityTestReport operation to view the results of the test. */
export const makeCreateDeliverabilityTestReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      createDeliverabilityTestReportOperation(),
    ),
  );

/** Verifies an email identity for use with Amazon Pinpoint. In Amazon Pinpoint, an identity is an email address or domain that you use when you send email. Before you can use an identity to send email with Amazon Pinpoint, you first have to verify it. By verifying an address, you demonstrate that you're the owner of the address, and that you've given Amazon Pinpoint permission to send email from the address. */
export const makeCreateEmailIdentity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(createEmailIdentityOperation()),
  );

/** Delete an existing configuration set. Success means AWS accepted the request. */
export const makeDeleteConfigurationSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(deleteConfigurationSetOperation()),
  );

/** Delete an event destination. Success means AWS accepted the request. */
export const makeDeleteConfigurationSetEventDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      deleteConfigurationSetEventDestinationOperation(),
    ),
  );

/** Delete a dedicated IP pool. Success means AWS accepted the request. */
export const makeDeleteDedicatedIpPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(deleteDedicatedIpPoolOperation()),
  );

/** Deletes an email identity that you previously verified for use with Amazon Pinpoint. An identity can be either an email address or a domain name. Success means AWS accepted the request. */
export const makeDeleteEmailIdentity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(deleteEmailIdentityOperation()),
  );

/** Obtain information about the email-sending status and capabilities of your Amazon Pinpoint account in the current AWS Region. */
export const makeGetAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(getAccountOperation()),
  );

/** Retrieve a list of the blacklists that your dedicated IP addresses appear on. */
export const makeGetBlacklistReports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(getBlacklistReportsOperation()),
  );

/** Get information about an existing configuration set, including the dedicated IP pool that it's associated with, whether or not it's enabled for sending email, and more. */
export const makeGetConfigurationSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(getConfigurationSetOperation()),
  );

/** Retrieve a list of event destinations that are associated with a configuration set. */
export const makeGetConfigurationSetEventDestinations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      getConfigurationSetEventDestinationsOperation(),
    ),
  );

/** Get information about a dedicated IP address, including the name of the dedicated IP pool that it's associated with, as well information about the automatic warm-up process for the address. */
export const makeGetDedicatedIp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(getDedicatedIpOperation()),
  );

/** List the dedicated IP addresses that are associated with your Amazon Pinpoint account. This call returns one page. Use getDedicatedIpsPages to read subsequent pages. */
export const makeGetDedicatedIps = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(getDedicatedIpsOperation()),
  );

/** Retrieve information about the status of the Deliverability dashboard for your Amazon Pinpoint account. When the Deliverability dashboard is enabled, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon Pinpoint. You also gain the ability to perform predictive inbox placement tests. */
export const makeGetDeliverabilityDashboardOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      getDeliverabilityDashboardOptionsOperation(),
    ),
  );

/** Retrieve the results of a predictive inbox placement test. */
export const makeGetDeliverabilityTestReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      getDeliverabilityTestReportOperation(),
    ),
  );

/** Retrieve all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (PutDeliverabilityDashboardOption operation). */
export const makeGetDomainDeliverabilityCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      getDomainDeliverabilityCampaignOperation(),
    ),
  );

/** Retrieve inbox placement and engagement rates for the domains that you use to send email. */
export const makeGetDomainStatisticsReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      getDomainStatisticsReportOperation(),
    ),
  );

/** Provides information about a specific identity associated with your Amazon Pinpoint account, including the identity's verification status, its DKIM authentication status, and its custom Mail-From settings. */
export const makeGetEmailIdentity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(getEmailIdentityOperation()),
  );

/** List all of the configuration sets associated with your Amazon Pinpoint account in the current region. This call returns one page. Use listConfigurationSetsPages to read subsequent pages. */
export const makeListConfigurationSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(listConfigurationSetsOperation()),
  );

/** List all of the dedicated IP pools that exist in your Amazon Pinpoint account in the current AWS Region. This call returns one page. Use listDedicatedIpPoolsPages to read subsequent pages. */
export const makeListDedicatedIpPools = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(listDedicatedIpPoolsOperation()),
  );

/** Show a list of the predictive inbox placement tests that you've performed, regardless of their statuses. For predictive inbox placement tests that are complete, you can use the GetDeliverabilityTestReport operation to view the results. This call returns one page. Use listDeliverabilityTestReportsPages to read subsequent pages. */
export const makeListDeliverabilityTestReports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      listDeliverabilityTestReportsOperation(),
    ),
  );

/** Retrieve deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard (PutDeliverabilityDashboardOption operation) for the domain. This call returns one page. Use listDomainDeliverabilityCampaignsPages to read subsequent pages. */
export const makeListDomainDeliverabilityCampaigns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      listDomainDeliverabilityCampaignsOperation(),
    ),
  );

/** Returns a list of all of the email identities that are associated with your Amazon Pinpoint account. An identity can be either an email address or a domain. This operation returns identities that are verified as well as those that aren't. This call returns one page. Use listEmailIdentitiesPages to read subsequent pages. */
export const makeListEmailIdentities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(listEmailIdentitiesOperation()),
  );

/** Retrieve a list of the tags (keys and values) that are associated with a specified resource. A tag is a label that you optionally define and associate with a resource in Amazon Pinpoint. Each tag consists of a required tag key and an optional associated tag value. A tag key is a general label that acts as a category for more specific tag values. A tag value acts as a descriptor within a tag key. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(listTagsForResourceOperation()),
  );

/** Enable or disable the automatic warm-up feature for dedicated IP addresses. Success means AWS accepted the request. */
export const makePutAccountDedicatedIpWarmupAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      putAccountDedicatedIpWarmupAttributesOperation(),
    ),
  );

/** Enable or disable the ability of your account to send email. Success means AWS accepted the request. */
export const makePutAccountSendingAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      putAccountSendingAttributesOperation(),
    ),
  );

/** Associate a configuration set with a dedicated IP pool. You can use dedicated IP pools to create groups of dedicated IP addresses for sending specific types of email. Success means AWS accepted the request. */
export const makePutConfigurationSetDeliveryOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      putConfigurationSetDeliveryOptionsOperation(),
    ),
  );

/** Enable or disable collection of reputation metrics for emails that you send using a particular configuration set in a specific AWS Region. Success means AWS accepted the request. */
export const makePutConfigurationSetReputationOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      putConfigurationSetReputationOptionsOperation(),
    ),
  );

/** Enable or disable email sending for messages that use a particular configuration set in a specific AWS Region. Success means AWS accepted the request. */
export const makePutConfigurationSetSendingOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      putConfigurationSetSendingOptionsOperation(),
    ),
  );

/** Specify a custom domain to use for open and click tracking elements in email that you send using Amazon Pinpoint. Success means AWS accepted the request. */
export const makePutConfigurationSetTrackingOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      putConfigurationSetTrackingOptionsOperation(),
    ),
  );

/** Move a dedicated IP address to an existing dedicated IP pool. Success means AWS accepted the request. */
export const makePutDedicatedIpInPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(putDedicatedIpInPoolOperation()),
  );

/** The putDedicatedIpWarmupAttributes function calls AWS PutDedicatedIpWarmupAttributes. Success means AWS accepted the request. */
export const makePutDedicatedIpWarmupAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      putDedicatedIpWarmupAttributesOperation(),
    ),
  );

/** Enable or disable the Deliverability dashboard for your Amazon Pinpoint account. When you enable the Deliverability dashboard, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon Pinpoint. You also gain the ability to perform predictive inbox placement tests. Success means AWS accepted the request. */
export const makePutDeliverabilityDashboardOption = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      putDeliverabilityDashboardOptionOperation(),
    ),
  );

/** Used to enable or disable DKIM authentication for an email identity. Success means AWS accepted the request. */
export const makePutEmailIdentityDkimAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      putEmailIdentityDkimAttributesOperation(),
    ),
  );

/** Used to enable or disable feedback forwarding for an identity. This setting determines what happens when an identity is used to send an email that results in a bounce or complaint event. Success means AWS accepted the request. */
export const makePutEmailIdentityFeedbackAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      putEmailIdentityFeedbackAttributesOperation(),
    ),
  );

/** Used to enable or disable the custom Mail-From domain configuration for an email identity. Success means AWS accepted the request. */
export const makePutEmailIdentityMailFromAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      putEmailIdentityMailFromAttributesOperation(),
    ),
  );

/** Sends an email message. You can use the Amazon Pinpoint Email API to send two types of messages: */
export const makeSendEmail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(sendEmailOperation()),
  );

/** Add one or more tags (keys and values) to a specified resource. A tag is a label that you optionally define and associate with a resource in Amazon Pinpoint. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria. A resource can have as many as 50 tags. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(tagResourceOperation()),
  );

/** Remove one or more tags (keys and values) from a specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(untagResourceOperation()),
  );

/** Update the configuration of an event destination for a configuration set. Success means AWS accepted the request. */
export const makeUpdateConfigurationSetEventDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(pinpointEmailService)(
      updateConfigurationSetEventDestinationOperation(),
    ),
  );

/** The makePinpointEmailClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makePinpointEmailClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(pinpointEmailService);
    const bindOperationPages = aws.bindOperationPages(pinpointEmailService);
    const getDedicatedIpsOperationDefinition = getDedicatedIpsOperation();
    const listConfigurationSetsOperationDefinition =
      listConfigurationSetsOperation();
    const listDedicatedIpPoolsOperationDefinition =
      listDedicatedIpPoolsOperation();
    const listDeliverabilityTestReportsOperationDefinition =
      listDeliverabilityTestReportsOperation();
    const listDomainDeliverabilityCampaignsOperationDefinition =
      listDomainDeliverabilityCampaignsOperation();
    const listEmailIdentitiesOperationDefinition =
      listEmailIdentitiesOperation();
    return {
      /** Create a configuration set. Configuration sets are groups of rules that you can apply to the emails you send using Amazon Pinpoint. You apply a configuration set to an email by including a reference to the configuration set in the headers of the email. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email. Success means AWS accepted the request. */
      createConfigurationSet: bindOperation(createConfigurationSetOperation()),
      /** Create an event destination. In Amazon Pinpoint, events include message sends, deliveries, opens, clicks, bounces, and complaints. Event destinations are places that you can send information about these events to. For example, you can send event data to Amazon SNS to receive notifications when you receive bounces or complaints, or you can use Amazon Kinesis Data Firehose to stream data to Amazon S3 for long-term storage. Success means AWS accepted the request. */
      createConfigurationSetEventDestination: bindOperation(
        createConfigurationSetEventDestinationOperation(),
      ),
      /** Create a new pool of dedicated IP addresses. A pool can include one or more dedicated IP addresses that are associated with your Amazon Pinpoint account. You can associate a pool with a configuration set. When you send an email that uses that configuration set, Amazon Pinpoint sends it using only the IP addresses in the associated pool. Success means AWS accepted the request. */
      createDedicatedIpPool: bindOperation(createDedicatedIpPoolOperation()),
      /** Create a new predictive inbox placement test. Predictive inbox placement tests can help you predict how your messages will be handled by various email providers around the world. When you perform a predictive inbox placement test, you provide a sample message that contains the content that you plan to send to your customers. Amazon Pinpoint then sends that message to special email addresses spread across several major email providers. After about 24 hours, the test is complete, and you can use the GetDeliverabilityTestReport operation to view the results of the test. */
      createDeliverabilityTestReport: bindOperation(
        createDeliverabilityTestReportOperation(),
      ),
      /** Verifies an email identity for use with Amazon Pinpoint. In Amazon Pinpoint, an identity is an email address or domain that you use when you send email. Before you can use an identity to send email with Amazon Pinpoint, you first have to verify it. By verifying an address, you demonstrate that you're the owner of the address, and that you've given Amazon Pinpoint permission to send email from the address. */
      createEmailIdentity: bindOperation(createEmailIdentityOperation()),
      /** Delete an existing configuration set. Success means AWS accepted the request. */
      deleteConfigurationSet: bindOperation(deleteConfigurationSetOperation()),
      /** Delete an event destination. Success means AWS accepted the request. */
      deleteConfigurationSetEventDestination: bindOperation(
        deleteConfigurationSetEventDestinationOperation(),
      ),
      /** Delete a dedicated IP pool. Success means AWS accepted the request. */
      deleteDedicatedIpPool: bindOperation(deleteDedicatedIpPoolOperation()),
      /** Deletes an email identity that you previously verified for use with Amazon Pinpoint. An identity can be either an email address or a domain name. Success means AWS accepted the request. */
      deleteEmailIdentity: bindOperation(deleteEmailIdentityOperation()),
      /** Obtain information about the email-sending status and capabilities of your Amazon Pinpoint account in the current AWS Region. */
      getAccount: bindOperation(getAccountOperation()),
      /** Retrieve a list of the blacklists that your dedicated IP addresses appear on. */
      getBlacklistReports: bindOperation(getBlacklistReportsOperation()),
      /** Get information about an existing configuration set, including the dedicated IP pool that it's associated with, whether or not it's enabled for sending email, and more. */
      getConfigurationSet: bindOperation(getConfigurationSetOperation()),
      /** Retrieve a list of event destinations that are associated with a configuration set. */
      getConfigurationSetEventDestinations: bindOperation(
        getConfigurationSetEventDestinationsOperation(),
      ),
      /** Get information about a dedicated IP address, including the name of the dedicated IP pool that it's associated with, as well information about the automatic warm-up process for the address. */
      getDedicatedIp: bindOperation(getDedicatedIpOperation()),
      /** List the dedicated IP addresses that are associated with your Amazon Pinpoint account. This call returns one page. Use getDedicatedIpsPages to read subsequent pages. */
      getDedicatedIps: bindOperation(getDedicatedIpsOperationDefinition),
      /** Retrieve information about the status of the Deliverability dashboard for your Amazon Pinpoint account. When the Deliverability dashboard is enabled, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon Pinpoint. You also gain the ability to perform predictive inbox placement tests. */
      getDeliverabilityDashboardOptions: bindOperation(
        getDeliverabilityDashboardOptionsOperation(),
      ),
      /** Retrieve the results of a predictive inbox placement test. */
      getDeliverabilityTestReport: bindOperation(
        getDeliverabilityTestReportOperation(),
      ),
      /** Retrieve all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for (PutDeliverabilityDashboardOption operation). */
      getDomainDeliverabilityCampaign: bindOperation(
        getDomainDeliverabilityCampaignOperation(),
      ),
      /** Retrieve inbox placement and engagement rates for the domains that you use to send email. */
      getDomainStatisticsReport: bindOperation(
        getDomainStatisticsReportOperation(),
      ),
      /** Provides information about a specific identity associated with your Amazon Pinpoint account, including the identity's verification status, its DKIM authentication status, and its custom Mail-From settings. */
      getEmailIdentity: bindOperation(getEmailIdentityOperation()),
      /** List all of the configuration sets associated with your Amazon Pinpoint account in the current region. This call returns one page. Use listConfigurationSetsPages to read subsequent pages. */
      listConfigurationSets: bindOperation(
        listConfigurationSetsOperationDefinition,
      ),
      /** List all of the dedicated IP pools that exist in your Amazon Pinpoint account in the current AWS Region. This call returns one page. Use listDedicatedIpPoolsPages to read subsequent pages. */
      listDedicatedIpPools: bindOperation(
        listDedicatedIpPoolsOperationDefinition,
      ),
      /** Show a list of the predictive inbox placement tests that you've performed, regardless of their statuses. For predictive inbox placement tests that are complete, you can use the GetDeliverabilityTestReport operation to view the results. This call returns one page. Use listDeliverabilityTestReportsPages to read subsequent pages. */
      listDeliverabilityTestReports: bindOperation(
        listDeliverabilityTestReportsOperationDefinition,
      ),
      /** Retrieve deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard (PutDeliverabilityDashboardOption operation) for the domain. This call returns one page. Use listDomainDeliverabilityCampaignsPages to read subsequent pages. */
      listDomainDeliverabilityCampaigns: bindOperation(
        listDomainDeliverabilityCampaignsOperationDefinition,
      ),
      /** Returns a list of all of the email identities that are associated with your Amazon Pinpoint account. An identity can be either an email address or a domain. This operation returns identities that are verified as well as those that aren't. This call returns one page. Use listEmailIdentitiesPages to read subsequent pages. */
      listEmailIdentities: bindOperation(
        listEmailIdentitiesOperationDefinition,
      ),
      /** Retrieve a list of the tags (keys and values) that are associated with a specified resource. A tag is a label that you optionally define and associate with a resource in Amazon Pinpoint. Each tag consists of a required tag key and an optional associated tag value. A tag key is a general label that acts as a category for more specific tag values. A tag value acts as a descriptor within a tag key. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Enable or disable the automatic warm-up feature for dedicated IP addresses. Success means AWS accepted the request. */
      putAccountDedicatedIpWarmupAttributes: bindOperation(
        putAccountDedicatedIpWarmupAttributesOperation(),
      ),
      /** Enable or disable the ability of your account to send email. Success means AWS accepted the request. */
      putAccountSendingAttributes: bindOperation(
        putAccountSendingAttributesOperation(),
      ),
      /** Associate a configuration set with a dedicated IP pool. You can use dedicated IP pools to create groups of dedicated IP addresses for sending specific types of email. Success means AWS accepted the request. */
      putConfigurationSetDeliveryOptions: bindOperation(
        putConfigurationSetDeliveryOptionsOperation(),
      ),
      /** Enable or disable collection of reputation metrics for emails that you send using a particular configuration set in a specific AWS Region. Success means AWS accepted the request. */
      putConfigurationSetReputationOptions: bindOperation(
        putConfigurationSetReputationOptionsOperation(),
      ),
      /** Enable or disable email sending for messages that use a particular configuration set in a specific AWS Region. Success means AWS accepted the request. */
      putConfigurationSetSendingOptions: bindOperation(
        putConfigurationSetSendingOptionsOperation(),
      ),
      /** Specify a custom domain to use for open and click tracking elements in email that you send using Amazon Pinpoint. Success means AWS accepted the request. */
      putConfigurationSetTrackingOptions: bindOperation(
        putConfigurationSetTrackingOptionsOperation(),
      ),
      /** Move a dedicated IP address to an existing dedicated IP pool. Success means AWS accepted the request. */
      putDedicatedIpInPool: bindOperation(putDedicatedIpInPoolOperation()),
      /** The putDedicatedIpWarmupAttributes function calls AWS PutDedicatedIpWarmupAttributes. Success means AWS accepted the request. */
      putDedicatedIpWarmupAttributes: bindOperation(
        putDedicatedIpWarmupAttributesOperation(),
      ),
      /** Enable or disable the Deliverability dashboard for your Amazon Pinpoint account. When you enable the Deliverability dashboard, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email using Amazon Pinpoint. You also gain the ability to perform predictive inbox placement tests. Success means AWS accepted the request. */
      putDeliverabilityDashboardOption: bindOperation(
        putDeliverabilityDashboardOptionOperation(),
      ),
      /** Used to enable or disable DKIM authentication for an email identity. Success means AWS accepted the request. */
      putEmailIdentityDkimAttributes: bindOperation(
        putEmailIdentityDkimAttributesOperation(),
      ),
      /** Used to enable or disable feedback forwarding for an identity. This setting determines what happens when an identity is used to send an email that results in a bounce or complaint event. Success means AWS accepted the request. */
      putEmailIdentityFeedbackAttributes: bindOperation(
        putEmailIdentityFeedbackAttributesOperation(),
      ),
      /** Used to enable or disable the custom Mail-From domain configuration for an email identity. Success means AWS accepted the request. */
      putEmailIdentityMailFromAttributes: bindOperation(
        putEmailIdentityMailFromAttributesOperation(),
      ),
      /** Sends an email message. You can use the Amazon Pinpoint Email API to send two types of messages: */
      sendEmail: bindOperation(sendEmailOperation()),
      /** Add one or more tags (keys and values) to a specified resource. A tag is a label that you optionally define and associate with a resource in Amazon Pinpoint. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria. A resource can have as many as 50 tags. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Remove one or more tags (keys and values) from a specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Update the configuration of an event destination for a configuration set. Success means AWS accepted the request. */
      updateConfigurationSetEventDestination: bindOperation(
        updateConfigurationSetEventDestinationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getDedicatedIpsPages: bindOperationPages(
        getDedicatedIpsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConfigurationSetsPages: bindOperationPages(
        listConfigurationSetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDedicatedIpPoolsPages: bindOperationPages(
        listDedicatedIpPoolsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDeliverabilityTestReportsPages: bindOperationPages(
        listDeliverabilityTestReportsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainDeliverabilityCampaignsPages: bindOperationPages(
        listDomainDeliverabilityCampaignsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEmailIdentitiesPages: bindOperationPages(
        listEmailIdentitiesOperationDefinition,
      ),
    };
  },
);
