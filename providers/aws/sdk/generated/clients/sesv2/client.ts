import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import "effect/Function";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import "effect/SchemaGetter";
import "effect/SchemaTransformation";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccountSuspendedException as Schemas_AccountSuspendedException,
  AlreadyExistsException as Schemas_AlreadyExistsException,
  AssociateEmailIdentityCertificateRequest as Schemas_AssociateEmailIdentityCertificateRequest,
  BadRequestException as Schemas_BadRequestException,
  BatchGetMetricDataRequest as Schemas_BatchGetMetricDataRequest,
  BatchGetMetricDataResponseContent as Schemas_BatchGetMetricDataResponseContent,
  CancelExportJobRequest as Schemas_CancelExportJobRequest,
  ConcurrentModificationException as Schemas_ConcurrentModificationException,
  ConflictException as Schemas_ConflictException,
  CreateConfigurationSetEventDestinationRequest as Schemas_CreateConfigurationSetEventDestinationRequest,
  CreateConfigurationSetRequest as Schemas_CreateConfigurationSetRequest,
  CreateContactListRequest as Schemas_CreateContactListRequest,
  CreateContactRequest as Schemas_CreateContactRequest,
  CreateCustomVerificationEmailTemplateRequest as Schemas_CreateCustomVerificationEmailTemplateRequest,
  CreateDedicatedIpPoolRequest as Schemas_CreateDedicatedIpPoolRequest,
  CreateDeliverabilityTestReportRequest as Schemas_CreateDeliverabilityTestReportRequest,
  CreateDeliverabilityTestReportResponseContent as Schemas_CreateDeliverabilityTestReportResponseContent,
  CreateEmailIdentityPolicyRequest as Schemas_CreateEmailIdentityPolicyRequest,
  CreateEmailIdentityRequest as Schemas_CreateEmailIdentityRequest,
  CreateEmailIdentityResponseContent as Schemas_CreateEmailIdentityResponseContent,
  CreateEmailTemplateRequest as Schemas_CreateEmailTemplateRequest,
  CreateExportJobRequest as Schemas_CreateExportJobRequest,
  CreateExportJobResponseContent as Schemas_CreateExportJobResponseContent,
  CreateImportJobRequest as Schemas_CreateImportJobRequest,
  CreateImportJobResponseContent as Schemas_CreateImportJobResponseContent,
  CreateMultiRegionEndpointRequest as Schemas_CreateMultiRegionEndpointRequest,
  CreateMultiRegionEndpointResponseContent as Schemas_CreateMultiRegionEndpointResponseContent,
  CreateTenantRequest as Schemas_CreateTenantRequest,
  CreateTenantResourceAssociationRequest as Schemas_CreateTenantResourceAssociationRequest,
  CreateTenantResponseContent as Schemas_CreateTenantResponseContent,
  DeleteConfigurationSetEventDestinationRequest as Schemas_DeleteConfigurationSetEventDestinationRequest,
  DeleteConfigurationSetRequest as Schemas_DeleteConfigurationSetRequest,
  DeleteContactListRequest as Schemas_DeleteContactListRequest,
  DeleteContactRequest as Schemas_DeleteContactRequest,
  DeleteCustomVerificationEmailTemplateRequest as Schemas_DeleteCustomVerificationEmailTemplateRequest,
  DeleteDedicatedIpPoolRequest as Schemas_DeleteDedicatedIpPoolRequest,
  DeleteEmailIdentityPolicyRequest as Schemas_DeleteEmailIdentityPolicyRequest,
  DeleteEmailIdentityRequest as Schemas_DeleteEmailIdentityRequest,
  DeleteEmailTemplateRequest as Schemas_DeleteEmailTemplateRequest,
  DeleteMultiRegionEndpointRequest as Schemas_DeleteMultiRegionEndpointRequest,
  DeleteMultiRegionEndpointResponseContent as Schemas_DeleteMultiRegionEndpointResponseContent,
  DeleteSuppressedDestinationRequest as Schemas_DeleteSuppressedDestinationRequest,
  DeleteTenantRequest as Schemas_DeleteTenantRequest,
  DeleteTenantResourceAssociationRequest as Schemas_DeleteTenantResourceAssociationRequest,
  DisassociateEmailIdentityCertificateRequest as Schemas_DisassociateEmailIdentityCertificateRequest,
  GetAccountRequest as Schemas_GetAccountRequest,
  GetAccountResponseContent as Schemas_GetAccountResponseContent,
  GetBlacklistReportsRequest as Schemas_GetBlacklistReportsRequest,
  GetBlacklistReportsResponseContent as Schemas_GetBlacklistReportsResponseContent,
  GetConfigurationSetEventDestinationsRequest as Schemas_GetConfigurationSetEventDestinationsRequest,
  GetConfigurationSetEventDestinationsResponseContent as Schemas_GetConfigurationSetEventDestinationsResponseContent,
  GetConfigurationSetRequest as Schemas_GetConfigurationSetRequest,
  GetConfigurationSetResponseContent as Schemas_GetConfigurationSetResponseContent,
  GetContactListRequest as Schemas_GetContactListRequest,
  GetContactListResponseContent as Schemas_GetContactListResponseContent,
  GetContactRequest as Schemas_GetContactRequest,
  GetContactResponseContent as Schemas_GetContactResponseContent,
  GetCustomVerificationEmailTemplateRequest as Schemas_GetCustomVerificationEmailTemplateRequest,
  GetCustomVerificationEmailTemplateResponseContent as Schemas_GetCustomVerificationEmailTemplateResponseContent,
  GetDedicatedIpPoolRequest as Schemas_GetDedicatedIpPoolRequest,
  GetDedicatedIpPoolResponseContent as Schemas_GetDedicatedIpPoolResponseContent,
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
  GetEmailAddressInsightsRequest as Schemas_GetEmailAddressInsightsRequest,
  GetEmailAddressInsightsResponseContent as Schemas_GetEmailAddressInsightsResponseContent,
  GetEmailIdentityPoliciesRequest as Schemas_GetEmailIdentityPoliciesRequest,
  GetEmailIdentityPoliciesResponseContent as Schemas_GetEmailIdentityPoliciesResponseContent,
  GetEmailIdentityRequest as Schemas_GetEmailIdentityRequest,
  GetEmailIdentityResponseContent as Schemas_GetEmailIdentityResponseContent,
  GetEmailTemplateRequest as Schemas_GetEmailTemplateRequest,
  GetEmailTemplateResponseContent as Schemas_GetEmailTemplateResponseContent,
  GetExportJobRequest as Schemas_GetExportJobRequest,
  GetExportJobResponseContent as Schemas_GetExportJobResponseContent,
  GetImportJobRequest as Schemas_GetImportJobRequest,
  GetImportJobResponseContent as Schemas_GetImportJobResponseContent,
  GetMessageInsightsRequest as Schemas_GetMessageInsightsRequest,
  GetMessageInsightsResponseContent as Schemas_GetMessageInsightsResponseContent,
  GetMultiRegionEndpointRequest as Schemas_GetMultiRegionEndpointRequest,
  GetMultiRegionEndpointResponseContent as Schemas_GetMultiRegionEndpointResponseContent,
  GetReputationEntityRequest as Schemas_GetReputationEntityRequest,
  GetReputationEntityResponseContent as Schemas_GetReputationEntityResponseContent,
  GetSuppressedDestinationRequest as Schemas_GetSuppressedDestinationRequest,
  GetSuppressedDestinationResponseContent as Schemas_GetSuppressedDestinationResponseContent,
  GetTenantRequest as Schemas_GetTenantRequest,
  GetTenantResponseContent as Schemas_GetTenantResponseContent,
  InternalServiceErrorException as Schemas_InternalServiceErrorException,
  InvalidNextTokenException as Schemas_InvalidNextTokenException,
  LimitExceededException as Schemas_LimitExceededException,
  ListConfigurationSetsRequest as Schemas_ListConfigurationSetsRequest,
  ListConfigurationSetsResponseContent as Schemas_ListConfigurationSetsResponseContent,
  ListContactListsRequest as Schemas_ListContactListsRequest,
  ListContactListsResponseContent as Schemas_ListContactListsResponseContent,
  ListContactsRequest as Schemas_ListContactsRequest,
  ListContactsResponseContent as Schemas_ListContactsResponseContent,
  ListCustomVerificationEmailTemplatesRequest as Schemas_ListCustomVerificationEmailTemplatesRequest,
  ListCustomVerificationEmailTemplatesResponseContent as Schemas_ListCustomVerificationEmailTemplatesResponseContent,
  ListDedicatedIpPoolsRequest as Schemas_ListDedicatedIpPoolsRequest,
  ListDedicatedIpPoolsResponseContent as Schemas_ListDedicatedIpPoolsResponseContent,
  ListDeliverabilityTestReportsRequest as Schemas_ListDeliverabilityTestReportsRequest,
  ListDeliverabilityTestReportsResponseContent as Schemas_ListDeliverabilityTestReportsResponseContent,
  ListDomainDeliverabilityCampaignsRequest as Schemas_ListDomainDeliverabilityCampaignsRequest,
  ListDomainDeliverabilityCampaignsResponseContent as Schemas_ListDomainDeliverabilityCampaignsResponseContent,
  ListEmailIdentitiesRequest as Schemas_ListEmailIdentitiesRequest,
  ListEmailIdentitiesResponseContent as Schemas_ListEmailIdentitiesResponseContent,
  ListEmailIdentityCertificatesRequest as Schemas_ListEmailIdentityCertificatesRequest,
  ListEmailIdentityCertificatesResponseContent as Schemas_ListEmailIdentityCertificatesResponseContent,
  ListEmailTemplatesRequest as Schemas_ListEmailTemplatesRequest,
  ListEmailTemplatesResponseContent as Schemas_ListEmailTemplatesResponseContent,
  ListExportJobsRequest as Schemas_ListExportJobsRequest,
  ListExportJobsResponseContent as Schemas_ListExportJobsResponseContent,
  ListImportJobsRequest as Schemas_ListImportJobsRequest,
  ListImportJobsResponseContent as Schemas_ListImportJobsResponseContent,
  ListMultiRegionEndpointsRequest as Schemas_ListMultiRegionEndpointsRequest,
  ListMultiRegionEndpointsResponseContent as Schemas_ListMultiRegionEndpointsResponseContent,
  ListRecommendationsRequest as Schemas_ListRecommendationsRequest,
  ListRecommendationsResponseContent as Schemas_ListRecommendationsResponseContent,
  ListReputationEntitiesRequest as Schemas_ListReputationEntitiesRequest,
  ListReputationEntitiesResponseContent as Schemas_ListReputationEntitiesResponseContent,
  ListResourceTenantsRequest as Schemas_ListResourceTenantsRequest,
  ListResourceTenantsResponseContent as Schemas_ListResourceTenantsResponseContent,
  ListSuppressedDestinationsRequest as Schemas_ListSuppressedDestinationsRequest,
  ListSuppressedDestinationsResponseContent as Schemas_ListSuppressedDestinationsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTenantResourcesRequest as Schemas_ListTenantResourcesRequest,
  ListTenantResourcesResponseContent as Schemas_ListTenantResourcesResponseContent,
  ListTenantsRequest as Schemas_ListTenantsRequest,
  ListTenantsResponseContent as Schemas_ListTenantsResponseContent,
  MailFromDomainNotVerifiedException as Schemas_MailFromDomainNotVerifiedException,
  MessageRejected as Schemas_MessageRejected,
  NotFoundException as Schemas_NotFoundException,
  PutAccountDedicatedIpWarmupAttributesRequest as Schemas_PutAccountDedicatedIpWarmupAttributesRequest,
  PutAccountDetailsRequest as Schemas_PutAccountDetailsRequest,
  PutAccountPricingAttributesRequest as Schemas_PutAccountPricingAttributesRequest,
  PutAccountSendingAttributesRequest as Schemas_PutAccountSendingAttributesRequest,
  PutAccountSuppressionAttributesRequest as Schemas_PutAccountSuppressionAttributesRequest,
  PutAccountVdmAttributesRequest as Schemas_PutAccountVdmAttributesRequest,
  PutConfigurationSetArchivingOptionsRequest as Schemas_PutConfigurationSetArchivingOptionsRequest,
  PutConfigurationSetDeliveryOptionsRequest as Schemas_PutConfigurationSetDeliveryOptionsRequest,
  PutConfigurationSetReputationOptionsRequest as Schemas_PutConfigurationSetReputationOptionsRequest,
  PutConfigurationSetSendingOptionsRequest as Schemas_PutConfigurationSetSendingOptionsRequest,
  PutConfigurationSetSuppressionOptionsRequest as Schemas_PutConfigurationSetSuppressionOptionsRequest,
  PutConfigurationSetTrackingOptionsRequest as Schemas_PutConfigurationSetTrackingOptionsRequest,
  PutConfigurationSetVdmOptionsRequest as Schemas_PutConfigurationSetVdmOptionsRequest,
  PutDedicatedIpInPoolRequest as Schemas_PutDedicatedIpInPoolRequest,
  PutDedicatedIpPoolScalingAttributesRequest as Schemas_PutDedicatedIpPoolScalingAttributesRequest,
  PutDedicatedIpWarmupAttributesRequest as Schemas_PutDedicatedIpWarmupAttributesRequest,
  PutDeliverabilityDashboardOptionRequest as Schemas_PutDeliverabilityDashboardOptionRequest,
  PutEmailIdentityConfigurationSetAttributesRequest as Schemas_PutEmailIdentityConfigurationSetAttributesRequest,
  PutEmailIdentityDkimAttributesRequest as Schemas_PutEmailIdentityDkimAttributesRequest,
  PutEmailIdentityDkimSigningAttributesRequest as Schemas_PutEmailIdentityDkimSigningAttributesRequest,
  PutEmailIdentityDkimSigningAttributesResponseContent as Schemas_PutEmailIdentityDkimSigningAttributesResponseContent,
  PutEmailIdentityFeedbackAttributesRequest as Schemas_PutEmailIdentityFeedbackAttributesRequest,
  PutEmailIdentityMailFromAttributesRequest as Schemas_PutEmailIdentityMailFromAttributesRequest,
  PutSuppressedDestinationRequest as Schemas_PutSuppressedDestinationRequest,
  PutTenantSuppressionAttributesRequest as Schemas_PutTenantSuppressionAttributesRequest,
  SendBulkEmailRequest as Schemas_SendBulkEmailRequest,
  SendBulkEmailResponseContent as Schemas_SendBulkEmailResponseContent,
  SendCustomVerificationEmailRequest as Schemas_SendCustomVerificationEmailRequest,
  SendCustomVerificationEmailResponseContent as Schemas_SendCustomVerificationEmailResponseContent,
  SendEmailRequest as Schemas_SendEmailRequest,
  SendEmailResponseContent as Schemas_SendEmailResponseContent,
  SendingPausedException as Schemas_SendingPausedException,
  TagResourceRequest as Schemas_TagResourceRequest,
  TestRenderEmailTemplateRequest as Schemas_TestRenderEmailTemplateRequest,
  TestRenderEmailTemplateResponseContent as Schemas_TestRenderEmailTemplateResponseContent,
  TooManyRequestsException as Schemas_TooManyRequestsException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateConfigurationSetEventDestinationRequest as Schemas_UpdateConfigurationSetEventDestinationRequest,
  UpdateConfigurationSetRequest as Schemas_UpdateConfigurationSetRequest,
  UpdateContactListRequest as Schemas_UpdateContactListRequest,
  UpdateContactRequest as Schemas_UpdateContactRequest,
  UpdateCustomVerificationEmailTemplateRequest as Schemas_UpdateCustomVerificationEmailTemplateRequest,
  UpdateEmailIdentityPolicyRequest as Schemas_UpdateEmailIdentityPolicyRequest,
  UpdateEmailTemplateRequest as Schemas_UpdateEmailTemplateRequest,
  UpdateReputationEntityCustomerManagedStatusRequest as Schemas_UpdateReputationEntityCustomerManagedStatusRequest,
  UpdateReputationEntityPolicyRequest as Schemas_UpdateReputationEntityPolicyRequest,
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
        "GetImportJob",
        "GetMessageInsights",
        "GetMultiRegionEndpoint",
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
        "ListRecommendations",
        "ListReputationEntities",
        "ListResourceTenants",
        "ListSuppressedDestinations",
        "ListTagsForResource",
        "ListTenantResources",
        "ListTenants",
        "PutAccountDedicatedIpWarmupAttributes",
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
  schema: Schemas_AlreadyExistsException,
};

