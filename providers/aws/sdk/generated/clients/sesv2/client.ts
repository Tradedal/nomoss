import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys } from "effect/Schema";
import { pick } from "effect/Struct";
import {
  AccountSuspendedException,
  AlreadyExistsException,
  AssociateEmailIdentityCertificateRequest,
  BadRequestException,
  BatchGetMetricDataRequest,
  BatchGetMetricDataResponseContent,
  CancelExportJobRequest,
  ConcurrentModificationException,
  ConflictException,
  CreateConfigurationSetEventDestinationRequest,
  CreateConfigurationSetRequest,
  CreateContactListRequest,
  CreateContactRequest,
  CreateCustomVerificationEmailTemplateRequest,
  CreateDedicatedIpPoolRequest,
  CreateDeliverabilityTestReportRequest,
  CreateDeliverabilityTestReportResponseContent,
  CreateDnsSetupUrlRequest,
  CreateDnsSetupUrlResponseContent,
  CreateEmailIdentityPolicyRequest,
  CreateEmailIdentityRequest,
  CreateEmailIdentityResponseContent,
  CreateEmailTemplateRequest,
  CreateExportJobRequest,
  CreateExportJobResponseContent,
  CreateImportJobRequest,
  CreateImportJobResponseContent,
  CreateMultiRegionEndpointRequest,
  CreateMultiRegionEndpointResponseContent,
  CreateTenantRequest,
  CreateTenantResourceAssociationRequest,
  CreateTenantResponseContent,
  DeleteConfigurationSetEventDestinationRequest,
  DeleteConfigurationSetRequest,
  DeleteContactListRequest,
  DeleteContactRequest,
  DeleteCustomVerificationEmailTemplateRequest,
  DeleteDedicatedIpPoolRequest,
  DeleteEmailIdentityPolicyRequest,
  DeleteEmailIdentityRequest,
  DeleteEmailTemplateRequest,
  DeleteMultiRegionEndpointRequest,
  DeleteMultiRegionEndpointResponseContent,
  DeleteSuppressedDestinationRequest,
  DeleteTenantRequest,
  DeleteTenantResourceAssociationRequest,
  DisassociateEmailIdentityCertificateRequest,
  DnsSetupNotSupportedException,
  GetAccountRequest,
  GetAccountResponseContent,
  GetBlacklistReportsRequest,
  GetBlacklistReportsResponseContent,
  GetConfigurationSetEventDestinationsRequest,
  GetConfigurationSetEventDestinationsResponseContent,
  GetConfigurationSetRequest,
  GetConfigurationSetResponseContent,
  GetContactListRequest,
  GetContactListResponseContent,
  GetContactRequest,
  GetContactResponseContent,
  GetCustomVerificationEmailTemplateRequest,
  GetCustomVerificationEmailTemplateResponseContent,
  GetDedicatedIpPoolRequest,
  GetDedicatedIpPoolResponseContent,
  GetDedicatedIpRequest,
  GetDedicatedIpResponseContent,
  GetDedicatedIpsRequest,
  GetDedicatedIpsResponseContent,
  GetDeliverabilityDashboardOptionsRequest,
  GetDeliverabilityDashboardOptionsResponseContent,
  GetDeliverabilityTestReportRequest,
  GetDeliverabilityTestReportResponseContent,
  GetDomainDeliverabilityCampaignRequest,
  GetDomainDeliverabilityCampaignResponseContent,
  GetDomainStatisticsReportRequest,
  GetDomainStatisticsReportResponseContent,
  GetEmailAddressInsightsRequest,
  GetEmailAddressInsightsResponseContent,
  GetEmailIdentityPoliciesRequest,
  GetEmailIdentityPoliciesResponseContent,
  GetEmailIdentityRequest,
  GetEmailIdentityResponseContent,
  GetEmailTemplateRequest,
  GetEmailTemplateResponseContent,
  GetExportJobRequest,
  GetExportJobResponseContent,
  GetHealthRequest,
  GetHealthResponseContent,
  GetImportJobRequest,
  GetImportJobResponseContent,
  GetMessageInsightsRequest,
  GetMessageInsightsResponseContent,
  GetMultiRegionEndpointRequest,
  GetMultiRegionEndpointResponseContent,
  GetRecommendationRequest,
  GetRecommendationResponseContent,
  GetReputationEntityRequest,
  GetReputationEntityResponseContent,
  GetSuppressedDestinationRequest,
  GetSuppressedDestinationResponseContent,
  GetTenantRequest,
  GetTenantResponseContent,
  InternalServiceErrorException,
  InvalidNextTokenException,
  LimitExceededException,
  ListConfigurationSetsRequest,
  ListConfigurationSetsResponseContent,
  ListContactListsRequest,
  ListContactListsResponseContent,
  ListContactsRequest,
  ListContactsResponseContent,
  ListCustomVerificationEmailTemplatesRequest,
  ListCustomVerificationEmailTemplatesResponseContent,
  ListDedicatedIpPoolsRequest,
  ListDedicatedIpPoolsResponseContent,
  ListDeliverabilityTestReportsRequest,
  ListDeliverabilityTestReportsResponseContent,
  ListDomainDeliverabilityCampaignsRequest,
  ListDomainDeliverabilityCampaignsResponseContent,
  ListEmailIdentitiesRequest,
  ListEmailIdentitiesResponseContent,
  ListEmailIdentityCertificatesRequest,
  ListEmailIdentityCertificatesResponseContent,
  ListEmailTemplatesRequest,
  ListEmailTemplatesResponseContent,
  ListExportJobsRequest,
  ListExportJobsResponseContent,
  ListImportJobsRequest,
  ListImportJobsResponseContent,
  ListMultiRegionEndpointsRequest,
  ListMultiRegionEndpointsResponseContent,
  ListRecommendationEventsRequest,
  ListRecommendationEventsResponseContent,
  ListRecommendationsRequest,
  ListRecommendationsResponseContent,
  ListReputationEntitiesRequest,
  ListReputationEntitiesResponseContent,
  ListResourceTenantsRequest,
  ListResourceTenantsResponseContent,
  ListSuppressedDestinationsRequest,
  ListSuppressedDestinationsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListTenantResourcesRequest,
  ListTenantResourcesResponseContent,
  ListTenantsRequest,
  ListTenantsResponseContent,
  MailFromDomainNotVerifiedException,
  MessageRejected,
  NotFoundException,
  PutAccountDedicatedIpWarmupAttributesRequest,
  PutAccountDeliveryAttributesRequest,
  PutAccountDetailsRequest,
  PutAccountPricingAttributesRequest,
  PutAccountSendingAttributesRequest,
  PutAccountSuppressionAttributesRequest,
  PutAccountVdmAttributesRequest,
  PutConfigurationSetArchivingOptionsRequest,
  PutConfigurationSetDeliveryOptionsRequest,
  PutConfigurationSetReputationOptionsRequest,
  PutConfigurationSetSendingOptionsRequest,
  PutConfigurationSetSuppressionOptionsRequest,
  PutConfigurationSetTrackingOptionsRequest,
  PutConfigurationSetVdmOptionsRequest,
  PutDedicatedIpInPoolRequest,
  PutDedicatedIpPoolScalingAttributesRequest,
  PutDedicatedIpWarmupAttributesRequest,
  PutDeliverabilityDashboardOptionRequest,
  PutEmailIdentityConfigurationSetAttributesRequest,
  PutEmailIdentityDkimAttributesRequest,
  PutEmailIdentityDkimSigningAttributesRequest,
  PutEmailIdentityDkimSigningAttributesResponseContent,
  PutEmailIdentityFeedbackAttributesRequest,
  PutEmailIdentityMailFromAttributesRequest,
  PutSuppressedDestinationRequest,
  PutTenantSuppressionAttributesRequest,
  SendBulkEmailRequest,
  SendBulkEmailResponseContent,
  SendCustomVerificationEmailRequest,
  SendCustomVerificationEmailResponseContent,
  SendEmailRequest,
  SendEmailResponseContent,
  SendingPausedException,
  TagResourceRequest,
  TestRenderEmailTemplateRequest,
  TestRenderEmailTemplateResponseContent,
  TooManyRequestsException,
  UntagResourceRequest,
  UpdateConfigurationSetEventDestinationRequest,
  UpdateConfigurationSetRequest,
  UpdateContactListRequest,
  UpdateContactRequest,
  UpdateCustomVerificationEmailTemplateRequest,
  UpdateEmailIdentityPolicyRequest,
  UpdateEmailTemplateRequest,
  UpdateRecommendationRequest,
  UpdateReputationEntityCustomerManagedStatusRequest,
  UpdateReputationEntityPolicyRequest,
} from "./schemas.js";

export const seSv2Service: AwsServiceDefinition = {
  service: "com.amazonaws.sesv2#SimpleEmailService_v2",
  version: "2019-09-27",
  protocol: "restJson1",
  signingName: "ses",
  routes: [
    {
      operations: [
        "AssociateEmailIdentityCertificate",
        "BatchGetMetricData",
        "CancelExportJob",
        "CreateConfigurationSet",
        "CreateConfigurationSetEventDestination",
        "CreateContact",
        "CreateContactList",
        "CreateCustomVerificationEmailTemplate",
        "CreateDedicatedIpPool",
        "CreateDeliverabilityTestReport",
        "CreateDnsSetupUrl",
        "CreateEmailIdentity",
        "CreateEmailIdentityPolicy",
        "CreateEmailTemplate",
        "CreateExportJob",
        "CreateImportJob",
        "CreateMultiRegionEndpoint",
        "CreateTenant",
        "CreateTenantResourceAssociation",
        "DeleteConfigurationSet",
        "DeleteConfigurationSetEventDestination",
        "DeleteContact",
        "DeleteContactList",
        "DeleteCustomVerificationEmailTemplate",
        "DeleteDedicatedIpPool",
        "DeleteEmailIdentity",
        "DeleteEmailIdentityPolicy",
        "DeleteEmailTemplate",
        "DeleteMultiRegionEndpoint",
        "DeleteSuppressedDestination",
        "DeleteTenant",
        "DeleteTenantResourceAssociation",
        "DisassociateEmailIdentityCertificate",
        "GetAccount",
        "GetBlacklistReports",
        "GetConfigurationSet",
        "GetConfigurationSetEventDestinations",
        "GetContact",
        "GetContactList",
        "GetCustomVerificationEmailTemplate",
        "GetDedicatedIp",
        "GetDedicatedIpPool",
        "GetDedicatedIps",
        "GetDeliverabilityDashboardOptions",
        "GetDeliverabilityTestReport",
        "GetDomainDeliverabilityCampaign",
        "GetDomainStatisticsReport",
        "GetEmailAddressInsights",
        "GetEmailIdentity",
        "GetEmailIdentityPolicies",
        "GetEmailTemplate",
        "GetExportJob",
        "GetHealth",
        "GetImportJob",
        "GetMessageInsights",
        "GetMultiRegionEndpoint",
        "GetRecommendation",
        "GetReputationEntity",
        "GetSuppressedDestination",
        "GetTenant",
        "ListConfigurationSets",
        "ListContactLists",
        "ListContacts",
        "ListCustomVerificationEmailTemplates",
        "ListDedicatedIpPools",
        "ListDeliverabilityTestReports",
        "ListDomainDeliverabilityCampaigns",
        "ListEmailIdentities",
        "ListEmailIdentityCertificates",
        "ListEmailTemplates",
        "ListExportJobs",
        "ListImportJobs",
        "ListMultiRegionEndpoints",
        "ListRecommendationEvents",
        "ListRecommendations",
        "ListReputationEntities",
        "ListResourceTenants",
        "ListSuppressedDestinations",
        "ListTagsForResource",
        "ListTenantResources",
        "ListTenants",
        "PutAccountDedicatedIpWarmupAttributes",
        "PutAccountDeliveryAttributes",
        "PutAccountDetails",
        "PutAccountPricingAttributes",
        "PutAccountSendingAttributes",
        "PutAccountSuppressionAttributes",
        "PutAccountVdmAttributes",
        "PutConfigurationSetArchivingOptions",
        "PutConfigurationSetDeliveryOptions",
        "PutConfigurationSetReputationOptions",
        "PutConfigurationSetSendingOptions",
        "PutConfigurationSetSuppressionOptions",
        "PutConfigurationSetTrackingOptions",
        "PutConfigurationSetVdmOptions",
        "PutDedicatedIpInPool",
        "PutDedicatedIpPoolScalingAttributes",
        "PutDedicatedIpWarmupAttributes",
        "PutDeliverabilityDashboardOption",
        "PutEmailIdentityConfigurationSetAttributes",
        "PutEmailIdentityDkimAttributes",
        "PutEmailIdentityDkimSigningAttributes",
        "PutEmailIdentityFeedbackAttributes",
        "PutEmailIdentityMailFromAttributes",
        "PutSuppressedDestination",
        "PutTenantSuppressionAttributes",
        "SendCustomVerificationEmail",
        "TagResource",
        "TestRenderEmailTemplate",
        "UntagResource",
        "UpdateConfigurationSet",
        "UpdateConfigurationSetEventDestination",
        "UpdateContact",
        "UpdateContactList",
        "UpdateCustomVerificationEmailTemplate",
        "UpdateEmailIdentityPolicy",
        "UpdateEmailTemplate",
        "UpdateRecommendation",
        "UpdateReputationEntityCustomerManagedStatus",
        "UpdateReputationEntityPolicy",
      ],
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
    },
    {
      operations: ["SendBulkEmail", "SendEmail"],
      routes: {
        _tag: "OptionalHost",
        member: "EndpointId",
        absent: {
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
        present: {
          standard: [
            {
              locations: ["aws"],
              url: "https://{member}.endpoints.email.amazonaws.com",
              authScheme: "sigv4a",
              signingRegionSet: ["*"],
            },
            {
              locations: ["aws-us-gov"],
              url: "https://{member}.endpoints.email.us-gov.amazonaws.com",
              authScheme: "sigv4a",
              signingRegionSet: ["*"],
            },
            {
              locations: ["aws-cn"],
              url: "https://{member}.endpoints.email.amazonaws.com.cn",
              authScheme: "sigv4a",
              signingRegionSet: ["*"],
            },
            {
              locations: ["aws-iso"],
              url: "https://{member}.endpoints.email.c2s.ic.gov",
              authScheme: "sigv4a",
              signingRegionSet: ["*"],
            },
            {
              locations: ["aws-iso-b"],
              url: "https://{member}.endpoints.email.sc2s.sgov.gov",
              authScheme: "sigv4a",
              signingRegionSet: ["*"],
            },
            {
              locations: ["aws-iso-f"],
              url: "https://{member}.endpoints.email.csp.hci.ic.gov",
              authScheme: "sigv4a",
              signingRegionSet: ["*"],
            },
            {
              locations: ["aws-eusc"],
              url: "https://{member}.endpoints.email.amazonaws.eu",
              authScheme: "sigv4a",
              signingRegionSet: ["*"],
            },
          ],
          fips: [],
          dualStack: [
            {
              locations: ["aws"],
              url: "https://{member}.endpoints.email.global.api.aws",
              authScheme: "sigv4a",
              signingRegionSet: ["*"],
            },
            {
              locations: ["aws-us-gov"],
              url: "https://{member}.endpoints.email.us-gov.api.aws",
              authScheme: "sigv4a",
              signingRegionSet: ["*"],
            },
            {
              locations: ["aws-cn"],
              url: "https://{member}.endpoints.email.global.api.amazonwebservices.com.cn",
              authScheme: "sigv4a",
              signingRegionSet: ["*"],
            },
            {
              locations: ["aws-iso"],
              url: "https://{member}.endpoints.email.global.api.aws.ic.gov",
              authScheme: "sigv4a",
              signingRegionSet: ["*"],
            },
            {
              locations: ["aws-iso-b"],
              url: "https://{member}.endpoints.email.global.api.aws.scloud",
              authScheme: "sigv4a",
              signingRegionSet: ["*"],
            },
            {
              locations: ["aws-iso-f"],
              url: "https://{member}.endpoints.email.global.api.aws.hci.ic.gov",
              authScheme: "sigv4a",
              signingRegionSet: ["*"],
            },
            {
              locations: ["aws-eusc"],
              url: "https://{member}.endpoints.email.global.api.amazonwebservices.eu",
              authScheme: "sigv4a",
              signingRegionSet: ["*"],
            },
          ],
          fipsDualStack: [],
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
              authScheme: "sigv4a",
              signingRegionSet: ["*"],
            },
          ],
          customDualStack: [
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
              authScheme: "sigv4a",
              signingRegionSet: ["*"],
            },
          ],
        },
      },
    },
  ],
};

const seSv2ErrorAlreadyExistsException = {
  name: "AlreadyExistsException",
  retryable: null,
  schema: AlreadyExistsException,
};

const seSv2ErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: BadRequestException,
};

const seSv2ErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: NotFoundException,
};

const seSv2ErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: TooManyRequestsException,
};

const seSv2ErrorInternalServiceErrorException = {
  name: "InternalServiceErrorException",
  retryable: null,
  schema: InternalServiceErrorException,
};

const seSv2ErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: ConcurrentModificationException,
};

const seSv2ErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const seSv2ErrorAccountSuspendedException = {
  name: "AccountSuspendedException",
  retryable: null,
  schema: AccountSuspendedException,
};

const seSv2ErrorMailFromDomainNotVerifiedException = {
  name: "MailFromDomainNotVerifiedException",
  retryable: null,
  schema: MailFromDomainNotVerifiedException,
};

const seSv2ErrorMessageRejected = {
  name: "MessageRejected",
  retryable: null,
  schema: MessageRejected,
};

const seSv2ErrorSendingPausedException = {
  name: "SendingPausedException",
  retryable: null,
  schema: SendingPausedException,
};

const seSv2ErrorDnsSetupNotSupportedException = {
  name: "DnsSetupNotSupportedException",
  retryable: null,
  schema: DnsSetupNotSupportedException,
};

const seSv2ErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: InvalidNextTokenException,
};