const seSv2ErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const seSv2ErrorNotFoundException = {
  name: "NotFoundException",
  retryable: null,
  schema: Schemas_NotFoundException,
};

const seSv2ErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: Schemas_TooManyRequestsException,
};

const seSv2ErrorInternalServiceErrorException = {
  name: "InternalServiceErrorException",
  retryable: null,
  schema: Schemas_InternalServiceErrorException,
};

const seSv2ErrorConcurrentModificationException = {
  name: "ConcurrentModificationException",
  retryable: null,
  schema: Schemas_ConcurrentModificationException,
};

const seSv2ErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const seSv2ErrorAccountSuspendedException = {
  name: "AccountSuspendedException",
  retryable: null,
  schema: Schemas_AccountSuspendedException,
};

const seSv2ErrorMailFromDomainNotVerifiedException = {
  name: "MailFromDomainNotVerifiedException",
  retryable: null,
  schema: Schemas_MailFromDomainNotVerifiedException,
};

const seSv2ErrorMessageRejected = {
  name: "MessageRejected",
  retryable: null,
  schema: Schemas_MessageRejected,
};

const seSv2ErrorSendingPausedException = {
  name: "SendingPausedException",
  retryable: null,
  schema: Schemas_SendingPausedException,
};

const seSv2ErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas_InvalidNextTokenException,
};