const seSv2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const associateEmailIdentityCertificateOperation = () =>
  ({
    name: "AssociateEmailIdentityCertificate",
    method: "POST",
    path: "/v2/email/identity/certificates",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: AssociateEmailIdentityCertificateRequest.mapFields(
        pick(["FromAddress", "EmailIdentity", "CertificateArn"]),
      ),
    },
    input: AssociateEmailIdentityCertificateRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorAlreadyExistsException,
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const batchGetMetricDataOperation = () =>
  ({
    name: "BatchGetMetricData",
    method: "POST",
    path: "/v2/email/metrics/batch",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: BatchGetMetricDataRequest.mapFields(pick(["Queries"])),
    },
    input: BatchGetMetricDataRequest,
    output: BatchGetMetricDataResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorInternalServiceErrorException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const cancelExportJobOperation = () =>
  ({
    name: "CancelExportJob",
    method: "PUT",
    path: "/v2/email/export-jobs/:JobId/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CancelExportJobRequest.mapFields(pick(["JobId"])),
    },
    input: CancelExportJobRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const createConfigurationSetOperation = () =>
  ({
    name: "CreateConfigurationSet",
    method: "POST",
    path: "/v2/email/configuration-sets",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateConfigurationSetRequest.mapFields(
        pick([
          "SendingOptions",
          "SuppressionOptions",
          "TrackingOptions",
          "MessageSecurityOptions",
          "ConfigurationSetName",
          "ReputationOptions",
          "VdmOptions",
          "ArchivingOptions",
          "ContactListOptions",
          "DeliveryOptions",
          "Tags",
        ]),
      ),
    },
    input: CreateConfigurationSetRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorAlreadyExistsException,
      seSv2ErrorBadRequestException,
      seSv2ErrorConcurrentModificationException,
      seSv2ErrorLimitExceededException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const createConfigurationSetEventDestinationOperation = () =>
  ({
    name: "CreateConfigurationSetEventDestination",
    method: "POST",
    path: "/v2/email/configuration-sets/:ConfigurationSetName/event-destinations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateConfigurationSetEventDestinationRequest.mapFields(
        pick(["ConfigurationSetName"]),
      ),
      payload: CreateConfigurationSetEventDestinationRequest.mapFields(
        pick(["EventDestinationName", "EventDestination"]),
      ),
    },
    input: CreateConfigurationSetEventDestinationRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorAlreadyExistsException,
      seSv2ErrorBadRequestException,
      seSv2ErrorLimitExceededException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const createContactOperation = () =>
  ({
    name: "CreateContact",
    method: "POST",
    path: "/v2/email/contact-lists/:ContactListName/contacts",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateContactRequest.mapFields(pick(["ContactListName"])),
      payload: CreateContactRequest.mapFields(
        pick([
          "AttributesData",
          "TopicPreferences",
          "UnsubscribeAll",
          "EmailAddress",
          "DefaultSubscriptionStatus",
        ]),
      ),
    },
    input: CreateContactRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorAlreadyExistsException,
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const createContactListOperation = () =>
  ({
    name: "CreateContactList",
    method: "POST",
    path: "/v2/email/contact-lists",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateContactListRequest.mapFields(
        pick([
          "Topics",
          "Description",
          "ContactListName",
          "AttributesSchema",
          "Tags",
        ]),
      ),
    },
    input: CreateContactListRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorAlreadyExistsException,
      seSv2ErrorBadRequestException,
      seSv2ErrorLimitExceededException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const createCustomVerificationEmailTemplateOperation = () =>
  ({
    name: "CreateCustomVerificationEmailTemplate",
    method: "POST",
    path: "/v2/email/custom-verification-email-templates",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateCustomVerificationEmailTemplateRequest.mapFields(
        pick([
          "FromEmailAddress",
          "TemplateContent",
          "SuccessRedirectionURL",
          "TemplateName",
          "FailureRedirectionURL",
          "TemplateSubject",
          "Tags",
        ]),
      ),
    },
    input: CreateCustomVerificationEmailTemplateRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorAlreadyExistsException,
      seSv2ErrorBadRequestException,
      seSv2ErrorLimitExceededException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const createDedicatedIpPoolOperation = () =>
  ({
    name: "CreateDedicatedIpPool",
    method: "POST",
    path: "/v2/email/dedicated-ip-pools",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateDedicatedIpPoolRequest.mapFields(
        pick(["PoolName", "ScalingMode", "Tags"]),
      ),
    },
    input: CreateDedicatedIpPoolRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorAlreadyExistsException,
      seSv2ErrorBadRequestException,
      seSv2ErrorConcurrentModificationException,
      seSv2ErrorLimitExceededException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const createDeliverabilityTestReportOperation = () =>
  ({
    name: "CreateDeliverabilityTestReport",
    method: "POST",
    path: "/v2/email/deliverability-dashboard/test",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateDeliverabilityTestReportRequest.mapFields(
        pick(["FromEmailAddress", "ReportName", "Content", "Tags"]),
      ),
    },
    input: CreateDeliverabilityTestReportRequest,
    output: CreateDeliverabilityTestReportResponseContent,
    errors: [
      seSv2ErrorAccountSuspendedException,
      seSv2ErrorBadRequestException,
      seSv2ErrorConcurrentModificationException,
      seSv2ErrorLimitExceededException,
      seSv2ErrorMailFromDomainNotVerifiedException,
      seSv2ErrorMessageRejected,
      seSv2ErrorNotFoundException,
      seSv2ErrorSendingPausedException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const createDnsSetupUrlOperation = () =>
  ({
    name: "CreateDnsSetupUrl",
    method: "POST",
    path: "/v2/email/identities/:EmailIdentity/dns-setup-url",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateDnsSetupUrlRequest.mapFields(pick(["EmailIdentity"])),
      payload: CreateDnsSetupUrlRequest.mapFields(
        pick(["Tracking", "MailFrom", "Dmarc", "Dkim", "Bimi"]),
      ),
    },
    input: CreateDnsSetupUrlRequest,
    output: CreateDnsSetupUrlResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorDnsSetupNotSupportedException,
      seSv2ErrorInternalServiceErrorException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const createEmailIdentityOperation = () =>
  ({
    name: "CreateEmailIdentity",
    method: "POST",
    path: "/v2/email/identities",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateEmailIdentityRequest.mapFields(
        pick([
          "EmailIdentity",
          "DkimSigningAttributes",
          "ConfigurationSetName",
          "Tags",
        ]),
      ),
    },
    input: CreateEmailIdentityRequest,
    output: CreateEmailIdentityResponseContent,
    errors: [
      seSv2ErrorAlreadyExistsException,
      seSv2ErrorBadRequestException,
      seSv2ErrorConcurrentModificationException,
      seSv2ErrorLimitExceededException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const createEmailIdentityPolicyOperation = () =>
  ({
    name: "CreateEmailIdentityPolicy",
    method: "POST",
    path: "/v2/email/identities/:EmailIdentity/policies/:PolicyName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateEmailIdentityPolicyRequest.mapFields(
        pick(["EmailIdentity", "PolicyName"]),
      ),
      payload: CreateEmailIdentityPolicyRequest.mapFields(pick(["Policy"])),
    },
    input: CreateEmailIdentityPolicyRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorAlreadyExistsException,
      seSv2ErrorBadRequestException,
      seSv2ErrorLimitExceededException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const createEmailTemplateOperation = () =>
  ({
    name: "CreateEmailTemplate",
    method: "POST",
    path: "/v2/email/templates",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateEmailTemplateRequest.mapFields(
        pick(["TemplateContent", "TemplateName", "Tags"]),
      ),
    },
    input: CreateEmailTemplateRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorAlreadyExistsException,
      seSv2ErrorBadRequestException,
      seSv2ErrorLimitExceededException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const createExportJobOperation = () =>
  ({
    name: "CreateExportJob",
    method: "POST",
    path: "/v2/email/export-jobs",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateExportJobRequest.mapFields(
        pick(["ExportDataSource", "ExportDestination"]),
      ),
    },
    input: CreateExportJobRequest,
    output: CreateExportJobResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorLimitExceededException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const createImportJobOperation = () =>
  ({
    name: "CreateImportJob",
    method: "POST",
    path: "/v2/email/import-jobs",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateImportJobRequest.mapFields(
        pick(["ImportDestination", "ImportDataSource"]),
      ),
    },
    input: CreateImportJobRequest,
    output: CreateImportJobResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorLimitExceededException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const createMultiRegionEndpointOperation = () =>
  ({
    name: "CreateMultiRegionEndpoint",
    method: "POST",
    path: "/v2/email/multi-region-endpoints",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateMultiRegionEndpointRequest.mapFields(
        pick(["Details", "EndpointName", "Tags"]),
      ),
    },
    input: CreateMultiRegionEndpointRequest,
    output: CreateMultiRegionEndpointResponseContent,
    errors: [
      seSv2ErrorAlreadyExistsException,
      seSv2ErrorBadRequestException,
      seSv2ErrorLimitExceededException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const createTenantOperation = () =>
  ({
    name: "CreateTenant",
    method: "POST",
    path: "/v2/email/tenants",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateTenantRequest.mapFields(
        pick(["SuppressionAttributes", "TenantName", "Tags"]),
      ),
    },
    input: CreateTenantRequest,
    output: CreateTenantResponseContent,
    errors: [
      seSv2ErrorAlreadyExistsException,
      seSv2ErrorBadRequestException,
      seSv2ErrorLimitExceededException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const createTenantResourceAssociationOperation = () =>
  ({
    name: "CreateTenantResourceAssociation",
    method: "POST",
    path: "/v2/email/tenants/resources",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateTenantResourceAssociationRequest.mapFields(
        pick(["ResourceArn", "TenantName"]),
      ),
    },
    input: CreateTenantResourceAssociationRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorAlreadyExistsException,
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteConfigurationSetOperation = () =>
  ({
    name: "DeleteConfigurationSet",
    method: "DELETE",
    path: "/v2/email/configuration-sets/:ConfigurationSetName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteConfigurationSetRequest.mapFields(
        pick(["ConfigurationSetName"]),
      ),
    },
    input: DeleteConfigurationSetRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorConcurrentModificationException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteConfigurationSetEventDestinationOperation = () =>
  ({
    name: "DeleteConfigurationSetEventDestination",
    method: "DELETE",
    path: "/v2/email/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteConfigurationSetEventDestinationRequest.mapFields(
        pick(["EventDestinationName", "ConfigurationSetName"]),
      ),
    },
    input: DeleteConfigurationSetEventDestinationRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteContactOperation = () =>
  ({
    name: "DeleteContact",
    method: "DELETE",
    path: "/v2/email/contact-lists/:ContactListName/contacts/:EmailAddress",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteContactRequest.mapFields(
        pick(["ContactListName", "EmailAddress"]),
      ),
    },
    input: DeleteContactRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteContactListOperation = () =>
  ({
    name: "DeleteContactList",
    method: "DELETE",
    path: "/v2/email/contact-lists/:ContactListName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteContactListRequest.mapFields(pick(["ContactListName"])),
    },
    input: DeleteContactListRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorConcurrentModificationException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteCustomVerificationEmailTemplateOperation = () =>
  ({
    name: "DeleteCustomVerificationEmailTemplate",
    method: "DELETE",
    path: "/v2/email/custom-verification-email-templates/:TemplateName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteCustomVerificationEmailTemplateRequest.mapFields(
        pick(["TemplateName"]),
      ),
    },
    input: DeleteCustomVerificationEmailTemplateRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteDedicatedIpPoolOperation = () =>
  ({
    name: "DeleteDedicatedIpPool",
    method: "DELETE",
    path: "/v2/email/dedicated-ip-pools/:PoolName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteDedicatedIpPoolRequest.mapFields(pick(["PoolName"])),
    },
    input: DeleteDedicatedIpPoolRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorConcurrentModificationException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteEmailIdentityOperation = () =>
  ({
    name: "DeleteEmailIdentity",
    method: "DELETE",
    path: "/v2/email/identities/:EmailIdentity",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteEmailIdentityRequest.mapFields(pick(["EmailIdentity"])),
    },
    input: DeleteEmailIdentityRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorConcurrentModificationException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteEmailIdentityPolicyOperation = () =>
  ({
    name: "DeleteEmailIdentityPolicy",
    method: "DELETE",
    path: "/v2/email/identities/:EmailIdentity/policies/:PolicyName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteEmailIdentityPolicyRequest.mapFields(
        pick(["EmailIdentity", "PolicyName"]),
      ),
    },
    input: DeleteEmailIdentityPolicyRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteEmailTemplateOperation = () =>
  ({
    name: "DeleteEmailTemplate",
    method: "DELETE",
    path: "/v2/email/templates/:TemplateName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteEmailTemplateRequest.mapFields(pick(["TemplateName"])),
    },
    input: DeleteEmailTemplateRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteMultiRegionEndpointOperation = () =>
  ({
    name: "DeleteMultiRegionEndpoint",
    method: "DELETE",
    path: "/v2/email/multi-region-endpoints/:EndpointName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteMultiRegionEndpointRequest.mapFields(
        pick(["EndpointName"]),
      ),
    },
    input: DeleteMultiRegionEndpointRequest,
    output: DeleteMultiRegionEndpointResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorConcurrentModificationException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteSuppressedDestinationOperation = () =>
  ({
    name: "DeleteSuppressedDestination",
    method: "DELETE",
    path: "/v2/email/suppression/addresses/:EmailAddress",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteSuppressedDestinationRequest.mapFields(
        pick(["EmailAddress"]),
      ),
      query: DeleteSuppressedDestinationRequest.mapFields(pick(["TenantName"])),
    },
    input: DeleteSuppressedDestinationRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteTenantOperation = () =>
  ({
    name: "DeleteTenant",
    method: "POST",
    path: "/v2/email/tenants/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteTenantRequest.mapFields(pick(["TenantName"])),
    },
    input: DeleteTenantRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const deleteTenantResourceAssociationOperation = () =>
  ({
    name: "DeleteTenantResourceAssociation",
    method: "POST",
    path: "/v2/email/tenants/resources/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteTenantResourceAssociationRequest.mapFields(
        pick(["ResourceArn", "TenantName"]),
      ),
    },
    input: DeleteTenantResourceAssociationRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const disassociateEmailIdentityCertificateOperation = () =>
  ({
    name: "DisassociateEmailIdentityCertificate",
    method: "POST",
    path: "/v2/email/identity/certificates/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DisassociateEmailIdentityCertificateRequest.mapFields(
        pick(["FromAddress", "EmailIdentity"]),
      ),
    },
    input: DisassociateEmailIdentityCertificateRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getAccountOperation = () =>
  ({
    name: "GetAccount",
    method: "GET",
    path: "/v2/email/account",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: GetAccountRequest,
    output: GetAccountResponseContent,
    errors: [seSv2ErrorBadRequestException, seSv2ErrorTooManyRequestsException],
  }) as const;

const getBlacklistReportsOperation = () =>
  ({
    name: "GetBlacklistReports",
    method: "GET",
    path: "/v2/email/deliverability-dashboard/blacklist-report",
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetBlacklistReportsRequest.mapFields(pick(["BlacklistItemNames"])),
    },
    input: GetBlacklistReportsRequest,
    output: GetBlacklistReportsResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getConfigurationSetOperation = () =>
  ({
    name: "GetConfigurationSet",
    method: "GET",
    path: "/v2/email/configuration-sets/:ConfigurationSetName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetConfigurationSetRequest.mapFields(
        pick(["ConfigurationSetName"]),
      ),
    },
    input: GetConfigurationSetRequest,
    output: GetConfigurationSetResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getConfigurationSetEventDestinationsOperation = () =>
  ({
    name: "GetConfigurationSetEventDestinations",
    method: "GET",
    path: "/v2/email/configuration-sets/:ConfigurationSetName/event-destinations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetConfigurationSetEventDestinationsRequest.mapFields(
        pick(["ConfigurationSetName"]),
      ),
    },
    input: GetConfigurationSetEventDestinationsRequest,
    output: GetConfigurationSetEventDestinationsResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getContactOperation = () =>
  ({
    name: "GetContact",
    method: "GET",
    path: "/v2/email/contact-lists/:ContactListName/contacts/:EmailAddress",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetContactRequest.mapFields(
        pick(["ContactListName", "EmailAddress"]),
      ),
    },
    input: GetContactRequest,
    output: GetContactResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getContactListOperation = () =>
  ({
    name: "GetContactList",
    method: "GET",
    path: "/v2/email/contact-lists/:ContactListName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetContactListRequest.mapFields(pick(["ContactListName"])),
    },
    input: GetContactListRequest,
    output: GetContactListResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getCustomVerificationEmailTemplateOperation = () =>
  ({
    name: "GetCustomVerificationEmailTemplate",
    method: "GET",
    path: "/v2/email/custom-verification-email-templates/:TemplateName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCustomVerificationEmailTemplateRequest.mapFields(
        pick(["TemplateName"]),
      ),
    },
    input: GetCustomVerificationEmailTemplateRequest,
    output: GetCustomVerificationEmailTemplateResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getDedicatedIpOperation = () =>
  ({
    name: "GetDedicatedIp",
    method: "GET",
    path: "/v2/email/dedicated-ips/:Ip",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDedicatedIpRequest.mapFields(pick(["Ip"])),
    },
    input: GetDedicatedIpRequest,
    output: GetDedicatedIpResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getDedicatedIpPoolOperation = () =>
  ({
    name: "GetDedicatedIpPool",
    method: "GET",
    path: "/v2/email/dedicated-ip-pools/:PoolName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDedicatedIpPoolRequest.mapFields(pick(["PoolName"])),
    },
    input: GetDedicatedIpPoolRequest,
    output: GetDedicatedIpPoolResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getDedicatedIpsOperation = () =>
  ({
    name: "GetDedicatedIps",
    method: "GET",
    path: "/v2/email/dedicated-ips",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: GetDedicatedIpsRequest.mapFields(
        pick(["NextToken", "PageSize", "PoolName"]),
      ),
    },
    input: GetDedicatedIpsRequest,
    output: GetDedicatedIpsResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getDeliverabilityDashboardOptionsOperation = () =>
  ({
    name: "GetDeliverabilityDashboardOptions",
    method: "GET",
    path: "/v2/email/deliverability-dashboard",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: GetDeliverabilityDashboardOptionsRequest,
    output: GetDeliverabilityDashboardOptionsResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorLimitExceededException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getDeliverabilityTestReportOperation = () =>
  ({
    name: "GetDeliverabilityTestReport",
    method: "GET",
    path: "/v2/email/deliverability-dashboard/test-reports/:ReportId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDeliverabilityTestReportRequest.mapFields(pick(["ReportId"])),
    },
    input: GetDeliverabilityTestReportRequest,
    output: GetDeliverabilityTestReportResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getDomainDeliverabilityCampaignOperation = () =>
  ({
    name: "GetDomainDeliverabilityCampaign",
    method: "GET",
    path: "/v2/email/deliverability-dashboard/campaigns/:CampaignId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDomainDeliverabilityCampaignRequest.mapFields(
        pick(["CampaignId"]),
      ),
    },
    input: GetDomainDeliverabilityCampaignRequest,
    output: GetDomainDeliverabilityCampaignResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getDomainStatisticsReportOperation = () =>
  ({
    name: "GetDomainStatisticsReport",
    method: "GET",
    path: "/v2/email/deliverability-dashboard/statistics-report/:Domain",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDomainStatisticsReportRequest.mapFields(pick(["Domain"])),
      query: GetDomainStatisticsReportRequest.mapFields(
        pick(["StartDate", "EndDate"]),
      ),
    },
    input: GetDomainStatisticsReportRequest,
    output: GetDomainStatisticsReportResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getEmailAddressInsightsOperation = () =>
  ({
    name: "GetEmailAddressInsights",
    method: "POST",
    path: "/v2/email/email-address-insights",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetEmailAddressInsightsRequest.mapFields(pick(["EmailAddress"])),
    },
    input: GetEmailAddressInsightsRequest,
    output: GetEmailAddressInsightsResponseContent,
    errors: [seSv2ErrorBadRequestException, seSv2ErrorTooManyRequestsException],
  }) as const;

const getEmailIdentityOperation = () =>
  ({
    name: "GetEmailIdentity",
    method: "GET",
    path: "/v2/email/identities/:EmailIdentity",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetEmailIdentityRequest.mapFields(pick(["EmailIdentity"])),
    },
    input: GetEmailIdentityRequest,
    output: GetEmailIdentityResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getEmailIdentityPoliciesOperation = () =>
  ({
    name: "GetEmailIdentityPolicies",
    method: "GET",
    path: "/v2/email/identities/:EmailIdentity/policies",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetEmailIdentityPoliciesRequest.mapFields(
        pick(["EmailIdentity"]),
      ),
    },
    input: GetEmailIdentityPoliciesRequest,
    output: GetEmailIdentityPoliciesResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getEmailTemplateOperation = () =>
  ({
    name: "GetEmailTemplate",
    method: "GET",
    path: "/v2/email/templates/:TemplateName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetEmailTemplateRequest.mapFields(pick(["TemplateName"])),
    },
    input: GetEmailTemplateRequest,
    output: GetEmailTemplateResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getExportJobOperation = () =>
  ({
    name: "GetExportJob",
    method: "GET",
    path: "/v2/email/export-jobs/:JobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetExportJobRequest.mapFields(pick(["JobId"])),
    },
    input: GetExportJobRequest,
    output: GetExportJobResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getHealthOperation = () =>
  ({
    name: "GetHealth",
    method: "GET",
    path: "/v2/email/vdm/health",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: GetHealthRequest,
    output: GetHealthResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorInternalServiceErrorException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getImportJobOperation = () =>
  ({
    name: "GetImportJob",
    method: "GET",
    path: "/v2/email/import-jobs/:JobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetImportJobRequest.mapFields(pick(["JobId"])),
    },
    input: GetImportJobRequest,
    output: GetImportJobResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getMessageInsightsOperation = () =>
  ({
    name: "GetMessageInsights",
    method: "GET",
    path: "/v2/email/insights/:MessageId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetMessageInsightsRequest.mapFields(pick(["MessageId"])),
    },
    input: GetMessageInsightsRequest,
    output: GetMessageInsightsResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getMultiRegionEndpointOperation = () =>
  ({
    name: "GetMultiRegionEndpoint",
    method: "GET",
    path: "/v2/email/multi-region-endpoints/:EndpointName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetMultiRegionEndpointRequest.mapFields(pick(["EndpointName"])),
    },
    input: GetMultiRegionEndpointRequest,
    output: GetMultiRegionEndpointResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getRecommendationOperation = () =>
  ({
    name: "GetRecommendation",
    method: "GET",
    path: "/v2/email/vdm/recommendations/:RecommendationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetRecommendationRequest.mapFields(pick(["RecommendationId"])),
    },
    input: GetRecommendationRequest,
    output: GetRecommendationResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorInternalServiceErrorException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getReputationEntityOperation = () =>
  ({
    name: "GetReputationEntity",
    method: "GET",
    path: "/v2/email/reputation/entities/:ReputationEntityType/:ReputationEntityReference",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetReputationEntityRequest.mapFields(
        pick(["ReputationEntityType", "ReputationEntityReference"]),
      ),
    },
    input: GetReputationEntityRequest,
    output: GetReputationEntityResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getSuppressedDestinationOperation = () =>
  ({
    name: "GetSuppressedDestination",
    method: "GET",
    path: "/v2/email/suppression/addresses/:EmailAddress",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetSuppressedDestinationRequest.mapFields(pick(["EmailAddress"])),
      query: GetSuppressedDestinationRequest.mapFields(pick(["TenantName"])),
    },
    input: GetSuppressedDestinationRequest,
    output: GetSuppressedDestinationResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const getTenantOperation = () =>
  ({
    name: "GetTenant",
    method: "POST",
    path: "/v2/email/tenants/get",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetTenantRequest.mapFields(pick(["TenantName"])),
    },
    input: GetTenantRequest,
    output: GetTenantResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const listConfigurationSetsOperation = () =>
  ({
    name: "ListConfigurationSets",
    method: "POST",
    path: "/v2/email/list-configuration-sets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListConfigurationSetsRequest.mapFields(
        pick(["NextToken", "PageSize", "Filter"]),
      ),
    },
    input: ListConfigurationSetsRequest,
    output: ListConfigurationSetsResponseContent,
    errors: [seSv2ErrorBadRequestException, seSv2ErrorTooManyRequestsException],
  }) as const;

const listContactListsOperation = () =>
  ({
    name: "ListContactLists",
    method: "GET",
    path: "/v2/email/contact-lists",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListContactListsRequest.mapFields(pick(["PageSize", "NextToken"])),
    },
    input: ListContactListsRequest,
    output: ListContactListsResponseContent,
    errors: [seSv2ErrorBadRequestException, seSv2ErrorTooManyRequestsException],
  }) as const;

const listContactsOperation = () =>
  ({
    name: "ListContacts",
    method: "POST",
    path: "/v2/email/contact-lists/:ContactListName/contacts/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListContactsRequest.mapFields(pick(["ContactListName"])),
      payload: ListContactsRequest.mapFields(
        pick(["PageSize", "NextToken", "Filter", "AttributesToGet"]),
      ),
    },
    input: ListContactsRequest,
    output: ListContactsResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const listCustomVerificationEmailTemplatesOperation = () =>
  ({
    name: "ListCustomVerificationEmailTemplates",
    method: "GET",
    path: "/v2/email/custom-verification-email-templates",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListCustomVerificationEmailTemplatesRequest.mapFields(
        pick(["NextToken", "PageSize"]),
      ),
    },
    input: ListCustomVerificationEmailTemplatesRequest,
    output: ListCustomVerificationEmailTemplatesResponseContent,
    errors: [seSv2ErrorBadRequestException, seSv2ErrorTooManyRequestsException],
  }) as const;

const listDedicatedIpPoolsOperation = () =>
  ({
    name: "ListDedicatedIpPools",
    method: "GET",
    path: "/v2/email/dedicated-ip-pools",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListDedicatedIpPoolsRequest.mapFields(
        pick(["NextToken", "PageSize"]),
      ),
    },
    input: ListDedicatedIpPoolsRequest,
    output: ListDedicatedIpPoolsResponseContent,
    errors: [seSv2ErrorBadRequestException, seSv2ErrorTooManyRequestsException],
  }) as const;

const listDeliverabilityTestReportsOperation = () =>
  ({
    name: "ListDeliverabilityTestReports",
    method: "GET",
    path: "/v2/email/deliverability-dashboard/test-reports",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListDeliverabilityTestReportsRequest.mapFields(
        pick(["NextToken", "PageSize"]),
      ),
    },
    input: ListDeliverabilityTestReportsRequest,
    output: ListDeliverabilityTestReportsResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const listDomainDeliverabilityCampaignsOperation = () =>
  ({
    name: "ListDomainDeliverabilityCampaigns",
    method: "GET",
    path: "/v2/email/deliverability-dashboard/domains/:SubscribedDomain/campaigns",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDomainDeliverabilityCampaignsRequest.mapFields(
        pick(["SubscribedDomain"]),
      ),
      query: ListDomainDeliverabilityCampaignsRequest.mapFields(
        pick(["StartDate", "NextToken", "PageSize", "EndDate"]),
      ),
    },
    input: ListDomainDeliverabilityCampaignsRequest,
    output: ListDomainDeliverabilityCampaignsResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const listEmailIdentitiesOperation = () =>
  ({
    name: "ListEmailIdentities",
    method: "POST",
    path: "/v2/email/list-identities",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListEmailIdentitiesRequest.mapFields(
        pick(["NextToken", "PageSize", "Filter"]),
      ),
    },
    input: ListEmailIdentitiesRequest,
    output: ListEmailIdentitiesResponseContent,
    errors: [seSv2ErrorBadRequestException, seSv2ErrorTooManyRequestsException],
  }) as const;

const listEmailIdentityCertificatesOperation = () =>
  ({
    name: "ListEmailIdentityCertificates",
    method: "POST",
    path: "/v2/email/identity/certificates/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListEmailIdentityCertificatesRequest.mapFields(
        pick(["NextToken", "PageSize", "EmailIdentity"]),
      ),
    },
    input: ListEmailIdentityCertificatesRequest,
    output: ListEmailIdentityCertificatesResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const listEmailTemplatesOperation = () =>
  ({
    name: "ListEmailTemplates",
    method: "GET",
    path: "/v2/email/templates",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListEmailTemplatesRequest.mapFields(
        pick(["NextToken", "PageSize"]),
      ),
    },
    input: ListEmailTemplatesRequest,
    output: ListEmailTemplatesResponseContent,
    errors: [seSv2ErrorBadRequestException, seSv2ErrorTooManyRequestsException],
  }) as const;

const listExportJobsOperation = () =>
  ({
    name: "ListExportJobs",
    method: "POST",
    path: "/v2/email/list-export-jobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListExportJobsRequest.mapFields(
        pick(["JobStatus", "NextToken", "PageSize", "ExportSourceType"]),
      ),
    },
    input: ListExportJobsRequest,
    output: ListExportJobsResponseContent,
    errors: [seSv2ErrorBadRequestException, seSv2ErrorTooManyRequestsException],
  }) as const;

const listImportJobsOperation = () =>
  ({
    name: "ListImportJobs",
    method: "POST",
    path: "/v2/email/import-jobs/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListImportJobsRequest.mapFields(
        pick(["ImportDestinationType", "NextToken", "PageSize"]),
      ),
    },
    input: ListImportJobsRequest,
    output: ListImportJobsResponseContent,
    errors: [seSv2ErrorBadRequestException, seSv2ErrorTooManyRequestsException],
  }) as const;

const listMultiRegionEndpointsOperation = () =>
  ({
    name: "ListMultiRegionEndpoints",
    method: "GET",
    path: "/v2/email/multi-region-endpoints",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListMultiRegionEndpointsRequest.mapFields(
        pick(["NextToken", "PageSize"]),
      ),
    },
    input: ListMultiRegionEndpointsRequest,
    output: ListMultiRegionEndpointsResponseContent,
    errors: [seSv2ErrorBadRequestException, seSv2ErrorTooManyRequestsException],
  }) as const;

const listRecommendationEventsOperation = () =>
  ({
    name: "ListRecommendationEvents",
    method: "POST",
    path: "/v2/email/vdm/recommendations/:RecommendationId/events/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListRecommendationEventsRequest.mapFields(
        pick(["RecommendationId"]),
      ),
      payload: ListRecommendationEventsRequest.mapFields(
        pick(["Type", "NextToken", "PageSize", "SortOrder"]),
      ),
    },
    input: ListRecommendationEventsRequest,
    output: ListRecommendationEventsResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorInternalServiceErrorException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const listRecommendationsOperation = () =>
  ({
    name: "ListRecommendations",
    method: "POST",
    path: "/v2/email/vdm/recommendations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListRecommendationsRequest.mapFields(
        pick(["NextToken", "PageSize", "Filter"]),
      ),
    },
    input: ListRecommendationsRequest,
    output: ListRecommendationsResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const listReputationEntitiesOperation = () =>
  ({
    name: "ListReputationEntities",
    method: "POST",
    path: "/v2/email/reputation/entities",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListReputationEntitiesRequest.mapFields(
        pick(["NextToken", "PageSize", "Filter"]),
      ),
    },
    input: ListReputationEntitiesRequest,
    output: ListReputationEntitiesResponseContent,
    errors: [seSv2ErrorBadRequestException, seSv2ErrorTooManyRequestsException],
  }) as const;

const listResourceTenantsOperation = () =>
  ({
    name: "ListResourceTenants",
    method: "POST",
    path: "/v2/email/resources/tenants/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListResourceTenantsRequest.mapFields(
        pick(["ResourceArn", "PageSize", "NextToken"]),
      ),
    },
    input: ListResourceTenantsRequest,
    output: ListResourceTenantsResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const listSuppressedDestinationsOperation = () =>
  ({
    name: "ListSuppressedDestinations",
    method: "GET",
    path: "/v2/email/suppression/addresses",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListSuppressedDestinationsRequest.mapFields(
        pick([
          "StartDate",
          "NextToken",
          "PageSize",
          "TenantName",
          "Reasons",
          "EndDate",
        ]),
      ).pipe(
        encodeKeys({
          Reasons: "Reason",
        }),
      ),
    },
    input: ListSuppressedDestinationsRequest,
    output: ListSuppressedDestinationsResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorInvalidNextTokenException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/v2/email/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListTagsForResourceRequest.mapFields(pick(["ResourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const listTenantResourcesOperation = () =>
  ({
    name: "ListTenantResources",
    method: "POST",
    path: "/v2/email/tenants/resources/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListTenantResourcesRequest.mapFields(
        pick(["PageSize", "NextToken", "Filter", "TenantName"]),
      ),
    },
    input: ListTenantResourcesRequest,
    output: ListTenantResourcesResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const listTenantsOperation = () =>
  ({
    name: "ListTenants",
    method: "POST",
    path: "/v2/email/tenants/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListTenantsRequest.mapFields(
        pick(["NextToken", "PageSize", "Filter"]),
      ),
    },
    input: ListTenantsRequest,
    output: ListTenantsResponseContent,
    errors: [seSv2ErrorBadRequestException, seSv2ErrorTooManyRequestsException],
  }) as const;

const putAccountDedicatedIpWarmupAttributesOperation = () =>
  ({
    name: "PutAccountDedicatedIpWarmupAttributes",
    method: "PUT",
    path: "/v2/email/account/dedicated-ips/warmup",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutAccountDedicatedIpWarmupAttributesRequest.mapFields(
        pick(["AutoWarmupEnabled"]),
      ),
    },
    input: PutAccountDedicatedIpWarmupAttributesRequest,
    output: Empty(200),
    errors: [seSv2ErrorBadRequestException, seSv2ErrorTooManyRequestsException],
  }) as const;

const putAccountDeliveryAttributesOperation = () =>
  ({
    name: "PutAccountDeliveryAttributes",
    method: "POST",
    path: "/v2/email/account/delivery",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutAccountDeliveryAttributesRequest.mapFields(
        pick(["SharedPoolDeliveryMode"]),
      ),
    },
    input: PutAccountDeliveryAttributesRequest,
    output: Empty(200),
    errors: [seSv2ErrorBadRequestException, seSv2ErrorTooManyRequestsException],
  }) as const;

const putAccountDetailsOperation = () =>
  ({
    name: "PutAccountDetails",
    method: "POST",
    path: "/v2/email/account/details",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutAccountDetailsRequest.mapFields(
        pick([
          "WebsiteURL",
          "UseCaseDescription",
          "ContactLanguage",
          "ProductionAccessEnabled",
          "MailType",
          "AdditionalContactEmailAddresses",
        ]),
      ),
    },
    input: PutAccountDetailsRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorConflictException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const putAccountPricingAttributesOperation = () =>
  ({
    name: "PutAccountPricingAttributes",
    method: "PUT",
    path: "/v2/email/account/pricing-attributes",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutAccountPricingAttributesRequest.mapFields(pick(["Plan"])),
    },
    input: PutAccountPricingAttributesRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorConflictException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const putAccountSendingAttributesOperation = () =>
  ({
    name: "PutAccountSendingAttributes",
    method: "PUT",
    path: "/v2/email/account/sending",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutAccountSendingAttributesRequest.mapFields(
        pick(["SendingEnabled"]),
      ),
    },
    input: PutAccountSendingAttributesRequest,
    output: Empty(200),
    errors: [seSv2ErrorBadRequestException, seSv2ErrorTooManyRequestsException],
  }) as const;

const putAccountSuppressionAttributesOperation = () =>
  ({
    name: "PutAccountSuppressionAttributes",
    method: "PUT",
    path: "/v2/email/account/suppression",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutAccountSuppressionAttributesRequest.mapFields(
        pick(["ValidationAttributes", "SuppressedReasons"]),
      ),
    },
    input: PutAccountSuppressionAttributesRequest,
    output: Empty(200),
    errors: [seSv2ErrorBadRequestException, seSv2ErrorTooManyRequestsException],
  }) as const;

const putAccountVdmAttributesOperation = () =>
  ({
    name: "PutAccountVdmAttributes",
    method: "PUT",
    path: "/v2/email/account/vdm",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutAccountVdmAttributesRequest.mapFields(
        pick(["VdmAttributes"]),
      ),
    },
    input: PutAccountVdmAttributesRequest,
    output: Empty(200),
    errors: [seSv2ErrorBadRequestException, seSv2ErrorTooManyRequestsException],
  }) as const;

const putConfigurationSetArchivingOptionsOperation = () =>
  ({
    name: "PutConfigurationSetArchivingOptions",
    method: "PUT",
    path: "/v2/email/configuration-sets/:ConfigurationSetName/archiving-options",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutConfigurationSetArchivingOptionsRequest.mapFields(
        pick(["ConfigurationSetName"]),
      ),
      payload: PutConfigurationSetArchivingOptionsRequest.mapFields(
        pick(["ArchiveArn"]),
      ),
    },
    input: PutConfigurationSetArchivingOptionsRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const putConfigurationSetDeliveryOptionsOperation = () =>
  ({
    name: "PutConfigurationSetDeliveryOptions",
    method: "PUT",
    path: "/v2/email/configuration-sets/:ConfigurationSetName/delivery-options",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutConfigurationSetDeliveryOptionsRequest.mapFields(
        pick(["ConfigurationSetName"]),
      ),
      payload: PutConfigurationSetDeliveryOptionsRequest.mapFields(
        pick([
          "SharedPoolDeliveryMode",
          "MaxDeliverySeconds",
          "SendingPoolName",
          "TlsPolicy",
        ]),
      ),
    },
    input: PutConfigurationSetDeliveryOptionsRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const putConfigurationSetReputationOptionsOperation = () =>
  ({
    name: "PutConfigurationSetReputationOptions",
    method: "PUT",
    path: "/v2/email/configuration-sets/:ConfigurationSetName/reputation-options",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutConfigurationSetReputationOptionsRequest.mapFields(
        pick(["ConfigurationSetName"]),
      ),
      payload: PutConfigurationSetReputationOptionsRequest.mapFields(
        pick(["ReputationMetricsEnabled"]),
      ),
    },
    input: PutConfigurationSetReputationOptionsRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const putConfigurationSetSendingOptionsOperation = () =>
  ({
    name: "PutConfigurationSetSendingOptions",
    method: "PUT",
    path: "/v2/email/configuration-sets/:ConfigurationSetName/sending",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutConfigurationSetSendingOptionsRequest.mapFields(
        pick(["ConfigurationSetName"]),
      ),
      payload: PutConfigurationSetSendingOptionsRequest.mapFields(
        pick(["SendingEnabled"]),
      ),
    },
    input: PutConfigurationSetSendingOptionsRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const putConfigurationSetSuppressionOptionsOperation = () =>
  ({
    name: "PutConfigurationSetSuppressionOptions",
    method: "PUT",
    path: "/v2/email/configuration-sets/:ConfigurationSetName/suppression-options",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutConfigurationSetSuppressionOptionsRequest.mapFields(
        pick(["ConfigurationSetName"]),
      ),
      payload: PutConfigurationSetSuppressionOptionsRequest.mapFields(
        pick(["SuppressionScope", "SuppressedReasons", "ValidationOptions"]),
      ),
    },
    input: PutConfigurationSetSuppressionOptionsRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const putConfigurationSetTrackingOptionsOperation = () =>
  ({
    name: "PutConfigurationSetTrackingOptions",
    method: "PUT",
    path: "/v2/email/configuration-sets/:ConfigurationSetName/tracking-options",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutConfigurationSetTrackingOptionsRequest.mapFields(
        pick(["ConfigurationSetName"]),
      ),
      payload: PutConfigurationSetTrackingOptionsRequest.mapFields(
        pick(["HttpsPolicy", "CustomRedirectDomain"]),
      ),
    },
    input: PutConfigurationSetTrackingOptionsRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const putConfigurationSetVdmOptionsOperation = () =>
  ({
    name: "PutConfigurationSetVdmOptions",
    method: "PUT",
    path: "/v2/email/configuration-sets/:ConfigurationSetName/vdm-options",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutConfigurationSetVdmOptionsRequest.mapFields(
        pick(["ConfigurationSetName"]),
      ),
      payload: PutConfigurationSetVdmOptionsRequest.mapFields(
        pick(["VdmOptions"]),
      ),
    },
    input: PutConfigurationSetVdmOptionsRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const putDedicatedIpInPoolOperation = () =>
  ({
    name: "PutDedicatedIpInPool",
    method: "PUT",
    path: "/v2/email/dedicated-ips/:Ip/pool",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutDedicatedIpInPoolRequest.mapFields(pick(["Ip"])),
      payload: PutDedicatedIpInPoolRequest.mapFields(
        pick(["DestinationPoolName"]),
      ),
    },
    input: PutDedicatedIpInPoolRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const putDedicatedIpPoolScalingAttributesOperation = () =>
  ({
    name: "PutDedicatedIpPoolScalingAttributes",
    method: "PUT",
    path: "/v2/email/dedicated-ip-pools/:PoolName/scaling",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutDedicatedIpPoolScalingAttributesRequest.mapFields(
        pick(["PoolName"]),
      ),
      payload: PutDedicatedIpPoolScalingAttributesRequest.mapFields(
        pick(["ScalingMode"]),
      ),
    },
    input: PutDedicatedIpPoolScalingAttributesRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorConcurrentModificationException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const putDedicatedIpWarmupAttributesOperation = () =>
  ({
    name: "PutDedicatedIpWarmupAttributes",
    method: "PUT",
    path: "/v2/email/dedicated-ips/:Ip/warmup",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutDedicatedIpWarmupAttributesRequest.mapFields(pick(["Ip"])),
      payload: PutDedicatedIpWarmupAttributesRequest.mapFields(
        pick(["WarmupPercentage"]),
      ),
    },
    input: PutDedicatedIpWarmupAttributesRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const putDeliverabilityDashboardOptionOperation = () =>
  ({
    name: "PutDeliverabilityDashboardOption",
    method: "PUT",
    path: "/v2/email/deliverability-dashboard",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutDeliverabilityDashboardOptionRequest.mapFields(
        pick(["SubscribedDomains", "DashboardEnabled"]),
      ),
    },
    input: PutDeliverabilityDashboardOptionRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorAlreadyExistsException,
      seSv2ErrorBadRequestException,
      seSv2ErrorLimitExceededException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const putEmailIdentityConfigurationSetAttributesOperation = () =>
  ({
    name: "PutEmailIdentityConfigurationSetAttributes",
    method: "PUT",
    path: "/v2/email/identities/:EmailIdentity/configuration-set",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutEmailIdentityConfigurationSetAttributesRequest.mapFields(
        pick(["EmailIdentity"]),
      ),
      payload: PutEmailIdentityConfigurationSetAttributesRequest.mapFields(
        pick(["ConfigurationSetName"]),
      ),
    },
    input: PutEmailIdentityConfigurationSetAttributesRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const putEmailIdentityDkimAttributesOperation = () =>
  ({
    name: "PutEmailIdentityDkimAttributes",
    method: "PUT",
    path: "/v2/email/identities/:EmailIdentity/dkim",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutEmailIdentityDkimAttributesRequest.mapFields(
        pick(["EmailIdentity"]),
      ),
      payload: PutEmailIdentityDkimAttributesRequest.mapFields(
        pick(["SigningEnabled"]),
      ),
    },
    input: PutEmailIdentityDkimAttributesRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const putEmailIdentityDkimSigningAttributesOperation = () =>
  ({
    name: "PutEmailIdentityDkimSigningAttributes",
    method: "PUT",
    path: "/v2/email/identities/:EmailIdentity/dkim/signing",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutEmailIdentityDkimSigningAttributesRequest.mapFields(
        pick(["EmailIdentity"]),
      ),
      payload: PutEmailIdentityDkimSigningAttributesRequest.mapFields(
        pick(["SigningAttributesOrigin", "SigningAttributes"]),
      ),
    },
    input: PutEmailIdentityDkimSigningAttributesRequest,
    output: PutEmailIdentityDkimSigningAttributesResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const putEmailIdentityFeedbackAttributesOperation = () =>
  ({
    name: "PutEmailIdentityFeedbackAttributes",
    method: "PUT",
    path: "/v2/email/identities/:EmailIdentity/feedback",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutEmailIdentityFeedbackAttributesRequest.mapFields(
        pick(["EmailIdentity"]),
      ),
      payload: PutEmailIdentityFeedbackAttributesRequest.mapFields(
        pick(["EmailForwardingEnabled"]),
      ),
    },
    input: PutEmailIdentityFeedbackAttributesRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const putEmailIdentityMailFromAttributesOperation = () =>
  ({
    name: "PutEmailIdentityMailFromAttributes",
    method: "PUT",
    path: "/v2/email/identities/:EmailIdentity/mail-from",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutEmailIdentityMailFromAttributesRequest.mapFields(
        pick(["EmailIdentity"]),
      ),
      payload: PutEmailIdentityMailFromAttributesRequest.mapFields(
        pick(["MailFromDomain", "BehaviorOnMxFailure"]),
      ),
    },
    input: PutEmailIdentityMailFromAttributesRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const putSuppressedDestinationOperation = () =>
  ({
    name: "PutSuppressedDestination",
    method: "PUT",
    path: "/v2/email/suppression/addresses",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutSuppressedDestinationRequest.mapFields(
        pick(["TenantName", "EmailAddress", "Reason"]),
      ),
    },
    input: PutSuppressedDestinationRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const putTenantSuppressionAttributesOperation = () =>
  ({
    name: "PutTenantSuppressionAttributes",
    method: "POST",
    path: "/v2/email/tenant/suppression",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutTenantSuppressionAttributesRequest.mapFields(
        pick(["SuppressionScope", "TenantName", "SuppressedReasons"]),
      ),
    },
    input: PutTenantSuppressionAttributesRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const sendBulkEmailOperation = () =>
  ({
    name: "SendBulkEmail",
    method: "POST",
    path: "/v2/email/outbound-bulk-emails",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SendBulkEmailRequest.mapFields(
        pick([
          "FromEmailAddress",
          "FeedbackForwardingEmailAddress",
          "FeedbackForwardingEmailAddressIdentityArn",
          "TenantName",
          "EndpointId",
          "ReplyToAddresses",
          "FromEmailAddressIdentityArn",
          "ConfigurationSetName",
          "ConfigurationOverrides",
          "DefaultContent",
          "BulkEmailEntries",
          "DefaultEmailTags",
        ]),
      ),
    },
    input: SendBulkEmailRequest,
    output: SendBulkEmailResponseContent,
    errors: [
      seSv2ErrorAccountSuspendedException,
      seSv2ErrorBadRequestException,
      seSv2ErrorLimitExceededException,
      seSv2ErrorMailFromDomainNotVerifiedException,
      seSv2ErrorMessageRejected,
      seSv2ErrorNotFoundException,
      seSv2ErrorSendingPausedException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const sendCustomVerificationEmailOperation = () =>
  ({
    name: "SendCustomVerificationEmail",
    method: "POST",
    path: "/v2/email/outbound-custom-verification-emails",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SendCustomVerificationEmailRequest.mapFields(
        pick(["TemplateName", "ConfigurationSetName", "EmailAddress"]),
      ),
    },
    input: SendCustomVerificationEmailRequest,
    output: SendCustomVerificationEmailResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorLimitExceededException,
      seSv2ErrorMailFromDomainNotVerifiedException,
      seSv2ErrorMessageRejected,
      seSv2ErrorNotFoundException,
      seSv2ErrorSendingPausedException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const sendEmailOperation = () =>
  ({
    name: "SendEmail",
    method: "POST",
    path: "/v2/email/outbound-emails",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SendEmailRequest.mapFields(
        pick([
          "FromEmailAddress",
          "FeedbackForwardingEmailAddress",
          "Destination",
          "EmailTags",
          "TenantName",
          "FromEmailAddressIdentityArn",
          "ListManagementOptions",
          "FeedbackForwardingEmailAddressIdentityArn",
          "Content",
          "EndpointId",
          "ReplyToAddresses",
          "ConfigurationSetName",
          "ConfigurationOverrides",
        ]),
      ),
    },
    input: SendEmailRequest,
    output: SendEmailResponseContent,
    errors: [
      seSv2ErrorAccountSuspendedException,
      seSv2ErrorBadRequestException,
      seSv2ErrorLimitExceededException,
      seSv2ErrorMailFromDomainNotVerifiedException,
      seSv2ErrorMessageRejected,
      seSv2ErrorNotFoundException,
      seSv2ErrorSendingPausedException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/v2/email/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: TagResourceRequest.mapFields(pick(["ResourceArn", "Tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorConcurrentModificationException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const testRenderEmailTemplateOperation = () =>
  ({
    name: "TestRenderEmailTemplate",
    method: "POST",
    path: "/v2/email/templates/:TemplateName/render",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TestRenderEmailTemplateRequest.mapFields(pick(["TemplateName"])),
      payload: TestRenderEmailTemplateRequest.mapFields(pick(["TemplateData"])),
    },
    input: TestRenderEmailTemplateRequest,
    output: TestRenderEmailTemplateResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/v2/email/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      query: UntagResourceRequest.mapFields(pick(["ResourceArn", "TagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorConcurrentModificationException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateConfigurationSetOperation = () =>
  ({
    name: "UpdateConfigurationSet",
    method: "POST",
    path: "/v2/email/update-configuration-sets",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateConfigurationSetRequest.mapFields(
        pick([
          "MessageSecurityOptions",
          "TrackingOptions",
          "ConfigurationSetName",
          "ContactListOptions",
        ]),
      ),
    },
    input: UpdateConfigurationSetRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateConfigurationSetEventDestinationOperation = () =>
  ({
    name: "UpdateConfigurationSetEventDestination",
    method: "PUT",
    path: "/v2/email/configuration-sets/:ConfigurationSetName/event-destinations/:EventDestinationName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateConfigurationSetEventDestinationRequest.mapFields(
        pick(["EventDestinationName", "ConfigurationSetName"]),
      ),
      payload: UpdateConfigurationSetEventDestinationRequest.mapFields(
        pick(["EventDestination"]),
      ),
    },
    input: UpdateConfigurationSetEventDestinationRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateContactOperation = () =>
  ({
    name: "UpdateContact",
    method: "PUT",
    path: "/v2/email/contact-lists/:ContactListName/contacts/:EmailAddress",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateContactRequest.mapFields(
        pick(["ContactListName", "EmailAddress"]),
      ),
      payload: UpdateContactRequest.mapFields(
        pick([
          "AttributesData",
          "TopicPreferences",
          "UnsubscribeAll",
          "DefaultSubscriptionStatus",
        ]),
      ),
    },
    input: UpdateContactRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorConcurrentModificationException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateContactListOperation = () =>
  ({
    name: "UpdateContactList",
    method: "PUT",
    path: "/v2/email/contact-lists/:ContactListName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateContactListRequest.mapFields(pick(["ContactListName"])),
      payload: UpdateContactListRequest.mapFields(
        pick(["Topics", "Description", "AttributesSchema"]),
      ),
    },
    input: UpdateContactListRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorConcurrentModificationException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateCustomVerificationEmailTemplateOperation = () =>
  ({
    name: "UpdateCustomVerificationEmailTemplate",
    method: "PUT",
    path: "/v2/email/custom-verification-email-templates/:TemplateName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateCustomVerificationEmailTemplateRequest.mapFields(
        pick(["TemplateName"]),
      ),
      payload: UpdateCustomVerificationEmailTemplateRequest.mapFields(
        pick([
          "FromEmailAddress",
          "TemplateContent",
          "SuccessRedirectionURL",
          "FailureRedirectionURL",
          "TemplateSubject",
        ]),
      ),
    },
    input: UpdateCustomVerificationEmailTemplateRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateEmailIdentityPolicyOperation = () =>
  ({
    name: "UpdateEmailIdentityPolicy",
    method: "PUT",
    path: "/v2/email/identities/:EmailIdentity/policies/:PolicyName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateEmailIdentityPolicyRequest.mapFields(
        pick(["EmailIdentity", "PolicyName"]),
      ),
      payload: UpdateEmailIdentityPolicyRequest.mapFields(pick(["Policy"])),
    },
    input: UpdateEmailIdentityPolicyRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateEmailTemplateOperation = () =>
  ({
    name: "UpdateEmailTemplate",
    method: "PUT",
    path: "/v2/email/templates/:TemplateName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateEmailTemplateRequest.mapFields(pick(["TemplateName"])),
      payload: UpdateEmailTemplateRequest.mapFields(pick(["TemplateContent"])),
    },
    input: UpdateEmailTemplateRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateRecommendationOperation = () =>
  ({
    name: "UpdateRecommendation",
    method: "PUT",
    path: "/v2/email/vdm/recommendations/:RecommendationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateRecommendationRequest.mapFields(pick(["RecommendationId"])),
      payload: UpdateRecommendationRequest.mapFields(pick(["Status"])),
    },
    input: UpdateRecommendationRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorConflictException,
      seSv2ErrorInternalServiceErrorException,
      seSv2ErrorNotFoundException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateReputationEntityCustomerManagedStatusOperation = () =>
  ({
    name: "UpdateReputationEntityCustomerManagedStatus",
    method: "PUT",
    path: "/v2/email/reputation/entities/:ReputationEntityType/:ReputationEntityReference/customer-managed-status",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateReputationEntityCustomerManagedStatusRequest.mapFields(
        pick(["ReputationEntityType", "ReputationEntityReference"]),
      ),
      payload: UpdateReputationEntityCustomerManagedStatusRequest.mapFields(
        pick(["SendingStatus"]),
      ),
    },
    input: UpdateReputationEntityCustomerManagedStatusRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorConflictException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

const updateReputationEntityPolicyOperation = () =>
  ({
    name: "UpdateReputationEntityPolicy",
    method: "PUT",
    path: "/v2/email/reputation/entities/:ReputationEntityType/:ReputationEntityReference/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateReputationEntityPolicyRequest.mapFields(
        pick(["ReputationEntityType", "ReputationEntityReference"]),
      ),
      payload: UpdateReputationEntityPolicyRequest.mapFields(
        pick(["ReputationEntityPolicy"]),
      ),
    },
    input: UpdateReputationEntityPolicyRequest,
    output: Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorConflictException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

/** Associates an S/MIME certificate with an email identity. After the certificate is active, Amazon SES API v2 can add an S/MIME signature to messages that you send from the associated address when signing is enabled on the configuration set used to send the message. Success means AWS accepted the request. */
export const makeAssociateEmailIdentityCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      associateEmailIdentityCertificateOperation(),
    ),
  );

/** Retrieves batches of metric data collected based on your sending activity. */
export const makeBatchGetMetricData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(batchGetMetricDataOperation()),
  );

/** Cancels an export job. Success means AWS accepted the request. */
export const makeCancelExportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(cancelExportJobOperation()),
  );

/** Create a configuration set. Configuration sets are groups of rules that you can apply to the emails that you send. You apply a configuration set to an email by specifying the name of the configuration set when you call the Amazon SES API v2. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email. Success means AWS accepted the request. */
export const makeCreateConfigurationSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createConfigurationSetOperation()),
  );

/** Create an event destination. Events include message sends, deliveries, opens, clicks, bounces, and complaints. Event destinations are places that you can send information about these events to. For example, you can send event data to Amazon EventBridge and associate a rule to send the event to the specified target. Success means AWS accepted the request. */
export const makeCreateConfigurationSetEventDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      createConfigurationSetEventDestinationOperation(),
    ),
  );

/** Creates a contact, which is an end-user who is receiving the email, and adds them to a contact list. Success means AWS accepted the request. */
export const makeCreateContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createContactOperation()),
  );

/** Creates a contact list. Success means AWS accepted the request. */
export const makeCreateContactList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createContactListOperation()),
  );

/** Creates a new custom verification email template. Success means AWS accepted the request. */
export const makeCreateCustomVerificationEmailTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      createCustomVerificationEmailTemplateOperation(),
    ),
  );

/** Create a new pool of dedicated IP addresses. A pool can include one or more dedicated IP addresses that are associated with your Amazon Web Services account. You can associate a pool with a configuration set. When you send an email that uses that configuration set, the message is sent from one of the addresses in the associated pool. Success means AWS accepted the request. */
export const makeCreateDedicatedIpPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createDedicatedIpPoolOperation()),
  );

/** Create a new predictive inbox placement test. Predictive inbox placement tests can help you predict how your messages will be handled by various email providers around the world. When you perform a predictive inbox placement test, you provide a sample message that contains the content that you plan to send to your customers. Amazon SES then sends that message to special email addresses spread across several major email providers. After about 24 hours, the test is complete, and you can use the GetDeliverabilityTestReport operation to view the results of the test. */
export const makeCreateDeliverabilityTestReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createDeliverabilityTestReportOperation()),
  );

/** Returns a DNS setup URL that you open at the DNS provider of a domain identity to review and approve the DNS records that Amazon SES recommends. Amazon SES doesn't write any DNS records itself. Your DNS provider publishes them only after you approve them there. */
export const makeCreateDnsSetupUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createDnsSetupUrlOperation()),
  );

/** Starts the process of verifying an email identity. An identity is an email address or domain that you use when you send email. Before you can use an identity to send email, you first have to verify it. By verifying an identity, you demonstrate that you're the owner of the identity, and that you've given Amazon SES API v2 permission to send email from the identity. */
export const makeCreateEmailIdentity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createEmailIdentityOperation()),
  );

/** Creates the specified sending authorization policy for the given identity (an email address or a domain). Success means AWS accepted the request. */
export const makeCreateEmailIdentityPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createEmailIdentityPolicyOperation()),
  );

/** Creates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the Amazon SES Developer Guide. Success means AWS accepted the request. */
export const makeCreateEmailTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createEmailTemplateOperation()),
  );

/** Creates an export job for a data source and destination. */
export const makeCreateExportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createExportJobOperation()),
  );

/** Creates an import job for a data destination. */
export const makeCreateImportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createImportJobOperation()),
  );

/** Creates a multi-region endpoint (global-endpoint). */
export const makeCreateMultiRegionEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createMultiRegionEndpointOperation()),
  );

/** Create a tenant. */
export const makeCreateTenant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createTenantOperation()),
  );

/** Associate a resource with a tenant. Success means AWS accepted the request. */
export const makeCreateTenantResourceAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createTenantResourceAssociationOperation()),
  );

/** Delete an existing configuration set. Success means AWS accepted the request. */
export const makeDeleteConfigurationSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteConfigurationSetOperation()),
  );

/** Delete an event destination. Success means AWS accepted the request. */
export const makeDeleteConfigurationSetEventDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      deleteConfigurationSetEventDestinationOperation(),
    ),
  );

/** Removes a contact from a contact list. Success means AWS accepted the request. */
export const makeDeleteContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteContactOperation()),
  );

/** Deletes a contact list and all of the contacts on that list. Success means AWS accepted the request. */
export const makeDeleteContactList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteContactListOperation()),
  );

/** Deletes an existing custom verification email template. Success means AWS accepted the request. */
export const makeDeleteCustomVerificationEmailTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      deleteCustomVerificationEmailTemplateOperation(),
    ),
  );

/** Delete a dedicated IP pool. Success means AWS accepted the request. */
export const makeDeleteDedicatedIpPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteDedicatedIpPoolOperation()),
  );

/** Deletes an email identity. An identity can be either an email address or a domain name. Success means AWS accepted the request. */
export const makeDeleteEmailIdentity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteEmailIdentityOperation()),
  );

/** Deletes the specified sending authorization policy for the given identity (an email address or a domain). This API returns successfully even if a policy with the specified name does not exist. Success means AWS accepted the request. */
export const makeDeleteEmailIdentityPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteEmailIdentityPolicyOperation()),
  );

/** Deletes an email template. Success means AWS accepted the request. */
export const makeDeleteEmailTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteEmailTemplateOperation()),
  );

/** Deletes a multi-region endpoint (global-endpoint). */
export const makeDeleteMultiRegionEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteMultiRegionEndpointOperation()),
  );

/** Removes an email address from the suppression list for your account or for a specific tenant. To target a tenant's suppression list, specify the TenantName parameter. If you omit TenantName, the address is removed from the account-level suppression list. Success means AWS accepted the request. */
export const makeDeleteSuppressedDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteSuppressedDestinationOperation()),
  );

/** Delete an existing tenant. Success means AWS accepted the request. */
export const makeDeleteTenant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteTenantOperation()),
  );

/** Delete an association between a tenant and a resource. Success means AWS accepted the request. */
export const makeDeleteTenantResourceAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteTenantResourceAssociationOperation()),
  );

/** Removes the association between an S/MIME certificate and an email identity. After the association is removed, Amazon SES API v2 stops adding an S/MIME signature to messages sent from that address. Success means AWS accepted the request. */
export const makeDisassociateEmailIdentityCertificate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      disassociateEmailIdentityCertificateOperation(),
    ),
  );

/** Obtain information about the email-sending status and capabilities of your Amazon SES account in the current Amazon Web Services Region. */
export const makeGetAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getAccountOperation()),
  );

/** Retrieve a list of the blacklists that your dedicated IP addresses appear on. */
export const makeGetBlacklistReports = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getBlacklistReportsOperation()),
  );

/** Get information about an existing configuration set, including the dedicated IP pool that it's associated with, whether or not it's enabled for sending email, and more. */
export const makeGetConfigurationSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getConfigurationSetOperation()),
  );

/** Retrieve a list of event destinations that are associated with a configuration set. */
export const makeGetConfigurationSetEventDestinations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      getConfigurationSetEventDestinationsOperation(),
    ),
  );

/** Returns a contact from a contact list. */
export const makeGetContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getContactOperation()),
  );

/** Returns contact list metadata. It does not return any information about the contacts present in the list. */
export const makeGetContactList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getContactListOperation()),
  );