const seSv2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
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
      payload: Schemas_AssociateEmailIdentityCertificateRequest.mapFields(
        FxStruct_pick(["FromAddress", "EmailIdentity", "CertificateArn"]),
      ),
    },
    input: Schemas_AssociateEmailIdentityCertificateRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_BatchGetMetricDataRequest.mapFields(
        FxStruct_pick(["Queries"]),
      ),
    },
    input: Schemas_BatchGetMetricDataRequest,
    output: Schemas_BatchGetMetricDataResponseContent,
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
      params: Schemas_CancelExportJobRequest.mapFields(
        FxStruct_pick(["JobId"]),
      ),
    },
    input: Schemas_CancelExportJobRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_CreateConfigurationSetRequest.mapFields(
        FxStruct_pick([
          "SendingOptions",
          "SuppressionOptions",
          "TrackingOptions",
          "MessageSecurityOptions",
          "ConfigurationSetName",
          "ReputationOptions",
          "VdmOptions",
          "ArchivingOptions",
          "DeliveryOptions",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateConfigurationSetRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_CreateContactRequest.mapFields(
        FxStruct_pick(["ContactListName"]),
      ),
      payload: Schemas_CreateContactRequest.mapFields(
        FxStruct_pick([
          "AttributesData",
          "TopicPreferences",
          "UnsubscribeAll",
          "EmailAddress",
        ]),
      ),
    },
    input: Schemas_CreateContactRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_CreateContactListRequest.mapFields(
        FxStruct_pick(["Topics", "Description", "ContactListName", "Tags"]),
      ),
    },
    input: Schemas_CreateContactListRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_CreateCustomVerificationEmailTemplateRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_CreateCustomVerificationEmailTemplateRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_CreateDedicatedIpPoolRequest.mapFields(
        FxStruct_pick(["PoolName", "ScalingMode", "Tags"]),
      ),
    },
    input: Schemas_CreateDedicatedIpPoolRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_CreateDeliverabilityTestReportRequest.mapFields(
        FxStruct_pick(["FromEmailAddress", "ReportName", "Content", "Tags"]),
      ),
    },
    input: Schemas_CreateDeliverabilityTestReportRequest,
    output: Schemas_CreateDeliverabilityTestReportResponseContent,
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

const createEmailIdentityOperation = () =>
  ({
    name: "CreateEmailIdentity",
    method: "POST",
    path: "/v2/email/identities",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateEmailIdentityRequest.mapFields(
        FxStruct_pick([
          "EmailIdentity",
          "DkimSigningAttributes",
          "ConfigurationSetName",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateEmailIdentityRequest,
    output: Schemas_CreateEmailIdentityResponseContent,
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
      params: Schemas_CreateEmailIdentityPolicyRequest.mapFields(
        FxStruct_pick(["EmailIdentity", "PolicyName"]),
      ),
      payload: Schemas_CreateEmailIdentityPolicyRequest.mapFields(
        FxStruct_pick(["Policy"]),
      ),
    },
    input: Schemas_CreateEmailIdentityPolicyRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_CreateEmailTemplateRequest.mapFields(
        FxStruct_pick(["TemplateContent", "TemplateName", "Tags"]),
      ),
    },
    input: Schemas_CreateEmailTemplateRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_CreateExportJobRequest.mapFields(
        FxStruct_pick(["ExportDataSource", "ExportDestination"]),
      ),
    },
    input: Schemas_CreateExportJobRequest,
    output: Schemas_CreateExportJobResponseContent,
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
      payload: Schemas_CreateImportJobRequest.mapFields(
        FxStruct_pick(["ImportDestination", "ImportDataSource"]),
      ),
    },
    input: Schemas_CreateImportJobRequest,
    output: Schemas_CreateImportJobResponseContent,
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
      payload: Schemas_CreateMultiRegionEndpointRequest.mapFields(
        FxStruct_pick(["Details", "EndpointName", "Tags"]),
      ),
    },
    input: Schemas_CreateMultiRegionEndpointRequest,
    output: Schemas_CreateMultiRegionEndpointResponseContent,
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
      payload: Schemas_CreateTenantRequest.mapFields(
        FxStruct_pick(["SuppressionAttributes", "TenantName", "Tags"]),
      ),
    },
    input: Schemas_CreateTenantRequest,
    output: Schemas_CreateTenantResponseContent,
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
      payload: Schemas_CreateTenantResourceAssociationRequest.mapFields(
        FxStruct_pick(["ResourceArn", "TenantName"]),
      ),
    },
    input: Schemas_CreateTenantResourceAssociationRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteConfigurationSetRequest.mapFields(
        FxStruct_pick(["ConfigurationSetName"]),
      ),
    },
    input: Schemas_DeleteConfigurationSetRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteConfigurationSetEventDestinationRequest.mapFields(
        FxStruct_pick(["EventDestinationName", "ConfigurationSetName"]),
      ),
    },
    input: Schemas_DeleteConfigurationSetEventDestinationRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteContactRequest.mapFields(
        FxStruct_pick(["ContactListName", "EmailAddress"]),
      ),
    },
    input: Schemas_DeleteContactRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteContactListRequest.mapFields(
        FxStruct_pick(["ContactListName"]),
      ),
    },
    input: Schemas_DeleteContactListRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteCustomVerificationEmailTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
    },
    input: Schemas_DeleteCustomVerificationEmailTemplateRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteDedicatedIpPoolRequest.mapFields(
        FxStruct_pick(["PoolName"]),
      ),
    },
    input: Schemas_DeleteDedicatedIpPoolRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteEmailIdentityRequest.mapFields(
        FxStruct_pick(["EmailIdentity"]),
      ),
    },
    input: Schemas_DeleteEmailIdentityRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteEmailIdentityPolicyRequest.mapFields(
        FxStruct_pick(["EmailIdentity", "PolicyName"]),
      ),
    },
    input: Schemas_DeleteEmailIdentityPolicyRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteEmailTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
    },
    input: Schemas_DeleteEmailTemplateRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_DeleteMultiRegionEndpointRequest.mapFields(
        FxStruct_pick(["EndpointName"]),
      ),
    },
    input: Schemas_DeleteMultiRegionEndpointRequest,
    output: Schemas_DeleteMultiRegionEndpointResponseContent,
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
      params: Schemas_DeleteSuppressedDestinationRequest.mapFields(
        FxStruct_pick(["EmailAddress"]),
      ),
      query: Schemas_DeleteSuppressedDestinationRequest.mapFields(
        FxStruct_pick(["TenantName"]),
      ),
    },
    input: Schemas_DeleteSuppressedDestinationRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_DeleteTenantRequest.mapFields(
        FxStruct_pick(["TenantName"]),
      ),
    },
    input: Schemas_DeleteTenantRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_DeleteTenantResourceAssociationRequest.mapFields(
        FxStruct_pick(["ResourceArn", "TenantName"]),
      ),
    },
    input: Schemas_DeleteTenantResourceAssociationRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_DisassociateEmailIdentityCertificateRequest.mapFields(
        FxStruct_pick(["FromAddress", "EmailIdentity"]),
      ),
    },
    input: Schemas_DisassociateEmailIdentityCertificateRequest,
    output: HttpApiSchema_Empty(200),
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
    input: Schemas_GetAccountRequest,
    output: Schemas_GetAccountResponseContent,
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
      query: Schemas_GetBlacklistReportsRequest.mapFields(
        FxStruct_pick(["BlacklistItemNames"]),
      ),
    },
    input: Schemas_GetBlacklistReportsRequest,
    output: Schemas_GetBlacklistReportsResponseContent,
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
      params: Schemas_GetConfigurationSetRequest.mapFields(
        FxStruct_pick(["ConfigurationSetName"]),
      ),
    },
    input: Schemas_GetConfigurationSetRequest,
    output: Schemas_GetConfigurationSetResponseContent,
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
      params: Schemas_GetConfigurationSetEventDestinationsRequest.mapFields(
        FxStruct_pick(["ConfigurationSetName"]),
      ),
    },
    input: Schemas_GetConfigurationSetEventDestinationsRequest,
    output: Schemas_GetConfigurationSetEventDestinationsResponseContent,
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
      params: Schemas_GetContactRequest.mapFields(
        FxStruct_pick(["ContactListName", "EmailAddress"]),
      ),
    },
    input: Schemas_GetContactRequest,
    output: Schemas_GetContactResponseContent,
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
      params: Schemas_GetContactListRequest.mapFields(
        FxStruct_pick(["ContactListName"]),
      ),
    },
    input: Schemas_GetContactListRequest,
    output: Schemas_GetContactListResponseContent,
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
      params: Schemas_GetCustomVerificationEmailTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
    },
    input: Schemas_GetCustomVerificationEmailTemplateRequest,
    output: Schemas_GetCustomVerificationEmailTemplateResponseContent,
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
      params: Schemas_GetDedicatedIpRequest.mapFields(FxStruct_pick(["Ip"])),
    },
    input: Schemas_GetDedicatedIpRequest,
    output: Schemas_GetDedicatedIpResponseContent,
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
      params: Schemas_GetDedicatedIpPoolRequest.mapFields(
        FxStruct_pick(["PoolName"]),
      ),
    },
    input: Schemas_GetDedicatedIpPoolRequest,
    output: Schemas_GetDedicatedIpPoolResponseContent,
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
      query: Schemas_GetDedicatedIpsRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize", "PoolName"]),
      ),
    },
    input: Schemas_GetDedicatedIpsRequest,
    output: Schemas_GetDedicatedIpsResponseContent,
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
    input: Schemas_GetDeliverabilityDashboardOptionsRequest,
    output: Schemas_GetDeliverabilityDashboardOptionsResponseContent,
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
      params: Schemas_GetDeliverabilityTestReportRequest.mapFields(
        FxStruct_pick(["ReportId"]),
      ),
    },
    input: Schemas_GetDeliverabilityTestReportRequest,
    output: Schemas_GetDeliverabilityTestReportResponseContent,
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
      params: Schemas_GetDomainDeliverabilityCampaignRequest.mapFields(
        FxStruct_pick(["CampaignId"]),
      ),
    },
    input: Schemas_GetDomainDeliverabilityCampaignRequest,
    output: Schemas_GetDomainDeliverabilityCampaignResponseContent,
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
      payload: Schemas_GetEmailAddressInsightsRequest.mapFields(
        FxStruct_pick(["EmailAddress"]),
      ),
    },
    input: Schemas_GetEmailAddressInsightsRequest,
    output: Schemas_GetEmailAddressInsightsResponseContent,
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
      params: Schemas_GetEmailIdentityRequest.mapFields(
        FxStruct_pick(["EmailIdentity"]),
      ),
    },
    input: Schemas_GetEmailIdentityRequest,
    output: Schemas_GetEmailIdentityResponseContent,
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
      params: Schemas_GetEmailIdentityPoliciesRequest.mapFields(
        FxStruct_pick(["EmailIdentity"]),
      ),
    },
    input: Schemas_GetEmailIdentityPoliciesRequest,
    output: Schemas_GetEmailIdentityPoliciesResponseContent,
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
      params: Schemas_GetEmailTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
    },
    input: Schemas_GetEmailTemplateRequest,
    output: Schemas_GetEmailTemplateResponseContent,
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
      params: Schemas_GetExportJobRequest.mapFields(FxStruct_pick(["JobId"])),
    },
    input: Schemas_GetExportJobRequest,
    output: Schemas_GetExportJobResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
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
      params: Schemas_GetImportJobRequest.mapFields(FxStruct_pick(["JobId"])),
    },
    input: Schemas_GetImportJobRequest,
    output: Schemas_GetImportJobResponseContent,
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
      params: Schemas_GetMessageInsightsRequest.mapFields(
        FxStruct_pick(["MessageId"]),
      ),
    },
    input: Schemas_GetMessageInsightsRequest,
    output: Schemas_GetMessageInsightsResponseContent,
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
      params: Schemas_GetMultiRegionEndpointRequest.mapFields(
        FxStruct_pick(["EndpointName"]),
      ),
    },
    input: Schemas_GetMultiRegionEndpointRequest,
    output: Schemas_GetMultiRegionEndpointResponseContent,
    errors: [
      seSv2ErrorBadRequestException,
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
      params: Schemas_GetReputationEntityRequest.mapFields(
        FxStruct_pick(["ReputationEntityType", "ReputationEntityReference"]),
      ),
    },
    input: Schemas_GetReputationEntityRequest,
    output: Schemas_GetReputationEntityResponseContent,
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
      params: Schemas_GetSuppressedDestinationRequest.mapFields(
        FxStruct_pick(["EmailAddress"]),
      ),
      query: Schemas_GetSuppressedDestinationRequest.mapFields(
        FxStruct_pick(["TenantName"]),
      ),
    },
    input: Schemas_GetSuppressedDestinationRequest,
    output: Schemas_GetSuppressedDestinationResponseContent,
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
      payload: Schemas_GetTenantRequest.mapFields(
        FxStruct_pick(["TenantName"]),
      ),
    },
    input: Schemas_GetTenantRequest,
    output: Schemas_GetTenantResponseContent,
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
      payload: Schemas_ListConfigurationSetsRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize", "Filter"]),
      ),
    },
    input: Schemas_ListConfigurationSetsRequest,
    output: Schemas_ListConfigurationSetsResponseContent,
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
      query: Schemas_ListContactListsRequest.mapFields(
        FxStruct_pick(["PageSize", "NextToken"]),
      ),
    },
    input: Schemas_ListContactListsRequest,
    output: Schemas_ListContactListsResponseContent,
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
      params: Schemas_ListContactsRequest.mapFields(
        FxStruct_pick(["ContactListName"]),
      ),
      payload: Schemas_ListContactsRequest.mapFields(
        FxStruct_pick(["PageSize", "NextToken", "Filter"]),
      ),
    },
    input: Schemas_ListContactsRequest,
    output: Schemas_ListContactsResponseContent,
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
      query: Schemas_ListCustomVerificationEmailTemplatesRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize"]),
      ),
    },
    input: Schemas_ListCustomVerificationEmailTemplatesRequest,
    output: Schemas_ListCustomVerificationEmailTemplatesResponseContent,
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
      query: Schemas_ListDedicatedIpPoolsRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize"]),
      ),
    },
    input: Schemas_ListDedicatedIpPoolsRequest,
    output: Schemas_ListDedicatedIpPoolsResponseContent,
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
      query: Schemas_ListDeliverabilityTestReportsRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize"]),
      ),
    },
    input: Schemas_ListDeliverabilityTestReportsRequest,
    output: Schemas_ListDeliverabilityTestReportsResponseContent,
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
      payload: Schemas_ListEmailIdentitiesRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize", "Filter"]),
      ),
    },
    input: Schemas_ListEmailIdentitiesRequest,
    output: Schemas_ListEmailIdentitiesResponseContent,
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
      payload: Schemas_ListEmailIdentityCertificatesRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize", "EmailIdentity"]),
      ),
    },
    input: Schemas_ListEmailIdentityCertificatesRequest,
    output: Schemas_ListEmailIdentityCertificatesResponseContent,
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
      query: Schemas_ListEmailTemplatesRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize"]),
      ),
    },
    input: Schemas_ListEmailTemplatesRequest,
    output: Schemas_ListEmailTemplatesResponseContent,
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
      payload: Schemas_ListExportJobsRequest.mapFields(
        FxStruct_pick([
          "JobStatus",
          "NextToken",
          "PageSize",
          "ExportSourceType",
        ]),
      ),
    },
    input: Schemas_ListExportJobsRequest,
    output: Schemas_ListExportJobsResponseContent,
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
      payload: Schemas_ListImportJobsRequest.mapFields(
        FxStruct_pick(["ImportDestinationType", "NextToken", "PageSize"]),
      ),
    },
    input: Schemas_ListImportJobsRequest,
    output: Schemas_ListImportJobsResponseContent,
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
      query: Schemas_ListMultiRegionEndpointsRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize"]),
      ),
    },
    input: Schemas_ListMultiRegionEndpointsRequest,
    output: Schemas_ListMultiRegionEndpointsResponseContent,
    errors: [seSv2ErrorBadRequestException, seSv2ErrorTooManyRequestsException],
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
      payload: Schemas_ListRecommendationsRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize", "Filter"]),
      ),
    },
    input: Schemas_ListRecommendationsRequest,
    output: Schemas_ListRecommendationsResponseContent,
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
      payload: Schemas_ListReputationEntitiesRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize", "Filter"]),
      ),
    },
    input: Schemas_ListReputationEntitiesRequest,
    output: Schemas_ListReputationEntitiesResponseContent,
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
      payload: Schemas_ListResourceTenantsRequest.mapFields(
        FxStruct_pick(["ResourceArn", "PageSize", "NextToken"]),
      ),
    },
    input: Schemas_ListResourceTenantsRequest,
    output: Schemas_ListResourceTenantsResponseContent,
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
      query: Schemas_ListSuppressedDestinationsRequest.mapFields(
        FxStruct_pick([
          "StartDate",
          "NextToken",
          "PageSize",
          "TenantName",
          "Reasons",
          "EndDate",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          Reasons: "Reason",
        }),
      ),
    },
    input: Schemas_ListSuppressedDestinationsRequest,
    output: Schemas_ListSuppressedDestinationsResponseContent,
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
      query: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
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
      payload: Schemas_ListTenantResourcesRequest.mapFields(
        FxStruct_pick(["PageSize", "NextToken", "Filter", "TenantName"]),
      ),
    },
    input: Schemas_ListTenantResourcesRequest,
    output: Schemas_ListTenantResourcesResponseContent,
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
      payload: Schemas_ListTenantsRequest.mapFields(
        FxStruct_pick(["NextToken", "PageSize", "Filter"]),
      ),
    },
    input: Schemas_ListTenantsRequest,
    output: Schemas_ListTenantsResponseContent,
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
      payload: Schemas_PutAccountDedicatedIpWarmupAttributesRequest.mapFields(
        FxStruct_pick(["AutoWarmupEnabled"]),
      ),
    },
    input: Schemas_PutAccountDedicatedIpWarmupAttributesRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_PutAccountDetailsRequest.mapFields(
        FxStruct_pick([
          "WebsiteURL",
          "UseCaseDescription",
          "ContactLanguage",
          "ProductionAccessEnabled",
          "MailType",
          "AdditionalContactEmailAddresses",
        ]),
      ),
    },
    input: Schemas_PutAccountDetailsRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_PutAccountPricingAttributesRequest.mapFields(
        FxStruct_pick(["Plan"]),
      ),
    },
    input: Schemas_PutAccountPricingAttributesRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_PutAccountSendingAttributesRequest.mapFields(
        FxStruct_pick(["SendingEnabled"]),
      ),
    },
    input: Schemas_PutAccountSendingAttributesRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_PutAccountSuppressionAttributesRequest.mapFields(
        FxStruct_pick(["ValidationAttributes", "SuppressedReasons"]),
      ),
    },
    input: Schemas_PutAccountSuppressionAttributesRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_PutAccountVdmAttributesRequest.mapFields(
        FxStruct_pick(["VdmAttributes"]),
      ),
    },
    input: Schemas_PutAccountVdmAttributesRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_PutConfigurationSetArchivingOptionsRequest.mapFields(
        FxStruct_pick(["ConfigurationSetName"]),
      ),
      payload: Schemas_PutConfigurationSetArchivingOptionsRequest.mapFields(
        FxStruct_pick(["ArchiveArn"]),
      ),
    },
    input: Schemas_PutConfigurationSetArchivingOptionsRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_PutConfigurationSetDeliveryOptionsRequest.mapFields(
        FxStruct_pick(["ConfigurationSetName"]),
      ),
      payload: Schemas_PutConfigurationSetDeliveryOptionsRequest.mapFields(
        FxStruct_pick(["MaxDeliverySeconds", "SendingPoolName", "TlsPolicy"]),
      ),
    },
    input: Schemas_PutConfigurationSetDeliveryOptionsRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_PutConfigurationSetSuppressionOptionsRequest.mapFields(
        FxStruct_pick(["ConfigurationSetName"]),
      ),
      payload: Schemas_PutConfigurationSetSuppressionOptionsRequest.mapFields(
        FxStruct_pick([
          "SuppressionScope",
          "SuppressedReasons",
          "ValidationOptions",
        ]),
      ),
    },
    input: Schemas_PutConfigurationSetSuppressionOptionsRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_PutConfigurationSetTrackingOptionsRequest.mapFields(
        FxStruct_pick(["ConfigurationSetName"]),
      ),
      payload: Schemas_PutConfigurationSetTrackingOptionsRequest.mapFields(
        FxStruct_pick(["HttpsPolicy", "CustomRedirectDomain"]),
      ),
    },
    input: Schemas_PutConfigurationSetTrackingOptionsRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_PutConfigurationSetVdmOptionsRequest.mapFields(
        FxStruct_pick(["ConfigurationSetName"]),
      ),
      payload: Schemas_PutConfigurationSetVdmOptionsRequest.mapFields(
        FxStruct_pick(["VdmOptions"]),
      ),
    },
    input: Schemas_PutConfigurationSetVdmOptionsRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_PutDedicatedIpPoolScalingAttributesRequest.mapFields(
        FxStruct_pick(["PoolName"]),
      ),
      payload: Schemas_PutDedicatedIpPoolScalingAttributesRequest.mapFields(
        FxStruct_pick(["ScalingMode"]),
      ),
    },
    input: Schemas_PutDedicatedIpPoolScalingAttributesRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_PutDeliverabilityDashboardOptionRequest.mapFields(
        FxStruct_pick(["SubscribedDomains", "DashboardEnabled"]),
      ),
    },
    input: Schemas_PutDeliverabilityDashboardOptionRequest,
    output: HttpApiSchema_Empty(200),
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
      params:
        Schemas_PutEmailIdentityConfigurationSetAttributesRequest.mapFields(
          FxStruct_pick(["EmailIdentity"]),
        ),
      payload:
        Schemas_PutEmailIdentityConfigurationSetAttributesRequest.mapFields(
          FxStruct_pick(["ConfigurationSetName"]),
        ),
    },
    input: Schemas_PutEmailIdentityConfigurationSetAttributesRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_PutEmailIdentityDkimSigningAttributesRequest.mapFields(
        FxStruct_pick(["EmailIdentity"]),
      ),
      payload: Schemas_PutEmailIdentityDkimSigningAttributesRequest.mapFields(
        FxStruct_pick(["SigningAttributesOrigin", "SigningAttributes"]),
      ),
    },
    input: Schemas_PutEmailIdentityDkimSigningAttributesRequest,
    output: Schemas_PutEmailIdentityDkimSigningAttributesResponseContent,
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
      payload: Schemas_PutSuppressedDestinationRequest.mapFields(
        FxStruct_pick(["TenantName", "EmailAddress", "Reason"]),
      ),
    },
    input: Schemas_PutSuppressedDestinationRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_PutTenantSuppressionAttributesRequest.mapFields(
        FxStruct_pick(["SuppressionScope", "TenantName", "SuppressedReasons"]),
      ),
    },
    input: Schemas_PutTenantSuppressionAttributesRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_SendBulkEmailRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_SendBulkEmailRequest,
    output: Schemas_SendBulkEmailResponseContent,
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
      payload: Schemas_SendCustomVerificationEmailRequest.mapFields(
        FxStruct_pick(["TemplateName", "ConfigurationSetName", "EmailAddress"]),
      ),
    },
    input: Schemas_SendCustomVerificationEmailRequest,
    output: Schemas_SendCustomVerificationEmailResponseContent,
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
      payload: Schemas_SendEmailRequest.mapFields(
        FxStruct_pick([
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
    input: Schemas_SendEmailRequest,
    output: Schemas_SendEmailResponseContent,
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
      payload: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn", "Tags"]),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_TestRenderEmailTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      payload: Schemas_TestRenderEmailTemplateRequest.mapFields(
        FxStruct_pick(["TemplateData"]),
      ),
    },
    input: Schemas_TestRenderEmailTemplateRequest,
    output: Schemas_TestRenderEmailTemplateResponseContent,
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
      query: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["ResourceArn", "TagKeys"]),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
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
      payload: Schemas_UpdateConfigurationSetRequest.mapFields(
        FxStruct_pick(["MessageSecurityOptions", "ConfigurationSetName"]),
      ),
    },
    input: Schemas_UpdateConfigurationSetRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateContactRequest.mapFields(
        FxStruct_pick(["ContactListName", "EmailAddress"]),
      ),
      payload: Schemas_UpdateContactRequest.mapFields(
        FxStruct_pick(["AttributesData", "TopicPreferences", "UnsubscribeAll"]),
      ),
    },
    input: Schemas_UpdateContactRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateContactListRequest.mapFields(
        FxStruct_pick(["ContactListName"]),
      ),
      payload: Schemas_UpdateContactListRequest.mapFields(
        FxStruct_pick(["Topics", "Description"]),
      ),
    },
    input: Schemas_UpdateContactListRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateCustomVerificationEmailTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      payload: Schemas_UpdateCustomVerificationEmailTemplateRequest.mapFields(
        FxStruct_pick([
          "FromEmailAddress",
          "TemplateContent",
          "SuccessRedirectionURL",
          "FailureRedirectionURL",
          "TemplateSubject",
        ]),
      ),
    },
    input: Schemas_UpdateCustomVerificationEmailTemplateRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateEmailIdentityPolicyRequest.mapFields(
        FxStruct_pick(["EmailIdentity", "PolicyName"]),
      ),
      payload: Schemas_UpdateEmailIdentityPolicyRequest.mapFields(
        FxStruct_pick(["Policy"]),
      ),
    },
    input: Schemas_UpdateEmailIdentityPolicyRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateEmailTemplateRequest.mapFields(
        FxStruct_pick(["TemplateName"]),
      ),
      payload: Schemas_UpdateEmailTemplateRequest.mapFields(
        FxStruct_pick(["TemplateContent"]),
      ),
    },
    input: Schemas_UpdateEmailTemplateRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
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
      params:
        Schemas_UpdateReputationEntityCustomerManagedStatusRequest.mapFields(
          FxStruct_pick(["ReputationEntityType", "ReputationEntityReference"]),
        ),
      payload:
        Schemas_UpdateReputationEntityCustomerManagedStatusRequest.mapFields(
          FxStruct_pick(["SendingStatus"]),
        ),
    },
    input: Schemas_UpdateReputationEntityCustomerManagedStatusRequest,
    output: HttpApiSchema_Empty(200),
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
      params: Schemas_UpdateReputationEntityPolicyRequest.mapFields(
        FxStruct_pick(["ReputationEntityType", "ReputationEntityReference"]),
      ),
      payload: Schemas_UpdateReputationEntityPolicyRequest.mapFields(
        FxStruct_pick(["ReputationEntityPolicy"]),
      ),
    },
    input: Schemas_UpdateReputationEntityPolicyRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      seSv2ErrorBadRequestException,
      seSv2ErrorConflictException,
      seSv2ErrorTooManyRequestsException,
    ],
  }) as const;