/** Returns the custom email verification template for the template name you specify. */
export const makeGetCustomVerificationEmailTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      getCustomVerificationEmailTemplateOperation(),
    ),
  );

/** Get information about a dedicated IP address, including the name of the dedicated IP pool that it's associated with, as well information about the automatic warm-up process for the address. */
export const makeGetDedicatedIp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getDedicatedIpOperation()),
  );

/** Retrieve information about the dedicated pool. */
export const makeGetDedicatedIpPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getDedicatedIpPoolOperation()),
  );

/** List the dedicated IP addresses that are associated with your Amazon Web Services account. This call returns one page. Use getDedicatedIpsPages to read subsequent pages. */
export const makeGetDedicatedIps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getDedicatedIpsOperation()),
  );

/** Retrieve information about the status of the Deliverability dashboard for your account. When the Deliverability dashboard is enabled, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email. You also gain the ability to perform predictive inbox placement tests. */
export const makeGetDeliverabilityDashboardOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      getDeliverabilityDashboardOptionsOperation(),
    ),
  );

/** Retrieve the results of a predictive inbox placement test. */
export const makeGetDeliverabilityTestReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getDeliverabilityTestReportOperation()),
  );

/** Retrieve all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for. */
export const makeGetDomainDeliverabilityCampaign = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getDomainDeliverabilityCampaignOperation()),
  );