/** Associates an S/MIME certificate with an email identity. After the certificate is active, Amazon SES API v2 can add an S/MIME signature to messages that you send from the associated address when signing is enabled on the configuration set used to send the message. Success means AWS accepted the request. */
export const makeAssociateEmailIdentityCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      associateEmailIdentityCertificateOperation(),
    ),
  );

/** Retrieves batches of metric data collected based on your sending activity. */
export const makeBatchGetMetricData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(batchGetMetricDataOperation()),
  );

/** Cancels an export job. Success means AWS accepted the request. */
export const makeCancelExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(cancelExportJobOperation()),
  );

/** Create a configuration set. Configuration sets are groups of rules that you can apply to the emails that you send. You apply a configuration set to an email by specifying the name of the configuration set when you call the Amazon SES API v2. When you apply a configuration set to an email, all of the rules in that configuration set are applied to the email. Success means AWS accepted the request. */
export const makeCreateConfigurationSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createConfigurationSetOperation()),
  );

/** Create an event destination. Events include message sends, deliveries, opens, clicks, bounces, and complaints. Event destinations are places that you can send information about these events to. For example, you can send event data to Amazon EventBridge and associate a rule to send the event to the specified target. Success means AWS accepted the request. */
export const makeCreateConfigurationSetEventDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      createConfigurationSetEventDestinationOperation(),
    ),
  );

/** Creates a contact, which is an end-user who is receiving the email, and adds them to a contact list. Success means AWS accepted the request. */
export const makeCreateContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createContactOperation()),
  );

/** Creates a contact list. Success means AWS accepted the request. */
export const makeCreateContactList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createContactListOperation()),
  );