/** Retrieve inbox placement and engagement rates for the domains that you use to send email. */
export const makeGetDomainStatisticsReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getDomainStatisticsReportOperation()),
  );

/** Provides validation insights about a specific email address, including syntax validation, DNS record checks, mailbox existence, and other deliverability factors. */
export const makeGetEmailAddressInsights = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getEmailAddressInsightsOperation()),
  );

/** Provides information about a specific identity, including the identity's verification status, sending authorization policies, its DKIM authentication status, and its custom Mail-From settings. */
export const makeGetEmailIdentity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getEmailIdentityOperation()),
  );

/** Returns the requested sending authorization policies for the given identity (an email address or a domain). The policies are returned as a map of policy names to policy contents. You can retrieve a maximum of 20 policies at a time. */
export const makeGetEmailIdentityPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getEmailIdentityPoliciesOperation()),
  );

/** Displays the template object (which includes the subject line, HTML part and text part) for the template you specify. */
export const makeGetEmailTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getEmailTemplateOperation()),
  );

/** Provides information about an export job. */
export const makeGetExportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getExportJobOperation()),
  );

/** Retrieves the health of your Amazon SES account in the current Amazon Web Services Region: a score out of 100, its status, and the state of each vital. For each vital, the response lists the issues that lower its score and the recommendations that fix them. */
export const makeGetHealth = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getHealthOperation()),
  );

/** Provides information about an import job. */
export const makeGetImportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getImportJobOperation()),
  );

/** Provides information about a specific message, including the from address, the subject, the recipient address, email tags, as well as events associated with the message. */
export const makeGetMessageInsights = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getMessageInsightsOperation()),
  );

/** Displays the multi-region endpoint (global-endpoint) configuration. */
export const makeGetMultiRegionEndpoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getMultiRegionEndpointOperation()),
  );

/** Retrieves details about a recommendation for your Amazon SES account in the current Amazon Web Services Region. */
export const makeGetRecommendation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getRecommendationOperation()),
  );

/** Retrieve information about a specific reputation entity, including its reputation management policy, customer-managed status, Amazon Web Services Amazon SES-managed status, and aggregate sending status. */
export const makeGetReputationEntity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getReputationEntityOperation()),
  );

/** Retrieves information about a specific email address that's on the suppression list for your account or for a specific tenant. To target a tenant's suppression list, specify the TenantName parameter. If you omit TenantName, the operation targets the account-level suppression list. */
export const makeGetSuppressedDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getSuppressedDestinationOperation()),
  );

/** Get information about a specific tenant, including the tenant's name, ID, ARN, creation timestamp, tags, sending status, and suppression attributes. */
export const makeGetTenant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getTenantOperation()),
  );

/** List all of the configuration sets associated with your account in the current region. This call returns one page. Use listConfigurationSetsPages to read subsequent pages. */
export const makeListConfigurationSets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listConfigurationSetsOperation()),
  );

/** Lists all of the contact lists available. This call returns one page. Use listContactListsPages to read subsequent pages. */
export const makeListContactLists = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listContactListsOperation()),
  );

/** Lists the contacts present in a specific contact list. This call returns one page. Use listContactsPages to read subsequent pages. */
export const makeListContacts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listContactsOperation()),
  );

/** Lists the existing custom verification email templates for your account in the current Amazon Web Services Region. This call returns one page. Use listCustomVerificationEmailTemplatesPages to read subsequent pages. */
export const makeListCustomVerificationEmailTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      listCustomVerificationEmailTemplatesOperation(),
    ),
  );

/** List all of the dedicated IP pools that exist in your Amazon Web Services account in the current Region. This call returns one page. Use listDedicatedIpPoolsPages to read subsequent pages. */
export const makeListDedicatedIpPools = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listDedicatedIpPoolsOperation()),
  );

/** Show a list of the predictive inbox placement tests that you've performed, regardless of their statuses. For predictive inbox placement tests that are complete, you can use the GetDeliverabilityTestReport operation to view the results. This call returns one page. Use listDeliverabilityTestReportsPages to read subsequent pages. */
export const makeListDeliverabilityTestReports = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listDeliverabilityTestReportsOperation()),
  );

/** Retrieve deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard for the domain. This call returns one page. Use listDomainDeliverabilityCampaignsPages to read subsequent pages. */
export const makeListDomainDeliverabilityCampaigns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      listDomainDeliverabilityCampaignsOperation(),
    ),
  );

/** Returns a list of all of the email identities that are associated with your Amazon Web Services account. An identity can be either an email address or a domain. This operation returns identities that are verified as well as those that aren't. This operation returns identities that are associated with Amazon SES and Amazon Pinpoint. This call returns one page. Use listEmailIdentitiesPages to read subsequent pages. */
export const makeListEmailIdentities = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listEmailIdentitiesOperation()),
  );

/** Lists the S/MIME certificates that are associated with the specified email identity. The results include certificates in all states, such as PROVISIONING, ACTIVE, INACTIVE, DEPROVISIONING, and FAILED. This call returns one page. Use listEmailIdentityCertificatesPages to read subsequent pages. */
export const makeListEmailIdentityCertificates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listEmailIdentityCertificatesOperation()),
  );

/** Lists the email templates present in your Amazon SES account in the current Amazon Web Services Region. This call returns one page. Use listEmailTemplatesPages to read subsequent pages. */
export const makeListEmailTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listEmailTemplatesOperation()),
  );

/** Lists all of the export jobs. This call returns one page. Use listExportJobsPages to read subsequent pages. */
export const makeListExportJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listExportJobsOperation()),
  );

/** Lists all of the import jobs. This call returns one page. Use listImportJobsPages to read subsequent pages. */
export const makeListImportJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listImportJobsOperation()),
  );

/** List the multi-region endpoints (global-endpoints). This call returns one page. Use listMultiRegionEndpointsPages to read subsequent pages. */
export const makeListMultiRegionEndpoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listMultiRegionEndpointsOperation()),
  );

/** Lists the history of a recommendation in your Amazon SES account in the current Amazon Web Services Region: what Amazon SES observed, each decision and change, and what Amazon SES observed after a change. This call returns one page. Use listRecommendationEventsPages to read subsequent pages. */
export const makeListRecommendationEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listRecommendationEventsOperation()),
  );

/** Lists the recommendations present in your Amazon SES account in the current Amazon Web Services Region. This call returns one page. Use listRecommendationsPages to read subsequent pages. */
export const makeListRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listRecommendationsOperation()),
  );

/** List reputation entities in your Amazon SES account in the current Amazon Web Services Region. You can filter the results by entity type, reputation impact, sending status, or entity reference prefix. This call returns one page. Use listReputationEntitiesPages to read subsequent pages. */
export const makeListReputationEntities = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listReputationEntitiesOperation()),
  );

/** List all tenants associated with a specific resource. This call returns one page. Use listResourceTenantsPages to read subsequent pages. */
export const makeListResourceTenants = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listResourceTenantsOperation()),
  );

/** Retrieves a list of email addresses that are on the suppression list for your account or for a specific tenant. To target a tenant's suppression list, specify the TenantName parameter. If you omit TenantName, the operation targets the account-level suppression list. This call returns one page. Use listSuppressedDestinationsPages to read subsequent pages. */
export const makeListSuppressedDestinations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listSuppressedDestinationsOperation()),
  );

/** Retrieve a list of the tags (keys and values) that are associated with a specified resource. A tag is a label that you optionally define and associate with a resource. Each tag consists of a required tag key and an optional associated tag value. A tag key is a general label that acts as a category for more specific tag values. A tag value acts as a descriptor within a tag key. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listTagsForResourceOperation()),
  );

/** List all resources associated with a specific tenant. This call returns one page. Use listTenantResourcesPages to read subsequent pages. */
export const makeListTenantResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listTenantResourcesOperation()),
  );

/** List all tenants associated with your account in the current Amazon Web Services Region. This call returns one page. Use listTenantsPages to read subsequent pages. */
export const makeListTenants = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listTenantsOperation()),
  );

/** Enable or disable the automatic warm-up feature for dedicated IP addresses. Success means AWS accepted the request. */
export const makePutAccountDedicatedIpWarmupAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putAccountDedicatedIpWarmupAttributesOperation(),
    ),
  );

/** Set the shared pool delivery mode for your Amazon SES account in the current Amazon Web Services Region. The mode controls whether Amazon SES can deliver your email from shared IP addresses in other Amazon Web Services Regions within the same Amazon Web Services partition. Success means AWS accepted the request. */
export const makePutAccountDeliveryAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putAccountDeliveryAttributesOperation()),
  );

/** Update your Amazon SES account details. Success means AWS accepted the request. */
export const makePutAccountDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putAccountDetailsOperation()),
  );

/** Set the pricing plan for your Amazon SES account. Success means AWS accepted the request. */
export const makePutAccountPricingAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putAccountPricingAttributesOperation()),
  );

/** Enable or disable the ability of your account to send email. Success means AWS accepted the request. */
export const makePutAccountSendingAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putAccountSendingAttributesOperation()),
  );

/** Change the settings for the account-level suppression list. Success means AWS accepted the request. */
export const makePutAccountSuppressionAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putAccountSuppressionAttributesOperation()),
  );

/** Update your Amazon SES account VDM attributes. Success means AWS accepted the request. */
export const makePutAccountVdmAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putAccountVdmAttributesOperation()),
  );

/** Associate the configuration set with a MailManager archive. When you send email using the SendEmail or SendBulkEmail operations the message as it will be given to the receiving SMTP server will be archived, along with the recipient information. Success means AWS accepted the request. */
export const makePutConfigurationSetArchivingOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putConfigurationSetArchivingOptionsOperation(),
    ),
  );

/** Specify the delivery options for a configuration set. You can associate the configuration set with a dedicated IP pool, and set its TLS policy, maximum delivery time, and shared pool delivery mode. Success means AWS accepted the request. */
export const makePutConfigurationSetDeliveryOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putConfigurationSetDeliveryOptionsOperation(),
    ),
  );

/** Enable or disable collection of reputation metrics for emails that you send using a particular configuration set in a specific Amazon Web Services Region. Success means AWS accepted the request. */
export const makePutConfigurationSetReputationOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putConfigurationSetReputationOptionsOperation(),
    ),
  );

/** Enable or disable email sending for messages that use a particular configuration set in a specific Amazon Web Services Region. Success means AWS accepted the request. */
export const makePutConfigurationSetSendingOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putConfigurationSetSendingOptionsOperation(),
    ),
  );

/** Specify the suppression list preferences for a configuration set. You can also use this operation to specify a SuppressionScope to override the suppression scope of the tenant or account for emails sent using this configuration set. Success means AWS accepted the request. */
export const makePutConfigurationSetSuppressionOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putConfigurationSetSuppressionOptionsOperation(),
    ),
  );

/** Specify a custom domain to use for open and click tracking elements in email that you send. Success means AWS accepted the request. */
export const makePutConfigurationSetTrackingOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putConfigurationSetTrackingOptionsOperation(),
    ),
  );

/** Specify VDM preferences for email that you send using the configuration set. Success means AWS accepted the request. */
export const makePutConfigurationSetVdmOptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putConfigurationSetVdmOptionsOperation()),
  );

/** Move a dedicated IP address to an existing dedicated IP pool. Success means AWS accepted the request. */
export const makePutDedicatedIpInPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putDedicatedIpInPoolOperation()),
  );

/** Used to convert a dedicated IP pool to a different scaling mode. Success means AWS accepted the request. */
export const makePutDedicatedIpPoolScalingAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putDedicatedIpPoolScalingAttributesOperation(),
    ),
  );

/** The putDedicatedIpWarmupAttributes function calls AWS PutDedicatedIpWarmupAttributes. Success means AWS accepted the request. */
export const makePutDedicatedIpWarmupAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putDedicatedIpWarmupAttributesOperation()),
  );

/** Enable or disable the Deliverability dashboard. When you enable the Deliverability dashboard, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email. You also gain the ability to perform predictive inbox placement tests. Success means AWS accepted the request. */
export const makePutDeliverabilityDashboardOption = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putDeliverabilityDashboardOptionOperation(),
    ),
  );

/** Used to associate a configuration set with an email identity. Success means AWS accepted the request. */
export const makePutEmailIdentityConfigurationSetAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putEmailIdentityConfigurationSetAttributesOperation(),
    ),
  );

/** Used to enable or disable DKIM authentication for an email identity. Success means AWS accepted the request. */
export const makePutEmailIdentityDkimAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putEmailIdentityDkimAttributesOperation()),
  );

/** Used to configure or change the DKIM authentication settings for an email domain identity. You can use this operation to do any of the following: */
export const makePutEmailIdentityDkimSigningAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putEmailIdentityDkimSigningAttributesOperation(),
    ),
  );

/** Used to enable or disable feedback forwarding for an identity. This setting determines what happens when an identity is used to send an email that results in a bounce or complaint event. Success means AWS accepted the request. */
export const makePutEmailIdentityFeedbackAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putEmailIdentityFeedbackAttributesOperation(),
    ),
  );

/** Used to enable or disable the custom Mail-From domain configuration for an email identity. Success means AWS accepted the request. */
export const makePutEmailIdentityMailFromAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putEmailIdentityMailFromAttributesOperation(),
    ),
  );

/** Adds an email address to the suppression list for your account or for a specific tenant. To target a tenant's suppression list, specify the TenantName parameter. If you omit TenantName, the address is added to the account-level suppression list. Success means AWS accepted the request. */
export const makePutSuppressedDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putSuppressedDestinationOperation()),
  );

/** Configure the suppression list preferences for a tenant. Use this operation to enable or disable tenant-level suppression, or to change the suppressed reasons for a tenant. Success means AWS accepted the request. */
export const makePutTenantSuppressionAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putTenantSuppressionAttributesOperation()),
  );

/** Composes an email message to multiple destinations. */
export const makeSendBulkEmail = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(sendBulkEmailOperation()),
  );

/** Adds an email address to the list of identities for your Amazon SES account in the current Amazon Web Services Region and attempts to verify it. As a result of executing this operation, a customized verification email is sent to the specified address. */
export const makeSendCustomVerificationEmail = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(sendCustomVerificationEmailOperation()),
  );

/** Sends an email message. You can use the Amazon SES API v2 to send the following types of messages: */
export const makeSendEmail = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(sendEmailOperation()),
  );

/** Add one or more tags (keys and values) to a specified resource. A tag is a label that you optionally define and associate with a resource. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria. A resource can have as many as 50 tags. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(tagResourceOperation()),
  );

/** Creates a preview of the MIME content of an email when provided with a template and a set of replacement data. */
export const makeTestRenderEmailTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(testRenderEmailTemplateOperation()),
  );

/** Remove one or more tags (keys and values) from a specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(untagResourceOperation()),
  );

/** Updates an existing configuration set. Success means AWS accepted the request. */
export const makeUpdateConfigurationSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(updateConfigurationSetOperation()),
  );