/** Creates a new custom verification email template. Success means AWS accepted the request. */
export const makeCreateCustomVerificationEmailTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      createCustomVerificationEmailTemplateOperation(),
    ),
  );

/** Create a new pool of dedicated IP addresses. A pool can include one or more dedicated IP addresses that are associated with your Amazon Web Services account. You can associate a pool with a configuration set. When you send an email that uses that configuration set, the message is sent from one of the addresses in the associated pool. Success means AWS accepted the request. */
export const makeCreateDedicatedIpPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createDedicatedIpPoolOperation()),
  );

/** Create a new predictive inbox placement test. Predictive inbox placement tests can help you predict how your messages will be handled by various email providers around the world. When you perform a predictive inbox placement test, you provide a sample message that contains the content that you plan to send to your customers. Amazon SES then sends that message to special email addresses spread across several major email providers. After about 24 hours, the test is complete, and you can use the GetDeliverabilityTestReport operation to view the results of the test. */
export const makeCreateDeliverabilityTestReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createDeliverabilityTestReportOperation()),
  );

/** Starts the process of verifying an email identity. An identity is an email address or domain that you use when you send email. Before you can use an identity to send email, you first have to verify it. By verifying an identity, you demonstrate that you're the owner of the identity, and that you've given Amazon SES API v2 permission to send email from the identity. */
export const makeCreateEmailIdentity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createEmailIdentityOperation()),
  );

/** Creates the specified sending authorization policy for the given identity (an email address or a domain). Success means AWS accepted the request. */
export const makeCreateEmailIdentityPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createEmailIdentityPolicyOperation()),
  );

/** Creates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the Amazon SES Developer Guide. Success means AWS accepted the request. */
export const makeCreateEmailTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createEmailTemplateOperation()),
  );

/** Creates an export job for a data source and destination. */
export const makeCreateExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createExportJobOperation()),
  );

/** Creates an import job for a data destination. */
export const makeCreateImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createImportJobOperation()),
  );

/** Creates a multi-region endpoint (global-endpoint). */
export const makeCreateMultiRegionEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createMultiRegionEndpointOperation()),
  );

/** Create a tenant. */
export const makeCreateTenant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createTenantOperation()),
  );

/** Associate a resource with a tenant. Success means AWS accepted the request. */
export const makeCreateTenantResourceAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(createTenantResourceAssociationOperation()),
  );

/** Delete an existing configuration set. Success means AWS accepted the request. */
export const makeDeleteConfigurationSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteConfigurationSetOperation()),
  );

/** Delete an event destination. Success means AWS accepted the request. */
export const makeDeleteConfigurationSetEventDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      deleteConfigurationSetEventDestinationOperation(),
    ),
  );

/** Removes a contact from a contact list. Success means AWS accepted the request. */
export const makeDeleteContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteContactOperation()),
  );

/** Deletes a contact list and all of the contacts on that list. Success means AWS accepted the request. */
export const makeDeleteContactList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteContactListOperation()),
  );

/** Deletes an existing custom verification email template. Success means AWS accepted the request. */
export const makeDeleteCustomVerificationEmailTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      deleteCustomVerificationEmailTemplateOperation(),
    ),
  );

/** Delete a dedicated IP pool. Success means AWS accepted the request. */
export const makeDeleteDedicatedIpPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteDedicatedIpPoolOperation()),
  );

/** Deletes an email identity. An identity can be either an email address or a domain name. Success means AWS accepted the request. */
export const makeDeleteEmailIdentity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteEmailIdentityOperation()),
  );

/** Deletes the specified sending authorization policy for the given identity (an email address or a domain). This API returns successfully even if a policy with the specified name does not exist. Success means AWS accepted the request. */
export const makeDeleteEmailIdentityPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteEmailIdentityPolicyOperation()),
  );

/** Deletes an email template. Success means AWS accepted the request. */
export const makeDeleteEmailTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteEmailTemplateOperation()),
  );

/** Deletes a multi-region endpoint (global-endpoint). */
export const makeDeleteMultiRegionEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteMultiRegionEndpointOperation()),
  );

/** Removes an email address from the suppression list for your account or for a specific tenant. To target a tenant's suppression list, specify the TenantName parameter. If you omit TenantName, the address is removed from the account-level suppression list. Success means AWS accepted the request. */
export const makeDeleteSuppressedDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteSuppressedDestinationOperation()),
  );

/** Delete an existing tenant. Success means AWS accepted the request. */
export const makeDeleteTenant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteTenantOperation()),
  );

/** Delete an association between a tenant and a resource. Success means AWS accepted the request. */
export const makeDeleteTenantResourceAssociation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(deleteTenantResourceAssociationOperation()),
  );

/** Removes the association between an S/MIME certificate and an email identity. After the association is removed, Amazon SES API v2 stops adding an S/MIME signature to messages sent from that address. Success means AWS accepted the request. */
export const makeDisassociateEmailIdentityCertificate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      disassociateEmailIdentityCertificateOperation(),
    ),
  );

/** Obtain information about the email-sending status and capabilities of your Amazon SES account in the current Amazon Web Services Region. */
export const makeGetAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getAccountOperation()),
  );

/** Retrieve a list of the blacklists that your dedicated IP addresses appear on. */
export const makeGetBlacklistReports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getBlacklistReportsOperation()),
  );

/** Get information about an existing configuration set, including the dedicated IP pool that it's associated with, whether or not it's enabled for sending email, and more. */
export const makeGetConfigurationSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getConfigurationSetOperation()),
  );

/** Retrieve a list of event destinations that are associated with a configuration set. */
export const makeGetConfigurationSetEventDestinations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      getConfigurationSetEventDestinationsOperation(),
    ),
  );

/** Returns a contact from a contact list. */
export const makeGetContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getContactOperation()),
  );

/** Returns contact list metadata. It does not return any information about the contacts present in the list. */
export const makeGetContactList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getContactListOperation()),
  );

/** Returns the custom email verification template for the template name you specify. */
export const makeGetCustomVerificationEmailTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      getCustomVerificationEmailTemplateOperation(),
    ),
  );

/** Get information about a dedicated IP address, including the name of the dedicated IP pool that it's associated with, as well information about the automatic warm-up process for the address. */
export const makeGetDedicatedIp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getDedicatedIpOperation()),
  );

/** Retrieve information about the dedicated pool. */
export const makeGetDedicatedIpPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getDedicatedIpPoolOperation()),
  );

/** List the dedicated IP addresses that are associated with your Amazon Web Services account. This call returns one page. Use getDedicatedIpsPages to read subsequent pages. */
export const makeGetDedicatedIps = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getDedicatedIpsOperation()),
  );

/** Retrieve information about the status of the Deliverability dashboard for your account. When the Deliverability dashboard is enabled, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email. You also gain the ability to perform predictive inbox placement tests. */
export const makeGetDeliverabilityDashboardOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      getDeliverabilityDashboardOptionsOperation(),
    ),
  );

/** Retrieve the results of a predictive inbox placement test. */
export const makeGetDeliverabilityTestReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getDeliverabilityTestReportOperation()),
  );

/** Retrieve all the deliverability data for a specific campaign. This data is available for a campaign only if the campaign sent email by using a domain that the Deliverability dashboard is enabled for. */
export const makeGetDomainDeliverabilityCampaign = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getDomainDeliverabilityCampaignOperation()),
  );

/** Retrieve inbox placement and engagement rates for the domains that you use to send email. */
export const makeGetDomainStatisticsReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getDomainStatisticsReportOperation()),
  );

/** Provides validation insights about a specific email address, including syntax validation, DNS record checks, mailbox existence, and other deliverability factors. */
export const makeGetEmailAddressInsights = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getEmailAddressInsightsOperation()),
  );

/** Provides information about a specific identity, including the identity's verification status, sending authorization policies, its DKIM authentication status, and its custom Mail-From settings. */
export const makeGetEmailIdentity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getEmailIdentityOperation()),
  );

/** Returns the requested sending authorization policies for the given identity (an email address or a domain). The policies are returned as a map of policy names to policy contents. You can retrieve a maximum of 20 policies at a time. */
export const makeGetEmailIdentityPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getEmailIdentityPoliciesOperation()),
  );

/** Displays the template object (which includes the subject line, HTML part and text part) for the template you specify. */
export const makeGetEmailTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getEmailTemplateOperation()),
  );

/** Provides information about an export job. */
export const makeGetExportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getExportJobOperation()),
  );

/** Provides information about an import job. */
export const makeGetImportJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getImportJobOperation()),
  );

/** Provides information about a specific message, including the from address, the subject, the recipient address, email tags, as well as events associated with the message. */
export const makeGetMessageInsights = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getMessageInsightsOperation()),
  );

/** Displays the multi-region endpoint (global-endpoint) configuration. */
export const makeGetMultiRegionEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getMultiRegionEndpointOperation()),
  );

/** Retrieve information about a specific reputation entity, including its reputation management policy, customer-managed status, Amazon Web Services Amazon SES-managed status, and aggregate sending status. */
export const makeGetReputationEntity = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getReputationEntityOperation()),
  );

/** Retrieves information about a specific email address that's on the suppression list for your account or for a specific tenant. To target a tenant's suppression list, specify the TenantName parameter. If you omit TenantName, the operation targets the account-level suppression list. */
export const makeGetSuppressedDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getSuppressedDestinationOperation()),
  );