/** Update the configuration of an event destination for a configuration set. Success means AWS accepted the request. */
export const makeUpdateConfigurationSetEventDestination = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      updateConfigurationSetEventDestinationOperation(),
    ),
  );

/** Updates a contact's preferences for a list. Success means AWS accepted the request. */
export const makeUpdateContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(updateContactOperation()),
  );

/** Updates contact list metadata. The request replaces the description and the topics of the contact list. If you don't specify Description or Topics, Amazon SES API v2 removes it from the contact list. The contact attributes schema changes only if you specify AttributesSchema. Success means AWS accepted the request. */
export const makeUpdateContactList = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(updateContactListOperation()),
  );

/** Updates an existing custom verification email template. Success means AWS accepted the request. */
export const makeUpdateCustomVerificationEmailTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      updateCustomVerificationEmailTemplateOperation(),
    ),
  );

/** Updates the specified sending authorization policy for the given identity (an email address or a domain). This API returns successfully even if a policy with the specified name does not exist. Success means AWS accepted the request. */
export const makeUpdateEmailIdentityPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(updateEmailIdentityPolicyOperation()),
  );

/** Updates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the Amazon SES Developer Guide. Success means AWS accepted the request. */
export const makeUpdateEmailTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(updateEmailTemplateOperation()),
  );

/** Records your decision on a recommendation in your Amazon SES account in the current Amazon Web Services Region. ACCEPTED lets Amazon SES make the change that the recommendation's action describes. REJECTED declines the change. Success means AWS accepted the request. */
export const makeUpdateRecommendation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(updateRecommendationOperation()),
  );

/** Update the customer-managed sending status for a reputation entity. This allows you to enable, disable, or reinstate sending for the entity. Success means AWS accepted the request. */
export const makeUpdateReputationEntityCustomerManagedStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      updateReputationEntityCustomerManagedStatusOperation(),
    ),
  );

/** Update the reputation management policy for a reputation entity. The policy determines how the entity responds to reputation findings, such as automatically pausing sending when certain thresholds are exceeded. Success means AWS accepted the request. */
export const makeUpdateReputationEntityPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(updateReputationEntityPolicyOperation()),
  );