/** Get information about a specific tenant, including the tenant's name, ID, ARN, creation timestamp, tags, sending status, and suppression attributes. */
export const makeGetTenant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(getTenantOperation()),
  );

/** List all of the configuration sets associated with your account in the current region. This call returns one page. Use listConfigurationSetsPages to read subsequent pages. */
export const makeListConfigurationSets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listConfigurationSetsOperation()),
  );

/** Lists all of the contact lists available. This call returns one page. Use listContactListsPages to read subsequent pages. */
export const makeListContactLists = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listContactListsOperation()),
  );

/** Lists the contacts present in a specific contact list. This call returns one page. Use listContactsPages to read subsequent pages. */
export const makeListContacts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listContactsOperation()),
  );

/** Lists the existing custom verification email templates for your account in the current Amazon Web Services Region. This call returns one page. Use listCustomVerificationEmailTemplatesPages to read subsequent pages. */
export const makeListCustomVerificationEmailTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      listCustomVerificationEmailTemplatesOperation(),
    ),
  );

/** List all of the dedicated IP pools that exist in your Amazon Web Services account in the current Region. This call returns one page. Use listDedicatedIpPoolsPages to read subsequent pages. */
export const makeListDedicatedIpPools = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listDedicatedIpPoolsOperation()),
  );

/** Show a list of the predictive inbox placement tests that you've performed, regardless of their statuses. For predictive inbox placement tests that are complete, you can use the GetDeliverabilityTestReport operation to view the results. This call returns one page. Use listDeliverabilityTestReportsPages to read subsequent pages. */
export const makeListDeliverabilityTestReports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listDeliverabilityTestReportsOperation()),
  );

/** Retrieve deliverability data for all the campaigns that used a specific domain to send email during a specified time range. This data is available for a domain only if you enabled the Deliverability dashboard for the domain. This call returns one page. Use listDomainDeliverabilityCampaignsPages to read subsequent pages. */
export const makeListDomainDeliverabilityCampaigns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      listDomainDeliverabilityCampaignsOperation(),
    ),
  );

/** Returns a list of all of the email identities that are associated with your Amazon Web Services account. An identity can be either an email address or a domain. This operation returns identities that are verified as well as those that aren't. This operation returns identities that are associated with Amazon SES and Amazon Pinpoint. This call returns one page. Use listEmailIdentitiesPages to read subsequent pages. */
export const makeListEmailIdentities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listEmailIdentitiesOperation()),
  );

/** Lists the S/MIME certificates that are associated with the specified email identity. The results include certificates in all states, such as PROVISIONING, ACTIVE, INACTIVE, DEPROVISIONING, and FAILED. This call returns one page. Use listEmailIdentityCertificatesPages to read subsequent pages. */
export const makeListEmailIdentityCertificates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listEmailIdentityCertificatesOperation()),
  );

/** Lists the email templates present in your Amazon SES account in the current Amazon Web Services Region. This call returns one page. Use listEmailTemplatesPages to read subsequent pages. */
export const makeListEmailTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listEmailTemplatesOperation()),
  );

/** Lists all of the export jobs. This call returns one page. Use listExportJobsPages to read subsequent pages. */
export const makeListExportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listExportJobsOperation()),
  );

/** Lists all of the import jobs. This call returns one page. Use listImportJobsPages to read subsequent pages. */
export const makeListImportJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listImportJobsOperation()),
  );

/** List the multi-region endpoints (global-endpoints). This call returns one page. Use listMultiRegionEndpointsPages to read subsequent pages. */
export const makeListMultiRegionEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listMultiRegionEndpointsOperation()),
  );

/** Lists the recommendations present in your Amazon SES account in the current Amazon Web Services Region. This call returns one page. Use listRecommendationsPages to read subsequent pages. */
export const makeListRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listRecommendationsOperation()),
  );

/** List reputation entities in your Amazon SES account in the current Amazon Web Services Region. You can filter the results by entity type, reputation impact, sending status, or entity reference prefix. This call returns one page. Use listReputationEntitiesPages to read subsequent pages. */
export const makeListReputationEntities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listReputationEntitiesOperation()),
  );

/** List all tenants associated with a specific resource. This call returns one page. Use listResourceTenantsPages to read subsequent pages. */
export const makeListResourceTenants = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listResourceTenantsOperation()),
  );

/** Retrieves a list of email addresses that are on the suppression list for your account or for a specific tenant. To target a tenant's suppression list, specify the TenantName parameter. If you omit TenantName, the operation targets the account-level suppression list. This call returns one page. Use listSuppressedDestinationsPages to read subsequent pages. */
export const makeListSuppressedDestinations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listSuppressedDestinationsOperation()),
  );

/** Retrieve a list of the tags (keys and values) that are associated with a specified resource. A tag is a label that you optionally define and associate with a resource. Each tag consists of a required tag key and an optional associated tag value. A tag key is a general label that acts as a category for more specific tag values. A tag value acts as a descriptor within a tag key. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listTagsForResourceOperation()),
  );

/** List all resources associated with a specific tenant. This call returns one page. Use listTenantResourcesPages to read subsequent pages. */
export const makeListTenantResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listTenantResourcesOperation()),
  );

/** List all tenants associated with your account in the current Amazon Web Services Region. This call returns one page. Use listTenantsPages to read subsequent pages. */
export const makeListTenants = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(listTenantsOperation()),
  );

/** Enable or disable the automatic warm-up feature for dedicated IP addresses. Success means AWS accepted the request. */
export const makePutAccountDedicatedIpWarmupAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putAccountDedicatedIpWarmupAttributesOperation(),
    ),
  );

/** Update your Amazon SES account details. Success means AWS accepted the request. */
export const makePutAccountDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putAccountDetailsOperation()),
  );

/** Set the pricing plan for your Amazon SES account. Success means AWS accepted the request. */
export const makePutAccountPricingAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putAccountPricingAttributesOperation()),
  );

/** Enable or disable the ability of your account to send email. Success means AWS accepted the request. */
export const makePutAccountSendingAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putAccountSendingAttributesOperation()),
  );

/** Change the settings for the account-level suppression list. Success means AWS accepted the request. */
export const makePutAccountSuppressionAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putAccountSuppressionAttributesOperation()),
  );

/** Update your Amazon SES account VDM attributes. Success means AWS accepted the request. */
export const makePutAccountVdmAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putAccountVdmAttributesOperation()),
  );

/** Associate the configuration set with a MailManager archive. When you send email using the SendEmail or SendBulkEmail operations the message as it will be given to the receiving SMTP server will be archived, along with the recipient information. Success means AWS accepted the request. */
export const makePutConfigurationSetArchivingOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putConfigurationSetArchivingOptionsOperation(),
    ),
  );

/** Associate a configuration set with a dedicated IP pool. You can use dedicated IP pools to create groups of dedicated IP addresses for sending specific types of email. Success means AWS accepted the request. */
export const makePutConfigurationSetDeliveryOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putConfigurationSetDeliveryOptionsOperation(),
    ),
  );

/** Enable or disable collection of reputation metrics for emails that you send using a particular configuration set in a specific Amazon Web Services Region. Success means AWS accepted the request. */
export const makePutConfigurationSetReputationOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putConfigurationSetReputationOptionsOperation(),
    ),
  );

/** Enable or disable email sending for messages that use a particular configuration set in a specific Amazon Web Services Region. Success means AWS accepted the request. */
export const makePutConfigurationSetSendingOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putConfigurationSetSendingOptionsOperation(),
    ),
  );

/** Specify the suppression list preferences for a configuration set. You can also use this operation to specify a SuppressionScope to override the suppression scope of the tenant or account for emails sent using this configuration set. Success means AWS accepted the request. */
export const makePutConfigurationSetSuppressionOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putConfigurationSetSuppressionOptionsOperation(),
    ),
  );

/** Specify a custom domain to use for open and click tracking elements in email that you send. Success means AWS accepted the request. */
export const makePutConfigurationSetTrackingOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putConfigurationSetTrackingOptionsOperation(),
    ),
  );

/** Specify VDM preferences for email that you send using the configuration set. Success means AWS accepted the request. */
export const makePutConfigurationSetVdmOptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putConfigurationSetVdmOptionsOperation()),
  );

/** Move a dedicated IP address to an existing dedicated IP pool. Success means AWS accepted the request. */
export const makePutDedicatedIpInPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putDedicatedIpInPoolOperation()),
  );

/** Used to convert a dedicated IP pool to a different scaling mode. Success means AWS accepted the request. */
export const makePutDedicatedIpPoolScalingAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putDedicatedIpPoolScalingAttributesOperation(),
    ),
  );

/** The putDedicatedIpWarmupAttributes function calls AWS PutDedicatedIpWarmupAttributes. Success means AWS accepted the request. */
export const makePutDedicatedIpWarmupAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putDedicatedIpWarmupAttributesOperation()),
  );

/** Enable or disable the Deliverability dashboard. When you enable the Deliverability dashboard, you gain access to reputation, deliverability, and other metrics for the domains that you use to send email. You also gain the ability to perform predictive inbox placement tests. Success means AWS accepted the request. */
export const makePutDeliverabilityDashboardOption = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putDeliverabilityDashboardOptionOperation(),
    ),
  );

/** Used to associate a configuration set with an email identity. Success means AWS accepted the request. */
export const makePutEmailIdentityConfigurationSetAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putEmailIdentityConfigurationSetAttributesOperation(),
    ),
  );

/** Used to enable or disable DKIM authentication for an email identity. Success means AWS accepted the request. */
export const makePutEmailIdentityDkimAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putEmailIdentityDkimAttributesOperation()),
  );

/** Used to configure or change the DKIM authentication settings for an email domain identity. You can use this operation to do any of the following: */
export const makePutEmailIdentityDkimSigningAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putEmailIdentityDkimSigningAttributesOperation(),
    ),
  );

/** Used to enable or disable feedback forwarding for an identity. This setting determines what happens when an identity is used to send an email that results in a bounce or complaint event. Success means AWS accepted the request. */
export const makePutEmailIdentityFeedbackAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putEmailIdentityFeedbackAttributesOperation(),
    ),
  );

/** Used to enable or disable the custom Mail-From domain configuration for an email identity. Success means AWS accepted the request. */
export const makePutEmailIdentityMailFromAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      putEmailIdentityMailFromAttributesOperation(),
    ),
  );

/** Adds an email address to the suppression list for your account or for a specific tenant. To target a tenant's suppression list, specify the TenantName parameter. If you omit TenantName, the address is added to the account-level suppression list. Success means AWS accepted the request. */
export const makePutSuppressedDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putSuppressedDestinationOperation()),
  );

/** Configure the suppression list preferences for a tenant. Use this operation to enable or disable tenant-level suppression, or to change the suppressed reasons for a tenant. Success means AWS accepted the request. */
export const makePutTenantSuppressionAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(putTenantSuppressionAttributesOperation()),
  );

/** Composes an email message to multiple destinations. */
export const makeSendBulkEmail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(sendBulkEmailOperation()),
  );

/** Adds an email address to the list of identities for your Amazon SES account in the current Amazon Web Services Region and attempts to verify it. As a result of executing this operation, a customized verification email is sent to the specified address. */
export const makeSendCustomVerificationEmail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(sendCustomVerificationEmailOperation()),
  );

/** Sends an email message. You can use the Amazon SES API v2 to send the following types of messages: */
export const makeSendEmail = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(sendEmailOperation()),
  );

/** Add one or more tags (keys and values) to a specified resource. A tag is a label that you optionally define and associate with a resource. Tags can help you categorize and manage resources in different ways, such as by purpose, owner, environment, or other criteria. A resource can have as many as 50 tags. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(tagResourceOperation()),
  );

/** Creates a preview of the MIME content of an email when provided with a template and a set of replacement data. */
export const makeTestRenderEmailTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(testRenderEmailTemplateOperation()),
  );

/** Remove one or more tags (keys and values) from a specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(untagResourceOperation()),
  );

/** Updates an existing configuration set. Success means AWS accepted the request. */
export const makeUpdateConfigurationSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(updateConfigurationSetOperation()),
  );

/** Update the configuration of an event destination for a configuration set. Success means AWS accepted the request. */
export const makeUpdateConfigurationSetEventDestination = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      updateConfigurationSetEventDestinationOperation(),
    ),
  );

/** Updates a contact's preferences for a list. Success means AWS accepted the request. */
export const makeUpdateContact = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(updateContactOperation()),
  );

/** Updates contact list metadata. This operation does a complete replacement. Success means AWS accepted the request. */
export const makeUpdateContactList = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(updateContactListOperation()),
  );

/** Updates an existing custom verification email template. Success means AWS accepted the request. */
export const makeUpdateCustomVerificationEmailTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      updateCustomVerificationEmailTemplateOperation(),
    ),
  );

/** Updates the specified sending authorization policy for the given identity (an email address or a domain). This API returns successfully even if a policy with the specified name does not exist. Success means AWS accepted the request. */
export const makeUpdateEmailIdentityPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(updateEmailIdentityPolicyOperation()),
  );

/** Updates an email template. Email templates enable you to send personalized email to one or more destinations in a single API operation. For more information, see the Amazon SES Developer Guide. Success means AWS accepted the request. */
export const makeUpdateEmailTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(updateEmailTemplateOperation()),
  );

/** Update the customer-managed sending status for a reputation entity. This allows you to enable, disable, or reinstate sending for the entity. Success means AWS accepted the request. */
export const makeUpdateReputationEntityCustomerManagedStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(
      updateReputationEntityCustomerManagedStatusOperation(),
    ),
  );

/** Update the reputation management policy for a reputation entity. The policy determines how the entity responds to reputation findings, such as automatically pausing sending when certain thresholds are exceeded. Success means AWS accepted the request. */
export const makeUpdateReputationEntityPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(seSv2Service)(updateReputationEntityPolicyOperation()),
  );

/** The makeSESv2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSESv2Client = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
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
    const listEmailIdentitiesOperationDefinition =
      listEmailIdentitiesOperation();
    const listEmailIdentityCertificatesOperationDefinition =
      listEmailIdentityCertificatesOperation();
    const listEmailTemplatesOperationDefinition = listEmailTemplatesOperation();
    const listExportJobsOperationDefinition = listExportJobsOperation();
    const listImportJobsOperationDefinition = listImportJobsOperation();
    const listMultiRegionEndpointsOperationDefinition =
      listMultiRegionEndpointsOperation();
    const listRecommendationsOperationDefinition =
      listRecommendationsOperation();
    const listReputationEntitiesOperationDefinition =
      listReputationEntitiesOperation();
    const listResourceTenantsOperationDefinition =
      listResourceTenantsOperation();
    const listSuppressedDestinationsOperationDefinition =
      listSuppressedDestinationsOperation();
    const listTenantResourcesOperationDefinition =
      listTenantResourcesOperation();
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
      getEmailAddressInsights: bindOperation(
        getEmailAddressInsightsOperation(),
      ),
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
      /** Provides information about an import job. */
      getImportJob: bindOperation(getImportJobOperation()),
      /** Provides information about a specific message, including the from address, the subject, the recipient address, email tags, as well as events associated with the message. */
      getMessageInsights: bindOperation(getMessageInsightsOperation()),
      /** Displays the multi-region endpoint (global-endpoint) configuration. */
      getMultiRegionEndpoint: bindOperation(getMultiRegionEndpointOperation()),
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
      listEmailIdentities: bindOperation(
        listEmailIdentitiesOperationDefinition,
      ),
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
      /** Lists the recommendations present in your Amazon SES account in the current Amazon Web Services Region. This call returns one page. Use listRecommendationsPages to read subsequent pages. */
      listRecommendations: bindOperation(
        listRecommendationsOperationDefinition,
      ),
      /** List reputation entities in your Amazon SES account in the current Amazon Web Services Region. You can filter the results by entity type, reputation impact, sending status, or entity reference prefix. This call returns one page. Use listReputationEntitiesPages to read subsequent pages. */
      listReputationEntities: bindOperation(
        listReputationEntitiesOperationDefinition,
      ),
      /** List all tenants associated with a specific resource. This call returns one page. Use listResourceTenantsPages to read subsequent pages. */
      listResourceTenants: bindOperation(
        listResourceTenantsOperationDefinition,
      ),
      /** Retrieves a list of email addresses that are on the suppression list for your account or for a specific tenant. To target a tenant's suppression list, specify the TenantName parameter. If you omit TenantName, the operation targets the account-level suppression list. This call returns one page. Use listSuppressedDestinationsPages to read subsequent pages. */
      listSuppressedDestinations: bindOperation(
        listSuppressedDestinationsOperationDefinition,
      ),
      /** Retrieve a list of the tags (keys and values) that are associated with a specified resource. A tag is a label that you optionally define and associate with a resource. Each tag consists of a required tag key and an optional associated tag value. A tag key is a general label that acts as a category for more specific tag values. A tag value acts as a descriptor within a tag key. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** List all resources associated with a specific tenant. This call returns one page. Use listTenantResourcesPages to read subsequent pages. */
      listTenantResources: bindOperation(
        listTenantResourcesOperationDefinition,
      ),
      /** List all tenants associated with your account in the current Amazon Web Services Region. This call returns one page. Use listTenantsPages to read subsequent pages. */
      listTenants: bindOperation(listTenantsOperationDefinition),
      /** Enable or disable the automatic warm-up feature for dedicated IP addresses. Success means AWS accepted the request. */
      putAccountDedicatedIpWarmupAttributes: bindOperation(
        putAccountDedicatedIpWarmupAttributesOperation(),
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
      putAccountVdmAttributes: bindOperation(
        putAccountVdmAttributesOperation(),
      ),
      /** Associate the configuration set with a MailManager archive. When you send email using the SendEmail or SendBulkEmail operations the message as it will be given to the receiving SMTP server will be archived, along with the recipient information. Success means AWS accepted the request. */
      putConfigurationSetArchivingOptions: bindOperation(
        putConfigurationSetArchivingOptionsOperation(),
      ),
      /** Associate a configuration set with a dedicated IP pool. You can use dedicated IP pools to create groups of dedicated IP addresses for sending specific types of email. Success means AWS accepted the request. */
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
      testRenderEmailTemplate: bindOperation(
        testRenderEmailTemplateOperation(),
      ),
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
      /** Updates contact list metadata. This operation does a complete replacement. Success means AWS accepted the request. */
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
      listExportJobsPages: bindOperationPages(
        listExportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listImportJobsPages: bindOperationPages(
        listImportJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMultiRegionEndpointsPages: bindOperationPages(
        listMultiRegionEndpointsOperationDefinition,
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
  },
);