/** The makeSESv2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSESv2Client = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(seSv2Service);
  const bindOperationPages = aws.bindOperationPages(seSv2Service);
  const getDedicatedIpsOperationDefinition = getDedicatedIpsOperation();
  const listConfigurationSetsOperationDefinition =
    listConfigurationSetsOperation();
  const listContactListsOperationDefinition = listContactListsOperation();
  const listContactsOperationDefinition = listContactsOperation();
  const listCustomVerificationEmailTemplatesOperationDefinition =
    listCustomVerificationEmailTemplatesOperation();
  const listDedicatedIpPoolsOperationDefinition =
    listDedicatedIpPoolsOperation();
  const listDeliverabilityTestReportsOperationDefinition =
    listDeliverabilityTestReportsOperation();
  const listDomainDeliverabilityCampaignsOperationDefinition =
    listDomainDeliverabilityCampaignsOperation();
  const listEmailIdentitiesOperationDefinition = listEmailIdentitiesOperation();
  const listEmailIdentityCertificatesOperationDefinition =
    listEmailIdentityCertificatesOperation();
  const listEmailTemplatesOperationDefinition = listEmailTemplatesOperation();
  const listExportJobsOperationDefinition = listExportJobsOperation();
  const listImportJobsOperationDefinition = listImportJobsOperation();
  const listMultiRegionEndpointsOperationDefinition =
    listMultiRegionEndpointsOperation();
  const listRecommendationEventsOperationDefinition =
    listRecommendationEventsOperation();
  const listRecommendationsOperationDefinition = listRecommendationsOperation();
  const listReputationEntitiesOperationDefinition =
    listReputationEntitiesOperation();
  const listResourceTenantsOperationDefinition = listResourceTenantsOperation();
  const listSuppressedDestinationsOperationDefinition =
    listSuppressedDestinationsOperation();
  const listTenantResourcesOperationDefinition = listTenantResourcesOperation();
  const listTenantsOperationDefinition = listTenantsOperation();
  return {
    /** Associates an S/MIME certificate with an email identity. After the certificate is active, Amazon SES API v2 can add an S/MIME signature to messages that you send from the associated address when signing is enabled on the configuration set used to send the message. Success means AWS accepted the request. */
    associateEmailIdentityCertificate: bindOperation(
      associateEmailIdentityCertificateOperation(),
    ),
    /** Retrieves batches of metric data collected based on your sending activity. */
    batchGetMetricData: bindOperation(batchGetMetricDataOperation()),
    /** Cancels an export job. Success means AWS accepted the request. */
    cancelExportJob: bindOperation(cancelExportJobOperation()),
    /** Create a configuration set. Configuration sets are groups of rules that you can apply to the emails that you send. You apply a configuration set to an email by specifying the name of the configuration set when you call the Amazon SES API v2. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email. Success means AWS accepted the request. */
    createConfigurationSet: bindOperation(createConfigurationSetOperation()),
    /** Create an event destination. Events include message sends, deliveries, opens, clicks, bounces, and complaints. Event destinations are places that you can send information about these events to. For example, you can send event data to Amazon EventBridge and associate a rule to send the event to the specified target. Success means AWS accepted the request. */
    createConfigurationSetEventDestination: bindOperation(
      createConfigurationSetEventDestinationOperation(),
    ),
    /** Creates a contact, which is an end-user who is receiving the email, and adds them to a contact list. Success means AWS accepted the request. */
    createContact: bindOperation(createContactOperation()),
    /** Creates a contact list. Success means AWS accepted the request. */
    createContactList: bindOperation(createContactListOperation()),
    /** Creates a new custom verification email template. Success means AWS accepted the request. */
    createCustomVerificationEmailTemplate: bindOperation(
      createCustomVerificationEmailTemplateOperation(),
    ),
    /** Create a new pool of dedicated IP addresses. A pool can include one or more dedicated IP addresses that are associated with your Amazon Web Services account. You can associate a pool with a configuration set. When you send an email that uses that configuration set, the message is sent from one of the addresses in the associated pool. Success means AWS accepted the request. */
    createDedicatedIpPool: bindOperation(createDedicatedIpPoolOperation()),
    /** Create a new predictive inbox placement test. Predictive inbox placement tests can help you predict how your messages will be handled by various email providers around the world. When you perform a predictive inbox placement test, you provide a sample message that contains the content that you plan to send to your customers. Amazon SES then sends that message to special email addresses spread across several major email providers. After about 24 hours, the test is complete, and you can use the GetDeliverabilityTestReport operation to view the results of the test. */
    createDeliverabilityTestReport: bindOperation(
      createDeliverabilityTestReportOperation(),
    ),
    /** Returns a DNS setup URL that you open at the DNS provider of a domain identity to review and approve the DNS records that Amazon SES recommends. Amazon SES doesn't write any DNS records itself. Your DNS provider publishes them only after you approve them there. */
    createDnsSetupUrl: bindOperation(createDnsSetupUrlOperation()),
    /** Starts the process of verifying an email identity. An identity is an email address or domain that you use when you send email. Before you can use an identity to send email, you first have to verify it. By verifying an identity, you demonstrate that you're the owner of the identity, and that you've given Amazon SES API v2 permission to send email from the identity. */
    createEmailIdentity: bindOperation(createEmailIdentityOperation()),
    /** Creates the specified sending authorization policy for the given identity (an email address or a domain). Success means AWS accepted the request. */
    createEmailIdentityPolicy: bindOperation(
      createEmailIdentityPolicyOperation(),
    ),
    /** Creates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the Amazon SES Developer Guide. Success means AWS accepted the request. */
    createEmailTemplate: bindOperation(createEmailTemplateOperation()),
    /** Creates an export job for a data source and destination. */
    createExportJob: bindOperation(createExportJobOperation()),
    /** Creates an import job for a data destination. */
    createImportJob: bindOperation(createImportJobOperation()),
    /** Creates a multi-region endpoint (global-endpoint). */
    createMultiRegionEndpoint: bindOperation(
      createMultiRegionEndpointOperation(),
    ),
    /** Create a tenant. */
    createTenant: bindOperation(createTenantOperation()),
    /** Associate a resource with a tenant. Success means AWS accepted the request. */
    createTenantResourceAssociation: bindOperation(
      createTenantResourceAssociationOperation(),
    ),
    /** Delete an existing configuration set. Success means AWS accepted the request. */
    deleteConfigurationSet: bindOperation(deleteConfigurationSetOperation()),
    /** Delete an event destination. Success means AWS accepted the request. */
    deleteConfigurationSetEventDestination: bindOperation(
      deleteConfigurationSetEventDestinationOperation(),
    ),
    /** Removes a contact from a contact list. Success means AWS accepted the request. */
    deleteContact: bindOperation(deleteContactOperation()),
    /** Deletes a contact list and all of the contacts on that list. Success means AWS accepted the request. */
    deleteContactList: bindOperation(deleteContactListOperation()),
    /** Deletes an existing custom verification email template. Success means AWS accepted the request. */
    deleteCustomVerificationEmailTemplate: bindOperation(
      deleteCustomVerificationEmailTemplateOperation(),
    ),
    /** Delete a dedicated IP pool. Success means AWS accepted the request. */
    deleteDedicatedIpPool: bindOperation(deleteDedicatedIpPoolOperation()),
    /** Deletes an email identity. An identity can be either an email address or a domain name. Success means AWS accepted the request. */
    deleteEmailIdentity: bindOperation(deleteEmailIdentityOperation()),
    /** Deletes the specified sending authorization policy for the given identity (an email address or a domain). This API returns successfully even if a policy with the specified name does not exist. Success means AWS accepted the request. */
    deleteEmailIdentityPolicy: bindOperation(
      deleteEmailIdentityPolicyOperation(),
    ),
    /** Deletes an email template. Success means AWS accepted the request. */
    deleteEmailTemplate: bindOperation(deleteEmailTemplateOperation()),
    /** Deletes a multi-region endpoint (global-endpoint). */
    deleteMultiRegionEndpoint: bindOperation(
      deleteMultiRegionEndpointOperation(),
    ),
    /** Removes an email address from the suppression list for your account or for a specific tenant. To target a tenant's suppression list, specify the TenantName parameter. If you omit TenantName, the address is removed from the account-level suppression list. Success means AWS accepted the request. */
    deleteSuppressedDestination: bindOperation(
      deleteSuppressedDestinationOperation(),
    ),
    /** Delete an existing tenant. Success means AWS accepted the request. */
    deleteTenant: bindOperation(deleteTenantOperation()),
    /** Delete an association between a tenant and a resource. Success means AWS accepted the request. */
    deleteTenantResourceAssociation: bindOperation(
      deleteTenantResourceAssociationOperation(),
    ),
    /** Removes the association between an S/MIME certificate and an email identity. After the association is removed, Amazon SES API v2 stops adding an S/MIME signature to messages sent from that address. Success means AWS accepted the request. */
    disassociateEmailIdentityCertificate: bindOperation(
      disassociateEmailIdentityCertificateOperation(),
    ),
    /** Obtain information about the email-sending status and capabilities of your Amazon SES account in the current Amazon Web Services Region. */
    getAccount: bindOperation(getAccountOperation()),
    /** Retrieve a list of the blacklists that your dedicated IP addresses appear on. */
    getBlacklistReports: bindOperation(getBlacklistReportsOperation()),
    /** Get information about an existing configuration set, including the dedicated IP pool that it's associated with, whether or not it's enabled for sending email, and more. */
    getConfigurationSet: bindOperation(getConfigurationSetOperation()),
    /** Retrieve a list of event destinations that are associated with a configuration set. */
    getConfigurationSetEventDestinations: bindOperation(
      getConfigurationSetEventDestinationsOperation(),
    ),
    /** Returns a contact from a contact list. */
    getContact: bindOperation(getContactOperation()),
    /** Returns contact list metadata. It does not return any information about the contacts present in the list. */
    getContactList: bindOperation(getContactListOperation()),
    /** Returns the custom email verification template for the template name you specify. */
    getCustomVerificationEmailTemplate: bindOperation(
      getCustomVerificationEmailTemplateOperation(),
    ),
    /** Get information about a dedicated IP address, including the name of the dedicated IP pool that it's associated with, as well information about the automatic warm-up process for the address. */
    getDedicatedIp: bindOperation(getDedicatedIpOperation()),
    /** Retrieve information about the dedicated pool. */
    getDedicatedIpPool: bindOperation(getDedicatedIpPoolOperation()),
    /** List the dedicated IP addresses that are associated with your Amazon Web Services account. This call returns one page. Use getDedicatedIpsPages to read subsequent pages. */
    getDedicatedIps: bindOperation(getDedicatedIpsOperationDefinition),
    /** Retrieve information about the status of the Deliverability dashboard for your account. When the Deliverability dashboard is enabled, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email. You also gain the ability to perform predictive inbox placement tests. */
    getDeliverabilityDashboardOptions: bindOperation(
      getDeliverabilityDashboardOptionsOperation(),
    ),
    /** Retrieve the results of a predictive inbox placement test. */
    getDeliverabilityTestReport: bindOperation(
      getDeliverabilityTestReportOperation(),
    ),
    /** Retrieve all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for. */
    getDomainDeliverabilityCampaign: bindOperation(
      getDomainDeliverabilityCampaignOperation(),
    ),
    /** Retrieve inbox placement and engagement rates for the domains that you use to send email. */
    getDomainStatisticsReport: bindOperation(
      getDomainStatisticsReportOperation(),
    ),
    /** Provides validation insights about a specific email address, including syntax validation, DNS record checks, mailbox existence, and other deliverability factors. */
    getEmailAddressInsights: bindOperation(getEmailAddressInsightsOperation()),
    /** Provides information about a specific identity, including the identity's verification status, sending authorization policies, its DKIM authentication status, and its custom Mail-From settings. */
    getEmailIdentity: bindOperation(getEmailIdentityOperation()),
    /** Returns the requested sending authorization policies for the given identity (an email address or a domain). The policies are returned as a map of policy names to policy contents. You can retrieve a maximum of 20 policies at a time. */
    getEmailIdentityPolicies: bindOperation(
      getEmailIdentityPoliciesOperation(),
    ),
    /** Displays the template object (which includes the subject line, HTML part and text part) for the template you specify. */
    getEmailTemplate: bindOperation(getEmailTemplateOperation()),
    /** Provides information about an export job. */
    getExportJob: bindOperation(getExportJobOperation()),
    /** Retrieves the health of your Amazon SES account in the current Amazon Web Services Region: a score out of 100, its status, and the state of each vital. For each vital, the response lists the issues that lower its score and the recommendations that fix them. */
    getHealth: bindOperation(getHealthOperation()),
    /** Provides information about an import job. */
    getImportJob: bindOperation(getImportJobOperation()),
    /** Provides information about a specific message, including the from address, the subject, the recipient address, email tags, as well as events associated with the message. */
    getMessageInsights: bindOperation(getMessageInsightsOperation()),
    /** Displays the multi-region endpoint (global-endpoint) configuration. */
    getMultiRegionEndpoint: bindOperation(getMultiRegionEndpointOperation()),
    /** Retrieves details about a recommendation for your Amazon SES account in the current Amazon Web Services Region. */
    getRecommendation: bindOperation(getRecommendationOperation()),
    /** Retrieve information about a specific reputation entity, including its reputation management policy, customer-managed status, Amazon Web Services Amazon SES-managed status, and aggregate sending status. */
    getReputationEntity: bindOperation(getReputationEntityOperation()),
    /** Retrieves information about a specific email address that's on the suppression list for your account or for a specific tenant. To target a tenant's suppression list, specify the TenantName parameter. If you omit TenantName, the operation targets the account-level suppression list. */
    getSuppressedDestination: bindOperation(
      getSuppressedDestinationOperation(),
    ),
    /** Get information about a specific tenant, including the tenant's name, ID, ARN, creation timestamp, tags, sending status, and suppression attributes. */
    getTenant: bindOperation(getTenantOperation()),
    /** List all of the configuration sets associated with your account in the current region. This call returns one page. Use listConfigurationSetsPages to read subsequent pages. */
    listConfigurationSets: bindOperation(
      listConfigurationSetsOperationDefinition,
    ),
    /** Lists all of the contact lists available. This call returns one page. Use listContactListsPages to read subsequent pages. */
    listContactLists: bindOperation(listContactListsOperationDefinition),
    /** Lists the contacts present in a specific contact list. This call returns one page. Use listContactsPages to read subsequent pages. */
    listContacts: bindOperation(listContactsOperationDefinition),
    /** Lists the existing custom verification email templates for your account in the current Amazon Web Services Region. This call returns one page. Use listCustomVerificationEmailTemplatesPages to read subsequent pages. */
    listCustomVerificationEmailTemplates: bindOperation(
      listCustomVerificationEmailTemplatesOperationDefinition,
    ),
    /** List all of the dedicated IP pools that exist in your Amazon Web Services account in the current Region. This call returns one page. Use listDedicatedIpPoolsPages to read subsequent pages. */
    listDedicatedIpPools: bindOperation(
      listDedicatedIpPoolsOperationDefinition,
    ),
    /** Show a list of the predictive inbox placement tests that you've performed, regardless of their statuses. For predictive inbox placement tests that are complete, you can use the GetDeliverabilityTestReport operation to view the results. This call returns one page. Use listDeliverabilityTestReportsPages to read subsequent pages. */
    listDeliverabilityTestReports: bindOperation(
      listDeliverabilityTestReportsOperationDefinition,
    ),
    /** Retrieve deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard for the domain. This call returns one page. Use listDomainDeliverabilityCampaignsPages to read subsequent pages. */
    listDomainDeliverabilityCampaigns: bindOperation(
      listDomainDeliverabilityCampaignsOperationDefinition,
    ),
    /** Returns a list of all of the email identities that are associated with your Amazon Web Services account. An identity can be either an email address or a domain. This operation returns identities that are verified as well as those that aren't. This operation returns identities that are associated with Amazon SES and Amazon Pinpoint. This call returns one page. Use listEmailIdentitiesPages to read subsequent pages. */
    listEmailIdentities: bindOperation(listEmailIdentitiesOperationDefinition),
    /** Lists the S/MIME certificates that are associated with the specified email identity. The results include certificates in all states, such as PROVISIONING, ACTIVE, INACTIVE, DEPROVISIONING, and FAILED. This call returns one page. Use listEmailIdentityCertificatesPages to read subsequent pages. */
    listEmailIdentityCertificates: bindOperation(
      listEmailIdentityCertificatesOperationDefinition,
    ),
    /** Lists the email templates present in your Amazon SES account in the current Amazon Web Services Region. This call returns one page. Use listEmailTemplatesPages to read subsequent pages. */
    listEmailTemplates: bindOperation(listEmailTemplatesOperationDefinition),
    /** Lists all of the export jobs. This call returns one page. Use listExportJobsPages to read subsequent pages. */
    listExportJobs: bindOperation(listExportJobsOperationDefinition),
    /** Lists all of the import jobs. This call returns one page. Use listImportJobsPages to read subsequent pages. */
    listImportJobs: bindOperation(listImportJobsOperationDefinition),
    /** List the multi-region endpoints (global-endpoints). This call returns one page. Use listMultiRegionEndpointsPages to read subsequent pages. */
    listMultiRegionEndpoints: bindOperation(
      listMultiRegionEndpointsOperationDefinition,
    ),
    /** Lists the history of a recommendation in your Amazon SES account in the current Amazon Web Services Region: what Amazon SES observed, each decision and change, and what Amazon SES observed after a change. This call returns one page. Use listRecommendationEventsPages to read subsequent pages. */
    listRecommendationEvents: bindOperation(
      listRecommendationEventsOperationDefinition,
    ),
    /** Lists the recommendations present in your Amazon SES account in the current Amazon Web Services Region. This call returns one page. Use listRecommendationsPages to read subsequent pages. */
    listRecommendations: bindOperation(listRecommendationsOperationDefinition),
    /** List reputation entities in your Amazon SES account in the current Amazon Web Services Region. You can filter the results by entity type, reputation impact, sending status, or entity reference prefix. This call returns one page. Use listReputationEntitiesPages to read subsequent pages. */
    listReputationEntities: bindOperation(
      listReputationEntitiesOperationDefinition,
    ),
    /** List all tenants associated with a specific resource. This call returns one page. Use listResourceTenantsPages to read subsequent pages. */
    listResourceTenants: bindOperation(listResourceTenantsOperationDefinition),
    /** Retrieves a list of email addresses that are on the suppression list for your account or for a specific tenant. To target a tenant's suppression list, specify the TenantName parameter. If you omit TenantName, the operation targets the account-level suppression list. This call returns one page. Use listSuppressedDestinationsPages to read subsequent pages. */
    listSuppressedDestinations: bindOperation(
      listSuppressedDestinationsOperationDefinition,
    ),
    /** Retrieve a list of the tags (keys and values) that are associated with a specified resource. A tag is a label that you optionally define and associate with a resource. Each tag consists of a required tag key and an optional associated tag value. A tag key is a general label that acts as a category for more specific tag values. A tag value acts as a descriptor within a tag key. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** List all resources associated with a specific tenant. This call returns one page. Use listTenantResourcesPages to read subsequent pages. */
    listTenantResources: bindOperation(listTenantResourcesOperationDefinition),
    /** List all tenants associated with your account in the current Amazon Web Services Region. This call returns one page. Use listTenantsPages to read subsequent pages. */
    listTenants: bindOperation(listTenantsOperationDefinition),
    /** Enable or disable the automatic warm-up feature for dedicated IP addresses. Success means AWS accepted the request. */
    putAccountDedicatedIpWarmupAttributes: bindOperation(
      putAccountDedicatedIpWarmupAttributesOperation(),
    ),
    /** Set the shared pool delivery mode for your Amazon SES account in the current Amazon Web Services Region. The mode controls whether Amazon SES can deliver your email from shared IP addresses in other Amazon Web Services Regions within the same Amazon Web Services partition. Success means AWS accepted the request. */
    putAccountDeliveryAttributes: bindOperation(
      putAccountDeliveryAttributesOperation(),
    ),
    /** Update your Amazon SES account details. Success means AWS accepted the request. */
    putAccountDetails: bindOperation(putAccountDetailsOperation()),
    /** Set the pricing plan for your Amazon SES account. Success means AWS accepted the request. */
    putAccountPricingAttributes: bindOperation(
      putAccountPricingAttributesOperation(),
    ),
    /** Enable or disable the ability of your account to send email. Success means AWS accepted the request. */
    putAccountSendingAttributes: bindOperation(
      putAccountSendingAttributesOperation(),
    ),
    /** Change the settings for the account-level suppression list. Success means AWS accepted the request. */
    putAccountSuppressionAttributes: bindOperation(
      putAccountSuppressionAttributesOperation(),
    ),
    /** Update your Amazon SES account VDM attributes. Success means AWS accepted the request. */
    putAccountVdmAttributes: bindOperation(putAccountVdmAttributesOperation()),
    /** Associate the configuration set with a MailManager archive. When you send email using the SendEmail or SendBulkEmail operations the message as it will be given to the receiving SMTP server will be archived, along with the recipient information. Success means AWS accepted the request. */
    putConfigurationSetArchivingOptions: bindOperation(
      putConfigurationSetArchivingOptionsOperation(),
    ),
    /** Specify the delivery options for a configuration set. You can associate the configuration set with a dedicated IP pool, and set its TLS policy, maximum delivery time, and shared pool delivery mode. Success means AWS accepted the request. */
    putConfigurationSetDeliveryOptions: bindOperation(
      putConfigurationSetDeliveryOptionsOperation(),
    ),
    /** Enable or disable collection of reputation metrics for emails that you send using a particular configuration set in a specific Amazon Web Services Region. Success means AWS accepted the request. */
    putConfigurationSetReputationOptions: bindOperation(
      putConfigurationSetReputationOptionsOperation(),
    ),
    /** Enable or disable email sending for messages that use a particular configuration set in a specific Amazon Web Services Region. Success means AWS accepted the request. */
    putConfigurationSetSendingOptions: bindOperation(
      putConfigurationSetSendingOptionsOperation(),
    ),
    /** Specify the suppression list preferences for a configuration set. You can also use this operation to specify a SuppressionScope to override the suppression scope of the tenant or account for emails sent using this configuration set. Success means AWS accepted the request. */
    putConfigurationSetSuppressionOptions: bindOperation(
      putConfigurationSetSuppressionOptionsOperation(),
    ),
    /** Specify a custom domain to use for open and click tracking elements in email that you send. Success means AWS accepted the request. */
    putConfigurationSetTrackingOptions: bindOperation(
      putConfigurationSetTrackingOptionsOperation(),
    ),
    /** Specify VDM preferences for email that you send using the configuration set. Success means AWS accepted the request. */
    putConfigurationSetVdmOptions: bindOperation(
      putConfigurationSetVdmOptionsOperation(),
    ),
    /** Move a dedicated IP address to an existing dedicated IP pool. Success means AWS accepted the request. */
    putDedicatedIpInPool: bindOperation(putDedicatedIpInPoolOperation()),
    /** Used to convert a dedicated IP pool to a different scaling mode. Success means AWS accepted the request. */
    putDedicatedIpPoolScalingAttributes: bindOperation(
      putDedicatedIpPoolScalingAttributesOperation(),
    ),
    /** The putDedicatedIpWarmupAttributes function calls AWS PutDedicatedIpWarmupAttributes. Success means AWS accepted the request. */
    putDedicatedIpWarmupAttributes: bindOperation(
      putDedicatedIpWarmupAttributesOperation(),
    ),
    /** Enable or disable the Deliverability dashboard. When you enable the Deliverability dashboard, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email. You also gain the ability to perform predictive inbox placement tests. Success means AWS accepted the request. */
    putDeliverabilityDashboardOption: bindOperation(
      putDeliverabilityDashboardOptionOperation(),
    ),
    /** Used to associate a configuration set with an email identity. Success means AWS accepted the request. */
    putEmailIdentityConfigurationSetAttributes: bindOperation(
      putEmailIdentityConfigurationSetAttributesOperation(),
    ),
    /** Used to enable or disable DKIM authentication for an email identity. Success means AWS accepted the request. */
    putEmailIdentityDkimAttributes: bindOperation(
      putEmailIdentityDkimAttributesOperation(),
    ),
    /** Used to configure or change the DKIM authentication settings for an email domain identity. You can use this operation to do any of the following: */
    putEmailIdentityDkimSigningAttributes: bindOperation(
      putEmailIdentityDkimSigningAttributesOperation(),
    ),
    /** Used to enable or disable feedback forwarding for an identity. This setting determines what happens when an identity is used to send an email that results in a bounce or complaint event. Success means AWS accepted the request. */
    putEmailIdentityFeedbackAttributes: bindOperation(
      putEmailIdentityFeedbackAttributesOperation(),
    ),
    /** Used to enable or disable the custom Mail-From domain configuration for an email identity. Success means AWS accepted the request. */
    putEmailIdentityMailFromAttributes: bindOperation(
      putEmailIdentityMailFromAttributesOperation(),
    ),
    /** Adds an email address to the suppression list for your account or for a specific tenant. To target a tenant's suppression list, specify the TenantName parameter. If you omit TenantName, the address is added to the account-level suppression list. Success means AWS accepted the request. */
    putSuppressedDestination: bindOperation(
      putSuppressedDestinationOperation(),
    ),
    /** Configure the suppression list preferences for a tenant. Use this operation to enable or disable tenant-level suppression, or to change the suppressed reasons for a tenant. Success means AWS accepted the request. */
    putTenantSuppressionAttributes: bindOperation(
      putTenantSuppressionAttributesOperation(),
    ),
    /** Composes an email message to multiple destinations. */
    sendBulkEmail: bindOperation(sendBulkEmailOperation()),
    /** Adds an email address to the list of identities for your Amazon SES account in the current Amazon Web Services Region and attempts to verify it. As a result of executing this operation, a customized verification email is sent to the specified address. */
    sendCustomVerificationEmail: bindOperation(
      sendCustomVerificationEmailOperation(),
    ),
    /** Sends an email message. You can use the Amazon SES API v2 to send the following types of messages: */
    sendEmail: bindOperation(sendEmailOperation()),
    /** Add one or more tags (keys and values) to a specified resource. A tag is a label that you optionally define and associate with a resource. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria. A resource can have as many as 50 tags. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Creates a preview of the MIME content of an email when provided with a template and a set of replacement data. */
    testRenderEmailTemplate: bindOperation(testRenderEmailTemplateOperation()),
    /** Remove one or more tags (keys and values) from a specified resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates an existing configuration set. Success means AWS accepted the request. */
    updateConfigurationSet: bindOperation(updateConfigurationSetOperation()),
    /** Update the configuration of an event destination for a configuration set. Success means AWS accepted the request. */
    updateConfigurationSetEventDestination: bindOperation(
      updateConfigurationSetEventDestinationOperation(),
    ),
    /** Updates a contact's preferences for a list. Success means AWS accepted the request. */
    updateContact: bindOperation(updateContactOperation()),
    /** Updates contact list metadata. The request replaces the description and the topics of the contact list. If you don't specify Description or Topics, Amazon SES API v2 removes it from the contact list. The contact attributes schema changes only if you specify AttributesSchema. Success means AWS accepted the request. */
    updateContactList: bindOperation(updateContactListOperation()),
    /** Updates an existing custom verification email template. Success means AWS accepted the request. */
    updateCustomVerificationEmailTemplate: bindOperation(
      updateCustomVerificationEmailTemplateOperation(),
    ),
    /** Updates the specified sending authorization policy for the given identity (an email address or a domain). This API returns successfully even if a policy with the specified name does not exist. Success means AWS accepted the request. */
    updateEmailIdentityPolicy: bindOperation(
      updateEmailIdentityPolicyOperation(),
    ),
    /** Updates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the Amazon SES Developer Guide. Success means AWS accepted the request. */
    updateEmailTemplate: bindOperation(updateEmailTemplateOperation()),
    /** Records your decision on a recommendation in your Amazon SES account in the current Amazon Web Services Region. ACCEPTED lets Amazon SES make the change that the recommendation's action describes. REJECTED declines the change. Success means AWS accepted the request. */
    updateRecommendation: bindOperation(updateRecommendationOperation()),
    /** Update the customer-managed sending status for a reputation entity. This allows you to enable, disable, or reinstate sending for the entity. Success means AWS accepted the request. */
    updateReputationEntityCustomerManagedStatus: bindOperation(
      updateReputationEntityCustomerManagedStatusOperation(),
    ),
    /** Update the reputation management policy for a reputation entity. The policy determines how the entity responds to reputation findings, such as automatically pausing sending when certain thresholds are exceeded. Success means AWS accepted the request. */
    updateReputationEntityPolicy: bindOperation(
      updateReputationEntityPolicyOperation(),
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
    listContactListsPages: bindOperationPages(
      listContactListsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listContactsPages: bindOperationPages(listContactsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCustomVerificationEmailTemplatesPages: bindOperationPages(
      listCustomVerificationEmailTemplatesOperationDefinition,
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
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEmailIdentityCertificatesPages: bindOperationPages(
      listEmailIdentityCertificatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEmailTemplatesPages: bindOperationPages(
      listEmailTemplatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listExportJobsPages: bindOperationPages(listExportJobsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImportJobsPages: bindOperationPages(listImportJobsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMultiRegionEndpointsPages: bindOperationPages(
      listMultiRegionEndpointsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRecommendationEventsPages: bindOperationPages(
      listRecommendationEventsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRecommendationsPages: bindOperationPages(
      listRecommendationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listReputationEntitiesPages: bindOperationPages(
      listReputationEntitiesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listResourceTenantsPages: bindOperationPages(
      listResourceTenantsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSuppressedDestinationsPages: bindOperationPages(
      listSuppressedDestinationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTenantResourcesPages: bindOperationPages(
      listTenantResourcesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTenantsPages: bindOperationPages(listTenantsOperationDefinition),
  };
});
