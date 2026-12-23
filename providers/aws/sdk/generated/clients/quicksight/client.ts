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
  AccessDeniedException,
  BatchCreateTopicReviewedAnswerRequest,
  BatchCreateTopicReviewedAnswerResponse,
  BatchDeleteKnowledgeBaseRequest,
  BatchDeleteKnowledgeBaseResponse,
  BatchDeletePolicyAssignmentByPolicyRequest,
  BatchDeletePolicyAssignmentByPolicyResponseContent,
  BatchDeleteTopicReviewedAnswerRequest,
  BatchDeleteTopicReviewedAnswerResponse,
  BatchDescribeUserLimitsRequest,
  BatchDescribeUserLimitsResponseContent,
  BatchPutPolicyAssignmentByPolicyRequest,
  BatchPutPolicyAssignmentByPolicyResponseContent,
  CancelIngestionRequest,
  CancelIngestionResponse,
  ConcurrentUpdatingException,
  ConflictException,
  CreateAccessControlApplicationRequest,
  CreateAccessControlApplicationResponse,
  CreateAccessControlApplicationSecretRequest,
  CreateAccessControlApplicationSecretResponse,
  CreateAccountCustomizationRequest,
  CreateAccountCustomizationResponse,
  CreateAccountSubscriptionRequest,
  CreateAccountSubscriptionResponse,
  CreateActionConnectorRequest,
  CreateActionConnectorResponse,
  CreateAgentRequest,
  CreateAgentResponseContent,
  CreateAnalysisRequest,
  CreateAnalysisResponse,
  CreateApprovalPolicyRequest,
  CreateApprovalPolicyResponseContent,
  CreateBrandRequest,
  CreateBrandResponseContent,
  CreateCustomPermissionsRequest,
  CreateCustomPermissionsResponseContent,
  CreateDashboardRequest,
  CreateDashboardResponse,
  CreateDataSetRequest,
  CreateDataSetResponse,
  CreateDataSourceRequest,
  CreateDataSourceResponse,
  CreateDlpSettingRequest,
  CreateDlpSettingResponseContent,
  CreateFlowRequest,
  CreateFlowResponse,
  CreateFolderMembershipRequest,
  CreateFolderMembershipResponseContent,
  CreateFolderRequest,
  CreateFolderResponse,
  CreateGroupMembershipRequest,
  CreateGroupMembershipResponse,
  CreateGroupRequest,
  CreateGroupResponse,
  CreateIAMPolicyAssignmentRequest,
  CreateIAMPolicyAssignmentResponse,
  CreateInboundConnectorRequest,
  CreateInboundConnectorResponse,
  CreateIngestionRequest,
  CreateIngestionResponse,
  CreateKnowledgeBaseRefreshScheduleRequest,
  CreateKnowledgeBaseRefreshScheduleResponse,
  CreateKnowledgeBaseRequest,
  CreateKnowledgeBaseResponse,
  CreateLimitsProfileRequest,
  CreateLimitsProfileResponseContent,
  CreateNamespaceRequest,
  CreateNamespaceResponse,
  CreateOAuthClientApplicationRequest,
  CreateOAuthClientApplicationResponse,
  CreateRefreshScheduleRequest,
  CreateRefreshScheduleResponse,
  CreateRoleMembershipRequest,
  CreateRoleMembershipResponse,
  CreateSpaceRequest,
  CreateSpaceResponseContent,
  CreateTemplateAliasRequest,
  CreateTemplateAliasResponse,
  CreateTemplateRequest,
  CreateTemplateResponse,
  CreateThemeAliasRequest,
  CreateThemeAliasResponse,
  CreateThemeRequest,
  CreateThemeResponse,
  CreateTopicRefreshScheduleRequest,
  CreateTopicRefreshScheduleResponse,
  CreateTopicRequest,
  CreateTopicResponse,
  CreateTopicV2Request,
  CreateTopicV2Response,
  CreateVPCConnectionRequest,
  CreateVPCConnectionResponse,
  CustomerManagedKeyUnavailableException,
  DeleteAccessControlApplicationRequest,
  DeleteAccessControlApplicationResponse,
  DeleteAccessControlApplicationSecretRequest,
  DeleteAccessControlApplicationSecretResponse,
  DeleteAccountCustomizationRequest,
  DeleteAccountCustomizationResponse,
  DeleteAccountCustomPermissionRequest,
  DeleteAccountCustomPermissionResponseContent,
  DeleteAccountSubscriptionRequest,
  DeleteAccountSubscriptionResponse,
  DeleteActionConnectorRequest,
  DeleteActionConnectorResponse,
  DeleteAgentRequest,
  DeleteAgentResponseContent,
  DeleteAnalysisRequest,
  DeleteAnalysisResponse,
  DeleteAppRequest,
  DeleteAppResponseContent,
  DeleteApprovalPolicyRequest,
  DeleteBrandAssignmentRequest,
  DeleteBrandAssignmentResponseContent,
  DeleteBrandRequest,
  DeleteBrandResponseContent,
  DeleteCustomPermissionsRequest,
  DeleteCustomPermissionsResponseContent,
  DeleteDashboardRequest,
  DeleteDashboardResponse,
  DeleteDataSetRefreshPropertiesRequest,
  DeleteDataSetRefreshPropertiesResponse,
  DeleteDataSetRequest,
  DeleteDataSetResponse,
  DeleteDataSourceRequest,
  DeleteDataSourceResponse,
  DeleteDefaultQBusinessApplicationRequest,
  DeleteDefaultQBusinessApplicationResponse,
  DeleteDlpSettingRequest,
  DeleteDlpSettingResponseContent,
  DeleteFlowRequest,
  DeleteFlowResponse,
  DeleteFolderMembershipRequest,
  DeleteFolderMembershipResponseContent,
  DeleteFolderRequest,
  DeleteFolderResponse,
  DeleteGroupMembershipRequest,
  DeleteGroupMembershipResponse,
  DeleteGroupRequest,
  DeleteGroupResponse,
  DeleteIAMPolicyAssignmentRequest,
  DeleteIAMPolicyAssignmentResponse,
  DeleteIdentityPropagationConfigRequest,
  DeleteIdentityPropagationConfigResponse,
  DeleteInboundConnectorRequest,
  DeleteInboundConnectorResponse,
  DeleteKnowledgeBaseRefreshScheduleRequest,
  DeleteKnowledgeBaseRefreshScheduleResponse,
  DeleteKnowledgeBaseRequest,
  DeleteKnowledgeBaseResponse,
  DeleteLimitsProfileRequest,
  DeleteLimitsProfileResponseContent,
  DeleteNamespaceRequest,
  DeleteNamespaceResponse,
  DeleteOAuthClientApplicationRequest,
  DeleteOAuthClientApplicationResponse,
  DeletePolicyAssignmentRequest,
  DeleteRefreshScheduleRequest,
  DeleteRefreshScheduleResponse,
  DeleteRoleCustomPermissionRequest,
  DeleteRoleCustomPermissionResponseContent,
  DeleteRoleMembershipRequest,
  DeleteRoleMembershipResponse,
  DeleteSpaceRequest,
  DeleteSpaceResponseContent,
  DeleteTemplateAliasRequest,
  DeleteTemplateAliasResponse,
  DeleteTemplateRequest,
  DeleteTemplateResponse,
  DeleteThemeAliasRequest,
  DeleteThemeAliasResponse,
  DeleteThemeRequest,
  DeleteThemeResponse,
  DeleteTopicRefreshScheduleRequest,
  DeleteTopicRefreshScheduleResponse,
  DeleteTopicRequest,
  DeleteTopicResponse,
  DeleteTopicV2Request,
  DeleteTopicV2Response,
  DeleteUserByPrincipalIdRequest,
  DeleteUserByPrincipalIdResponse,
  DeleteUserCustomPermissionRequest,
  DeleteUserCustomPermissionResponse,
  DeleteUserRequest,
  DeleteUserResponse,
  DeleteVPCConnectionRequest,
  DeleteVPCConnectionResponse,
  DescribeAccessControlApplicationRequest,
  DescribeAccessControlApplicationResponse,
  DescribeAccountCustomizationRequest,
  DescribeAccountCustomizationResponse,
  DescribeAccountCustomPermissionRequest,
  DescribeAccountCustomPermissionResponseContent,
  DescribeAccountSettingsRequest,
  DescribeAccountSettingsResponse,
  DescribeAccountSubscriptionRequest,
  DescribeAccountSubscriptionResponse,
  DescribeActionConnectorPermissionsRequest,
  DescribeActionConnectorPermissionsResponse,
  DescribeActionConnectorRequest,
  DescribeActionConnectorResponse,
  DescribeAgentPermissionsRequest,
  DescribeAgentPermissionsResponseContent,
  DescribeAgentRequest,
  DescribeAgentResponseContent,
  DescribeAnalysisDefinitionRequest,
  DescribeAnalysisDefinitionResponse,
  DescribeAnalysisPermissionsRequest,
  DescribeAnalysisPermissionsResponse,
  DescribeAnalysisRequest,
  DescribeAnalysisResponse,
  DescribeAppPermissionsRequest,
  DescribeAppPermissionsResponseContent,
  DescribeAppRequest,
  DescribeAppResponseContent,
  DescribeApprovalPolicyRequest,
  DescribeApprovalPolicyResponseContent,
  DescribeAssetBundleExportJobRequest,
  DescribeAssetBundleExportJobResponse,
  DescribeAssetBundleImportJobRequest,
  DescribeAssetBundleImportJobResponse,
  DescribeAutomationJobRequest,
  DescribeAutomationJobResponseContent,
  DescribeBrandAssignmentRequest,
  DescribeBrandAssignmentResponseContent,
  DescribeBrandPublishedVersionRequest,
  DescribeBrandPublishedVersionResponseContent,
  DescribeBrandRequest,
  DescribeBrandResponseContent,
  DescribeCustomPermissionsRequest,
  DescribeCustomPermissionsResponseContent,
  DescribeDashboardDefinitionRequest,
  DescribeDashboardDefinitionResponse,
  DescribeDashboardPermissionsRequest,
  DescribeDashboardPermissionsResponse,
  DescribeDashboardRequest,
  DescribeDashboardResponse,
  DescribeDashboardSnapshotJobRequest,
  DescribeDashboardSnapshotJobResponseContent,
  DescribeDashboardSnapshotJobResultRequest,
  DescribeDashboardSnapshotJobResultResponse,
  DescribeDashboardsQAConfigurationRequest,
  DescribeDashboardsQAConfigurationResponse,
  DescribeDataSetPermissionsRequest,
  DescribeDataSetPermissionsResponse,
  DescribeDataSetRefreshPropertiesRequest,
  DescribeDataSetRefreshPropertiesResponse,
  DescribeDataSetRequest,
  DescribeDataSetResponse,
  DescribeDataSourcePermissionsRequest,
  DescribeDataSourcePermissionsResponse,
  DescribeDataSourceRequest,
  DescribeDataSourceResponse,
  DescribeDefaultQBusinessApplicationRequest,
  DescribeDefaultQBusinessApplicationResponse,
  DescribeDlpSettingRequest,
  DescribeDlpSettingResponseContent,
  DescribeFlowRequest,
  DescribeFlowResponse,
  DescribeFolderPermissionsRequest,
  DescribeFolderPermissionsResponse,
  DescribeFolderRequest,
  DescribeFolderResolvedPermissionsRequest,
  DescribeFolderResolvedPermissionsResponse,
  DescribeFolderResponse,
  DescribeGroupMembershipRequest,
  DescribeGroupMembershipResponse,
  DescribeGroupRequest,
  DescribeGroupResponse,
  DescribeIAMPolicyAssignmentRequest,
  DescribeIAMPolicyAssignmentResponse,
  DescribeInboundConnectorRequest,
  DescribeInboundConnectorResponse,
  DescribeIngestionRequest,
  DescribeIngestionResponse,
  DescribeIpRestrictionRequest,
  DescribeIpRestrictionResponse,
  DescribeKeyRegistrationRequest,
  DescribeKeyRegistrationResponseContent,
  DescribeKnowledgeBasePermissionsRequest,
  DescribeKnowledgeBasePermissionsResponse,
  DescribeKnowledgeBaseRefreshScheduleRequest,
  DescribeKnowledgeBaseRefreshScheduleResponse,
  DescribeKnowledgeBaseRequest,
  DescribeKnowledgeBaseResponse,
  DescribeLimitsProfileRequest,
  DescribeLimitsProfileResponseContent,
  DescribeNamespaceRequest,
  DescribeNamespaceResponse,
  DescribeOAuthClientApplicationRequest,
  DescribeOAuthClientApplicationResponse,
  DescribeQPersonalizationConfigurationRequest,
  DescribeQPersonalizationConfigurationResponse,
  DescribeQuickSightQSearchConfigurationRequest,
  DescribeQuickSightQSearchConfigurationResponse,
  DescribeRefreshScheduleRequest,
  DescribeRefreshScheduleResponse,
  DescribeResourcePermissionsRequest,
  DescribeResourcePermissionsResponse,
  DescribeRoleCustomPermissionRequest,
  DescribeRoleCustomPermissionResponseContent,
  DescribeSelfUpgradeConfigurationRequest,
  DescribeSelfUpgradeConfigurationResponse,
  DescribeSpacePermissionsRequest,
  DescribeSpacePermissionsResponseContent,
  DescribeSpaceRequest,
  DescribeSpaceResponseContent,
  DescribeTemplateAliasRequest,
  DescribeTemplateAliasResponse,
  DescribeTemplateDefinitionRequest,
  DescribeTemplateDefinitionResponse,
  DescribeTemplatePermissionsRequest,
  DescribeTemplatePermissionsResponse,
  DescribeTemplateRequest,
  DescribeTemplateResponse,
  DescribeThemeAliasRequest,
  DescribeThemeAliasResponse,
  DescribeThemePermissionsRequest,
  DescribeThemePermissionsResponse,
  DescribeThemeRequest,
  DescribeThemeResponse,
  DescribeTopicPermissionsRequest,
  DescribeTopicPermissionsResponse,
  DescribeTopicPermissionsV2Request,
  DescribeTopicPermissionsV2Response,
  DescribeTopicRefreshRequest,
  DescribeTopicRefreshResponse,
  DescribeTopicRefreshScheduleRequest,
  DescribeTopicRefreshScheduleResponse,
  DescribeTopicRequest,
  DescribeTopicResponse,
  DescribeTopicV2Request,
  DescribeTopicV2Response,
  DescribeUserRequest,
  DescribeUserResponse,
  DescribeVPCConnectionRequest,
  DescribeVPCConnectionResponseContent,
  DomainNotWhitelistedException,
  GenerateEmbedUrlForAnonymousUserRequest,
  GenerateEmbedUrlForAnonymousUserResponse,
  GenerateEmbedUrlForRegisteredUserRequest,
  GenerateEmbedUrlForRegisteredUserResponse,
  GenerateEmbedUrlForRegisteredUserWithIdentityRequest,
  GenerateEmbedUrlForRegisteredUserWithIdentityResponse,
  GetDashboardEmbedUrlRequest,
  GetDashboardEmbedUrlResponse,
  GetFlowMetadataInput,
  GetFlowMetadataOutput,
  GetFlowPermissionsInput,
  GetFlowPermissionsOutput,
  GetIdentityContextRequest,
  GetIdentityContextResponse,
  GetPolicyAssignmentRequest,
  GetPolicyAssignmentResponseContent,
  GetSessionEmbedUrlRequest,
  GetSessionEmbedUrlResponse,
  IdentityTypeNotSupportedException,
  InternalFailureException,
  InternalServerException,
  InvalidDataSetParameterValueException,
  InvalidNextTokenException,
  InvalidParameterException,
  InvalidParameterValueException,
  InvalidRequestException,
  LimitExceededException,
  ListAccessControlApplicationsRequest,
  ListAccessControlApplicationsResponse,
  ListActionConnectorsRequest,
  ListActionConnectorsResponse,
  ListAgentsRequest,
  ListAgentsResponseContent,
  ListAnalysesRequest,
  ListAnalysesResponse,
  ListApprovalPoliciesRequest,
  ListApprovalPoliciesResponseContent,
  ListAppsRequest,
  ListAppsResponseContent,
  ListAssetBundleExportJobsRequest,
  ListAssetBundleExportJobsResponse,
  ListAssetBundleImportJobsRequest,
  ListAssetBundleImportJobsResponse,
  ListBrandsRequest,
  ListBrandsResponseContent,
  ListCustomPermissionsRequest,
  ListCustomPermissionsResponse,
  ListDashboardsRequest,
  ListDashboardsResponse,
  ListDashboardVersionsRequest,
  ListDashboardVersionsResponse,
  ListDataSetsRequest,
  ListDataSetsResponse,
  ListDataSourcesRequest,
  ListDataSourcesResponse,
  ListDlpSettingsRequest,
  ListDlpSettingsResponseContent,
  ListFlowsInput,
  ListFlowsOutput,
  ListFolderMembersRequest,
  ListFolderMembersResponse,
  ListFoldersForResourceRequest,
  ListFoldersForResourceResponse,
  ListFoldersRequest,
  ListFoldersResponse,
  ListGroupMembershipsRequest,
  ListGroupMembershipsResponse,
  ListGroupsRequest,
  ListGroupsResponse,
  ListIAMPolicyAssignmentsForUserRequest,
  ListIAMPolicyAssignmentsForUserResponse,
  ListIAMPolicyAssignmentsRequest,
  ListIAMPolicyAssignmentsResponse,
  ListIdentityPropagationConfigsRequest,
  ListIdentityPropagationConfigsResponse,
  ListInboundConnectorApplicationAssociationsRequest,
  ListInboundConnectorApplicationAssociationsResponse,
  ListInboundConnectorsRequest,
  ListInboundConnectorsResponse,
  ListIngestionsRequest,
  ListIngestionsResponse,
  ListKnowledgeBaseRefreshSchedulesRequest,
  ListKnowledgeBaseRefreshSchedulesResponse,
  ListKnowledgeBasesRequest,
  ListKnowledgeBasesResponse,
  ListLimitsProfilesRequest,
  ListLimitsProfilesResponseContent,
  ListNamespacesRequest,
  ListNamespacesResponse,
  ListOAuthClientApplicationsRequest,
  ListOAuthClientApplicationsResponse,
  ListPrincipalsForPolicyRequest,
  ListPrincipalsForPolicyResponseContent,
  ListRefreshSchedulesRequest,
  ListRefreshSchedulesResponse,
  ListRoleMembershipsRequest,
  ListRoleMembershipsResponse,
  ListSelfUpgradesRequest,
  ListSelfUpgradesResponse,
  ListSpaceResourcesRequest,
  ListSpaceResourcesResponseContent,
  ListSpacesRequest,
  ListSpacesResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  ListTemplateAliasesRequest,
  ListTemplateAliasesResponse,
  ListTemplatesRequest,
  ListTemplatesResponse,
  ListTemplateVersionsRequest,
  ListTemplateVersionsResponse,
  ListThemeAliasesRequest,
  ListThemeAliasesResponse,
  ListThemesRequest,
  ListThemesResponse,
  ListThemeVersionsRequest,
  ListThemeVersionsResponse,
  ListTopicRefreshSchedulesRequest,
  ListTopicRefreshSchedulesResponse,
  ListTopicReviewedAnswersRequest,
  ListTopicReviewedAnswersResponse,
  ListTopicsRequest,
  ListTopicsResponse,
  ListTopicsV2Request,
  ListTopicsV2Response,
  ListUserGroupsRequest,
  ListUserGroupsResponse,
  ListUsersIndexCapacityRequest,
  ListUsersIndexCapacityResponseContent,
  ListUsersRequest,
  ListUsersResponse,
  ListVPCConnectionsRequest,
  ListVPCConnectionsResponse,
  PreconditionNotMetException,
  PredictQAResultsRequest,
  PredictQAResultsResponse,
  PutDataSetRefreshPropertiesRequest,
  PutDataSetRefreshPropertiesResponse,
  PutPolicyAssignmentRequest,
  PutPolicyAssignmentResponseContent,
  QuickSightUserNotFoundException,
  RegisterUserRequest,
  RegisterUserResponse,
  ResourceExistsException,
  ResourceNotFoundException,
  ResourceUnavailableException,
  RestoreAnalysisRequest,
  RestoreAnalysisResponse,
  SearchActionConnectorsRequest,
  SearchActionConnectorsResponse,
  SearchAgentsRequest,
  SearchAgentsResponseContent,
  SearchAnalysesRequest,
  SearchAnalysesResponse,
  SearchAppsRequest,
  SearchAppsResponseContent,
  SearchDashboardsRequest,
  SearchDashboardsResponse,
  SearchDataSetsRequest,
  SearchDataSetsResponse,
  SearchDataSourcesRequest,
  SearchDataSourcesResponse,
  SearchFlowsInput,
  SearchFlowsOutput,
  SearchFoldersRequest,
  SearchFoldersResponse,
  SearchGroupsRequest,
  SearchGroupsResponse,
  SearchKnowledgeBasesRequest,
  SearchKnowledgeBasesResponse,
  SearchSpacesRequest,
  SearchSpacesResponseContent,
  SearchTopicsRequest,
  SearchTopicsResponse,
  SearchTopicsV2Request,
  SearchTopicsV2Response,
  SessionLifetimeInMinutesInvalidException,
  StartAssetBundleExportJobRequest,
  StartAssetBundleExportJobResponse,
  StartAssetBundleImportJobRequest,
  StartAssetBundleImportJobResponse,
  StartAutomationJobRequest,
  StartAutomationJobResponse,
  StartDashboardSnapshotJobRequest,
  StartDashboardSnapshotJobResponse,
  StartDashboardSnapshotJobScheduleRequest,
  StartDashboardSnapshotJobScheduleResponse,
  TagResourceRequest,
  TagResourceResponse,
  ThrottlingException,
  UnsupportedPricingPlanException,
  UnsupportedUserEditionException,
  UntagResourceRequest,
  UntagResourceResponse,
  UpdateAccessControlApplicationRequest,
  UpdateAccessControlApplicationResponse,
  UpdateAccessControlApplicationSecretRequest,
  UpdateAccessControlApplicationSecretResponse,
  UpdateAccountCustomizationRequest,
  UpdateAccountCustomizationResponse,
  UpdateAccountCustomPermissionRequest,
  UpdateAccountCustomPermissionResponseContent,
  UpdateAccountSettingsRequest,
  UpdateAccountSettingsResponse,
  UpdateActionConnectorPermissionsRequest,
  UpdateActionConnectorPermissionsResponse,
  UpdateActionConnectorRequest,
  UpdateActionConnectorResponse,
  UpdateAgentPermissionsRequest,
  UpdateAgentPermissionsResponseContent,
  UpdateAgentRequest,
  UpdateAgentResponseContent,
  UpdateAnalysisPermissionsRequest,
  UpdateAnalysisPermissionsResponse,
  UpdateAnalysisRequest,
  UpdateAnalysisResponse,
  UpdateApplicationWithTokenExchangeGrantRequest,
  UpdateApplicationWithTokenExchangeGrantResponse,
  UpdateAppPermissionsRequest,
  UpdateAppPermissionsResponseContent,
  UpdateApprovalPolicyRequest,
  UpdateApprovalPolicyResponseContent,
  UpdateBrandAssignmentRequest,
  UpdateBrandAssignmentResponseContent,
  UpdateBrandPublishedVersionRequest,
  UpdateBrandPublishedVersionResponseContent,
  UpdateBrandRequest,
  UpdateBrandResponseContent,
  UpdateCustomPermissionsRequest,
  UpdateCustomPermissionsResponseContent,
  UpdateDashboardLinksRequest,
  UpdateDashboardLinksResponse,
  UpdateDashboardPermissionsRequest,
  UpdateDashboardPermissionsResponse,
  UpdateDashboardPublishedVersionRequest,
  UpdateDashboardPublishedVersionResponse,
  UpdateDashboardRequest,
  UpdateDashboardResponseContent,
  UpdateDashboardsQAConfigurationRequest,
  UpdateDashboardsQAConfigurationResponse,
  UpdateDataSetPermissionsRequest,
  UpdateDataSetPermissionsResponse,
  UpdateDataSetRequest,
  UpdateDataSetResponse,
  UpdateDataSourcePermissionsRequest,
  UpdateDataSourcePermissionsResponse,
  UpdateDataSourceRequest,
  UpdateDataSourceResponse,
  UpdateDefaultQBusinessApplicationRequest,
  UpdateDefaultQBusinessApplicationResponse,
  UpdateDlpSettingRequest,
  UpdateDlpSettingResponseContent,
  UpdateFlowPermissionsInput,
  UpdateFlowPermissionsOutput,
  UpdateFlowRequest,
  UpdateFlowResponse,
  UpdateFolderPermissionsRequest,
  UpdateFolderPermissionsResponseContent,
  UpdateFolderRequest,
  UpdateFolderResponse,
  UpdateGroupRequest,
  UpdateGroupResponse,
  UpdateIAMPolicyAssignmentRequest,
  UpdateIAMPolicyAssignmentResponse,
  UpdateIdentityPropagationConfigRequest,
  UpdateIdentityPropagationConfigResponse,
  UpdateInboundConnectorApplicationAssociationsRequest,
  UpdateInboundConnectorApplicationAssociationsResponse,
  UpdateInboundConnectorRequest,
  UpdateInboundConnectorResponse,
  UpdateIpRestrictionRequest,
  UpdateIpRestrictionResponse,
  UpdateKeyRegistrationRequest,
  UpdateKeyRegistrationResponseContent,
  UpdateKnowledgeBasePermissionsRequest,
  UpdateKnowledgeBasePermissionsResponse,
  UpdateKnowledgeBaseRefreshScheduleRequest,
  UpdateKnowledgeBaseRefreshScheduleResponse,
  UpdateKnowledgeBaseRequest,
  UpdateKnowledgeBaseResponse,
  UpdateLimitsProfileRequest,
  UpdateLimitsProfileResponseContent,
  UpdateOAuthClientApplicationRequest,
  UpdateOAuthClientApplicationResponse,
  UpdatePublicSharingSettingsRequest,
  UpdatePublicSharingSettingsResponse,
  UpdateQPersonalizationConfigurationRequest,
  UpdateQPersonalizationConfigurationResponse,
  UpdateQuickSightQSearchConfigurationRequest,
  UpdateQuickSightQSearchConfigurationResponse,
  UpdateRefreshScheduleRequest,
  UpdateRefreshScheduleResponse,
  UpdateResourcePermissionsRequest,
  UpdateResourcePermissionsResponse,
  UpdateRoleCustomPermissionRequest,
  UpdateRoleCustomPermissionResponseContent,
  UpdateSelfUpgradeConfigurationRequest,
  UpdateSelfUpgradeConfigurationResponse,
  UpdateSelfUpgradeRequest,
  UpdateSelfUpgradeResponse,
  UpdateSPICECapacityConfigurationRequest,
  UpdateSPICECapacityConfigurationResponse,
  UpdateSpacePermissionsRequest,
  UpdateSpacePermissionsResponseContent,
  UpdateSpaceRequest,
  UpdateSpaceResourcesRequest,
  UpdateSpaceResourcesResponseContent,
  UpdateSpaceResponseContent,
  UpdateTemplateAliasRequest,
  UpdateTemplateAliasResponse,
  UpdateTemplatePermissionsRequest,
  UpdateTemplatePermissionsResponse,
  UpdateTemplateRequest,
  UpdateTemplateResponse,
  UpdateThemeAliasRequest,
  UpdateThemeAliasResponse,
  UpdateThemePermissionsRequest,
  UpdateThemePermissionsResponse,
  UpdateThemeRequest,
  UpdateThemeResponse,
  UpdateTopicPermissionsRequest,
  UpdateTopicPermissionsResponse,
  UpdateTopicPermissionsV2Request,
  UpdateTopicPermissionsV2Response,
  UpdateTopicRefreshScheduleRequest,
  UpdateTopicRefreshScheduleResponse,
  UpdateTopicRequest,
  UpdateTopicResponse,
  UpdateTopicV2Request,
  UpdateTopicV2Response,
  UpdateUserCustomPermissionRequest,
  UpdateUserCustomPermissionResponse,
  UpdateUserRequest,
  UpdateUserResponse,
  UpdateVPCConnectionRequest,
  UpdateVPCConnectionResponse,
  ValidationException,
} from "./schemas.js";

export const quickSightService: AwsServiceDefinition = {
  service: "com.amazonaws.quicksight#QuickSight_20180401",
  version: "2018-04-01",
  protocol: "restJson1",
  signingName: "quicksight",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://quicksight.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://quicksight.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://quicksight.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://quicksight.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://quicksight.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://quicksight.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://quicksight-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://quicksight-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://quicksight-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://quicksight-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://quicksight-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://quicksight-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://quicksight.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://quicksight.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://quicksight.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://quicksight.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://quicksight.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://quicksight.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://quicksight-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://quicksight-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://quicksight-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://quicksight-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://quicksight-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://quicksight-fips.{region}.api.amazonwebservices.eu",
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

const quickSightErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const quickSightErrorInternalFailureException = {
  name: "InternalFailureException",
  retryable: null,
  schema: InternalFailureException,
};

const quickSightErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  retryable: null,
  schema: InvalidParameterValueException,
};

const quickSightErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const quickSightErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const quickSightErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: InvalidRequestException,
};

const quickSightErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const quickSightErrorPreconditionNotMetException = {
  name: "PreconditionNotMetException",
  retryable: null,
  schema: PreconditionNotMetException,
};

const quickSightErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const quickSightErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const quickSightErrorResourceExistsException = {
  name: "ResourceExistsException",
  retryable: null,
  schema: ResourceExistsException,
};

const quickSightErrorResourceUnavailableException = {
  name: "ResourceUnavailableException",
  retryable: null,
  schema: ResourceUnavailableException,
};

const quickSightErrorUnsupportedUserEditionException = {
  name: "UnsupportedUserEditionException",
  retryable: null,
  schema: UnsupportedUserEditionException,
};

const quickSightErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const quickSightErrorInvalidDataSetParameterValueException = {
  name: "InvalidDataSetParameterValueException",
  retryable: null,
  schema: InvalidDataSetParameterValueException,
};

const quickSightErrorCustomerManagedKeyUnavailableException = {
  name: "CustomerManagedKeyUnavailableException",
  retryable: null,
  schema: CustomerManagedKeyUnavailableException,
};

const quickSightErrorConcurrentUpdatingException = {
  name: "ConcurrentUpdatingException",
  retryable: null,
  schema: ConcurrentUpdatingException,
};

const quickSightErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: InvalidParameterException,
};

const quickSightErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: InvalidNextTokenException,
};

const quickSightErrorSessionLifetimeInMinutesInvalidException = {
  name: "SessionLifetimeInMinutesInvalidException",
  retryable: null,
  schema: SessionLifetimeInMinutesInvalidException,
};

const quickSightErrorUnsupportedPricingPlanException = {
  name: "UnsupportedPricingPlanException",
  retryable: null,
  schema: UnsupportedPricingPlanException,
};

const quickSightErrorQuickSightUserNotFoundException = {
  name: "QuickSightUserNotFoundException",
  retryable: null,
  schema: QuickSightUserNotFoundException,
};

const quickSightErrorDomainNotWhitelistedException = {
  name: "DomainNotWhitelistedException",
  retryable: null,
  schema: DomainNotWhitelistedException,
};

const quickSightErrorIdentityTypeNotSupportedException = {
  name: "IdentityTypeNotSupportedException",
  retryable: null,
  schema: IdentityTypeNotSupportedException,
};

const batchCreateTopicReviewedAnswerOperation = () =>
  ({
    name: "BatchCreateTopicReviewedAnswer",
    method: "POST",
    path: "/accounts/:AwsAccountId/topics/:TopicId/batch-create-reviewed-answers",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: BatchCreateTopicReviewedAnswerRequest.mapFields(
        pick(["AwsAccountId", "TopicId"]),
      ),
      payload: BatchCreateTopicReviewedAnswerRequest.mapFields(
        pick(["Answers"]),
      ),
    },
    input: BatchCreateTopicReviewedAnswerRequest,
    output: BatchCreateTopicReviewedAnswerResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const batchDeleteKnowledgeBaseOperation = () =>
  ({
    name: "BatchDeleteKnowledgeBase",
    method: "POST",
    path: "/v1/accounts/:AwsAccountId/knowledge-bases/batch-delete",
    rest: {
      status: 202,
      responseCode: "Status",
    },
    requestFields: {
      params: BatchDeleteKnowledgeBaseRequest.mapFields(pick(["AwsAccountId"])),
      payload: BatchDeleteKnowledgeBaseRequest.mapFields(
        pick(["KnowledgeBaseIds"]),
      ),
    },
    input: BatchDeleteKnowledgeBaseRequest,
    output: BatchDeleteKnowledgeBaseResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorInvalidRequestException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const batchDeletePolicyAssignmentByPolicyOperation = () =>
  ({
    name: "BatchDeletePolicyAssignmentByPolicy",
    method: "POST",
    path: "/governance-policy-mgmt/accounts/:AccountId/policy-assignments/batch-delete",
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchDeletePolicyAssignmentByPolicyRequest.mapFields(
        pick(["AccountId"]),
      ),
      payload: BatchDeletePolicyAssignmentByPolicyRequest.mapFields(
        pick(["PolicyArn", "PrincipalArns"]),
      ),
    },
    input: BatchDeletePolicyAssignmentByPolicyRequest,
    output: BatchDeletePolicyAssignmentByPolicyResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorValidationException,
    ],
  }) as const;

const batchDeleteTopicReviewedAnswerOperation = () =>
  ({
    name: "BatchDeleteTopicReviewedAnswer",
    method: "POST",
    path: "/accounts/:AwsAccountId/topics/:TopicId/batch-delete-reviewed-answers",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: BatchDeleteTopicReviewedAnswerRequest.mapFields(
        pick(["AwsAccountId", "TopicId"]),
      ),
      payload: BatchDeleteTopicReviewedAnswerRequest.mapFields(
        pick(["AnswerIds"]),
      ),
    },
    input: BatchDeleteTopicReviewedAnswerRequest,
    output: BatchDeleteTopicReviewedAnswerResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const batchDescribeUserLimitsOperation = () =>
  ({
    name: "BatchDescribeUserLimits",
    method: "POST",
    path: "/governance/limits/accounts/:accountId/user-limits",
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchDescribeUserLimitsRequest.mapFields(pick(["accountId"])),
      payload: BatchDescribeUserLimitsRequest.mapFields(
        pick(["resourceTypes", "users"]),
      ),
    },
    input: BatchDescribeUserLimitsRequest,
    output: BatchDescribeUserLimitsResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const batchPutPolicyAssignmentByPolicyOperation = () =>
  ({
    name: "BatchPutPolicyAssignmentByPolicy",
    method: "POST",
    path: "/governance-policy-mgmt/accounts/:AccountId/policy-assignments/batch-put",
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchPutPolicyAssignmentByPolicyRequest.mapFields(
        pick(["AccountId"]),
      ),
      payload: BatchPutPolicyAssignmentByPolicyRequest.mapFields(
        pick(["PolicyArn", "Assignments"]),
      ),
    },
    input: BatchPutPolicyAssignmentByPolicyRequest,
    output: BatchPutPolicyAssignmentByPolicyResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorValidationException,
    ],
  }) as const;

const cancelIngestionOperation = () =>
  ({
    name: "CancelIngestion",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/data-sets/:DataSetId/ingestions/:IngestionId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CancelIngestionRequest.mapFields(
        pick(["IngestionId", "AwsAccountId", "DataSetId"]),
      ),
    },
    input: CancelIngestionRequest,
    output: CancelIngestionResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createAccessControlApplicationOperation = () =>
  ({
    name: "CreateAccessControlApplication",
    method: "POST",
    path: "/accounts/:AwsAccountId/access-control-applications",
    rest: {
      status: 201,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateAccessControlApplicationRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      payload: CreateAccessControlApplicationRequest.mapFields(
        pick([
          "Description",
          "IdpAuthorizingConfiguration",
          "QuickAuthenticationConfiguration",
          "ApplicationId",
          "Namespace",
          "Tags",
          "Name",
          "AuthenticationType",
        ]),
      ),
    },
    input: CreateAccessControlApplicationRequest,
    output: CreateAccessControlApplicationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createAccessControlApplicationSecretOperation = () =>
  ({
    name: "CreateAccessControlApplicationSecret",
    method: "POST",
    path: "/accounts/:AwsAccountId/access-control-applications/:ApplicationId/client-secrets",
    rest: {
      status: 201,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateAccessControlApplicationSecretRequest.mapFields(
        pick(["AwsAccountId", "ApplicationId"]),
      ),
      payload: CreateAccessControlApplicationSecretRequest.mapFields(
        pick(["ClientSecretConfiguration", "Description"]),
      ),
    },
    input: CreateAccessControlApplicationSecretRequest,
    output: CreateAccessControlApplicationSecretResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createAccountCustomizationOperation = () =>
  ({
    name: "CreateAccountCustomization",
    method: "POST",
    path: "/accounts/:AwsAccountId/customizations",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateAccountCustomizationRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      query: CreateAccountCustomizationRequest.mapFields(
        pick(["Namespace"]),
      ).pipe(
        encodeKeys({
          Namespace: "namespace",
        }),
      ),
      payload: CreateAccountCustomizationRequest.mapFields(
        pick(["AccountCustomization", "Tags"]),
      ),
    },
    input: CreateAccountCustomizationRequest,
    output: CreateAccountCustomizationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createAccountSubscriptionOperation = () =>
  ({
    name: "CreateAccountSubscription",
    method: "POST",
    path: "/account/:AwsAccountId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateAccountSubscriptionRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      payload: CreateAccountSubscriptionRequest.mapFields(
        pick([
          "IAMIdentityCenterInstanceArn",
          "ReaderGroup",
          "FirstName",
          "AuthorProGroup",
          "AuthenticationMethod",
          "AuthorGroup",
          "Edition",
          "EmailAddress",
          "ActiveDirectoryName",
          "NotificationEmail",
          "AdminGroup",
          "DirectoryId",
          "ReaderProGroup",
          "ContactNumber",
          "LastName",
          "Realm",
          "AdminProGroup",
          "AccountName",
        ]),
      ),
    },
    input: CreateAccountSubscriptionRequest,
    output: CreateAccountSubscriptionResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createActionConnectorOperation = () =>
  ({
    name: "CreateActionConnector",
    method: "POST",
    path: "/accounts/:AwsAccountId/action-connectors",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateActionConnectorRequest.mapFields(pick(["AwsAccountId"])),
      payload: CreateActionConnectorRequest.mapFields(
        pick([
          "AuthenticationConfig",
          "Type",
          "Description",
          "ActionConnectorId",
          "Permissions",
          "VpcConnectionArn",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateActionConnectorRequest,
    output: CreateActionConnectorResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceExistsException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createAgentOperation = () =>
  ({
    name: "CreateAgent",
    method: "POST",
    path: "/accounts/:AwsAccountId/agents",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateAgentRequest.mapFields(pick(["AwsAccountId"])),
      payload: CreateAgentRequest.mapFields(
        pick([
          "AgentLifecycle",
          "Description",
          "StarterPrompts",
          "Spaces",
          "CustomPromptInput",
          "AgentId",
          "IconId",
          "WelcomeMessage",
          "ActionConnectors",
          "Name",
        ]),
      ),
    },
    input: CreateAgentRequest,
    output: CreateAgentResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceExistsException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createAnalysisOperation = () =>
  ({
    name: "CreateAnalysis",
    method: "POST",
    path: "/accounts/:AwsAccountId/analyses/:AnalysisId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateAnalysisRequest.mapFields(
        pick(["AnalysisId", "AwsAccountId"]),
      ),
      payload: CreateAnalysisRequest.mapFields(
        pick([
          "Parameters",
          "SourceEntity",
          "ThemeArn",
          "Permissions",
          "Definition",
          "ValidationStrategy",
          "FolderArns",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateAnalysisRequest,
    output: CreateAnalysisResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const createApprovalPolicyOperation = () =>
  ({
    name: "CreateApprovalPolicy",
    method: "POST",
    path: "/governance/approvalworkflows/policies",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateApprovalPolicyRequest.mapFields(
        pick([
          "ApplicableTo",
          "Description",
          "AssetTypes",
          "Actions",
          "ApprovalGroups",
          "PolicyId",
          "Name",
        ]),
      ),
    },
    input: CreateApprovalPolicyRequest,
    output: CreateApprovalPolicyResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createBrandOperation = () =>
  ({
    name: "CreateBrand",
    method: "POST",
    path: "/accounts/:AwsAccountId/brands/:BrandId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateBrandRequest.mapFields(pick(["AwsAccountId", "BrandId"])),
      payload: CreateBrandRequest.mapFields(pick(["BrandDefinition", "Tags"])),
    },
    input: CreateBrandRequest,
    output: CreateBrandResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalServerException,
      quickSightErrorInvalidRequestException,
      quickSightErrorLimitExceededException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createCustomPermissionsOperation = () =>
  ({
    name: "CreateCustomPermissions",
    method: "POST",
    path: "/accounts/:AwsAccountId/custom-permissions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateCustomPermissionsRequest.mapFields(pick(["AwsAccountId"])),
      payload: CreateCustomPermissionsRequest.mapFields(
        pick(["CustomPermissionsName", "Capabilities", "Governance", "Tags"]),
      ),
    },
    input: CreateCustomPermissionsRequest,
    output: CreateCustomPermissionsResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createDashboardOperation = () =>
  ({
    name: "CreateDashboard",
    method: "POST",
    path: "/accounts/:AwsAccountId/dashboards/:DashboardId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateDashboardRequest.mapFields(
        pick(["DashboardId", "AwsAccountId"]),
      ),
      payload: CreateDashboardRequest.mapFields(
        pick([
          "Parameters",
          "VersionDescription",
          "SourceEntity",
          "ThemeArn",
          "Definition",
          "ValidationStrategy",
          "FolderArns",
          "LinkSharingConfiguration",
          "Name",
          "DashboardPublishOptions",
          "Permissions",
          "LinkEntities",
          "Tags",
        ]),
      ),
    },
    input: CreateDashboardRequest,
    output: CreateDashboardResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const createDataSetOperation = () =>
  ({
    name: "CreateDataSet",
    method: "POST",
    path: "/accounts/:AwsAccountId/data-sets",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateDataSetRequest.mapFields(pick(["AwsAccountId"])),
      payload: CreateDataSetRequest.mapFields(
        pick([
          "PhysicalTableMap",
          "FieldFolders",
          "SemanticModelConfiguration",
          "DataSetId",
          "FolderArns",
          "RowLevelPermissionDataSet",
          "PerformanceConfiguration",
          "RowLevelPermissionTagConfiguration",
          "Name",
          "ColumnLevelPermissionRules",
          "ColumnGroups",
          "ImportMode",
          "DatasetParameters",
          "LogicalTableMap",
          "Permissions",
          "DataSetUsageConfiguration",
          "UnmaterializedCalculatedColumns",
          "UseAs",
          "DataPrepConfiguration",
          "Tags",
        ]),
      ),
    },
    input: CreateDataSetRequest,
    output: CreateDataSetResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidDataSetParameterValueException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const createDataSourceOperation = () =>
  ({
    name: "CreateDataSource",
    method: "POST",
    path: "/accounts/:AwsAccountId/data-sources",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateDataSourceRequest.mapFields(pick(["AwsAccountId"])),
      payload: CreateDataSourceRequest.mapFields(
        pick([
          "DataSourceParameters",
          "Type",
          "VpcConnectionProperties",
          "Permissions",
          "FolderArns",
          "SslProperties",
          "DataSourceId",
          "Credentials",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateDataSourceRequest,
    output: CreateDataSourceResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorCustomerManagedKeyUnavailableException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createDlpSettingOperation = () =>
  ({
    name: "CreateDlpSetting",
    method: "POST",
    path: "/accounts/:AwsAccountId/data-loss-prevention/settings/:DlpSettingId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateDlpSettingRequest.mapFields(
        pick(["DlpSettingId", "AwsAccountId"]),
      ),
      payload: CreateDlpSettingRequest.mapFields(
        pick([
          "ProviderConfig",
          "Enabled",
          "ProviderOutageAction",
          "ProviderType",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateDlpSettingRequest,
    output: CreateDlpSettingResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidRequestException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createFlowOperation = () =>
  ({
    name: "CreateFlow",
    method: "POST",
    path: "/accounts/:AwsAccountId/flows",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateFlowRequest.mapFields(pick(["AwsAccountId"])),
      payload: CreateFlowRequest.mapFields(
        pick([
          "Description",
          "Permissions",
          "ClientToken",
          "FlowDefinition",
          "Name",
        ]),
      ),
    },
    input: CreateFlowRequest,
    output: CreateFlowResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createFolderOperation = () =>
  ({
    name: "CreateFolder",
    method: "POST",
    path: "/accounts/:AwsAccountId/folders/:FolderId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateFolderRequest.mapFields(pick(["AwsAccountId", "FolderId"])),
      payload: CreateFolderRequest.mapFields(
        pick([
          "SharingModel",
          "Permissions",
          "ParentFolderArn",
          "Tags",
          "Name",
          "FolderType",
        ]),
      ),
    },
    input: CreateFolderRequest,
    output: CreateFolderResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const createFolderMembershipOperation = () =>
  ({
    name: "CreateFolderMembership",
    method: "PUT",
    path: "/accounts/:AwsAccountId/folders/:FolderId/members/:MemberType/:MemberId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateFolderMembershipRequest.mapFields(
        pick(["MemberId", "MemberType", "AwsAccountId", "FolderId"]),
      ),
    },
    input: CreateFolderMembershipRequest,
    output: CreateFolderMembershipResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const createGroupOperation = () =>
  ({
    name: "CreateGroup",
    method: "POST",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/groups",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateGroupRequest.mapFields(pick(["AwsAccountId", "Namespace"])),
      payload: CreateGroupRequest.mapFields(pick(["GroupName", "Description"])),
    },
    input: CreateGroupRequest,
    output: CreateGroupResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createGroupMembershipOperation = () =>
  ({
    name: "CreateGroupMembership",
    method: "PUT",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName/members/:MemberName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateGroupMembershipRequest.mapFields(
        pick(["GroupName", "AwsAccountId", "MemberName", "Namespace"]),
      ),
    },
    input: CreateGroupMembershipRequest,
    output: CreateGroupMembershipResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createIAMPolicyAssignmentOperation = () =>
  ({
    name: "CreateIAMPolicyAssignment",
    method: "POST",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/iam-policy-assignments",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateIAMPolicyAssignmentRequest.mapFields(
        pick(["AwsAccountId", "Namespace"]),
      ),
      payload: CreateIAMPolicyAssignmentRequest.mapFields(
        pick(["AssignmentName", "PolicyArn", "AssignmentStatus", "Identities"]),
      ),
    },
    input: CreateIAMPolicyAssignmentRequest,
    output: CreateIAMPolicyAssignmentResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConcurrentUpdatingException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createInboundConnectorOperation = () =>
  ({
    name: "CreateInboundConnector",
    method: "POST",
    path: "/accounts/:AwsAccountId/inbound-connectors",
    rest: {
      status: 201,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateInboundConnectorRequest.mapFields(pick(["AwsAccountId"])),
      payload: CreateInboundConnectorRequest.mapFields(
        pick([
          "Description",
          "InboundConnectorId",
          "InboundConnectorConfiguration",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateInboundConnectorRequest,
    output: CreateInboundConnectorResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createIngestionOperation = () =>
  ({
    name: "CreateIngestion",
    method: "PUT",
    path: "/accounts/:AwsAccountId/data-sets/:DataSetId/ingestions/:IngestionId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateIngestionRequest.mapFields(
        pick(["IngestionId", "AwsAccountId", "DataSetId"]),
      ),
      payload: CreateIngestionRequest.mapFields(pick(["IngestionType"])),
    },
    input: CreateIngestionRequest,
    output: CreateIngestionResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createKnowledgeBaseOperation = () =>
  ({
    name: "CreateKnowledgeBase",
    method: "POST",
    path: "/v1/accounts/:AwsAccountId/knowledge-bases",
    rest: {
      status: 202,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateKnowledgeBaseRequest.mapFields(pick(["AwsAccountId"])),
      payload: CreateKnowledgeBaseRequest.mapFields(
        pick([
          "DataSourceArn",
          "AccessControlConfiguration",
          "Description",
          "KnowledgeBaseConfiguration",
          "MediaExtractionConfiguration",
          "Permissions",
          "KnowledgeBaseId",
          "PrimaryOwnerArn",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateKnowledgeBaseRequest,
    output: CreateKnowledgeBaseResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorInvalidRequestException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createKnowledgeBaseRefreshScheduleOperation = () =>
  ({
    name: "CreateKnowledgeBaseRefreshSchedule",
    method: "POST",
    path: "/v1/accounts/:AwsAccountId/knowledge-bases/:KnowledgeBaseId/kb-refresh-schedules",
    rest: {
      status: 201,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateKnowledgeBaseRefreshScheduleRequest.mapFields(
        pick(["AwsAccountId", "KnowledgeBaseId"]),
      ),
      payload: CreateKnowledgeBaseRefreshScheduleRequest.mapFields(
        pick(["State", "StartTime", "ScheduleId", "ScheduleFrequency"]),
      ),
    },
    input: CreateKnowledgeBaseRefreshScheduleRequest,
    output: CreateKnowledgeBaseRefreshScheduleResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorInvalidRequestException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createLimitsProfileOperation = () =>
  ({
    name: "CreateLimitsProfile",
    method: "POST",
    path: "/governance/limits/accounts/:accountId/profiles",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateLimitsProfileRequest.mapFields(pick(["accountId"])),
      payload: CreateLimitsProfileRequest.mapFields(
        pick(["profileName", "clientToken", "description", "resourceLimits"]),
      ),
    },
    input: CreateLimitsProfileRequest,
    output: CreateLimitsProfileResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createNamespaceOperation = () =>
  ({
    name: "CreateNamespace",
    method: "POST",
    path: "/accounts/:AwsAccountId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateNamespaceRequest.mapFields(pick(["AwsAccountId"])),
      payload: CreateNamespaceRequest.mapFields(
        pick(["Namespace", "IdentityStore", "Tags"]),
      ),
    },
    input: CreateNamespaceRequest,
    output: CreateNamespaceResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createOAuthClientApplicationOperation = () =>
  ({
    name: "CreateOAuthClientApplication",
    method: "POST",
    path: "/accounts/:AwsAccountId/oauth-client-applications",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateOAuthClientApplicationRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      payload: CreateOAuthClientApplicationRequest.mapFields(
        pick([
          "OAuthClientApplicationId",
          "ClientSecret",
          "OAuthClientAuthenticationType",
          "DataSourceType",
          "ClientId",
          "IdentityProviderVpcConnectionProperties",
          "OAuthAuthorizationEndpointUrl",
          "OAuthTokenEndpointUrl",
          "Tags",
          "Name",
          "OAuthScopes",
        ]),
      ),
    },
    input: CreateOAuthClientApplicationRequest,
    output: CreateOAuthClientApplicationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createRefreshScheduleOperation = () =>
  ({
    name: "CreateRefreshSchedule",
    method: "POST",
    path: "/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateRefreshScheduleRequest.mapFields(
        pick(["AwsAccountId", "DataSetId"]),
      ),
      payload: CreateRefreshScheduleRequest.mapFields(pick(["Schedule"])),
    },
    input: CreateRefreshScheduleRequest,
    output: CreateRefreshScheduleResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createRoleMembershipOperation = () =>
  ({
    name: "CreateRoleMembership",
    method: "POST",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/roles/:Role/members/:MemberName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateRoleMembershipRequest.mapFields(
        pick(["Role", "AwsAccountId", "MemberName", "Namespace"]),
      ),
    },
    input: CreateRoleMembershipRequest,
    output: CreateRoleMembershipResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createSpaceOperation = () =>
  ({
    name: "CreateSpace",
    method: "POST",
    path: "/v1/accounts/:AwsAccountId/spaces",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateSpaceRequest.mapFields(pick(["AwsAccountId"])),
      payload: CreateSpaceRequest.mapFields(
        pick(["Description", "SpaceId", "Name"]),
      ),
    },
    input: CreateSpaceRequest,
    output: CreateSpaceResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createTemplateOperation = () =>
  ({
    name: "CreateTemplate",
    method: "POST",
    path: "/accounts/:AwsAccountId/templates/:TemplateId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateTemplateRequest.mapFields(
        pick(["AwsAccountId", "TemplateId"]),
      ),
      payload: CreateTemplateRequest.mapFields(
        pick([
          "VersionDescription",
          "SourceEntity",
          "Permissions",
          "Definition",
          "ValidationStrategy",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateTemplateRequest,
    output: CreateTemplateResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const createTemplateAliasOperation = () =>
  ({
    name: "CreateTemplateAlias",
    method: "POST",
    path: "/accounts/:AwsAccountId/templates/:TemplateId/aliases/:AliasName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateTemplateAliasRequest.mapFields(
        pick(["AliasName", "AwsAccountId", "TemplateId"]),
      ),
      payload: CreateTemplateAliasRequest.mapFields(
        pick(["TemplateVersionNumber"]),
      ),
    },
    input: CreateTemplateAliasRequest,
    output: CreateTemplateAliasResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const createThemeOperation = () =>
  ({
    name: "CreateTheme",
    method: "POST",
    path: "/accounts/:AwsAccountId/themes/:ThemeId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateThemeRequest.mapFields(pick(["ThemeId", "AwsAccountId"])),
      payload: CreateThemeRequest.mapFields(
        pick([
          "VersionDescription",
          "Configuration",
          "BaseThemeId",
          "Permissions",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateThemeRequest,
    output: CreateThemeResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const createThemeAliasOperation = () =>
  ({
    name: "CreateThemeAlias",
    method: "POST",
    path: "/accounts/:AwsAccountId/themes/:ThemeId/aliases/:AliasName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateThemeAliasRequest.mapFields(
        pick(["ThemeId", "AliasName", "AwsAccountId"]),
      ),
      payload: CreateThemeAliasRequest.mapFields(pick(["ThemeVersionNumber"])),
    },
    input: CreateThemeAliasRequest,
    output: CreateThemeAliasResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const createTopicOperation = () =>
  ({
    name: "CreateTopic",
    method: "POST",
    path: "/accounts/:AwsAccountId/topics",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateTopicRequest.mapFields(pick(["AwsAccountId"])),
      payload: CreateTopicRequest.mapFields(
        pick(["CustomInstructions", "TopicId", "FolderArns", "Topic", "Tags"]),
      ),
    },
    input: CreateTopicRequest,
    output: CreateTopicResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createTopicRefreshScheduleOperation = () =>
  ({
    name: "CreateTopicRefreshSchedule",
    method: "POST",
    path: "/accounts/:AwsAccountId/topics/:TopicId/schedules",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateTopicRefreshScheduleRequest.mapFields(
        pick(["AwsAccountId", "TopicId"]),
      ),
      payload: CreateTopicRefreshScheduleRequest.mapFields(
        pick(["DatasetArn", "DatasetName", "RefreshSchedule"]),
      ),
    },
    input: CreateTopicRefreshScheduleRequest,
    output: CreateTopicRefreshScheduleResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createTopicV2Operation = () =>
  ({
    name: "CreateTopicV2",
    method: "POST",
    path: "/accounts/:AwsAccountId/topicsV2",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateTopicV2Request.mapFields(pick(["AwsAccountId"])),
      payload: CreateTopicV2Request.mapFields(
        pick(["CustomInstructions", "TopicId", "FolderArns", "Topic", "Tags"]),
      ),
    },
    input: CreateTopicV2Request,
    output: CreateTopicV2Response,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const createVPCConnectionOperation = () =>
  ({
    name: "CreateVPCConnection",
    method: "POST",
    path: "/accounts/:AwsAccountId/vpc-connections",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: CreateVPCConnectionRequest.mapFields(pick(["AwsAccountId"])),
      payload: CreateVPCConnectionRequest.mapFields(
        pick([
          "DnsResolvers",
          "VPCConnectionId",
          "SubnetIds",
          "SecurityGroupIds",
          "RoleArn",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateVPCConnectionRequest,
    output: CreateVPCConnectionResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const deleteAccessControlApplicationOperation = () =>
  ({
    name: "DeleteAccessControlApplication",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/access-control-applications",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteAccessControlApplicationRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      query: DeleteAccessControlApplicationRequest.mapFields(
        pick(["IdcApplicationArn", "ApplicationId"]),
      ),
    },
    input: DeleteAccessControlApplicationRequest,
    output: DeleteAccessControlApplicationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteAccessControlApplicationSecretOperation = () =>
  ({
    name: "DeleteAccessControlApplicationSecret",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/access-control-applications/:ApplicationId/client-secrets/:ClientSecretId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteAccessControlApplicationSecretRequest.mapFields(
        pick(["ClientSecretId", "AwsAccountId", "ApplicationId"]),
      ),
    },
    input: DeleteAccessControlApplicationSecretRequest,
    output: DeleteAccessControlApplicationSecretResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteAccountCustomPermissionOperation = () =>
  ({
    name: "DeleteAccountCustomPermission",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/custom-permission",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteAccountCustomPermissionRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
    },
    input: DeleteAccountCustomPermissionRequest,
    output: DeleteAccountCustomPermissionResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteAccountCustomizationOperation = () =>
  ({
    name: "DeleteAccountCustomization",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/customizations",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteAccountCustomizationRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      query: DeleteAccountCustomizationRequest.mapFields(
        pick(["Namespace"]),
      ).pipe(
        encodeKeys({
          Namespace: "namespace",
        }),
      ),
    },
    input: DeleteAccountCustomizationRequest,
    output: DeleteAccountCustomizationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteAccountSubscriptionOperation = () =>
  ({
    name: "DeleteAccountSubscription",
    method: "DELETE",
    path: "/account/:AwsAccountId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteAccountSubscriptionRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
    },
    input: DeleteAccountSubscriptionRequest,
    output: DeleteAccountSubscriptionResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteActionConnectorOperation = () =>
  ({
    name: "DeleteActionConnector",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/action-connectors/:ActionConnectorId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteActionConnectorRequest.mapFields(
        pick(["AwsAccountId", "ActionConnectorId"]),
      ),
    },
    input: DeleteActionConnectorRequest,
    output: DeleteActionConnectorResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteAgentOperation = () =>
  ({
    name: "DeleteAgent",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/agents/:AgentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteAgentRequest.mapFields(pick(["AwsAccountId", "AgentId"])),
    },
    input: DeleteAgentRequest,
    output: DeleteAgentResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteAnalysisOperation = () =>
  ({
    name: "DeleteAnalysis",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/analyses/:AnalysisId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteAnalysisRequest.mapFields(
        pick(["AnalysisId", "AwsAccountId"]),
      ),
      query: DeleteAnalysisRequest.mapFields(
        pick(["RecoveryWindowInDays", "ForceDeleteWithoutRecovery"]),
      ).pipe(
        encodeKeys({
          RecoveryWindowInDays: "recovery-window-in-days",
          ForceDeleteWithoutRecovery: "force-delete-without-recovery",
        }),
      ),
    },
    input: DeleteAnalysisRequest,
    output: DeleteAnalysisResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const deleteAppOperation = () =>
  ({
    name: "DeleteApp",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/apps/:AppId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteAppRequest.mapFields(pick(["AppId", "AwsAccountId"])),
    },
    input: DeleteAppRequest,
    output: DeleteAppResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteApprovalPolicyOperation = () =>
  ({
    name: "DeleteApprovalPolicy",
    method: "DELETE",
    path: "/governance/approvalworkflows/policies/:PolicyId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteApprovalPolicyRequest.mapFields(pick(["PolicyId"])),
    },
    input: DeleteApprovalPolicyRequest,
    output: Empty(200),
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteBrandOperation = () =>
  ({
    name: "DeleteBrand",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/brands/:BrandId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteBrandRequest.mapFields(pick(["AwsAccountId", "BrandId"])),
    },
    input: DeleteBrandRequest,
    output: DeleteBrandResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalServerException,
      quickSightErrorInvalidRequestException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteBrandAssignmentOperation = () =>
  ({
    name: "DeleteBrandAssignment",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/brandassignments",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteBrandAssignmentRequest.mapFields(pick(["AwsAccountId"])),
    },
    input: DeleteBrandAssignmentRequest,
    output: DeleteBrandAssignmentResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalServerException,
      quickSightErrorInvalidRequestException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteCustomPermissionsOperation = () =>
  ({
    name: "DeleteCustomPermissions",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/custom-permissions/:CustomPermissionsName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteCustomPermissionsRequest.mapFields(
        pick(["CustomPermissionsName", "AwsAccountId"]),
      ),
    },
    input: DeleteCustomPermissionsRequest,
    output: DeleteCustomPermissionsResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteDashboardOperation = () =>
  ({
    name: "DeleteDashboard",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/dashboards/:DashboardId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteDashboardRequest.mapFields(
        pick(["AwsAccountId", "DashboardId"]),
      ),
      query: DeleteDashboardRequest.mapFields(pick(["VersionNumber"])).pipe(
        encodeKeys({
          VersionNumber: "version-number",
        }),
      ),
    },
    input: DeleteDashboardRequest,
    output: DeleteDashboardResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const deleteDataSetOperation = () =>
  ({
    name: "DeleteDataSet",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/data-sets/:DataSetId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteDataSetRequest.mapFields(
        pick(["AwsAccountId", "DataSetId"]),
      ),
    },
    input: DeleteDataSetRequest,
    output: DeleteDataSetResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteDataSetRefreshPropertiesOperation = () =>
  ({
    name: "DeleteDataSetRefreshProperties",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-properties",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteDataSetRefreshPropertiesRequest.mapFields(
        pick(["AwsAccountId", "DataSetId"]),
      ),
    },
    input: DeleteDataSetRefreshPropertiesRequest,
    output: DeleteDataSetRefreshPropertiesResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteDataSourceOperation = () =>
  ({
    name: "DeleteDataSource",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/data-sources/:DataSourceId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteDataSourceRequest.mapFields(
        pick(["AwsAccountId", "DataSourceId"]),
      ),
    },
    input: DeleteDataSourceRequest,
    output: DeleteDataSourceResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteDefaultQBusinessApplicationOperation = () =>
  ({
    name: "DeleteDefaultQBusinessApplication",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/default-qbusiness-application",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteDefaultQBusinessApplicationRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      query: DeleteDefaultQBusinessApplicationRequest.mapFields(
        pick(["Namespace"]),
      ).pipe(
        encodeKeys({
          Namespace: "namespace",
        }),
      ),
    },
    input: DeleteDefaultQBusinessApplicationRequest,
    output: DeleteDefaultQBusinessApplicationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteDlpSettingOperation = () =>
  ({
    name: "DeleteDlpSetting",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/data-loss-prevention/settings/:DlpSettingId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteDlpSettingRequest.mapFields(
        pick(["DlpSettingId", "AwsAccountId"]),
      ),
    },
    input: DeleteDlpSettingRequest,
    output: DeleteDlpSettingResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidRequestException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteFlowOperation = () =>
  ({
    name: "DeleteFlow",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/flows/:FlowId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteFlowRequest.mapFields(pick(["FlowId", "AwsAccountId"])),
    },
    input: DeleteFlowRequest,
    output: DeleteFlowResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteFolderOperation = () =>
  ({
    name: "DeleteFolder",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/folders/:FolderId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteFolderRequest.mapFields(pick(["AwsAccountId", "FolderId"])),
    },
    input: DeleteFolderRequest,
    output: DeleteFolderResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const deleteFolderMembershipOperation = () =>
  ({
    name: "DeleteFolderMembership",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/folders/:FolderId/members/:MemberType/:MemberId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteFolderMembershipRequest.mapFields(
        pick(["MemberId", "MemberType", "AwsAccountId", "FolderId"]),
      ),
    },
    input: DeleteFolderMembershipRequest,
    output: DeleteFolderMembershipResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const deleteGroupOperation = () =>
  ({
    name: "DeleteGroup",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteGroupRequest.mapFields(
        pick(["GroupName", "AwsAccountId", "Namespace"]),
      ),
    },
    input: DeleteGroupRequest,
    output: DeleteGroupResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteGroupMembershipOperation = () =>
  ({
    name: "DeleteGroupMembership",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName/members/:MemberName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteGroupMembershipRequest.mapFields(
        pick(["GroupName", "AwsAccountId", "MemberName", "Namespace"]),
      ),
    },
    input: DeleteGroupMembershipRequest,
    output: DeleteGroupMembershipResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteIAMPolicyAssignmentOperation = () =>
  ({
    name: "DeleteIAMPolicyAssignment",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/namespace/:Namespace/iam-policy-assignments/:AssignmentName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteIAMPolicyAssignmentRequest.mapFields(
        pick(["AssignmentName", "AwsAccountId", "Namespace"]),
      ),
    },
    input: DeleteIAMPolicyAssignmentRequest,
    output: DeleteIAMPolicyAssignmentResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConcurrentUpdatingException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteIdentityPropagationConfigOperation = () =>
  ({
    name: "DeleteIdentityPropagationConfig",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/identity-propagation-config/:Service",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteIdentityPropagationConfigRequest.mapFields(
        pick(["AwsAccountId", "Service"]),
      ),
    },
    input: DeleteIdentityPropagationConfigRequest,
    output: DeleteIdentityPropagationConfigResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteInboundConnectorOperation = () =>
  ({
    name: "DeleteInboundConnector",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/inbound-connectors/:InboundConnectorId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteInboundConnectorRequest.mapFields(
        pick(["AwsAccountId", "InboundConnectorId"]),
      ),
    },
    input: DeleteInboundConnectorRequest,
    output: DeleteInboundConnectorResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteKnowledgeBaseOperation = () =>
  ({
    name: "DeleteKnowledgeBase",
    method: "DELETE",
    path: "/v1/accounts/:AwsAccountId/knowledge-bases/:KnowledgeBaseId",
    rest: {
      status: 202,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteKnowledgeBaseRequest.mapFields(
        pick(["AwsAccountId", "KnowledgeBaseId"]),
      ),
    },
    input: DeleteKnowledgeBaseRequest,
    output: DeleteKnowledgeBaseResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorInvalidRequestException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteKnowledgeBaseRefreshScheduleOperation = () =>
  ({
    name: "DeleteKnowledgeBaseRefreshSchedule",
    method: "DELETE",
    path: "/v1/accounts/:AwsAccountId/knowledge-bases/:KnowledgeBaseId/kb-refresh-schedules/:ScheduleId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteKnowledgeBaseRefreshScheduleRequest.mapFields(
        pick(["AwsAccountId", "KnowledgeBaseId", "ScheduleId"]),
      ),
    },
    input: DeleteKnowledgeBaseRefreshScheduleRequest,
    output: DeleteKnowledgeBaseRefreshScheduleResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteLimitsProfileOperation = () =>
  ({
    name: "DeleteLimitsProfile",
    method: "DELETE",
    path: "/governance/limits/accounts/:accountId/profiles/:profileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteLimitsProfileRequest.mapFields(
        pick(["accountId", "profileId"]),
      ),
    },
    input: DeleteLimitsProfileRequest,
    output: DeleteLimitsProfileResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteNamespaceOperation = () =>
  ({
    name: "DeleteNamespace",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteNamespaceRequest.mapFields(
        pick(["AwsAccountId", "Namespace"]),
      ),
    },
    input: DeleteNamespaceRequest,
    output: DeleteNamespaceResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteOAuthClientApplicationOperation = () =>
  ({
    name: "DeleteOAuthClientApplication",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/oauth-client-applications/:OAuthClientApplicationId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteOAuthClientApplicationRequest.mapFields(
        pick(["OAuthClientApplicationId", "AwsAccountId"]),
      ),
    },
    input: DeleteOAuthClientApplicationRequest,
    output: DeleteOAuthClientApplicationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deletePolicyAssignmentOperation = () =>
  ({
    name: "DeletePolicyAssignment",
    method: "DELETE",
    path: "/governance-policy-mgmt/accounts/:AccountId/policy-assignments",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeletePolicyAssignmentRequest.mapFields(pick(["AccountId"])),
      query: DeletePolicyAssignmentRequest.mapFields(
        pick(["PrincipalArn", "Revision", "PolicyArn"]),
      ),
    },
    input: DeletePolicyAssignmentRequest,
    output: Empty(200),
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorValidationException,
    ],
  }) as const;

const deleteRefreshScheduleOperation = () =>
  ({
    name: "DeleteRefreshSchedule",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules/:ScheduleId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteRefreshScheduleRequest.mapFields(
        pick(["AwsAccountId", "DataSetId", "ScheduleId"]),
      ),
    },
    input: DeleteRefreshScheduleRequest,
    output: DeleteRefreshScheduleResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteRoleCustomPermissionOperation = () =>
  ({
    name: "DeleteRoleCustomPermission",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/roles/:Role/custom-permission",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteRoleCustomPermissionRequest.mapFields(
        pick(["Role", "AwsAccountId", "Namespace"]),
      ),
    },
    input: DeleteRoleCustomPermissionRequest,
    output: DeleteRoleCustomPermissionResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteRoleMembershipOperation = () =>
  ({
    name: "DeleteRoleMembership",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/roles/:Role/members/:MemberName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteRoleMembershipRequest.mapFields(
        pick(["Role", "AwsAccountId", "MemberName", "Namespace"]),
      ),
    },
    input: DeleteRoleMembershipRequest,
    output: DeleteRoleMembershipResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteSpaceOperation = () =>
  ({
    name: "DeleteSpace",
    method: "DELETE",
    path: "/v1/accounts/:AwsAccountId/spaces/:SpaceId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: DeleteSpaceRequest.mapFields(pick(["AwsAccountId", "SpaceId"])),
    },
    input: DeleteSpaceRequest,
    output: DeleteSpaceResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteTemplateOperation = () =>
  ({
    name: "DeleteTemplate",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/templates/:TemplateId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteTemplateRequest.mapFields(
        pick(["AwsAccountId", "TemplateId"]),
      ),
      query: DeleteTemplateRequest.mapFields(pick(["VersionNumber"])).pipe(
        encodeKeys({
          VersionNumber: "version-number",
        }),
      ),
    },
    input: DeleteTemplateRequest,
    output: DeleteTemplateResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const deleteTemplateAliasOperation = () =>
  ({
    name: "DeleteTemplateAlias",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/templates/:TemplateId/aliases/:AliasName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteTemplateAliasRequest.mapFields(
        pick(["AliasName", "AwsAccountId", "TemplateId"]),
      ),
    },
    input: DeleteTemplateAliasRequest,
    output: DeleteTemplateAliasResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const deleteThemeOperation = () =>
  ({
    name: "DeleteTheme",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/themes/:ThemeId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteThemeRequest.mapFields(pick(["ThemeId", "AwsAccountId"])),
      query: DeleteThemeRequest.mapFields(pick(["VersionNumber"])).pipe(
        encodeKeys({
          VersionNumber: "version-number",
        }),
      ),
    },
    input: DeleteThemeRequest,
    output: DeleteThemeResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const deleteThemeAliasOperation = () =>
  ({
    name: "DeleteThemeAlias",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/themes/:ThemeId/aliases/:AliasName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteThemeAliasRequest.mapFields(
        pick(["ThemeId", "AliasName", "AwsAccountId"]),
      ),
    },
    input: DeleteThemeAliasRequest,
    output: DeleteThemeAliasResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const deleteTopicOperation = () =>
  ({
    name: "DeleteTopic",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/topics/:TopicId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteTopicRequest.mapFields(pick(["AwsAccountId", "TopicId"])),
    },
    input: DeleteTopicRequest,
    output: DeleteTopicResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteTopicRefreshScheduleOperation = () =>
  ({
    name: "DeleteTopicRefreshSchedule",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/topics/:TopicId/schedules/:DatasetId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteTopicRefreshScheduleRequest.mapFields(
        pick(["AwsAccountId", "TopicId", "DatasetId"]),
      ),
    },
    input: DeleteTopicRefreshScheduleRequest,
    output: DeleteTopicRefreshScheduleResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteTopicV2Operation = () =>
  ({
    name: "DeleteTopicV2",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/topicsV2/:TopicId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteTopicV2Request.mapFields(pick(["AwsAccountId", "TopicId"])),
    },
    input: DeleteTopicV2Request,
    output: DeleteTopicV2Response,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteUserOperation = () =>
  ({
    name: "DeleteUser",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteUserRequest.mapFields(
        pick(["UserName", "AwsAccountId", "Namespace"]),
      ),
    },
    input: DeleteUserRequest,
    output: DeleteUserResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteUserByPrincipalIdOperation = () =>
  ({
    name: "DeleteUserByPrincipalId",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/user-principals/:PrincipalId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteUserByPrincipalIdRequest.mapFields(
        pick(["PrincipalId", "AwsAccountId", "Namespace"]),
      ),
    },
    input: DeleteUserByPrincipalIdRequest,
    output: DeleteUserByPrincipalIdResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteUserCustomPermissionOperation = () =>
  ({
    name: "DeleteUserCustomPermission",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName/custom-permission",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteUserCustomPermissionRequest.mapFields(
        pick(["UserName", "AwsAccountId", "Namespace"]),
      ),
    },
    input: DeleteUserCustomPermissionRequest,
    output: DeleteUserCustomPermissionResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const deleteVPCConnectionOperation = () =>
  ({
    name: "DeleteVPCConnection",
    method: "DELETE",
    path: "/accounts/:AwsAccountId/vpc-connections/:VPCConnectionId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DeleteVPCConnectionRequest.mapFields(
        pick(["AwsAccountId", "VPCConnectionId"]),
      ),
    },
    input: DeleteVPCConnectionRequest,
    output: DeleteVPCConnectionResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeAccessControlApplicationOperation = () =>
  ({
    name: "DescribeAccessControlApplication",
    method: "GET",
    path: "/accounts/:AwsAccountId/access-control-applications/:ApplicationId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeAccessControlApplicationRequest.mapFields(
        pick(["AwsAccountId", "ApplicationId"]),
      ),
    },
    input: DescribeAccessControlApplicationRequest,
    output: DescribeAccessControlApplicationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeAccountCustomPermissionOperation = () =>
  ({
    name: "DescribeAccountCustomPermission",
    method: "GET",
    path: "/accounts/:AwsAccountId/custom-permission",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeAccountCustomPermissionRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
    },
    input: DescribeAccountCustomPermissionRequest,
    output: DescribeAccountCustomPermissionResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeAccountCustomizationOperation = () =>
  ({
    name: "DescribeAccountCustomization",
    method: "GET",
    path: "/accounts/:AwsAccountId/customizations",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeAccountCustomizationRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      query: DescribeAccountCustomizationRequest.mapFields(
        pick(["Resolved", "Namespace"]),
      ).pipe(
        encodeKeys({
          Resolved: "resolved",
          Namespace: "namespace",
        }),
      ),
    },
    input: DescribeAccountCustomizationRequest,
    output: DescribeAccountCustomizationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeAccountSettingsOperation = () =>
  ({
    name: "DescribeAccountSettings",
    method: "GET",
    path: "/accounts/:AwsAccountId/settings",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeAccountSettingsRequest.mapFields(pick(["AwsAccountId"])),
    },
    input: DescribeAccountSettingsRequest,
    output: DescribeAccountSettingsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeAccountSubscriptionOperation = () =>
  ({
    name: "DescribeAccountSubscription",
    method: "GET",
    path: "/account/:AwsAccountId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeAccountSubscriptionRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
    },
    input: DescribeAccountSubscriptionRequest,
    output: DescribeAccountSubscriptionResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeActionConnectorOperation = () =>
  ({
    name: "DescribeActionConnector",
    method: "GET",
    path: "/accounts/:AwsAccountId/action-connectors/:ActionConnectorId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeActionConnectorRequest.mapFields(
        pick(["AwsAccountId", "ActionConnectorId"]),
      ),
    },
    input: DescribeActionConnectorRequest,
    output: DescribeActionConnectorResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeActionConnectorPermissionsOperation = () =>
  ({
    name: "DescribeActionConnectorPermissions",
    method: "GET",
    path: "/accounts/:AwsAccountId/action-connectors/:ActionConnectorId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeActionConnectorPermissionsRequest.mapFields(
        pick(["AwsAccountId", "ActionConnectorId"]),
      ),
    },
    input: DescribeActionConnectorPermissionsRequest,
    output: DescribeActionConnectorPermissionsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeAgentOperation = () =>
  ({
    name: "DescribeAgent",
    method: "GET",
    path: "/accounts/:AwsAccountId/agents/:AgentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeAgentRequest.mapFields(pick(["AwsAccountId", "AgentId"])),
    },
    input: DescribeAgentRequest,
    output: DescribeAgentResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeAgentPermissionsOperation = () =>
  ({
    name: "DescribeAgentPermissions",
    method: "GET",
    path: "/accounts/:AwsAccountId/agents/:AgentId/permissions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeAgentPermissionsRequest.mapFields(
        pick(["AwsAccountId", "AgentId"]),
      ),
    },
    input: DescribeAgentPermissionsRequest,
    output: DescribeAgentPermissionsResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeAnalysisOperation = () =>
  ({
    name: "DescribeAnalysis",
    method: "GET",
    path: "/accounts/:AwsAccountId/analyses/:AnalysisId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeAnalysisRequest.mapFields(
        pick(["AnalysisId", "AwsAccountId"]),
      ),
    },
    input: DescribeAnalysisRequest,
    output: DescribeAnalysisResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeAnalysisDefinitionOperation = () =>
  ({
    name: "DescribeAnalysisDefinition",
    method: "GET",
    path: "/accounts/:AwsAccountId/analyses/:AnalysisId/definition",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeAnalysisDefinitionRequest.mapFields(
        pick(["AnalysisId", "AwsAccountId"]),
      ),
    },
    input: DescribeAnalysisDefinitionRequest,
    output: DescribeAnalysisDefinitionResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeAnalysisPermissionsOperation = () =>
  ({
    name: "DescribeAnalysisPermissions",
    method: "GET",
    path: "/accounts/:AwsAccountId/analyses/:AnalysisId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeAnalysisPermissionsRequest.mapFields(
        pick(["AnalysisId", "AwsAccountId"]),
      ),
    },
    input: DescribeAnalysisPermissionsRequest,
    output: DescribeAnalysisPermissionsResponse,
    errors: [
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeAppOperation = () =>
  ({
    name: "DescribeApp",
    method: "GET",
    path: "/accounts/:AwsAccountId/apps/:AppId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeAppRequest.mapFields(pick(["AppId", "AwsAccountId"])),
    },
    input: DescribeAppRequest,
    output: DescribeAppResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeAppPermissionsOperation = () =>
  ({
    name: "DescribeAppPermissions",
    method: "GET",
    path: "/accounts/:AwsAccountId/apps/:AppId/permissions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeAppPermissionsRequest.mapFields(
        pick(["AppId", "AwsAccountId"]),
      ),
    },
    input: DescribeAppPermissionsRequest,
    output: DescribeAppPermissionsResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeApprovalPolicyOperation = () =>
  ({
    name: "DescribeApprovalPolicy",
    method: "GET",
    path: "/governance/approvalworkflows/policies/:PolicyId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeApprovalPolicyRequest.mapFields(pick(["PolicyId"])),
    },
    input: DescribeApprovalPolicyRequest,
    output: DescribeApprovalPolicyResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeAssetBundleExportJobOperation = () =>
  ({
    name: "DescribeAssetBundleExportJob",
    method: "GET",
    path: "/accounts/:AwsAccountId/asset-bundle-export-jobs/:AssetBundleExportJobId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeAssetBundleExportJobRequest.mapFields(
        pick(["AssetBundleExportJobId", "AwsAccountId"]),
      ),
    },
    input: DescribeAssetBundleExportJobRequest,
    output: DescribeAssetBundleExportJobResponse,
    errors: [
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeAssetBundleImportJobOperation = () =>
  ({
    name: "DescribeAssetBundleImportJob",
    method: "GET",
    path: "/accounts/:AwsAccountId/asset-bundle-import-jobs/:AssetBundleImportJobId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeAssetBundleImportJobRequest.mapFields(
        pick(["AwsAccountId", "AssetBundleImportJobId"]),
      ),
    },
    input: DescribeAssetBundleImportJobRequest,
    output: DescribeAssetBundleImportJobResponse,
    errors: [
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeAutomationJobOperation = () =>
  ({
    name: "DescribeAutomationJob",
    method: "GET",
    path: "/accounts/:AwsAccountId/automation-groups/:AutomationGroupId/automations/:AutomationId/jobs/:JobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeAutomationJobRequest.mapFields(
        pick(["AwsAccountId", "AutomationGroupId", "AutomationId", "JobId"]),
      ),
      query: DescribeAutomationJobRequest.mapFields(
        pick(["IncludeInputPayload", "IncludeOutputPayload"]),
      ).pipe(
        encodeKeys({
          IncludeInputPayload: "includeInputPayload",
          IncludeOutputPayload: "includeOutputPayload",
        }),
      ),
    },
    input: DescribeAutomationJobRequest,
    output: DescribeAutomationJobResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeBrandOperation = () =>
  ({
    name: "DescribeBrand",
    method: "GET",
    path: "/accounts/:AwsAccountId/brands/:BrandId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeBrandRequest.mapFields(pick(["AwsAccountId", "BrandId"])),
      query: DescribeBrandRequest.mapFields(pick(["VersionId"])).pipe(
        encodeKeys({
          VersionId: "versionId",
        }),
      ),
    },
    input: DescribeBrandRequest,
    output: DescribeBrandResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalServerException,
      quickSightErrorInvalidRequestException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeBrandAssignmentOperation = () =>
  ({
    name: "DescribeBrandAssignment",
    method: "GET",
    path: "/accounts/:AwsAccountId/brandassignments",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeBrandAssignmentRequest.mapFields(pick(["AwsAccountId"])),
    },
    input: DescribeBrandAssignmentRequest,
    output: DescribeBrandAssignmentResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalServerException,
      quickSightErrorInvalidRequestException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeBrandPublishedVersionOperation = () =>
  ({
    name: "DescribeBrandPublishedVersion",
    method: "GET",
    path: "/accounts/:AwsAccountId/brands/:BrandId/publishedversion",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeBrandPublishedVersionRequest.mapFields(
        pick(["AwsAccountId", "BrandId"]),
      ),
    },
    input: DescribeBrandPublishedVersionRequest,
    output: DescribeBrandPublishedVersionResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalServerException,
      quickSightErrorInvalidRequestException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeCustomPermissionsOperation = () =>
  ({
    name: "DescribeCustomPermissions",
    method: "GET",
    path: "/accounts/:AwsAccountId/custom-permissions/:CustomPermissionsName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeCustomPermissionsRequest.mapFields(
        pick(["CustomPermissionsName", "AwsAccountId"]),
      ),
    },
    input: DescribeCustomPermissionsRequest,
    output: DescribeCustomPermissionsResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeDashboardOperation = () =>
  ({
    name: "DescribeDashboard",
    method: "GET",
    path: "/accounts/:AwsAccountId/dashboards/:DashboardId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeDashboardRequest.mapFields(
        pick(["AwsAccountId", "DashboardId"]),
      ),
      query: DescribeDashboardRequest.mapFields(
        pick(["AliasName", "VersionNumber"]),
      ).pipe(
        encodeKeys({
          AliasName: "alias-name",
          VersionNumber: "version-number",
        }),
      ),
    },
    input: DescribeDashboardRequest,
    output: DescribeDashboardResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeDashboardDefinitionOperation = () =>
  ({
    name: "DescribeDashboardDefinition",
    method: "GET",
    path: "/accounts/:AwsAccountId/dashboards/:DashboardId/definition",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeDashboardDefinitionRequest.mapFields(
        pick(["AwsAccountId", "DashboardId"]),
      ),
      query: DescribeDashboardDefinitionRequest.mapFields(
        pick(["AliasName", "VersionNumber"]),
      ).pipe(
        encodeKeys({
          AliasName: "alias-name",
          VersionNumber: "version-number",
        }),
      ),
    },
    input: DescribeDashboardDefinitionRequest,
    output: DescribeDashboardDefinitionResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeDashboardPermissionsOperation = () =>
  ({
    name: "DescribeDashboardPermissions",
    method: "GET",
    path: "/accounts/:AwsAccountId/dashboards/:DashboardId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeDashboardPermissionsRequest.mapFields(
        pick(["AwsAccountId", "DashboardId"]),
      ),
    },
    input: DescribeDashboardPermissionsRequest,
    output: DescribeDashboardPermissionsResponse,
    errors: [
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeDashboardSnapshotJobOperation = () =>
  ({
    name: "DescribeDashboardSnapshotJob",
    method: "GET",
    path: "/accounts/:AwsAccountId/dashboards/:DashboardId/snapshot-jobs/:SnapshotJobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeDashboardSnapshotJobRequest.mapFields(
        pick(["AwsAccountId", "SnapshotJobId", "DashboardId"]),
      ),
    },
    input: DescribeDashboardSnapshotJobRequest,
    output: DescribeDashboardSnapshotJobResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeDashboardSnapshotJobResultOperation = () =>
  ({
    name: "DescribeDashboardSnapshotJobResult",
    method: "GET",
    path: "/accounts/:AwsAccountId/dashboards/:DashboardId/snapshot-jobs/:SnapshotJobId/result",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeDashboardSnapshotJobResultRequest.mapFields(
        pick(["AwsAccountId", "SnapshotJobId", "DashboardId"]),
      ),
    },
    input: DescribeDashboardSnapshotJobResultRequest,
    output: DescribeDashboardSnapshotJobResultResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeDashboardsQAConfigurationOperation = () =>
  ({
    name: "DescribeDashboardsQAConfiguration",
    method: "GET",
    path: "/accounts/:AwsAccountId/dashboards-qa-configuration",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeDashboardsQAConfigurationRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
    },
    input: DescribeDashboardsQAConfigurationRequest,
    output: DescribeDashboardsQAConfigurationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeDataSetOperation = () =>
  ({
    name: "DescribeDataSet",
    method: "GET",
    path: "/accounts/:AwsAccountId/data-sets/:DataSetId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeDataSetRequest.mapFields(
        pick(["AwsAccountId", "DataSetId"]),
      ),
    },
    input: DescribeDataSetRequest,
    output: DescribeDataSetResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeDataSetPermissionsOperation = () =>
  ({
    name: "DescribeDataSetPermissions",
    method: "GET",
    path: "/accounts/:AwsAccountId/data-sets/:DataSetId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeDataSetPermissionsRequest.mapFields(
        pick(["AwsAccountId", "DataSetId"]),
      ),
    },
    input: DescribeDataSetPermissionsRequest,
    output: DescribeDataSetPermissionsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeDataSetRefreshPropertiesOperation = () =>
  ({
    name: "DescribeDataSetRefreshProperties",
    method: "GET",
    path: "/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-properties",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeDataSetRefreshPropertiesRequest.mapFields(
        pick(["AwsAccountId", "DataSetId"]),
      ),
    },
    input: DescribeDataSetRefreshPropertiesRequest,
    output: DescribeDataSetRefreshPropertiesResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeDataSourceOperation = () =>
  ({
    name: "DescribeDataSource",
    method: "GET",
    path: "/accounts/:AwsAccountId/data-sources/:DataSourceId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeDataSourceRequest.mapFields(
        pick(["AwsAccountId", "DataSourceId"]),
      ),
    },
    input: DescribeDataSourceRequest,
    output: DescribeDataSourceResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeDataSourcePermissionsOperation = () =>
  ({
    name: "DescribeDataSourcePermissions",
    method: "GET",
    path: "/accounts/:AwsAccountId/data-sources/:DataSourceId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeDataSourcePermissionsRequest.mapFields(
        pick(["AwsAccountId", "DataSourceId"]),
      ),
    },
    input: DescribeDataSourcePermissionsRequest,
    output: DescribeDataSourcePermissionsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeDefaultQBusinessApplicationOperation = () =>
  ({
    name: "DescribeDefaultQBusinessApplication",
    method: "GET",
    path: "/accounts/:AwsAccountId/default-qbusiness-application",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeDefaultQBusinessApplicationRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      query: DescribeDefaultQBusinessApplicationRequest.mapFields(
        pick(["Namespace"]),
      ).pipe(
        encodeKeys({
          Namespace: "namespace",
        }),
      ),
    },
    input: DescribeDefaultQBusinessApplicationRequest,
    output: DescribeDefaultQBusinessApplicationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeDlpSettingOperation = () =>
  ({
    name: "DescribeDlpSetting",
    method: "GET",
    path: "/accounts/:AwsAccountId/data-loss-prevention/settings/:DlpSettingId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeDlpSettingRequest.mapFields(
        pick(["DlpSettingId", "AwsAccountId"]),
      ),
    },
    input: DescribeDlpSettingRequest,
    output: DescribeDlpSettingResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidRequestException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeFlowOperation = () =>
  ({
    name: "DescribeFlow",
    method: "GET",
    path: "/accounts/:AwsAccountId/flows/:FlowId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeFlowRequest.mapFields(pick(["FlowId", "AwsAccountId"])),
      query: DescribeFlowRequest.mapFields(pick(["PublishState"])).pipe(
        encodeKeys({
          PublishState: "publish-state",
        }),
      ),
    },
    input: DescribeFlowRequest,
    output: DescribeFlowResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeFolderOperation = () =>
  ({
    name: "DescribeFolder",
    method: "GET",
    path: "/accounts/:AwsAccountId/folders/:FolderId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeFolderRequest.mapFields(
        pick(["AwsAccountId", "FolderId"]),
      ),
    },
    input: DescribeFolderRequest,
    output: DescribeFolderResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeFolderPermissionsOperation = () =>
  ({
    name: "DescribeFolderPermissions",
    method: "GET",
    path: "/accounts/:AwsAccountId/folders/:FolderId/permissions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeFolderPermissionsRequest.mapFields(
        pick(["AwsAccountId", "FolderId"]),
      ),
      query: DescribeFolderPermissionsRequest.mapFields(
        pick(["NextToken", "MaxResults", "Namespace"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
          Namespace: "namespace",
        }),
      ),
    },
    input: DescribeFolderPermissionsRequest,
    output: DescribeFolderPermissionsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeFolderResolvedPermissionsOperation = () =>
  ({
    name: "DescribeFolderResolvedPermissions",
    method: "GET",
    path: "/accounts/:AwsAccountId/folders/:FolderId/resolved-permissions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeFolderResolvedPermissionsRequest.mapFields(
        pick(["AwsAccountId", "FolderId"]),
      ),
      query: DescribeFolderResolvedPermissionsRequest.mapFields(
        pick(["NextToken", "MaxResults", "Namespace"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
          Namespace: "namespace",
        }),
      ),
    },
    input: DescribeFolderResolvedPermissionsRequest,
    output: DescribeFolderResolvedPermissionsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeGroupOperation = () =>
  ({
    name: "DescribeGroup",
    method: "GET",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeGroupRequest.mapFields(
        pick(["GroupName", "AwsAccountId", "Namespace"]),
      ),
    },
    input: DescribeGroupRequest,
    output: DescribeGroupResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeGroupMembershipOperation = () =>
  ({
    name: "DescribeGroupMembership",
    method: "GET",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName/members/:MemberName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeGroupMembershipRequest.mapFields(
        pick(["GroupName", "AwsAccountId", "MemberName", "Namespace"]),
      ),
    },
    input: DescribeGroupMembershipRequest,
    output: DescribeGroupMembershipResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeIAMPolicyAssignmentOperation = () =>
  ({
    name: "DescribeIAMPolicyAssignment",
    method: "GET",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/iam-policy-assignments/:AssignmentName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeIAMPolicyAssignmentRequest.mapFields(
        pick(["AssignmentName", "AwsAccountId", "Namespace"]),
      ),
    },
    input: DescribeIAMPolicyAssignmentRequest,
    output: DescribeIAMPolicyAssignmentResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeInboundConnectorOperation = () =>
  ({
    name: "DescribeInboundConnector",
    method: "GET",
    path: "/accounts/:AwsAccountId/inbound-connectors/:InboundConnectorId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeInboundConnectorRequest.mapFields(
        pick(["AwsAccountId", "InboundConnectorId"]),
      ),
    },
    input: DescribeInboundConnectorRequest,
    output: DescribeInboundConnectorResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeIngestionOperation = () =>
  ({
    name: "DescribeIngestion",
    method: "GET",
    path: "/accounts/:AwsAccountId/data-sets/:DataSetId/ingestions/:IngestionId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeIngestionRequest.mapFields(
        pick(["IngestionId", "AwsAccountId", "DataSetId"]),
      ),
    },
    input: DescribeIngestionRequest,
    output: DescribeIngestionResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeIpRestrictionOperation = () =>
  ({
    name: "DescribeIpRestriction",
    method: "GET",
    path: "/accounts/:AwsAccountId/ip-restriction",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeIpRestrictionRequest.mapFields(pick(["AwsAccountId"])),
    },
    input: DescribeIpRestrictionRequest,
    output: DescribeIpRestrictionResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeKeyRegistrationOperation = () =>
  ({
    name: "DescribeKeyRegistration",
    method: "GET",
    path: "/accounts/:AwsAccountId/key-registration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeKeyRegistrationRequest.mapFields(pick(["AwsAccountId"])),
      query: DescribeKeyRegistrationRequest.mapFields(
        pick(["DefaultKeyOnly"]),
      ).pipe(
        encodeKeys({
          DefaultKeyOnly: "default-key-only",
        }),
      ),
    },
    input: DescribeKeyRegistrationRequest,
    output: DescribeKeyRegistrationResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeKnowledgeBaseOperation = () =>
  ({
    name: "DescribeKnowledgeBase",
    method: "GET",
    path: "/v1/accounts/:AwsAccountId/knowledge-bases/:KnowledgeBaseId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeKnowledgeBaseRequest.mapFields(
        pick(["AwsAccountId", "KnowledgeBaseId"]),
      ),
    },
    input: DescribeKnowledgeBaseRequest,
    output: DescribeKnowledgeBaseResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorInvalidRequestException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeKnowledgeBasePermissionsOperation = () =>
  ({
    name: "DescribeKnowledgeBasePermissions",
    method: "GET",
    path: "/v1/accounts/:AwsAccountId/knowledge-bases/:KnowledgeBaseId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeKnowledgeBasePermissionsRequest.mapFields(
        pick(["AwsAccountId", "KnowledgeBaseId"]),
      ),
    },
    input: DescribeKnowledgeBasePermissionsRequest,
    output: DescribeKnowledgeBasePermissionsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorInvalidRequestException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeKnowledgeBaseRefreshScheduleOperation = () =>
  ({
    name: "DescribeKnowledgeBaseRefreshSchedule",
    method: "GET",
    path: "/v1/accounts/:AwsAccountId/knowledge-bases/:KnowledgeBaseId/kb-refresh-schedules/:ScheduleId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeKnowledgeBaseRefreshScheduleRequest.mapFields(
        pick(["AwsAccountId", "KnowledgeBaseId", "ScheduleId"]),
      ),
    },
    input: DescribeKnowledgeBaseRefreshScheduleRequest,
    output: DescribeKnowledgeBaseRefreshScheduleResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorInvalidRequestException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeLimitsProfileOperation = () =>
  ({
    name: "DescribeLimitsProfile",
    method: "GET",
    path: "/governance/limits/accounts/:accountId/profiles/:profileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeLimitsProfileRequest.mapFields(
        pick(["accountId", "profileId"]),
      ),
    },
    input: DescribeLimitsProfileRequest,
    output: DescribeLimitsProfileResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeNamespaceOperation = () =>
  ({
    name: "DescribeNamespace",
    method: "GET",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeNamespaceRequest.mapFields(
        pick(["AwsAccountId", "Namespace"]),
      ),
    },
    input: DescribeNamespaceRequest,
    output: DescribeNamespaceResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeOAuthClientApplicationOperation = () =>
  ({
    name: "DescribeOAuthClientApplication",
    method: "GET",
    path: "/accounts/:AwsAccountId/oauth-client-applications/:OAuthClientApplicationId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeOAuthClientApplicationRequest.mapFields(
        pick(["OAuthClientApplicationId", "AwsAccountId"]),
      ),
    },
    input: DescribeOAuthClientApplicationRequest,
    output: DescribeOAuthClientApplicationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeQPersonalizationConfigurationOperation = () =>
  ({
    name: "DescribeQPersonalizationConfiguration",
    method: "GET",
    path: "/accounts/:AwsAccountId/q-personalization-configuration",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeQPersonalizationConfigurationRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
    },
    input: DescribeQPersonalizationConfigurationRequest,
    output: DescribeQPersonalizationConfigurationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeQuickSightQSearchConfigurationOperation = () =>
  ({
    name: "DescribeQuickSightQSearchConfiguration",
    method: "GET",
    path: "/accounts/:AwsAccountId/quicksight-q-search-configuration",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeQuickSightQSearchConfigurationRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
    },
    input: DescribeQuickSightQSearchConfigurationRequest,
    output: DescribeQuickSightQSearchConfigurationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeRefreshScheduleOperation = () =>
  ({
    name: "DescribeRefreshSchedule",
    method: "GET",
    path: "/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules/:ScheduleId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeRefreshScheduleRequest.mapFields(
        pick(["AwsAccountId", "DataSetId", "ScheduleId"]),
      ),
    },
    input: DescribeRefreshScheduleRequest,
    output: DescribeRefreshScheduleResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeResourcePermissionsOperation = () =>
  ({
    name: "DescribeResourcePermissions",
    method: "GET",
    path: "/accounts/:AwsAccountId/account-resource-permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeResourcePermissionsRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
    },
    input: DescribeResourcePermissionsRequest,
    output: DescribeResourcePermissionsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeRoleCustomPermissionOperation = () =>
  ({
    name: "DescribeRoleCustomPermission",
    method: "GET",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/roles/:Role/custom-permission",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeRoleCustomPermissionRequest.mapFields(
        pick(["Role", "AwsAccountId", "Namespace"]),
      ),
    },
    input: DescribeRoleCustomPermissionRequest,
    output: DescribeRoleCustomPermissionResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeSelfUpgradeConfigurationOperation = () =>
  ({
    name: "DescribeSelfUpgradeConfiguration",
    method: "GET",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/self-upgrade-configuration",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeSelfUpgradeConfigurationRequest.mapFields(
        pick(["AwsAccountId", "Namespace"]),
      ),
    },
    input: DescribeSelfUpgradeConfigurationRequest,
    output: DescribeSelfUpgradeConfigurationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeSpaceOperation = () =>
  ({
    name: "DescribeSpace",
    method: "GET",
    path: "/v1/accounts/:AwsAccountId/spaces/:SpaceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeSpaceRequest.mapFields(pick(["AwsAccountId", "SpaceId"])),
      query: DescribeSpaceRequest.mapFields(pick(["MaxContributors"])).pipe(
        encodeKeys({
          MaxContributors: "maxContributors",
        }),
      ),
    },
    input: DescribeSpaceRequest,
    output: DescribeSpaceResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeSpacePermissionsOperation = () =>
  ({
    name: "DescribeSpacePermissions",
    method: "GET",
    path: "/v1/accounts/:AwsAccountId/spaces/:SpaceId/permissions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeSpacePermissionsRequest.mapFields(
        pick(["AwsAccountId", "SpaceId"]),
      ),
    },
    input: DescribeSpacePermissionsRequest,
    output: DescribeSpacePermissionsResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeTemplateOperation = () =>
  ({
    name: "DescribeTemplate",
    method: "GET",
    path: "/accounts/:AwsAccountId/templates/:TemplateId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeTemplateRequest.mapFields(
        pick(["AwsAccountId", "TemplateId"]),
      ),
      query: DescribeTemplateRequest.mapFields(
        pick(["AliasName", "VersionNumber"]),
      ).pipe(
        encodeKeys({
          AliasName: "alias-name",
          VersionNumber: "version-number",
        }),
      ),
    },
    input: DescribeTemplateRequest,
    output: DescribeTemplateResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeTemplateAliasOperation = () =>
  ({
    name: "DescribeTemplateAlias",
    method: "GET",
    path: "/accounts/:AwsAccountId/templates/:TemplateId/aliases/:AliasName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeTemplateAliasRequest.mapFields(
        pick(["AliasName", "AwsAccountId", "TemplateId"]),
      ),
    },
    input: DescribeTemplateAliasRequest,
    output: DescribeTemplateAliasResponse,
    errors: [
      quickSightErrorInternalFailureException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeTemplateDefinitionOperation = () =>
  ({
    name: "DescribeTemplateDefinition",
    method: "GET",
    path: "/accounts/:AwsAccountId/templates/:TemplateId/definition",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeTemplateDefinitionRequest.mapFields(
        pick(["AwsAccountId", "TemplateId"]),
      ),
      query: DescribeTemplateDefinitionRequest.mapFields(
        pick(["AliasName", "VersionNumber"]),
      ).pipe(
        encodeKeys({
          AliasName: "alias-name",
          VersionNumber: "version-number",
        }),
      ),
    },
    input: DescribeTemplateDefinitionRequest,
    output: DescribeTemplateDefinitionResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeTemplatePermissionsOperation = () =>
  ({
    name: "DescribeTemplatePermissions",
    method: "GET",
    path: "/accounts/:AwsAccountId/templates/:TemplateId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeTemplatePermissionsRequest.mapFields(
        pick(["AwsAccountId", "TemplateId"]),
      ),
    },
    input: DescribeTemplatePermissionsRequest,
    output: DescribeTemplatePermissionsResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeThemeOperation = () =>
  ({
    name: "DescribeTheme",
    method: "GET",
    path: "/accounts/:AwsAccountId/themes/:ThemeId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeThemeRequest.mapFields(pick(["ThemeId", "AwsAccountId"])),
      query: DescribeThemeRequest.mapFields(
        pick(["AliasName", "VersionNumber"]),
      ).pipe(
        encodeKeys({
          AliasName: "alias-name",
          VersionNumber: "version-number",
        }),
      ),
    },
    input: DescribeThemeRequest,
    output: DescribeThemeResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeThemeAliasOperation = () =>
  ({
    name: "DescribeThemeAlias",
    method: "GET",
    path: "/accounts/:AwsAccountId/themes/:ThemeId/aliases/:AliasName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeThemeAliasRequest.mapFields(
        pick(["ThemeId", "AliasName", "AwsAccountId"]),
      ),
    },
    input: DescribeThemeAliasRequest,
    output: DescribeThemeAliasResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeThemePermissionsOperation = () =>
  ({
    name: "DescribeThemePermissions",
    method: "GET",
    path: "/accounts/:AwsAccountId/themes/:ThemeId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeThemePermissionsRequest.mapFields(
        pick(["ThemeId", "AwsAccountId"]),
      ),
    },
    input: DescribeThemePermissionsRequest,
    output: DescribeThemePermissionsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const describeTopicOperation = () =>
  ({
    name: "DescribeTopic",
    method: "GET",
    path: "/accounts/:AwsAccountId/topics/:TopicId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeTopicRequest.mapFields(pick(["AwsAccountId", "TopicId"])),
    },
    input: DescribeTopicRequest,
    output: DescribeTopicResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeTopicPermissionsOperation = () =>
  ({
    name: "DescribeTopicPermissions",
    method: "GET",
    path: "/accounts/:AwsAccountId/topics/:TopicId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeTopicPermissionsRequest.mapFields(
        pick(["AwsAccountId", "TopicId"]),
      ),
    },
    input: DescribeTopicPermissionsRequest,
    output: DescribeTopicPermissionsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeTopicPermissionsV2Operation = () =>
  ({
    name: "DescribeTopicPermissionsV2",
    method: "GET",
    path: "/accounts/:AwsAccountId/topicsV2/:TopicId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeTopicPermissionsV2Request.mapFields(
        pick(["AwsAccountId", "TopicId"]),
      ),
    },
    input: DescribeTopicPermissionsV2Request,
    output: DescribeTopicPermissionsV2Response,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeTopicRefreshOperation = () =>
  ({
    name: "DescribeTopicRefresh",
    method: "GET",
    path: "/accounts/:AwsAccountId/topics/:TopicId/refresh/:RefreshId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeTopicRefreshRequest.mapFields(
        pick(["AwsAccountId", "TopicId", "RefreshId"]),
      ),
    },
    input: DescribeTopicRefreshRequest,
    output: DescribeTopicRefreshResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeTopicRefreshScheduleOperation = () =>
  ({
    name: "DescribeTopicRefreshSchedule",
    method: "GET",
    path: "/accounts/:AwsAccountId/topics/:TopicId/schedules/:DatasetId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeTopicRefreshScheduleRequest.mapFields(
        pick(["AwsAccountId", "TopicId", "DatasetId"]),
      ),
    },
    input: DescribeTopicRefreshScheduleRequest,
    output: DescribeTopicRefreshScheduleResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeTopicV2Operation = () =>
  ({
    name: "DescribeTopicV2",
    method: "GET",
    path: "/accounts/:AwsAccountId/topicsV2/:TopicId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeTopicV2Request.mapFields(
        pick(["AwsAccountId", "TopicId"]),
      ),
    },
    input: DescribeTopicV2Request,
    output: DescribeTopicV2Response,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeUserOperation = () =>
  ({
    name: "DescribeUser",
    method: "GET",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: DescribeUserRequest.mapFields(
        pick(["UserName", "AwsAccountId", "Namespace"]),
      ),
    },
    input: DescribeUserRequest,
    output: DescribeUserResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const describeVPCConnectionOperation = () =>
  ({
    name: "DescribeVPCConnection",
    method: "GET",
    path: "/accounts/:AwsAccountId/vpc-connections/:VPCConnectionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeVPCConnectionRequest.mapFields(
        pick(["AwsAccountId", "VPCConnectionId"]),
      ),
    },
    input: DescribeVPCConnectionRequest,
    output: DescribeVPCConnectionResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const generateEmbedUrlForAnonymousUserOperation = () =>
  ({
    name: "GenerateEmbedUrlForAnonymousUser",
    method: "POST",
    path: "/accounts/:AwsAccountId/embed-url/anonymous-user",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: GenerateEmbedUrlForAnonymousUserRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      payload: GenerateEmbedUrlForAnonymousUserRequest.mapFields(
        pick([
          "AuthorizedResourceArns",
          "ExperienceConfiguration",
          "SessionLifetimeInMinutes",
          "SessionTags",
          "AllowedDomains",
          "Namespace",
        ]),
      ),
    },
    input: GenerateEmbedUrlForAnonymousUserRequest,
    output: GenerateEmbedUrlForAnonymousUserResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorSessionLifetimeInMinutesInvalidException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedPricingPlanException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const generateEmbedUrlForRegisteredUserOperation = () =>
  ({
    name: "GenerateEmbedUrlForRegisteredUser",
    method: "POST",
    path: "/accounts/:AwsAccountId/embed-url/registered-user",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: GenerateEmbedUrlForRegisteredUserRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      payload: GenerateEmbedUrlForRegisteredUserRequest.mapFields(
        pick([
          "UserArn",
          "ExperienceConfiguration",
          "SessionLifetimeInMinutes",
          "AllowedDomains",
        ]),
      ),
    },
    input: GenerateEmbedUrlForRegisteredUserRequest,
    output: GenerateEmbedUrlForRegisteredUserResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorQuickSightUserNotFoundException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorSessionLifetimeInMinutesInvalidException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedPricingPlanException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const generateEmbedUrlForRegisteredUserWithIdentityOperation = () =>
  ({
    name: "GenerateEmbedUrlForRegisteredUserWithIdentity",
    method: "POST",
    path: "/accounts/:AwsAccountId/embed-url/registered-user-with-identity",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: GenerateEmbedUrlForRegisteredUserWithIdentityRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      payload: GenerateEmbedUrlForRegisteredUserWithIdentityRequest.mapFields(
        pick([
          "ExperienceConfiguration",
          "SessionLifetimeInMinutes",
          "AllowedDomains",
        ]),
      ),
    },
    input: GenerateEmbedUrlForRegisteredUserWithIdentityRequest,
    output: GenerateEmbedUrlForRegisteredUserWithIdentityResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorQuickSightUserNotFoundException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorSessionLifetimeInMinutesInvalidException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedPricingPlanException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const getDashboardEmbedUrlOperation = () =>
  ({
    name: "GetDashboardEmbedUrl",
    method: "GET",
    path: "/accounts/:AwsAccountId/dashboards/:DashboardId/embed-url",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: GetDashboardEmbedUrlRequest.mapFields(
        pick(["AwsAccountId", "DashboardId"]),
      ),
      query: GetDashboardEmbedUrlRequest.mapFields(
        pick([
          "IdentityType",
          "StatePersistenceEnabled",
          "UserArn",
          "UndoRedoDisabled",
          "AdditionalDashboardIds",
          "SessionLifetimeInMinutes",
          "ResetDisabled",
          "Namespace",
        ]),
      ).pipe(
        encodeKeys({
          IdentityType: "creds-type",
          StatePersistenceEnabled: "state-persistence-enabled",
          UserArn: "user-arn",
          UndoRedoDisabled: "undo-redo-disabled",
          AdditionalDashboardIds: "additional-dashboard-ids",
          SessionLifetimeInMinutes: "session-lifetime",
          ResetDisabled: "reset-disabled",
          Namespace: "namespace",
        }),
      ),
    },
    input: GetDashboardEmbedUrlRequest,
    output: GetDashboardEmbedUrlResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorDomainNotWhitelistedException,
      quickSightErrorIdentityTypeNotSupportedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorQuickSightUserNotFoundException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorSessionLifetimeInMinutesInvalidException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedPricingPlanException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const getFlowMetadataOperation = () =>
  ({
    name: "GetFlowMetadata",
    method: "GET",
    path: "/accounts/:AwsAccountId/flows/:FlowId/metadata",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: GetFlowMetadataInput.mapFields(pick(["FlowId", "AwsAccountId"])),
    },
    input: GetFlowMetadataInput,
    output: GetFlowMetadataOutput,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const getFlowPermissionsOperation = () =>
  ({
    name: "GetFlowPermissions",
    method: "GET",
    path: "/accounts/:AwsAccountId/flows/:FlowId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: GetFlowPermissionsInput.mapFields(
        pick(["FlowId", "AwsAccountId"]),
      ),
    },
    input: GetFlowPermissionsInput,
    output: GetFlowPermissionsOutput,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const getIdentityContextOperation = () =>
  ({
    name: "GetIdentityContext",
    method: "POST",
    path: "/accounts/:AwsAccountId/identity-context",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: GetIdentityContextRequest.mapFields(pick(["AwsAccountId"])),
      payload: GetIdentityContextRequest.mapFields(
        pick([
          "ContextRegion",
          "SessionExpiresAt",
          "UserIdentifier",
          "Namespace",
        ]),
      ),
    },
    input: GetIdentityContextRequest,
    output: GetIdentityContextResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const getPolicyAssignmentOperation = () =>
  ({
    name: "GetPolicyAssignment",
    method: "GET",
    path: "/governance-policy-mgmt/accounts/:AccountId/policy-assignments",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetPolicyAssignmentRequest.mapFields(pick(["AccountId"])),
      query: GetPolicyAssignmentRequest.mapFields(
        pick(["PolicyType", "PrincipalArn"]),
      ),
    },
    input: GetPolicyAssignmentRequest,
    output: GetPolicyAssignmentResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorValidationException,
    ],
  }) as const;

const getSessionEmbedUrlOperation = () =>
  ({
    name: "GetSessionEmbedUrl",
    method: "GET",
    path: "/accounts/:AwsAccountId/session-embed-url",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: GetSessionEmbedUrlRequest.mapFields(pick(["AwsAccountId"])),
      query: GetSessionEmbedUrlRequest.mapFields(
        pick(["UserArn", "EntryPoint", "SessionLifetimeInMinutes"]),
      ).pipe(
        encodeKeys({
          UserArn: "user-arn",
          EntryPoint: "entry-point",
          SessionLifetimeInMinutes: "session-lifetime",
        }),
      ),
    },
    input: GetSessionEmbedUrlRequest,
    output: GetSessionEmbedUrlResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorQuickSightUserNotFoundException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorSessionLifetimeInMinutesInvalidException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const listAccessControlApplicationsOperation = () =>
  ({
    name: "ListAccessControlApplications",
    method: "GET",
    path: "/accounts/:AwsAccountId/access-control-applications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListAccessControlApplicationsRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      query: ListAccessControlApplicationsRequest.mapFields(
        pick(["NextToken", "MaxResults", "Namespace"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
          Namespace: "namespace",
        }),
      ),
    },
    input: ListAccessControlApplicationsRequest,
    output: ListAccessControlApplicationsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listActionConnectorsOperation = () =>
  ({
    name: "ListActionConnectors",
    method: "GET",
    path: "/accounts/:AwsAccountId/action-connectors",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListActionConnectorsRequest.mapFields(pick(["AwsAccountId"])),
      query: ListActionConnectorsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListActionConnectorsRequest,
    output: ListActionConnectorsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listAgentsOperation = () =>
  ({
    name: "ListAgents",
    method: "GET",
    path: "/accounts/:AwsAccountId/agents",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAgentsRequest.mapFields(pick(["AwsAccountId"])),
      query: ListAgentsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListAgentsRequest,
    output: ListAgentsResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const listAnalysesOperation = () =>
  ({
    name: "ListAnalyses",
    method: "GET",
    path: "/accounts/:AwsAccountId/analyses",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListAnalysesRequest.mapFields(pick(["AwsAccountId"])),
      query: ListAnalysesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListAnalysesRequest,
    output: ListAnalysesResponse,
    errors: [
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const listApprovalPoliciesOperation = () =>
  ({
    name: "ListApprovalPolicies",
    method: "GET",
    path: "/governance/approvalworkflows/policies",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListApprovalPoliciesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListApprovalPoliciesRequest,
    output: ListApprovalPoliciesResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listAppsOperation = () =>
  ({
    name: "ListApps",
    method: "GET",
    path: "/accounts/:AwsAccountId/apps",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAppsRequest.mapFields(pick(["AwsAccountId"])),
      query: ListAppsRequest.mapFields(pick(["NextToken", "MaxResults"])).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListAppsRequest,
    output: ListAppsResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listAssetBundleExportJobsOperation = () =>
  ({
    name: "ListAssetBundleExportJobs",
    method: "GET",
    path: "/accounts/:AwsAccountId/asset-bundle-export-jobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListAssetBundleExportJobsRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      query: ListAssetBundleExportJobsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListAssetBundleExportJobsRequest,
    output: ListAssetBundleExportJobsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const listAssetBundleImportJobsOperation = () =>
  ({
    name: "ListAssetBundleImportJobs",
    method: "GET",
    path: "/accounts/:AwsAccountId/asset-bundle-import-jobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListAssetBundleImportJobsRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      query: ListAssetBundleImportJobsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListAssetBundleImportJobsRequest,
    output: ListAssetBundleImportJobsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const listBrandsOperation = () =>
  ({
    name: "ListBrands",
    method: "GET",
    path: "/accounts/:AwsAccountId/brands",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListBrandsRequest.mapFields(pick(["AwsAccountId"])),
      query: ListBrandsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListBrandsRequest,
    output: ListBrandsResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalServerException,
      quickSightErrorInvalidRequestException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listCustomPermissionsOperation = () =>
  ({
    name: "ListCustomPermissions",
    method: "GET",
    path: "/accounts/:AwsAccountId/custom-permissions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListCustomPermissionsRequest.mapFields(pick(["AwsAccountId"])),
      query: ListCustomPermissionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListCustomPermissionsRequest,
    output: ListCustomPermissionsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listDashboardVersionsOperation = () =>
  ({
    name: "ListDashboardVersions",
    method: "GET",
    path: "/accounts/:AwsAccountId/dashboards/:DashboardId/versions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListDashboardVersionsRequest.mapFields(
        pick(["AwsAccountId", "DashboardId"]),
      ),
      query: ListDashboardVersionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListDashboardVersionsRequest,
    output: ListDashboardVersionsResponse,
    errors: [
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const listDashboardsOperation = () =>
  ({
    name: "ListDashboards",
    method: "GET",
    path: "/accounts/:AwsAccountId/dashboards",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListDashboardsRequest.mapFields(pick(["AwsAccountId"])),
      query: ListDashboardsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListDashboardsRequest,
    output: ListDashboardsResponse,
    errors: [
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const listDataSetsOperation = () =>
  ({
    name: "ListDataSets",
    method: "GET",
    path: "/accounts/:AwsAccountId/data-sets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListDataSetsRequest.mapFields(pick(["AwsAccountId"])),
      query: ListDataSetsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListDataSetsRequest,
    output: ListDataSetsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listDataSourcesOperation = () =>
  ({
    name: "ListDataSources",
    method: "GET",
    path: "/accounts/:AwsAccountId/data-sources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListDataSourcesRequest.mapFields(pick(["AwsAccountId"])),
      query: ListDataSourcesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListDataSourcesRequest,
    output: ListDataSourcesResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listDlpSettingsOperation = () =>
  ({
    name: "ListDlpSettings",
    method: "GET",
    path: "/accounts/:AwsAccountId/data-loss-prevention/settings",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDlpSettingsRequest.mapFields(pick(["AwsAccountId"])),
      query: ListDlpSettingsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListDlpSettingsRequest,
    output: ListDlpSettingsResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidRequestException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listFlowsOperation = () =>
  ({
    name: "ListFlows",
    method: "GET",
    path: "/accounts/:AwsAccountId/flows",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListFlowsInput.mapFields(pick(["AwsAccountId"])),
      query: ListFlowsInput.mapFields(pick(["NextToken", "MaxResults"])).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListFlowsInput,
    output: ListFlowsOutput,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listFolderMembersOperation = () =>
  ({
    name: "ListFolderMembers",
    method: "GET",
    path: "/accounts/:AwsAccountId/folders/:FolderId/members",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListFolderMembersRequest.mapFields(
        pick(["AwsAccountId", "FolderId"]),
      ),
      query: ListFolderMembersRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListFolderMembersRequest,
    output: ListFolderMembersResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const listFoldersOperation = () =>
  ({
    name: "ListFolders",
    method: "GET",
    path: "/accounts/:AwsAccountId/folders",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListFoldersRequest.mapFields(pick(["AwsAccountId"])),
      query: ListFoldersRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListFoldersRequest,
    output: ListFoldersResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const listFoldersForResourceOperation = () =>
  ({
    name: "ListFoldersForResource",
    method: "GET",
    path: "/accounts/:AwsAccountId/resource/:ResourceArn/folders",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListFoldersForResourceRequest.mapFields(
        pick(["ResourceArn", "AwsAccountId"]),
      ),
      query: ListFoldersForResourceRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListFoldersForResourceRequest,
    output: ListFoldersForResourceResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const listGroupMembershipsOperation = () =>
  ({
    name: "ListGroupMemberships",
    method: "GET",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName/members",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListGroupMembershipsRequest.mapFields(
        pick(["GroupName", "AwsAccountId", "Namespace"]),
      ),
      query: ListGroupMembershipsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListGroupMembershipsRequest,
    output: ListGroupMembershipsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listGroupsOperation = () =>
  ({
    name: "ListGroups",
    method: "GET",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/groups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListGroupsRequest.mapFields(pick(["AwsAccountId", "Namespace"])),
      query: ListGroupsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListGroupsRequest,
    output: ListGroupsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listIAMPolicyAssignmentsOperation = () =>
  ({
    name: "ListIAMPolicyAssignments",
    method: "GET",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/v2/iam-policy-assignments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListIAMPolicyAssignmentsRequest.mapFields(
        pick(["AwsAccountId", "Namespace"]),
      ),
      query: ListIAMPolicyAssignmentsRequest.mapFields(
        pick(["NextToken", "MaxResults", "AssignmentStatus"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
          AssignmentStatus: "assignment-status",
        }),
      ),
    },
    input: ListIAMPolicyAssignmentsRequest,
    output: ListIAMPolicyAssignmentsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listIAMPolicyAssignmentsForUserOperation = () =>
  ({
    name: "ListIAMPolicyAssignmentsForUser",
    method: "GET",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName/iam-policy-assignments",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListIAMPolicyAssignmentsForUserRequest.mapFields(
        pick(["UserName", "AwsAccountId", "Namespace"]),
      ),
      query: ListIAMPolicyAssignmentsForUserRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListIAMPolicyAssignmentsForUserRequest,
    output: ListIAMPolicyAssignmentsForUserResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConcurrentUpdatingException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listIdentityPropagationConfigsOperation = () =>
  ({
    name: "ListIdentityPropagationConfigs",
    method: "GET",
    path: "/accounts/:AwsAccountId/identity-propagation-config",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListIdentityPropagationConfigsRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      query: ListIdentityPropagationConfigsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListIdentityPropagationConfigsRequest,
    output: ListIdentityPropagationConfigsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listInboundConnectorApplicationAssociationsOperation = () =>
  ({
    name: "ListInboundConnectorApplicationAssociations",
    method: "GET",
    path: "/accounts/:AwsAccountId/inbound-connectors/:InboundConnectorId/associations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListInboundConnectorApplicationAssociationsRequest.mapFields(
        pick(["AwsAccountId", "InboundConnectorId"]),
      ),
      query: ListInboundConnectorApplicationAssociationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListInboundConnectorApplicationAssociationsRequest,
    output: ListInboundConnectorApplicationAssociationsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listInboundConnectorsOperation = () =>
  ({
    name: "ListInboundConnectors",
    method: "GET",
    path: "/accounts/:AwsAccountId/inbound-connectors",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListInboundConnectorsRequest.mapFields(pick(["AwsAccountId"])),
      query: ListInboundConnectorsRequest.mapFields(
        pick(["Type", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          Type: "type",
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListInboundConnectorsRequest,
    output: ListInboundConnectorsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listIngestionsOperation = () =>
  ({
    name: "ListIngestions",
    method: "GET",
    path: "/accounts/:AwsAccountId/data-sets/:DataSetId/ingestions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListIngestionsRequest.mapFields(
        pick(["AwsAccountId", "DataSetId"]),
      ),
      query: ListIngestionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListIngestionsRequest,
    output: ListIngestionsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listKnowledgeBaseRefreshSchedulesOperation = () =>
  ({
    name: "ListKnowledgeBaseRefreshSchedules",
    method: "GET",
    path: "/v1/accounts/:AwsAccountId/knowledge-bases/:KnowledgeBaseId/kb-refresh-schedules",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListKnowledgeBaseRefreshSchedulesRequest.mapFields(
        pick(["AwsAccountId", "KnowledgeBaseId"]),
      ),
      query: ListKnowledgeBaseRefreshSchedulesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListKnowledgeBaseRefreshSchedulesRequest,
    output: ListKnowledgeBaseRefreshSchedulesResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listKnowledgeBasesOperation = () =>
  ({
    name: "ListKnowledgeBases",
    method: "GET",
    path: "/v1/accounts/:AwsAccountId/knowledge-bases",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListKnowledgeBasesRequest.mapFields(pick(["AwsAccountId"])),
      query: ListKnowledgeBasesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListKnowledgeBasesRequest,
    output: ListKnowledgeBasesResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorInvalidRequestException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listLimitsProfilesOperation = () =>
  ({
    name: "ListLimitsProfiles",
    method: "GET",
    path: "/governance/limits/accounts/:accountId/profiles",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListLimitsProfilesRequest.mapFields(pick(["accountId"])),
      query: ListLimitsProfilesRequest.mapFields(
        pick(["maxResults", "nextToken", "resourceType"]),
      ),
    },
    input: ListLimitsProfilesRequest,
    output: ListLimitsProfilesResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listNamespacesOperation = () =>
  ({
    name: "ListNamespaces",
    method: "GET",
    path: "/accounts/:AwsAccountId/namespaces",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListNamespacesRequest.mapFields(pick(["AwsAccountId"])),
      query: ListNamespacesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListNamespacesRequest,
    output: ListNamespacesResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listOAuthClientApplicationsOperation = () =>
  ({
    name: "ListOAuthClientApplications",
    method: "GET",
    path: "/accounts/:AwsAccountId/oauth-client-applications",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListOAuthClientApplicationsRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      query: ListOAuthClientApplicationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListOAuthClientApplicationsRequest,
    output: ListOAuthClientApplicationsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listPrincipalsForPolicyOperation = () =>
  ({
    name: "ListPrincipalsForPolicy",
    method: "GET",
    path: "/governance-policy-mgmt/accounts/:AccountId/policy-assignments/by-policy",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListPrincipalsForPolicyRequest.mapFields(pick(["AccountId"])),
      query: ListPrincipalsForPolicyRequest.mapFields(
        pick(["NextToken", "PolicyArn", "MaxResults", "PrincipalType"]),
      ),
    },
    input: ListPrincipalsForPolicyRequest,
    output: ListPrincipalsForPolicyResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorValidationException,
    ],
  }) as const;

const listRefreshSchedulesOperation = () =>
  ({
    name: "ListRefreshSchedules",
    method: "GET",
    path: "/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListRefreshSchedulesRequest.mapFields(
        pick(["AwsAccountId", "DataSetId"]),
      ),
    },
    input: ListRefreshSchedulesRequest,
    output: ListRefreshSchedulesResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listRoleMembershipsOperation = () =>
  ({
    name: "ListRoleMemberships",
    method: "GET",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/roles/:Role/members",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListRoleMembershipsRequest.mapFields(
        pick(["Role", "AwsAccountId", "Namespace"]),
      ),
      query: ListRoleMembershipsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListRoleMembershipsRequest,
    output: ListRoleMembershipsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listSelfUpgradesOperation = () =>
  ({
    name: "ListSelfUpgrades",
    method: "GET",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/self-upgrade-requests",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListSelfUpgradesRequest.mapFields(
        pick(["AwsAccountId", "Namespace"]),
      ),
      query: ListSelfUpgradesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListSelfUpgradesRequest,
    output: ListSelfUpgradesResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listSpaceResourcesOperation = () =>
  ({
    name: "ListSpaceResources",
    method: "GET",
    path: "/v1/accounts/:AwsAccountId/spaces/:SpaceId/resources",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListSpaceResourcesRequest.mapFields(
        pick(["AwsAccountId", "SpaceId"]),
      ),
    },
    input: ListSpaceResourcesRequest,
    output: ListSpaceResourcesResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listSpacesOperation = () =>
  ({
    name: "ListSpaces",
    method: "GET",
    path: "/v1/accounts/:AwsAccountId/spaces",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListSpacesRequest.mapFields(pick(["AwsAccountId"])),
      query: ListSpacesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListSpacesRequest,
    output: ListSpacesResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/resources/:ResourceArn/tags",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListTagsForResourceRequest.mapFields(pick(["ResourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listTemplateAliasesOperation = () =>
  ({
    name: "ListTemplateAliases",
    method: "GET",
    path: "/accounts/:AwsAccountId/templates/:TemplateId/aliases",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListTemplateAliasesRequest.mapFields(
        pick(["AwsAccountId", "TemplateId"]),
      ),
      query: ListTemplateAliasesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-result",
        }),
      ),
    },
    input: ListTemplateAliasesRequest,
    output: ListTemplateAliasesResponse,
    errors: [
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const listTemplateVersionsOperation = () =>
  ({
    name: "ListTemplateVersions",
    method: "GET",
    path: "/accounts/:AwsAccountId/templates/:TemplateId/versions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListTemplateVersionsRequest.mapFields(
        pick(["AwsAccountId", "TemplateId"]),
      ),
      query: ListTemplateVersionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListTemplateVersionsRequest,
    output: ListTemplateVersionsResponse,
    errors: [
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const listTemplatesOperation = () =>
  ({
    name: "ListTemplates",
    method: "GET",
    path: "/accounts/:AwsAccountId/templates",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListTemplatesRequest.mapFields(pick(["AwsAccountId"])),
      query: ListTemplatesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-result",
        }),
      ),
    },
    input: ListTemplatesRequest,
    output: ListTemplatesResponse,
    errors: [
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const listThemeAliasesOperation = () =>
  ({
    name: "ListThemeAliases",
    method: "GET",
    path: "/accounts/:AwsAccountId/themes/:ThemeId/aliases",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListThemeAliasesRequest.mapFields(
        pick(["ThemeId", "AwsAccountId"]),
      ),
      query: ListThemeAliasesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-result",
        }),
      ),
    },
    input: ListThemeAliasesRequest,
    output: ListThemeAliasesResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const listThemeVersionsOperation = () =>
  ({
    name: "ListThemeVersions",
    method: "GET",
    path: "/accounts/:AwsAccountId/themes/:ThemeId/versions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListThemeVersionsRequest.mapFields(
        pick(["ThemeId", "AwsAccountId"]),
      ),
      query: ListThemeVersionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListThemeVersionsRequest,
    output: ListThemeVersionsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const listThemesOperation = () =>
  ({
    name: "ListThemes",
    method: "GET",
    path: "/accounts/:AwsAccountId/themes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListThemesRequest.mapFields(pick(["AwsAccountId"])),
      query: ListThemesRequest.mapFields(
        pick(["Type", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          Type: "type",
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListThemesRequest,
    output: ListThemesResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const listTopicRefreshSchedulesOperation = () =>
  ({
    name: "ListTopicRefreshSchedules",
    method: "GET",
    path: "/accounts/:AwsAccountId/topics/:TopicId/schedules",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListTopicRefreshSchedulesRequest.mapFields(
        pick(["AwsAccountId", "TopicId"]),
      ),
    },
    input: ListTopicRefreshSchedulesRequest,
    output: ListTopicRefreshSchedulesResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listTopicReviewedAnswersOperation = () =>
  ({
    name: "ListTopicReviewedAnswers",
    method: "GET",
    path: "/accounts/:AwsAccountId/topics/:TopicId/reviewed-answers",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListTopicReviewedAnswersRequest.mapFields(
        pick(["AwsAccountId", "TopicId"]),
      ),
    },
    input: ListTopicReviewedAnswersRequest,
    output: ListTopicReviewedAnswersResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listTopicsOperation = () =>
  ({
    name: "ListTopics",
    method: "GET",
    path: "/accounts/:AwsAccountId/topics",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListTopicsRequest.mapFields(pick(["AwsAccountId"])),
      query: ListTopicsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListTopicsRequest,
    output: ListTopicsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listTopicsV2Operation = () =>
  ({
    name: "ListTopicsV2",
    method: "GET",
    path: "/accounts/:AwsAccountId/topicsV2",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListTopicsV2Request.mapFields(pick(["AwsAccountId"])),
      query: ListTopicsV2Request.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListTopicsV2Request,
    output: ListTopicsV2Response,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listUserGroupsOperation = () =>
  ({
    name: "ListUserGroups",
    method: "GET",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName/groups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListUserGroupsRequest.mapFields(
        pick(["UserName", "AwsAccountId", "Namespace"]),
      ),
      query: ListUserGroupsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListUserGroupsRequest,
    output: ListUserGroupsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listUsersOperation = () =>
  ({
    name: "ListUsers",
    method: "GET",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/users",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListUsersRequest.mapFields(pick(["AwsAccountId", "Namespace"])),
      query: ListUsersRequest.mapFields(pick(["NextToken", "MaxResults"])).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListUsersRequest,
    output: ListUsersResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listUsersIndexCapacityOperation = () =>
  ({
    name: "ListUsersIndexCapacity",
    method: "POST",
    path: "/accounts/:awsAccountId/quick-index/user-capacity",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListUsersIndexCapacityRequest.mapFields(pick(["awsAccountId"])),
      payload: ListUsersIndexCapacityRequest.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "sortOrder",
          "namespace",
          "sortBy",
          "filters",
        ]),
      ),
    },
    input: ListUsersIndexCapacityRequest,
    output: ListUsersIndexCapacityResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidRequestException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const listVPCConnectionsOperation = () =>
  ({
    name: "ListVPCConnections",
    method: "GET",
    path: "/accounts/:AwsAccountId/vpc-connections",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: ListVPCConnectionsRequest.mapFields(pick(["AwsAccountId"])),
      query: ListVPCConnectionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListVPCConnectionsRequest,
    output: ListVPCConnectionsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const predictQAResultsOperation = () =>
  ({
    name: "PredictQAResults",
    method: "POST",
    path: "/accounts/:AwsAccountId/qa/predict",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: PredictQAResultsRequest.mapFields(pick(["AwsAccountId"])),
      payload: PredictQAResultsRequest.mapFields(
        pick([
          "MaxTopicsToConsider",
          "IncludeGeneratedAnswer",
          "QueryText",
          "IncludeQuickSightQIndex",
        ]),
      ),
    },
    input: PredictQAResultsRequest,
    output: PredictQAResultsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const putDataSetRefreshPropertiesOperation = () =>
  ({
    name: "PutDataSetRefreshProperties",
    method: "PUT",
    path: "/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-properties",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: PutDataSetRefreshPropertiesRequest.mapFields(
        pick(["AwsAccountId", "DataSetId"]),
      ),
      payload: PutDataSetRefreshPropertiesRequest.mapFields(
        pick(["DataSetRefreshProperties"]),
      ),
    },
    input: PutDataSetRefreshPropertiesRequest,
    output: PutDataSetRefreshPropertiesResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const putPolicyAssignmentOperation = () =>
  ({
    name: "PutPolicyAssignment",
    method: "PUT",
    path: "/governance-policy-mgmt/accounts/:AccountId/policy-assignments",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutPolicyAssignmentRequest.mapFields(pick(["AccountId"])),
      payload: PutPolicyAssignmentRequest.mapFields(
        pick(["PrincipalArn", "ExistingPolicyArn", "Revision", "PolicyArn"]),
      ),
    },
    input: PutPolicyAssignmentRequest,
    output: PutPolicyAssignmentResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorValidationException,
    ],
  }) as const;

const registerUserOperation = () =>
  ({
    name: "RegisterUser",
    method: "POST",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/users",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: RegisterUserRequest.mapFields(
        pick(["Namespace", "AwsAccountId"]),
      ),
      payload: RegisterUserRequest.mapFields(
        pick([
          "IdentityType",
          "Email",
          "UserName",
          "CustomPermissionsName",
          "ExternalLoginFederationProviderType",
          "SessionName",
          "IamArn",
          "CustomFederationProviderUrl",
          "UserRole",
          "ExternalLoginId",
          "Tags",
        ]),
      ),
    },
    input: RegisterUserRequest,
    output: RegisterUserResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const restoreAnalysisOperation = () =>
  ({
    name: "RestoreAnalysis",
    method: "POST",
    path: "/accounts/:AwsAccountId/restore/analyses/:AnalysisId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: RestoreAnalysisRequest.mapFields(
        pick(["AnalysisId", "AwsAccountId"]),
      ),
      query: RestoreAnalysisRequest.mapFields(pick(["RestoreToFolders"])).pipe(
        encodeKeys({
          RestoreToFolders: "restore-to-folders",
        }),
      ),
    },
    input: RestoreAnalysisRequest,
    output: RestoreAnalysisResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const searchActionConnectorsOperation = () =>
  ({
    name: "SearchActionConnectors",
    method: "POST",
    path: "/accounts/:AwsAccountId/search/action-connectors",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: SearchActionConnectorsRequest.mapFields(pick(["AwsAccountId"])),
      query: SearchActionConnectorsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      payload: SearchActionConnectorsRequest.mapFields(pick(["Filters"])),
    },
    input: SearchActionConnectorsRequest,
    output: SearchActionConnectorsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const searchAgentsOperation = () =>
  ({
    name: "SearchAgents",
    method: "POST",
    path: "/accounts/:AwsAccountId/search/agents",
    rest: {
      status: 200,
    },
    requestFields: {
      params: SearchAgentsRequest.mapFields(pick(["AwsAccountId"])),
      query: SearchAgentsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      payload: SearchAgentsRequest.mapFields(pick(["Filters"])),
    },
    input: SearchAgentsRequest,
    output: SearchAgentsResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceExistsException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const searchAnalysesOperation = () =>
  ({
    name: "SearchAnalyses",
    method: "POST",
    path: "/accounts/:AwsAccountId/search/analyses",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: SearchAnalysesRequest.mapFields(pick(["AwsAccountId"])),
      payload: SearchAnalysesRequest.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: SearchAnalysesRequest,
    output: SearchAnalysesResponse,
    errors: [
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const searchAppsOperation = () =>
  ({
    name: "SearchApps",
    method: "POST",
    path: "/accounts/:AwsAccountId/search/apps",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: SearchAppsRequest.mapFields(pick(["AwsAccountId"])),
      payload: SearchAppsRequest.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: SearchAppsRequest,
    output: SearchAppsResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const searchDashboardsOperation = () =>
  ({
    name: "SearchDashboards",
    method: "POST",
    path: "/accounts/:AwsAccountId/search/dashboards",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: SearchDashboardsRequest.mapFields(pick(["AwsAccountId"])),
      payload: SearchDashboardsRequest.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: SearchDashboardsRequest,
    output: SearchDashboardsResponse,
    errors: [
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const searchDataSetsOperation = () =>
  ({
    name: "SearchDataSets",
    method: "POST",
    path: "/accounts/:AwsAccountId/search/data-sets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: SearchDataSetsRequest.mapFields(pick(["AwsAccountId"])),
      payload: SearchDataSetsRequest.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: SearchDataSetsRequest,
    output: SearchDataSetsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const searchDataSourcesOperation = () =>
  ({
    name: "SearchDataSources",
    method: "POST",
    path: "/accounts/:AwsAccountId/search/data-sources",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: SearchDataSourcesRequest.mapFields(pick(["AwsAccountId"])),
      payload: SearchDataSourcesRequest.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: SearchDataSourcesRequest,
    output: SearchDataSourcesResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const searchFlowsOperation = () =>
  ({
    name: "SearchFlows",
    method: "POST",
    path: "/accounts/:AwsAccountId/flows/searchFlows",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: SearchFlowsInput.mapFields(pick(["AwsAccountId"])),
      payload: SearchFlowsInput.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: SearchFlowsInput,
    output: SearchFlowsOutput,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const searchFoldersOperation = () =>
  ({
    name: "SearchFolders",
    method: "POST",
    path: "/accounts/:AwsAccountId/search/folders",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: SearchFoldersRequest.mapFields(pick(["AwsAccountId"])),
      payload: SearchFoldersRequest.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: SearchFoldersRequest,
    output: SearchFoldersResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorInvalidRequestException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const searchGroupsOperation = () =>
  ({
    name: "SearchGroups",
    method: "POST",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/groups-search",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: SearchGroupsRequest.mapFields(
        pick(["AwsAccountId", "Namespace"]),
      ),
      query: SearchGroupsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      payload: SearchGroupsRequest.mapFields(pick(["Filters"])),
    },
    input: SearchGroupsRequest,
    output: SearchGroupsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const searchKnowledgeBasesOperation = () =>
  ({
    name: "SearchKnowledgeBases",
    method: "POST",
    path: "/v1/accounts/:AwsAccountId/search/knowledge-bases",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: SearchKnowledgeBasesRequest.mapFields(pick(["AwsAccountId"])),
      payload: SearchKnowledgeBasesRequest.mapFields(
        pick(["Filters", "NextToken", "SortBy", "MaxResults"]),
      ),
    },
    input: SearchKnowledgeBasesRequest,
    output: SearchKnowledgeBasesResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const searchSpacesOperation = () =>
  ({
    name: "SearchSpaces",
    method: "POST",
    path: "/v1/accounts/:AwsAccountId/search/spaces",
    rest: {
      status: 200,
    },
    requestFields: {
      params: SearchSpacesRequest.mapFields(pick(["AwsAccountId"])),
      payload: SearchSpacesRequest.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: SearchSpacesRequest,
    output: SearchSpacesResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const searchTopicsOperation = () =>
  ({
    name: "SearchTopics",
    method: "POST",
    path: "/accounts/:AwsAccountId/search/topics",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: SearchTopicsRequest.mapFields(pick(["AwsAccountId"])),
      payload: SearchTopicsRequest.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: SearchTopicsRequest,
    output: SearchTopicsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const searchTopicsV2Operation = () =>
  ({
    name: "SearchTopicsV2",
    method: "POST",
    path: "/accounts/:AwsAccountId/search/topicsV2",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: SearchTopicsV2Request.mapFields(pick(["AwsAccountId"])),
      payload: SearchTopicsV2Request.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: SearchTopicsV2Request,
    output: SearchTopicsV2Response,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const startAssetBundleExportJobOperation = () =>
  ({
    name: "StartAssetBundleExportJob",
    method: "POST",
    path: "/accounts/:AwsAccountId/asset-bundle-export-jobs/export",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: StartAssetBundleExportJobRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      payload: StartAssetBundleExportJobRequest.mapFields(
        pick([
          "IncludeFolderMembers",
          "IncludeTags",
          "AssetBundleExportJobId",
          "IncludePermissions",
          "IncludeAllDependencies",
          "IncludeFolderMemberships",
          "CloudFormationOverridePropertyConfiguration",
          "ValidationStrategy",
          "ExportFormat",
          "ResourceArns",
        ]),
      ),
    },
    input: StartAssetBundleExportJobRequest,
    output: StartAssetBundleExportJobResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const startAssetBundleImportJobOperation = () =>
  ({
    name: "StartAssetBundleImportJob",
    method: "POST",
    path: "/accounts/:AwsAccountId/asset-bundle-import-jobs/import",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: StartAssetBundleImportJobRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      payload: StartAssetBundleImportJobRequest.mapFields(
        pick([
          "FailureAction",
          "OverridePermissions",
          "AssetBundleImportSource",
          "OverrideTags",
          "OverrideParameters",
          "AssetBundleImportJobId",
          "OverrideValidationStrategy",
        ]),
      ),
    },
    input: StartAssetBundleImportJobRequest,
    output: StartAssetBundleImportJobResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const startAutomationJobOperation = () =>
  ({
    name: "StartAutomationJob",
    method: "POST",
    path: "/accounts/:AwsAccountId/automation-groups/:AutomationGroupId/automations/:AutomationId/jobs",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: StartAutomationJobRequest.mapFields(
        pick(["AwsAccountId", "AutomationGroupId", "AutomationId"]),
      ),
      payload: StartAutomationJobRequest.mapFields(pick(["InputPayload"])),
    },
    input: StartAutomationJobRequest,
    output: StartAutomationJobResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const startDashboardSnapshotJobOperation = () =>
  ({
    name: "StartDashboardSnapshotJob",
    method: "POST",
    path: "/accounts/:AwsAccountId/dashboards/:DashboardId/snapshot-jobs",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: StartDashboardSnapshotJobRequest.mapFields(
        pick(["AwsAccountId", "DashboardId"]),
      ),
      payload: StartDashboardSnapshotJobRequest.mapFields(
        pick(["SnapshotJobId", "SnapshotConfiguration", "UserConfiguration"]),
      ),
    },
    input: StartDashboardSnapshotJobRequest,
    output: StartDashboardSnapshotJobResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedPricingPlanException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const startDashboardSnapshotJobScheduleOperation = () =>
  ({
    name: "StartDashboardSnapshotJobSchedule",
    method: "POST",
    path: "/accounts/:AwsAccountId/dashboards/:DashboardId/schedules/:ScheduleId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: StartDashboardSnapshotJobScheduleRequest.mapFields(
        pick(["AwsAccountId", "DashboardId", "ScheduleId"]),
      ),
    },
    input: StartDashboardSnapshotJobScheduleRequest,
    output: StartDashboardSnapshotJobScheduleResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/resources/:ResourceArn/tags",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: TagResourceRequest.mapFields(pick(["ResourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["Tags"])),
    },
    input: TagResourceRequest,
    output: TagResourceResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/resources/:ResourceArn/tags",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UntagResourceRequest.mapFields(pick(["ResourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["TagKeys"])).pipe(
        encodeKeys({
          TagKeys: "keys",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: UntagResourceResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateAccessControlApplicationOperation = () =>
  ({
    name: "UpdateAccessControlApplication",
    method: "PATCH",
    path: "/accounts/:AwsAccountId/access-control-applications/:ApplicationId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateAccessControlApplicationRequest.mapFields(
        pick(["AwsAccountId", "ApplicationId"]),
      ),
      payload: UpdateAccessControlApplicationRequest.mapFields(
        pick([
          "Status",
          "Description",
          "IdpAuthorizingConfiguration",
          "QuickAuthenticationConfiguration",
          "Name",
        ]),
      ),
    },
    input: UpdateAccessControlApplicationRequest,
    output: UpdateAccessControlApplicationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateAccessControlApplicationSecretOperation = () =>
  ({
    name: "UpdateAccessControlApplicationSecret",
    method: "PUT",
    path: "/accounts/:AwsAccountId/access-control-applications/:ApplicationId/client-secrets/:ClientSecretId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateAccessControlApplicationSecretRequest.mapFields(
        pick(["ClientSecretId", "AwsAccountId", "ApplicationId"]),
      ),
      payload: UpdateAccessControlApplicationSecretRequest.mapFields(
        pick([
          "UpdateRegionalSecretManagerArns",
          "RemoveRegionalSecretManagerArns",
        ]),
      ),
    },
    input: UpdateAccessControlApplicationSecretRequest,
    output: UpdateAccessControlApplicationSecretResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateAccountCustomPermissionOperation = () =>
  ({
    name: "UpdateAccountCustomPermission",
    method: "PUT",
    path: "/accounts/:AwsAccountId/custom-permission",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAccountCustomPermissionRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      payload: UpdateAccountCustomPermissionRequest.mapFields(
        pick(["CustomPermissionsName"]),
      ),
    },
    input: UpdateAccountCustomPermissionRequest,
    output: UpdateAccountCustomPermissionResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateAccountCustomizationOperation = () =>
  ({
    name: "UpdateAccountCustomization",
    method: "PUT",
    path: "/accounts/:AwsAccountId/customizations",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateAccountCustomizationRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      query: UpdateAccountCustomizationRequest.mapFields(
        pick(["Namespace"]),
      ).pipe(
        encodeKeys({
          Namespace: "namespace",
        }),
      ),
      payload: UpdateAccountCustomizationRequest.mapFields(
        pick(["AccountCustomization"]),
      ),
    },
    input: UpdateAccountCustomizationRequest,
    output: UpdateAccountCustomizationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateAccountSettingsOperation = () =>
  ({
    name: "UpdateAccountSettings",
    method: "PUT",
    path: "/accounts/:AwsAccountId/settings",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateAccountSettingsRequest.mapFields(pick(["AwsAccountId"])),
      payload: UpdateAccountSettingsRequest.mapFields(
        pick([
          "NotificationEmail",
          "DefaultNamespace",
          "TerminationProtectionEnabled",
        ]),
      ),
    },
    input: UpdateAccountSettingsRequest,
    output: UpdateAccountSettingsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateActionConnectorOperation = () =>
  ({
    name: "UpdateActionConnector",
    method: "PUT",
    path: "/accounts/:AwsAccountId/action-connectors/:ActionConnectorId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateActionConnectorRequest.mapFields(
        pick(["AwsAccountId", "ActionConnectorId"]),
      ),
      payload: UpdateActionConnectorRequest.mapFields(
        pick([
          "AuthenticationConfig",
          "Description",
          "VpcConnectionArn",
          "Name",
        ]),
      ),
    },
    input: UpdateActionConnectorRequest,
    output: UpdateActionConnectorResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateActionConnectorPermissionsOperation = () =>
  ({
    name: "UpdateActionConnectorPermissions",
    method: "POST",
    path: "/accounts/:AwsAccountId/action-connectors/:ActionConnectorId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateActionConnectorPermissionsRequest.mapFields(
        pick(["AwsAccountId", "ActionConnectorId"]),
      ),
      payload: UpdateActionConnectorPermissionsRequest.mapFields(
        pick(["GrantPermissions", "RevokePermissions"]),
      ),
    },
    input: UpdateActionConnectorPermissionsRequest,
    output: UpdateActionConnectorPermissionsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const updateAgentOperation = () =>
  ({
    name: "UpdateAgent",
    method: "PUT",
    path: "/accounts/:AwsAccountId/agents/:AgentId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAgentRequest.mapFields(pick(["AwsAccountId", "AgentId"])),
      payload: UpdateAgentRequest.mapFields(
        pick([
          "Description",
          "SpacesToRemove",
          "StarterPrompts",
          "SpacesToAdd",
          "ActionConnectorsToRemove",
          "CustomPromptInput",
          "ActionConnectorsToAdd",
          "IconId",
          "WelcomeMessage",
          "Name",
        ]),
      ),
    },
    input: UpdateAgentRequest,
    output: UpdateAgentResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateAgentPermissionsOperation = () =>
  ({
    name: "UpdateAgentPermissions",
    method: "PUT",
    path: "/accounts/:AwsAccountId/agents/:AgentId/permissions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAgentPermissionsRequest.mapFields(
        pick(["AwsAccountId", "AgentId"]),
      ),
      payload: UpdateAgentPermissionsRequest.mapFields(
        pick(["GrantPermissions", "RevokePermissions"]),
      ),
    },
    input: UpdateAgentPermissionsRequest,
    output: UpdateAgentPermissionsResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const updateAnalysisOperation = () =>
  ({
    name: "UpdateAnalysis",
    method: "PUT",
    path: "/accounts/:AwsAccountId/analyses/:AnalysisId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateAnalysisRequest.mapFields(
        pick(["AnalysisId", "AwsAccountId"]),
      ),
      payload: UpdateAnalysisRequest.mapFields(
        pick([
          "Parameters",
          "SourceEntity",
          "ThemeArn",
          "Definition",
          "ValidationStrategy",
          "Name",
        ]),
      ),
    },
    input: UpdateAnalysisRequest,
    output: UpdateAnalysisResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const updateAnalysisPermissionsOperation = () =>
  ({
    name: "UpdateAnalysisPermissions",
    method: "PUT",
    path: "/accounts/:AwsAccountId/analyses/:AnalysisId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateAnalysisPermissionsRequest.mapFields(
        pick(["AnalysisId", "AwsAccountId"]),
      ),
      payload: UpdateAnalysisPermissionsRequest.mapFields(
        pick(["GrantPermissions", "RevokePermissions"]),
      ),
    },
    input: UpdateAnalysisPermissionsRequest,
    output: UpdateAnalysisPermissionsResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const updateAppPermissionsOperation = () =>
  ({
    name: "UpdateAppPermissions",
    method: "PUT",
    path: "/accounts/:AwsAccountId/apps/:AppId/permissions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAppPermissionsRequest.mapFields(
        pick(["AppId", "AwsAccountId"]),
      ),
      payload: UpdateAppPermissionsRequest.mapFields(
        pick(["GrantPermissions", "RevokePermissions", "Visibility"]),
      ),
    },
    input: UpdateAppPermissionsRequest,
    output: UpdateAppPermissionsResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateApplicationWithTokenExchangeGrantOperation = () =>
  ({
    name: "UpdateApplicationWithTokenExchangeGrant",
    method: "PUT",
    path: "/accounts/:AwsAccountId/application-with-token-exchange-grant",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateApplicationWithTokenExchangeGrantRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      query: UpdateApplicationWithTokenExchangeGrantRequest.mapFields(
        pick(["Namespace"]),
      ).pipe(
        encodeKeys({
          Namespace: "namespace",
        }),
      ),
    },
    input: UpdateApplicationWithTokenExchangeGrantRequest,
    output: UpdateApplicationWithTokenExchangeGrantResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorInvalidRequestException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateApprovalPolicyOperation = () =>
  ({
    name: "UpdateApprovalPolicy",
    method: "PATCH",
    path: "/governance/approvalworkflows/policies/:PolicyId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateApprovalPolicyRequest.mapFields(pick(["PolicyId"])),
      payload: UpdateApprovalPolicyRequest.mapFields(
        pick([
          "ApplicableTo",
          "Description",
          "AssetTypes",
          "Actions",
          "ApprovalGroups",
          "Name",
        ]),
      ),
    },
    input: UpdateApprovalPolicyRequest,
    output: UpdateApprovalPolicyResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateBrandOperation = () =>
  ({
    name: "UpdateBrand",
    method: "PUT",
    path: "/accounts/:AwsAccountId/brands/:BrandId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateBrandRequest.mapFields(pick(["AwsAccountId", "BrandId"])),
      payload: UpdateBrandRequest.mapFields(pick(["BrandDefinition"])),
    },
    input: UpdateBrandRequest,
    output: UpdateBrandResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalServerException,
      quickSightErrorInvalidRequestException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateBrandAssignmentOperation = () =>
  ({
    name: "UpdateBrandAssignment",
    method: "PUT",
    path: "/accounts/:AwsAccountId/brandassignments",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateBrandAssignmentRequest.mapFields(pick(["AwsAccountId"])),
      payload: UpdateBrandAssignmentRequest.mapFields(pick(["BrandArn"])),
    },
    input: UpdateBrandAssignmentRequest,
    output: UpdateBrandAssignmentResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalServerException,
      quickSightErrorInvalidRequestException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateBrandPublishedVersionOperation = () =>
  ({
    name: "UpdateBrandPublishedVersion",
    method: "PUT",
    path: "/accounts/:AwsAccountId/brands/:BrandId/publishedversion",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateBrandPublishedVersionRequest.mapFields(
        pick(["AwsAccountId", "BrandId"]),
      ),
      payload: UpdateBrandPublishedVersionRequest.mapFields(
        pick(["VersionId"]),
      ),
    },
    input: UpdateBrandPublishedVersionRequest,
    output: UpdateBrandPublishedVersionResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalServerException,
      quickSightErrorInvalidRequestException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateCustomPermissionsOperation = () =>
  ({
    name: "UpdateCustomPermissions",
    method: "PUT",
    path: "/accounts/:AwsAccountId/custom-permissions/:CustomPermissionsName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateCustomPermissionsRequest.mapFields(
        pick(["CustomPermissionsName", "AwsAccountId"]),
      ),
      payload: UpdateCustomPermissionsRequest.mapFields(
        pick(["Capabilities", "Governance"]),
      ),
    },
    input: UpdateCustomPermissionsRequest,
    output: UpdateCustomPermissionsResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateDashboardOperation = () =>
  ({
    name: "UpdateDashboard",
    method: "PUT",
    path: "/accounts/:AwsAccountId/dashboards/:DashboardId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateDashboardRequest.mapFields(
        pick(["AwsAccountId", "DashboardId"]),
      ),
      payload: UpdateDashboardRequest.mapFields(
        pick([
          "DashboardPublishOptions",
          "Parameters",
          "VersionDescription",
          "SourceEntity",
          "ThemeArn",
          "Definition",
          "ValidationStrategy",
          "Name",
        ]),
      ),
    },
    input: UpdateDashboardRequest,
    output: UpdateDashboardResponseContent,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const updateDashboardLinksOperation = () =>
  ({
    name: "UpdateDashboardLinks",
    method: "PUT",
    path: "/accounts/:AwsAccountId/dashboards/:DashboardId/linked-entities",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateDashboardLinksRequest.mapFields(
        pick(["AwsAccountId", "DashboardId"]),
      ),
      payload: UpdateDashboardLinksRequest.mapFields(pick(["LinkEntities"])),
    },
    input: UpdateDashboardLinksRequest,
    output: UpdateDashboardLinksResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const updateDashboardPermissionsOperation = () =>
  ({
    name: "UpdateDashboardPermissions",
    method: "PUT",
    path: "/accounts/:AwsAccountId/dashboards/:DashboardId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateDashboardPermissionsRequest.mapFields(
        pick(["AwsAccountId", "DashboardId"]),
      ),
      payload: UpdateDashboardPermissionsRequest.mapFields(
        pick([
          "GrantPermissions",
          "RevokePermissions",
          "RevokeLinkPermissions",
          "GrantLinkPermissions",
        ]),
      ),
    },
    input: UpdateDashboardPermissionsRequest,
    output: UpdateDashboardPermissionsResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const updateDashboardPublishedVersionOperation = () =>
  ({
    name: "UpdateDashboardPublishedVersion",
    method: "PUT",
    path: "/accounts/:AwsAccountId/dashboards/:DashboardId/versions/:VersionNumber",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateDashboardPublishedVersionRequest.mapFields(
        pick(["AwsAccountId", "DashboardId", "VersionNumber"]),
      ),
    },
    input: UpdateDashboardPublishedVersionRequest,
    output: UpdateDashboardPublishedVersionResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const updateDashboardsQAConfigurationOperation = () =>
  ({
    name: "UpdateDashboardsQAConfiguration",
    method: "PUT",
    path: "/accounts/:AwsAccountId/dashboards-qa-configuration",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateDashboardsQAConfigurationRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      payload: UpdateDashboardsQAConfigurationRequest.mapFields(
        pick(["DashboardsQAStatus"]),
      ),
    },
    input: UpdateDashboardsQAConfigurationRequest,
    output: UpdateDashboardsQAConfigurationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateDataSetOperation = () =>
  ({
    name: "UpdateDataSet",
    method: "PUT",
    path: "/accounts/:AwsAccountId/data-sets/:DataSetId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateDataSetRequest.mapFields(
        pick(["DataSetId", "AwsAccountId"]),
      ),
      payload: UpdateDataSetRequest.mapFields(
        pick([
          "PhysicalTableMap",
          "FieldFolders",
          "SemanticModelConfiguration",
          "RowLevelPermissionDataSet",
          "PerformanceConfiguration",
          "RowLevelPermissionTagConfiguration",
          "Name",
          "ColumnLevelPermissionRules",
          "ColumnGroups",
          "ImportMode",
          "DatasetParameters",
          "LogicalTableMap",
          "DataSetUsageConfiguration",
          "UnmaterializedCalculatedColumns",
          "DataPrepConfiguration",
        ]),
      ),
    },
    input: UpdateDataSetRequest,
    output: UpdateDataSetResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidDataSetParameterValueException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const updateDataSetPermissionsOperation = () =>
  ({
    name: "UpdateDataSetPermissions",
    method: "POST",
    path: "/accounts/:AwsAccountId/data-sets/:DataSetId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateDataSetPermissionsRequest.mapFields(
        pick(["AwsAccountId", "DataSetId"]),
      ),
      payload: UpdateDataSetPermissionsRequest.mapFields(
        pick(["GrantPermissions", "RevokePermissions"]),
      ),
    },
    input: UpdateDataSetPermissionsRequest,
    output: UpdateDataSetPermissionsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateDataSourceOperation = () =>
  ({
    name: "UpdateDataSource",
    method: "PUT",
    path: "/accounts/:AwsAccountId/data-sources/:DataSourceId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateDataSourceRequest.mapFields(
        pick(["AwsAccountId", "DataSourceId"]),
      ),
      payload: UpdateDataSourceRequest.mapFields(
        pick([
          "DataSourceParameters",
          "VpcConnectionProperties",
          "SslProperties",
          "Credentials",
          "Name",
        ]),
      ),
    },
    input: UpdateDataSourceRequest,
    output: UpdateDataSourceResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorCustomerManagedKeyUnavailableException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateDataSourcePermissionsOperation = () =>
  ({
    name: "UpdateDataSourcePermissions",
    method: "POST",
    path: "/accounts/:AwsAccountId/data-sources/:DataSourceId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateDataSourcePermissionsRequest.mapFields(
        pick(["AwsAccountId", "DataSourceId"]),
      ),
      payload: UpdateDataSourcePermissionsRequest.mapFields(
        pick(["GrantPermissions", "RevokePermissions"]),
      ),
    },
    input: UpdateDataSourcePermissionsRequest,
    output: UpdateDataSourcePermissionsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateDefaultQBusinessApplicationOperation = () =>
  ({
    name: "UpdateDefaultQBusinessApplication",
    method: "PUT",
    path: "/accounts/:AwsAccountId/default-qbusiness-application",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateDefaultQBusinessApplicationRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      query: UpdateDefaultQBusinessApplicationRequest.mapFields(
        pick(["Namespace"]),
      ).pipe(
        encodeKeys({
          Namespace: "namespace",
        }),
      ),
      payload: UpdateDefaultQBusinessApplicationRequest.mapFields(
        pick(["ApplicationId"]),
      ),
    },
    input: UpdateDefaultQBusinessApplicationRequest,
    output: UpdateDefaultQBusinessApplicationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateDlpSettingOperation = () =>
  ({
    name: "UpdateDlpSetting",
    method: "PUT",
    path: "/accounts/:AwsAccountId/data-loss-prevention/settings/:DlpSettingId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateDlpSettingRequest.mapFields(
        pick(["DlpSettingId", "AwsAccountId"]),
      ),
      payload: UpdateDlpSettingRequest.mapFields(
        pick([
          "ProviderConfig",
          "Enabled",
          "ProviderOutageAction",
          "ProviderType",
          "Name",
        ]),
      ),
    },
    input: UpdateDlpSettingRequest,
    output: UpdateDlpSettingResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidRequestException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateFlowOperation = () =>
  ({
    name: "UpdateFlow",
    method: "PUT",
    path: "/accounts/:AwsAccountId/flows/:FlowId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateFlowRequest.mapFields(pick(["FlowId", "AwsAccountId"])),
      payload: UpdateFlowRequest.mapFields(
        pick(["Description", "ClientToken", "FlowDefinition", "Name"]),
      ),
    },
    input: UpdateFlowRequest,
    output: UpdateFlowResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateFlowPermissionsOperation = () =>
  ({
    name: "UpdateFlowPermissions",
    method: "PUT",
    path: "/accounts/:AwsAccountId/flows/:FlowId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateFlowPermissionsInput.mapFields(
        pick(["FlowId", "AwsAccountId"]),
      ),
      payload: UpdateFlowPermissionsInput.mapFields(
        pick(["GrantPermissions", "RevokePermissions"]),
      ),
    },
    input: UpdateFlowPermissionsInput,
    output: UpdateFlowPermissionsOutput,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateFolderOperation = () =>
  ({
    name: "UpdateFolder",
    method: "PUT",
    path: "/accounts/:AwsAccountId/folders/:FolderId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateFolderRequest.mapFields(pick(["AwsAccountId", "FolderId"])),
      payload: UpdateFolderRequest.mapFields(pick(["Name"])),
    },
    input: UpdateFolderRequest,
    output: UpdateFolderResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const updateFolderPermissionsOperation = () =>
  ({
    name: "UpdateFolderPermissions",
    method: "PUT",
    path: "/accounts/:AwsAccountId/folders/:FolderId/permissions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateFolderPermissionsRequest.mapFields(
        pick(["AwsAccountId", "FolderId"]),
      ),
      payload: UpdateFolderPermissionsRequest.mapFields(
        pick(["GrantPermissions", "RevokePermissions"]),
      ),
    },
    input: UpdateFolderPermissionsRequest,
    output: UpdateFolderPermissionsResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const updateGroupOperation = () =>
  ({
    name: "UpdateGroup",
    method: "PUT",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/groups/:GroupName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateGroupRequest.mapFields(
        pick(["GroupName", "AwsAccountId", "Namespace"]),
      ),
      payload: UpdateGroupRequest.mapFields(pick(["Description"])),
    },
    input: UpdateGroupRequest,
    output: UpdateGroupResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateIAMPolicyAssignmentOperation = () =>
  ({
    name: "UpdateIAMPolicyAssignment",
    method: "PUT",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/iam-policy-assignments/:AssignmentName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateIAMPolicyAssignmentRequest.mapFields(
        pick(["AssignmentName", "AwsAccountId", "Namespace"]),
      ),
      payload: UpdateIAMPolicyAssignmentRequest.mapFields(
        pick(["PolicyArn", "AssignmentStatus", "Identities"]),
      ),
    },
    input: UpdateIAMPolicyAssignmentRequest,
    output: UpdateIAMPolicyAssignmentResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConcurrentUpdatingException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateIdentityPropagationConfigOperation = () =>
  ({
    name: "UpdateIdentityPropagationConfig",
    method: "POST",
    path: "/accounts/:AwsAccountId/identity-propagation-config/:Service",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateIdentityPropagationConfigRequest.mapFields(
        pick(["AwsAccountId", "Service"]),
      ),
      payload: UpdateIdentityPropagationConfigRequest.mapFields(
        pick(["AuthorizedTargets"]),
      ),
    },
    input: UpdateIdentityPropagationConfigRequest,
    output: UpdateIdentityPropagationConfigResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateInboundConnectorOperation = () =>
  ({
    name: "UpdateInboundConnector",
    method: "PATCH",
    path: "/accounts/:AwsAccountId/inbound-connectors/:InboundConnectorId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateInboundConnectorRequest.mapFields(
        pick(["AwsAccountId", "InboundConnectorId"]),
      ),
      payload: UpdateInboundConnectorRequest.mapFields(
        pick([
          "Description",
          "InboundConnectorStatus",
          "InboundConnectorConfiguration",
          "Name",
        ]),
      ),
    },
    input: UpdateInboundConnectorRequest,
    output: UpdateInboundConnectorResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateInboundConnectorApplicationAssociationsOperation = () =>
  ({
    name: "UpdateInboundConnectorApplicationAssociations",
    method: "PUT",
    path: "/accounts/:AwsAccountId/inbound-connectors/:InboundConnectorId/associations",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateInboundConnectorApplicationAssociationsRequest.mapFields(
        pick(["AwsAccountId", "InboundConnectorId"]),
      ),
      payload: UpdateInboundConnectorApplicationAssociationsRequest.mapFields(
        pick([
          "DisassociateAccessControlApplications",
          "AssociateAccessControlApplications",
        ]),
      ),
    },
    input: UpdateInboundConnectorApplicationAssociationsRequest,
    output: UpdateInboundConnectorApplicationAssociationsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateIpRestrictionOperation = () =>
  ({
    name: "UpdateIpRestriction",
    method: "POST",
    path: "/accounts/:AwsAccountId/ip-restriction",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateIpRestrictionRequest.mapFields(pick(["AwsAccountId"])),
      payload: UpdateIpRestrictionRequest.mapFields(
        pick([
          "IpRestrictionRuleMap",
          "VpcEndpointIdRestrictionRuleMap",
          "VpcIdRestrictionRuleMap",
          "Enabled",
        ]),
      ),
    },
    input: UpdateIpRestrictionRequest,
    output: UpdateIpRestrictionResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateKeyRegistrationOperation = () =>
  ({
    name: "UpdateKeyRegistration",
    method: "POST",
    path: "/accounts/:AwsAccountId/key-registration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateKeyRegistrationRequest.mapFields(pick(["AwsAccountId"])),
      payload: UpdateKeyRegistrationRequest.mapFields(
        pick(["KeyRegistration"]),
      ),
    },
    input: UpdateKeyRegistrationRequest,
    output: UpdateKeyRegistrationResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateKnowledgeBaseOperation = () =>
  ({
    name: "UpdateKnowledgeBase",
    method: "POST",
    path: "/v1/accounts/:AwsAccountId/knowledge-bases/:KnowledgeBaseId",
    rest: {
      status: 202,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateKnowledgeBaseRequest.mapFields(
        pick(["AwsAccountId", "KnowledgeBaseId"]),
      ),
      payload: UpdateKnowledgeBaseRequest.mapFields(
        pick([
          "AccessControlConfiguration",
          "Description",
          "KnowledgeBaseConfiguration",
          "IsEmailNotificationOptedForIngestionFailures",
          "MediaExtractionConfiguration",
          "Name",
        ]),
      ),
    },
    input: UpdateKnowledgeBaseRequest,
    output: UpdateKnowledgeBaseResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorInvalidRequestException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateKnowledgeBasePermissionsOperation = () =>
  ({
    name: "UpdateKnowledgeBasePermissions",
    method: "POST",
    path: "/v1/accounts/:AwsAccountId/knowledge-bases/:KnowledgeBaseId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateKnowledgeBasePermissionsRequest.mapFields(
        pick(["AwsAccountId", "KnowledgeBaseId"]),
      ),
      payload: UpdateKnowledgeBasePermissionsRequest.mapFields(
        pick(["GrantPermissions", "RevokePermissions"]),
      ),
    },
    input: UpdateKnowledgeBasePermissionsRequest,
    output: UpdateKnowledgeBasePermissionsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorInvalidRequestException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateKnowledgeBaseRefreshScheduleOperation = () =>
  ({
    name: "UpdateKnowledgeBaseRefreshSchedule",
    method: "PUT",
    path: "/v1/accounts/:AwsAccountId/knowledge-bases/:KnowledgeBaseId/kb-refresh-schedules/:ScheduleId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateKnowledgeBaseRefreshScheduleRequest.mapFields(
        pick(["AwsAccountId", "KnowledgeBaseId", "ScheduleId"]),
      ),
      payload: UpdateKnowledgeBaseRefreshScheduleRequest.mapFields(
        pick(["State", "StartTime", "ScheduleFrequency"]),
      ),
    },
    input: UpdateKnowledgeBaseRefreshScheduleRequest,
    output: UpdateKnowledgeBaseRefreshScheduleResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateLimitsProfileOperation = () =>
  ({
    name: "UpdateLimitsProfile",
    method: "PUT",
    path: "/governance/limits/accounts/:accountId/profiles/:profileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateLimitsProfileRequest.mapFields(
        pick(["accountId", "profileId"]),
      ),
      payload: UpdateLimitsProfileRequest.mapFields(
        pick(["profileName", "description", "resourceLimits"]),
      ),
    },
    input: UpdateLimitsProfileRequest,
    output: UpdateLimitsProfileResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateOAuthClientApplicationOperation = () =>
  ({
    name: "UpdateOAuthClientApplication",
    method: "PUT",
    path: "/accounts/:AwsAccountId/oauth-client-applications/:OAuthClientApplicationId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateOAuthClientApplicationRequest.mapFields(
        pick(["OAuthClientApplicationId", "AwsAccountId"]),
      ),
      payload: UpdateOAuthClientApplicationRequest.mapFields(
        pick([
          "ClientSecret",
          "DataSourceType",
          "ClientId",
          "IdentityProviderVpcConnectionProperties",
          "OAuthAuthorizationEndpointUrl",
          "OAuthTokenEndpointUrl",
          "Name",
          "OAuthScopes",
        ]),
      ),
    },
    input: UpdateOAuthClientApplicationRequest,
    output: UpdateOAuthClientApplicationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updatePublicSharingSettingsOperation = () =>
  ({
    name: "UpdatePublicSharingSettings",
    method: "PUT",
    path: "/accounts/:AwsAccountId/public-sharing-settings",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdatePublicSharingSettingsRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      payload: UpdatePublicSharingSettingsRequest.mapFields(
        pick(["PublicSharingEnabled"]),
      ),
    },
    input: UpdatePublicSharingSettingsRequest,
    output: UpdatePublicSharingSettingsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedPricingPlanException,
    ],
  }) as const;

const updateQPersonalizationConfigurationOperation = () =>
  ({
    name: "UpdateQPersonalizationConfiguration",
    method: "PUT",
    path: "/accounts/:AwsAccountId/q-personalization-configuration",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateQPersonalizationConfigurationRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      payload: UpdateQPersonalizationConfigurationRequest.mapFields(
        pick(["PersonalizationMode"]),
      ),
    },
    input: UpdateQPersonalizationConfigurationRequest,
    output: UpdateQPersonalizationConfigurationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateQuickSightQSearchConfigurationOperation = () =>
  ({
    name: "UpdateQuickSightQSearchConfiguration",
    method: "PUT",
    path: "/accounts/:AwsAccountId/quicksight-q-search-configuration",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateQuickSightQSearchConfigurationRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      payload: UpdateQuickSightQSearchConfigurationRequest.mapFields(
        pick(["QSearchStatus"]),
      ),
    },
    input: UpdateQuickSightQSearchConfigurationRequest,
    output: UpdateQuickSightQSearchConfigurationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateRefreshScheduleOperation = () =>
  ({
    name: "UpdateRefreshSchedule",
    method: "PUT",
    path: "/accounts/:AwsAccountId/data-sets/:DataSetId/refresh-schedules",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateRefreshScheduleRequest.mapFields(
        pick(["AwsAccountId", "DataSetId"]),
      ),
      payload: UpdateRefreshScheduleRequest.mapFields(pick(["Schedule"])),
    },
    input: UpdateRefreshScheduleRequest,
    output: UpdateRefreshScheduleResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateResourcePermissionsOperation = () =>
  ({
    name: "UpdateResourcePermissions",
    method: "PUT",
    path: "/accounts/:AwsAccountId/account-resource-permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateResourcePermissionsRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      payload: UpdateResourcePermissionsRequest.mapFields(
        pick(["RoleType", "CustomerManagedRoleArn"]),
      ),
    },
    input: UpdateResourcePermissionsRequest,
    output: UpdateResourcePermissionsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateRoleCustomPermissionOperation = () =>
  ({
    name: "UpdateRoleCustomPermission",
    method: "PUT",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/roles/:Role/custom-permission",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateRoleCustomPermissionRequest.mapFields(
        pick(["Role", "AwsAccountId", "Namespace"]),
      ),
      payload: UpdateRoleCustomPermissionRequest.mapFields(
        pick(["CustomPermissionsName"]),
      ),
    },
    input: UpdateRoleCustomPermissionRequest,
    output: UpdateRoleCustomPermissionResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateSPICECapacityConfigurationOperation = () =>
  ({
    name: "UpdateSPICECapacityConfiguration",
    method: "POST",
    path: "/accounts/:AwsAccountId/spice-capacity-configuration",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateSPICECapacityConfigurationRequest.mapFields(
        pick(["AwsAccountId"]),
      ),
      payload: UpdateSPICECapacityConfigurationRequest.mapFields(
        pick(["PurchaseMode"]),
      ),
    },
    input: UpdateSPICECapacityConfigurationRequest,
    output: UpdateSPICECapacityConfigurationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateSelfUpgradeOperation = () =>
  ({
    name: "UpdateSelfUpgrade",
    method: "POST",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/update-self-upgrade-request",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateSelfUpgradeRequest.mapFields(
        pick(["AwsAccountId", "Namespace"]),
      ),
      payload: UpdateSelfUpgradeRequest.mapFields(
        pick(["UpgradeRequestId", "Action"]),
      ),
    },
    input: UpdateSelfUpgradeRequest,
    output: UpdateSelfUpgradeResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidNextTokenException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateSelfUpgradeConfigurationOperation = () =>
  ({
    name: "UpdateSelfUpgradeConfiguration",
    method: "PUT",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/self-upgrade-configuration",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateSelfUpgradeConfigurationRequest.mapFields(
        pick(["AwsAccountId", "Namespace"]),
      ),
      payload: UpdateSelfUpgradeConfigurationRequest.mapFields(
        pick(["SelfUpgradeStatus"]),
      ),
    },
    input: UpdateSelfUpgradeConfigurationRequest,
    output: UpdateSelfUpgradeConfigurationResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateSpaceOperation = () =>
  ({
    name: "UpdateSpace",
    method: "PUT",
    path: "/v1/accounts/:AwsAccountId/spaces/:SpaceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateSpaceRequest.mapFields(pick(["AwsAccountId", "SpaceId"])),
      payload: UpdateSpaceRequest.mapFields(pick(["Description", "Name"])),
    },
    input: UpdateSpaceRequest,
    output: UpdateSpaceResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateSpacePermissionsOperation = () =>
  ({
    name: "UpdateSpacePermissions",
    method: "PUT",
    path: "/v1/accounts/:AwsAccountId/spaces/:SpaceId/permissions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateSpacePermissionsRequest.mapFields(
        pick(["AwsAccountId", "SpaceId"]),
      ),
      payload: UpdateSpacePermissionsRequest.mapFields(
        pick(["GrantPermissions", "RevokePermissions"]),
      ),
    },
    input: UpdateSpacePermissionsRequest,
    output: UpdateSpacePermissionsResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const updateSpaceResourcesOperation = () =>
  ({
    name: "UpdateSpaceResources",
    method: "PUT",
    path: "/v1/accounts/:AwsAccountId/spaces/:SpaceId/resources",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateSpaceResourcesRequest.mapFields(
        pick(["AwsAccountId", "SpaceId"]),
      ),
      payload: UpdateSpaceResourcesRequest.mapFields(
        pick(["RemoveResources", "AddResources"]),
      ),
    },
    input: UpdateSpaceResourcesRequest,
    output: UpdateSpaceResourcesResponseContent,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateTemplateOperation = () =>
  ({
    name: "UpdateTemplate",
    method: "PUT",
    path: "/accounts/:AwsAccountId/templates/:TemplateId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateTemplateRequest.mapFields(
        pick(["AwsAccountId", "TemplateId"]),
      ),
      payload: UpdateTemplateRequest.mapFields(
        pick([
          "VersionDescription",
          "SourceEntity",
          "Definition",
          "ValidationStrategy",
          "Name",
        ]),
      ),
    },
    input: UpdateTemplateRequest,
    output: UpdateTemplateResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const updateTemplateAliasOperation = () =>
  ({
    name: "UpdateTemplateAlias",
    method: "PUT",
    path: "/accounts/:AwsAccountId/templates/:TemplateId/aliases/:AliasName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateTemplateAliasRequest.mapFields(
        pick(["AliasName", "AwsAccountId", "TemplateId"]),
      ),
      payload: UpdateTemplateAliasRequest.mapFields(
        pick(["TemplateVersionNumber"]),
      ),
    },
    input: UpdateTemplateAliasRequest,
    output: UpdateTemplateAliasResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const updateTemplatePermissionsOperation = () =>
  ({
    name: "UpdateTemplatePermissions",
    method: "PUT",
    path: "/accounts/:AwsAccountId/templates/:TemplateId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateTemplatePermissionsRequest.mapFields(
        pick(["AwsAccountId", "TemplateId"]),
      ),
      payload: UpdateTemplatePermissionsRequest.mapFields(
        pick(["GrantPermissions", "RevokePermissions"]),
      ),
    },
    input: UpdateTemplatePermissionsRequest,
    output: UpdateTemplatePermissionsResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const updateThemeOperation = () =>
  ({
    name: "UpdateTheme",
    method: "PUT",
    path: "/accounts/:AwsAccountId/themes/:ThemeId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateThemeRequest.mapFields(pick(["ThemeId", "AwsAccountId"])),
      payload: UpdateThemeRequest.mapFields(
        pick(["VersionDescription", "Configuration", "BaseThemeId", "Name"]),
      ),
    },
    input: UpdateThemeRequest,
    output: UpdateThemeResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const updateThemeAliasOperation = () =>
  ({
    name: "UpdateThemeAlias",
    method: "PUT",
    path: "/accounts/:AwsAccountId/themes/:ThemeId/aliases/:AliasName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateThemeAliasRequest.mapFields(
        pick(["ThemeId", "AliasName", "AwsAccountId"]),
      ),
      payload: UpdateThemeAliasRequest.mapFields(pick(["ThemeVersionNumber"])),
    },
    input: UpdateThemeAliasRequest,
    output: UpdateThemeAliasResponse,
    errors: [
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const updateThemePermissionsOperation = () =>
  ({
    name: "UpdateThemePermissions",
    method: "PUT",
    path: "/accounts/:AwsAccountId/themes/:ThemeId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateThemePermissionsRequest.mapFields(
        pick(["ThemeId", "AwsAccountId"]),
      ),
      payload: UpdateThemePermissionsRequest.mapFields(
        pick(["GrantPermissions", "RevokePermissions"]),
      ),
    },
    input: UpdateThemePermissionsRequest,
    output: UpdateThemePermissionsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const updateTopicOperation = () =>
  ({
    name: "UpdateTopic",
    method: "PUT",
    path: "/accounts/:AwsAccountId/topics/:TopicId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateTopicRequest.mapFields(pick(["AwsAccountId", "TopicId"])),
      payload: UpdateTopicRequest.mapFields(
        pick(["CustomInstructions", "Topic"]),
      ),
    },
    input: UpdateTopicRequest,
    output: UpdateTopicResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateTopicPermissionsOperation = () =>
  ({
    name: "UpdateTopicPermissions",
    method: "PUT",
    path: "/accounts/:AwsAccountId/topics/:TopicId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateTopicPermissionsRequest.mapFields(
        pick(["AwsAccountId", "TopicId"]),
      ),
      payload: UpdateTopicPermissionsRequest.mapFields(
        pick(["GrantPermissions", "RevokePermissions"]),
      ),
    },
    input: UpdateTopicPermissionsRequest,
    output: UpdateTopicPermissionsResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const updateTopicPermissionsV2Operation = () =>
  ({
    name: "UpdateTopicPermissionsV2",
    method: "PUT",
    path: "/accounts/:AwsAccountId/topicsV2/:TopicId/permissions",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateTopicPermissionsV2Request.mapFields(
        pick(["AwsAccountId", "TopicId"]),
      ),
      payload: UpdateTopicPermissionsV2Request.mapFields(
        pick(["GrantPermissions", "RevokePermissions"]),
      ),
    },
    input: UpdateTopicPermissionsV2Request,
    output: UpdateTopicPermissionsV2Response,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

const updateTopicRefreshScheduleOperation = () =>
  ({
    name: "UpdateTopicRefreshSchedule",
    method: "PUT",
    path: "/accounts/:AwsAccountId/topics/:TopicId/schedules/:DatasetId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateTopicRefreshScheduleRequest.mapFields(
        pick(["AwsAccountId", "TopicId", "DatasetId"]),
      ),
      payload: UpdateTopicRefreshScheduleRequest.mapFields(
        pick(["RefreshSchedule"]),
      ),
    },
    input: UpdateTopicRefreshScheduleRequest,
    output: UpdateTopicRefreshScheduleResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateTopicV2Operation = () =>
  ({
    name: "UpdateTopicV2",
    method: "PUT",
    path: "/accounts/:AwsAccountId/topicsV2/:TopicId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateTopicV2Request.mapFields(pick(["AwsAccountId", "TopicId"])),
      payload: UpdateTopicV2Request.mapFields(
        pick(["CustomInstructions", "Topic", "PublishOption"]),
      ),
    },
    input: UpdateTopicV2Request,
    output: UpdateTopicV2Response,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceExistsException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateUserOperation = () =>
  ({
    name: "UpdateUser",
    method: "PUT",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateUserRequest.mapFields(
        pick(["UserName", "AwsAccountId", "Namespace"]),
      ),
      payload: UpdateUserRequest.mapFields(
        pick([
          "Role",
          "Email",
          "UnapplyCustomPermissions",
          "CustomFederationProviderUrl",
          "CustomPermissionsName",
          "ExternalLoginFederationProviderType",
          "ExternalLoginId",
        ]),
      ),
    },
    input: UpdateUserRequest,
    output: UpdateUserResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateUserCustomPermissionOperation = () =>
  ({
    name: "UpdateUserCustomPermission",
    method: "PUT",
    path: "/accounts/:AwsAccountId/namespaces/:Namespace/users/:UserName/custom-permission",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateUserCustomPermissionRequest.mapFields(
        pick(["UserName", "AwsAccountId", "Namespace"]),
      ),
      payload: UpdateUserCustomPermissionRequest.mapFields(
        pick(["CustomPermissionsName"]),
      ),
    },
    input: UpdateUserCustomPermissionRequest,
    output: UpdateUserCustomPermissionResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorPreconditionNotMetException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorResourceUnavailableException,
      quickSightErrorThrottlingException,
    ],
  }) as const;

const updateVPCConnectionOperation = () =>
  ({
    name: "UpdateVPCConnection",
    method: "PUT",
    path: "/accounts/:AwsAccountId/vpc-connections/:VPCConnectionId",
    rest: {
      status: 200,
      responseCode: "Status",
    },
    requestFields: {
      params: UpdateVPCConnectionRequest.mapFields(
        pick(["AwsAccountId", "VPCConnectionId"]),
      ),
      payload: UpdateVPCConnectionRequest.mapFields(
        pick([
          "DnsResolvers",
          "SubnetIds",
          "SecurityGroupIds",
          "RoleArn",
          "Name",
        ]),
      ),
    },
    input: UpdateVPCConnectionRequest,
    output: UpdateVPCConnectionResponse,
    errors: [
      quickSightErrorAccessDeniedException,
      quickSightErrorConflictException,
      quickSightErrorInternalFailureException,
      quickSightErrorInvalidParameterValueException,
      quickSightErrorLimitExceededException,
      quickSightErrorResourceNotFoundException,
      quickSightErrorThrottlingException,
      quickSightErrorUnsupportedUserEditionException,
    ],
  }) as const;

/** Creates new reviewed answers for a Q Topic. */
export const makeBatchCreateTopicReviewedAnswer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      batchCreateTopicReviewedAnswerOperation(),
    ),
  );

/** Deletes one or more knowledge bases. */
export const makeBatchDeleteKnowledgeBase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(batchDeleteKnowledgeBaseOperation()),
  );

/** Removes a governance policy from multiple Amazon Quick Sight principals in a single request. A principal that doesn't have the policy is reported as a success. */
export const makeBatchDeletePolicyAssignmentByPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      batchDeletePolicyAssignmentByPolicyOperation(),
    ),
  );

/** Deletes reviewed answers for Q Topic. */
export const makeBatchDeleteTopicReviewedAnswer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      batchDeleteTopicReviewedAnswerOperation(),
    ),
  );

/** Describes the effective resource limits for one or more Amazon Quick Sight users, including the limits that apply to each user based on their profile assignments. */
export const makeBatchDescribeUserLimits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(batchDescribeUserLimitsOperation()),
  );

/** Assigns a governance policy to multiple Amazon Quick Sight principals in a single request. If a principal already has a policy of the same type, this operation replaces it. */
export const makeBatchPutPolicyAssignmentByPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      batchPutPolicyAssignmentByPolicyOperation(),
    ),
  );

/** Cancels an ongoing ingestion of data into SPICE. */
export const makeCancelIngestion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(cancelIngestionOperation()),
  );

/** Creates an access control application in an Amazon Quick Sight account. You use an access control application to define how an external client signs in to Quick Sight with OAuth 2.0. */
export const makeCreateAccessControlApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      createAccessControlApplicationOperation(),
    ),
  );

/** Creates a client secret for an access control application. An access control application can have up to two client secrets, so that you can rotate a secret without downtime. */
export const makeCreateAccessControlApplicationSecret = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      createAccessControlApplicationSecretOperation(),
    ),
  );

/** Creates Amazon Quick Sight customizations. Currently, you can add a custom default theme by using the CreateAccountCustomization or UpdateAccountCustomization API operation. To further customize Amazon Quick Sight by removing Amazon Quick Sight sample assets and videos for all new users, see Customizing Quick Sight in the Amazon Quick Sight User Guide. */
export const makeCreateAccountCustomization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createAccountCustomizationOperation()),
  );

/** Creates an Amazon Quick Sight account, or subscribes to Amazon Quick Sight Q. */
export const makeCreateAccountSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createAccountSubscriptionOperation()),
  );

/** Creates an action connector that enables Amazon Quick Sight to connect to external services and perform actions. Action connectors support various authentication methods and can be configured with specific actions from supported connector types like Amazon S3, Salesforce, JIRA. */
export const makeCreateActionConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createActionConnectorOperation()),
  );

/** Creates an agent in Amazon QuickSight. */
export const makeCreateAgent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createAgentOperation()),
  );

/** Creates an analysis in Amazon Quick Sight. Analyses can be created either from a template or from an AnalysisDefinition. */
export const makeCreateAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createAnalysisOperation()),
  );

/** Creates an approval policy in Quick Sight. */
export const makeCreateApprovalPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createApprovalPolicyOperation()),
  );

/** Creates an Quick Sight brand. */
export const makeCreateBrand = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createBrandOperation()),
  );

/** Creates a custom permissions profile. */
export const makeCreateCustomPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createCustomPermissionsOperation()),
  );

/** Creates a dashboard from either a template or directly with a DashboardDefinition. To first create a template, see the CreateTemplate API operation. */
export const makeCreateDashboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createDashboardOperation()),
  );

/** Creates a dataset. */
export const makeCreateDataSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createDataSetOperation()),
  );

/** Creates a data source. */
export const makeCreateDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createDataSourceOperation()),
  );

/** Creates a data loss prevention (DLP) setting configuration for an Amazon Web Services account. A DLP setting defines the DLP provider, the enforcement behavior, and the Quick capabilities that the setting applies to. */
export const makeCreateDlpSetting = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createDlpSettingOperation()),
  );

/** Creates a new flow in the specified Amazon Web Services account. Creates both a DRAFT and PUBLISHED (auto-published) version. */
export const makeCreateFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createFlowOperation()),
  );

/** Creates an empty shared folder. */
export const makeCreateFolder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createFolderOperation()),
  );

/** Adds an asset, such as a dashboard, analysis, or dataset into a folder. */
export const makeCreateFolderMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createFolderMembershipOperation()),
  );

/** Use the CreateGroup operation to create a group in Quick Sight. You can create up to 10,000 groups in a namespace. If you want to create more than 10,000 groups in a namespace, contact Amazon Web Services Support. */
export const makeCreateGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createGroupOperation()),
  );

/** Adds an Amazon Quick Sight user to an Amazon Quick Sight group. */
export const makeCreateGroupMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createGroupMembershipOperation()),
  );

/** Creates an assignment with one specified IAM policy, identified by its Amazon Resource Name (ARN). This policy assignment is attached to the specified groups or users of Amazon Quick Sight. Assignment names are unique per Amazon Web Services account. To avoid overwriting rules in other namespaces, use assignment names that are unique. */
export const makeCreateIAMPolicyAssignment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createIAMPolicyAssignmentOperation()),
  );

/** Creates an inbound connector in a Quick Sight account. An inbound connector is the endpoint that an external client, such as the Quick Sight desktop application, uses to reach Quick Sight in your account. */
export const makeCreateInboundConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createInboundConnectorOperation()),
  );

/** Creates and starts a new SPICE ingestion for a dataset. You can manually refresh datasets in an Enterprise edition account 32 times in a 24-hour period. You can manually refresh datasets in a Standard edition account 8 times in a 24-hour period. Each 24-hour period is measured starting 24 hours before the current date and time. */
export const makeCreateIngestion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createIngestionOperation()),
  );

/** Creates a knowledge base from a specified data source. Supported data source connector types include: */
export const makeCreateKnowledgeBase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createKnowledgeBaseOperation()),
  );

/** Creates a schedule that periodically refreshes an Amazon Quick Sight knowledge base at the frequency that you specify. */
export const makeCreateKnowledgeBaseRefreshSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      createKnowledgeBaseRefreshScheduleOperation(),
    ),
  );

/** Creates a limits profile that defines resource usage limits for Amazon Quick Sight users. */
export const makeCreateLimitsProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createLimitsProfileOperation()),
  );

/** (Enterprise edition only) Creates a new namespace for you to use with Amazon Quick Sight. */
export const makeCreateNamespace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createNamespaceOperation()),
  );

/** Creates an OAuthClientApplication. */
export const makeCreateOAuthClientApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      createOAuthClientApplicationOperation(),
    ),
  );

/** Creates a refresh schedule for a dataset. You can create up to 5 different schedules for a single dataset. */
export const makeCreateRefreshSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createRefreshScheduleOperation()),
  );

/** Use CreateRoleMembership to add an existing Quick Sight group to an existing role. */
export const makeCreateRoleMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createRoleMembershipOperation()),
  );

/** Creates a new Amazon QuickSight space. A space is a collection of resources that can be used to organize and manage QuickSight assets. */
export const makeCreateSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createSpaceOperation()),
  );

/** Creates a template either from a TemplateDefinition or from an existing Quick Sight analysis or template. You can use the resulting template to create additional dashboards, templates, or analyses. */
export const makeCreateTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createTemplateOperation()),
  );

/** Creates a template alias for a template. */
export const makeCreateTemplateAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createTemplateAliasOperation()),
  );

/** Creates a theme. */
export const makeCreateTheme = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createThemeOperation()),
  );

/** Creates a theme alias for a theme. */
export const makeCreateThemeAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createThemeAliasOperation()),
  );

/** Creates a new Q topic. */
export const makeCreateTopic = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createTopicOperation()),
  );

/** Creates a topic refresh schedule. */
export const makeCreateTopicRefreshSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createTopicRefreshScheduleOperation()),
  );

/** Creates a new Q topic. */
export const makeCreateTopicV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createTopicV2Operation()),
  );

/** Creates a new VPC connection. */
export const makeCreateVPCConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(createVPCConnectionOperation()),
  );

/** Deletes an access control application. You can't delete an access control application that is associated with an inbound connector whose status is ENABLED. */
export const makeDeleteAccessControlApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      deleteAccessControlApplicationOperation(),
    ),
  );

/** Deletes a client secret from an access control application. */
export const makeDeleteAccessControlApplicationSecret = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      deleteAccessControlApplicationSecretOperation(),
    ),
  );

/** Unapplies a custom permissions profile from an account. */
export const makeDeleteAccountCustomPermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      deleteAccountCustomPermissionOperation(),
    ),
  );

/** This API permanently deletes all Quick Sight customizations for the specified Amazon Web Services account and namespace. When you delete account customizations: */
export const makeDeleteAccountCustomization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteAccountCustomizationOperation()),
  );

/** Deleting your Quick Sight account subscription has permanent, irreversible consequences across all Amazon Web Services regions: */
export const makeDeleteAccountSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteAccountSubscriptionOperation()),
  );

/** Hard deletes an action connector, making it unrecoverable. This operation removes the connector and all its associated configurations. Any resources currently using this action connector will no longer be able to perform actions through it. */
export const makeDeleteActionConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteActionConnectorOperation()),
  );

/** Deletes an agent. */
export const makeDeleteAgent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteAgentOperation()),
  );

/** Deletes an analysis from Amazon Quick Sight. You can optionally include a recovery window during which you can restore the analysis. If you don't specify a recovery window value, the operation defaults to 30 days. Amazon Quick Sight attaches a DeletionTime stamp to the response that specifies the end of the recovery window. At the end of the recovery window, Amazon Quick Sight deletes the analysis permanently. */
export const makeDeleteAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteAnalysisOperation()),
  );

/** Deletes an app. */
export const makeDeleteApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteAppOperation()),
  );

/** Deletes an approval policy in Quick Sight. Success means AWS accepted the request. */
export const makeDeleteApprovalPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteApprovalPolicyOperation()),
  );

/** This API permanently deletes the specified Quick Sight brand. When you delete a brand: */
export const makeDeleteBrand = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteBrandOperation()),
  );

/** Deletes a brand assignment. */
export const makeDeleteBrandAssignment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteBrandAssignmentOperation()),
  );

/** Deletes a custom permissions profile. */
export const makeDeleteCustomPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteCustomPermissionsOperation()),
  );

/** Deletes a dashboard. */
export const makeDeleteDashboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteDashboardOperation()),
  );

/** Deletes a dataset. */
export const makeDeleteDataSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteDataSetOperation()),
  );

/** Deletes the dataset refresh properties of the dataset. */
export const makeDeleteDataSetRefreshProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      deleteDataSetRefreshPropertiesOperation(),
    ),
  );

/** Deletes the data source permanently. This operation breaks all the datasets that reference the deleted data source. */
export const makeDeleteDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteDataSourceOperation()),
  );

/** Deletes a linked Amazon Q Business application from an Quick Sight account */
export const makeDeleteDefaultQBusinessApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      deleteDefaultQBusinessApplicationOperation(),
    ),
  );

/** Deletes a DLP setting configuration from an Amazon Web Services account. */
export const makeDeleteDlpSetting = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteDlpSettingOperation()),
  );

/** Permanently deletes a flow from the specified Amazon Web Services account. This operation cannot be undone. */
export const makeDeleteFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteFlowOperation()),
  );

/** Deletes an empty folder. */
export const makeDeleteFolder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteFolderOperation()),
  );

/** Removes an asset, such as a dashboard, analysis, or dataset, from a folder. */
export const makeDeleteFolderMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteFolderMembershipOperation()),
  );

/** Removes a user group from Amazon Quick Sight. */
export const makeDeleteGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteGroupOperation()),
  );

/** Removes a user from a group so that the user is no longer a member of the group. */
export const makeDeleteGroupMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteGroupMembershipOperation()),
  );

/** Deletes an existing IAM policy assignment. */
export const makeDeleteIAMPolicyAssignment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteIAMPolicyAssignmentOperation()),
  );

/** Deletes all access scopes and authorized targets that are associated with a service from the Quick Sight IAM Identity Center application. */
export const makeDeleteIdentityPropagationConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      deleteIdentityPropagationConfigOperation(),
    ),
  );

/** Deletes an inbound connector. You must disable the connector before you can delete it. When you delete a connector, Quick Sight doesn't delete the access control applications that are associated with it. */
export const makeDeleteInboundConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteInboundConnectorOperation()),
  );

/** Deletes a knowledge base. */
export const makeDeleteKnowledgeBase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteKnowledgeBaseOperation()),
  );

/** Deletes the refresh schedule for an Amazon Quick Sight knowledge base. Delete the schedule when you no longer want the knowledge base to refresh automatically. */
export const makeDeleteKnowledgeBaseRefreshSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      deleteKnowledgeBaseRefreshScheduleOperation(),
    ),
  );

/** Deletes a limits profile. */
export const makeDeleteLimitsProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteLimitsProfileOperation()),
  );

/** Deletes a namespace and the users and groups that are associated with the namespace. This is an asynchronous process. Assets including dashboards, analyses, datasets and data sources are not deleted. To delete these assets, you use the API operations for the relevant asset. */
export const makeDeleteNamespace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteNamespaceOperation()),
  );

/** Deletes an OAuthClientApplication. */
export const makeDeleteOAuthClientApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      deleteOAuthClientApplicationOperation(),
    ),
  );

/** Removes a governance policy from an Amazon Quick Sight principal. If the principal doesn't have the specified policy, the request succeeds and makes no change. If the principal has a different policy of the same type, the request fails with a ConflictException. Success means AWS accepted the request. */
export const makeDeletePolicyAssignment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deletePolicyAssignmentOperation()),
  );

/** Deletes a refresh schedule from a dataset. */
export const makeDeleteRefreshSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteRefreshScheduleOperation()),
  );

/** Removes custom permissions from the role. */
export const makeDeleteRoleCustomPermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteRoleCustomPermissionOperation()),
  );

/** Removes a group from a role. */
export const makeDeleteRoleMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteRoleMembershipOperation()),
  );

/** Deletes an Amazon QuickSight space. */
export const makeDeleteSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteSpaceOperation()),
  );

/** Deletes a template. */
export const makeDeleteTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteTemplateOperation()),
  );

/** Deletes the item that the specified template alias points to. If you provide a specific alias, you delete the version of the template that the alias points to. */
export const makeDeleteTemplateAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteTemplateAliasOperation()),
  );

/** Deletes a theme. */
export const makeDeleteTheme = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteThemeOperation()),
  );

/** Deletes the version of the theme that the specified theme alias points to. If you provide a specific alias, you delete the version of the theme that the alias points to. */
export const makeDeleteThemeAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteThemeAliasOperation()),
  );

/** Deletes a topic. */
export const makeDeleteTopic = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteTopicOperation()),
  );

/** Deletes a topic refresh schedule. */
export const makeDeleteTopicRefreshSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteTopicRefreshScheduleOperation()),
  );

/** Deletes a Q topic. */
export const makeDeleteTopicV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteTopicV2Operation()),
  );

/** Deletes the Amazon Quick Sight user that is associated with the identity of the IAM user or role that's making the call. The IAM user isn't deleted as a result of this call. */
export const makeDeleteUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteUserOperation()),
  );

/** Deletes a user identified by its principal ID. */
export const makeDeleteUserByPrincipalId = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteUserByPrincipalIdOperation()),
  );

/** Deletes a custom permissions profile from a user. */
export const makeDeleteUserCustomPermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteUserCustomPermissionOperation()),
  );

/** Deletes a VPC connection. */
export const makeDeleteVPCConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(deleteVPCConnectionOperation()),
  );

/** Describes an access control application. The response includes client secret metadata, but never client secret values. */
export const makeDescribeAccessControlApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeAccessControlApplicationOperation(),
    ),
  );

/** Describes the custom permissions profile that is applied to an account. */
export const makeDescribeAccountCustomPermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeAccountCustomPermissionOperation(),
    ),
  );

/** Describes the customizations associated with the provided Amazon Web Services account and Amazon Quick Sight namespace. The Quick Sight console evaluates which customizations to apply by running this API operation with the Resolved flag included. */
export const makeDescribeAccountCustomization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeAccountCustomizationOperation(),
    ),
  );

/** Describes the settings that were used when your Quick Sight subscription was first created in this Amazon Web Services account. */
export const makeDescribeAccountSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeAccountSettingsOperation()),
  );

/** Use the DescribeAccountSubscription operation to receive a description of an Quick Sight account's subscription. A successful API call returns an AccountInfo object that includes an account's name, subscription status, authentication type, edition, and notification email address. */
export const makeDescribeAccountSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeAccountSubscriptionOperation(),
    ),
  );

/** Retrieves detailed information about an action connector, including its configuration, authentication settings, enabled actions, and current status. */
export const makeDescribeActionConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeActionConnectorOperation()),
  );

/** Retrieves the permissions configuration for an action connector, showing which users, groups, and namespaces have access and what operations they can perform. */
export const makeDescribeActionConnectorPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeActionConnectorPermissionsOperation(),
    ),
  );

/** Describes an agent. */
export const makeDescribeAgent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeAgentOperation()),
  );

/** Describes the resource permissions for an agent. */
export const makeDescribeAgentPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeAgentPermissionsOperation()),
  );

/** Provides a summary of the metadata for an analysis. */
export const makeDescribeAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeAnalysisOperation()),
  );

/** Provides a detailed description of the definition of an analysis. */
export const makeDescribeAnalysisDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeAnalysisDefinitionOperation()),
  );

/** Provides the read and write permissions for an analysis. */
export const makeDescribeAnalysisPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeAnalysisPermissionsOperation(),
    ),
  );

/** Describes an app. */
export const makeDescribeApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeAppOperation()),
  );

/** Describes the resource permissions for an app. */
export const makeDescribeAppPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeAppPermissionsOperation()),
  );

/** Describes an approval policy in Quick Sight. */
export const makeDescribeApprovalPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeApprovalPolicyOperation()),
  );

/** Describes an existing export job. */
export const makeDescribeAssetBundleExportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeAssetBundleExportJobOperation(),
    ),
  );

/** Describes an existing import job. */
export const makeDescribeAssetBundleImportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeAssetBundleImportJobOperation(),
    ),
  );

/** Retrieves the status and details of a specified automation job, including its status and outputs. */
export const makeDescribeAutomationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeAutomationJobOperation()),
  );

/** Describes a brand. */
export const makeDescribeBrand = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeBrandOperation()),
  );

/** Describes a brand assignment. */
export const makeDescribeBrandAssignment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeBrandAssignmentOperation()),
  );

/** Describes the published version of the brand. */
export const makeDescribeBrandPublishedVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeBrandPublishedVersionOperation(),
    ),
  );

/** Describes a custom permissions profile. */
export const makeDescribeCustomPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeCustomPermissionsOperation()),
  );

/** Provides a summary for a dashboard. */
export const makeDescribeDashboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeDashboardOperation()),
  );

/** Provides a detailed description of the definition of a dashboard. */
export const makeDescribeDashboardDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeDashboardDefinitionOperation(),
    ),
  );

/** Describes read and write permissions for a dashboard. */
export const makeDescribeDashboardPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeDashboardPermissionsOperation(),
    ),
  );

/** Describes an existing snapshot job. */
export const makeDescribeDashboardSnapshotJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeDashboardSnapshotJobOperation(),
    ),
  );

/** Describes the result of an existing snapshot job that has finished running. */
export const makeDescribeDashboardSnapshotJobResult = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeDashboardSnapshotJobResultOperation(),
    ),
  );

/** Describes an existing dashboard QA configuration. */
export const makeDescribeDashboardsQAConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeDashboardsQAConfigurationOperation(),
    ),
  );

/** Describes a dataset. */
export const makeDescribeDataSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeDataSetOperation()),
  );

/** Describes the permissions on a dataset. */
export const makeDescribeDataSetPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeDataSetPermissionsOperation()),
  );

/** Describes the refresh properties of a dataset. */
export const makeDescribeDataSetRefreshProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeDataSetRefreshPropertiesOperation(),
    ),
  );

/** Describes a data source. */
export const makeDescribeDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeDataSourceOperation()),
  );

/** Describes the resource permissions for a data source. */
export const makeDescribeDataSourcePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeDataSourcePermissionsOperation(),
    ),
  );

/** Describes a Amazon Q Business application that is linked to an Quick Sight account. */
export const makeDescribeDefaultQBusinessApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeDefaultQBusinessApplicationOperation(),
    ),
  );

/** Describes the full configuration of a DLP setting in an Amazon Web Services account. */
export const makeDescribeDlpSetting = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeDlpSettingOperation()),
  );

/** Returns the full details of a flow for the latest version of the requested publish state. */
export const makeDescribeFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeFlowOperation()),
  );

/** Describes a folder. */
export const makeDescribeFolder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeFolderOperation()),
  );

/** Describes permissions for a folder. This call returns one page. Use describeFolderPermissionsPages to read subsequent pages. */
export const makeDescribeFolderPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeFolderPermissionsOperation()),
  );

/** Describes the folder resolved permissions. Permissions consists of both folder direct permissions and the inherited permissions from the ancestor folders. This call returns one page. Use describeFolderResolvedPermissionsPages to read subsequent pages. */
export const makeDescribeFolderResolvedPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeFolderResolvedPermissionsOperation(),
    ),
  );

/** Returns an Amazon Quick Sight group's description and Amazon Resource Name (ARN). */
export const makeDescribeGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeGroupOperation()),
  );

/** Use the DescribeGroupMembership operation to determine if a user is a member of the specified group. If the user exists and is a member of the specified group, an associated GroupMember object is returned. */
export const makeDescribeGroupMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeGroupMembershipOperation()),
  );

/** Describes an existing IAM policy assignment, as specified by the assignment name. */
export const makeDescribeIAMPolicyAssignment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeIAMPolicyAssignmentOperation(),
    ),
  );

/** Describes an inbound connector. */
export const makeDescribeInboundConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeInboundConnectorOperation()),
  );

/** Describes a SPICE ingestion. */
export const makeDescribeIngestion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeIngestionOperation()),
  );

/** Provides a summary and status of IP rules. */
export const makeDescribeIpRestriction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeIpRestrictionOperation()),
  );

/** Describes all customer managed key registrations in a Quick Sight account. */
export const makeDescribeKeyRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeKeyRegistrationOperation()),
  );

/** Describes a knowledge base. */
export const makeDescribeKnowledgeBase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeKnowledgeBaseOperation()),
  );

/** Describes the resource permissions for a knowledge base. */
export const makeDescribeKnowledgeBasePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeKnowledgeBasePermissionsOperation(),
    ),
  );

/** Describes the refresh schedule for an Amazon Quick Sight knowledge base, including the schedule's frequency, start time, and state. */
export const makeDescribeKnowledgeBaseRefreshSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeKnowledgeBaseRefreshScheduleOperation(),
    ),
  );

/** Describes the properties of an existing limits profile. */
export const makeDescribeLimitsProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeLimitsProfileOperation()),
  );

/** Describes the current namespace. */
export const makeDescribeNamespace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeNamespaceOperation()),
  );

/** Describes an OAuthClientApplication. */
export const makeDescribeOAuthClientApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeOAuthClientApplicationOperation(),
    ),
  );

/** Describes a personalization configuration. */
export const makeDescribeQPersonalizationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeQPersonalizationConfigurationOperation(),
    ),
  );

/** Describes the state of a Quick Sight Q Search configuration. */
export const makeDescribeQuickSightQSearchConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeQuickSightQSearchConfigurationOperation(),
    ),
  );

/** Provides a summary of a refresh schedule. */
export const makeDescribeRefreshSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeRefreshScheduleOperation()),
  );

/** Describes the service role configuration for your Amazon Quick Sight account. */
export const makeDescribeResourcePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeResourcePermissionsOperation(),
    ),
  );

/** Describes all custom permissions that are mapped to a role. */
export const makeDescribeRoleCustomPermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeRoleCustomPermissionOperation(),
    ),
  );

/** Describes the self-upgrade configuration for a Quick account. */
export const makeDescribeSelfUpgradeConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeSelfUpgradeConfigurationOperation(),
    ),
  );

/** Describes an Amazon QuickSight space. */
export const makeDescribeSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeSpaceOperation()),
  );

/** Describes the permissions for an Amazon QuickSight space. */
export const makeDescribeSpacePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeSpacePermissionsOperation()),
  );

/** Describes a template's metadata. */
export const makeDescribeTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeTemplateOperation()),
  );

/** Describes the template alias for a template. */
export const makeDescribeTemplateAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeTemplateAliasOperation()),
  );

/** Provides a detailed description of the definition of a template. */
export const makeDescribeTemplateDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeTemplateDefinitionOperation()),
  );

/** Describes read and write permissions on a template. */
export const makeDescribeTemplatePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeTemplatePermissionsOperation(),
    ),
  );

/** Describes a theme. */
export const makeDescribeTheme = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeThemeOperation()),
  );

/** Describes the alias for a theme. */
export const makeDescribeThemeAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeThemeAliasOperation()),
  );

/** Describes the read and write permissions for a theme. */
export const makeDescribeThemePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeThemePermissionsOperation()),
  );

/** Describes a topic. */
export const makeDescribeTopic = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeTopicOperation()),
  );

/** Describes the permissions of a topic. */
export const makeDescribeTopicPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeTopicPermissionsOperation()),
  );

/** Describes the permissions of a topic. */
export const makeDescribeTopicPermissionsV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeTopicPermissionsV2Operation()),
  );

/** Describes the status of a topic refresh. */
export const makeDescribeTopicRefresh = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeTopicRefreshOperation()),
  );

/** Deletes a topic refresh schedule. */
export const makeDescribeTopicRefreshSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      describeTopicRefreshScheduleOperation(),
    ),
  );

/** Describes a Q topic. */
export const makeDescribeTopicV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeTopicV2Operation()),
  );

/** Returns information about a user, given the user name. */
export const makeDescribeUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeUserOperation()),
  );

/** Describes a VPC connection. */
export const makeDescribeVPCConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(describeVPCConnectionOperation()),
  );

/** Generates an embed URL that you can use to embed an Quick dashboard or visual in your website, without having to register any reader users. Before you use this action, make sure that you have configured the dashboards and permissions. */
export const makeGenerateEmbedUrlForAnonymousUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      generateEmbedUrlForAnonymousUserOperation(),
    ),
  );

/** Generates an embed URL that you can use to embed an Quick experience in your website. This action can be used for any type of user registered in an Quick account. Before you use this action, make sure that you have configured the relevant Quick resource and permissions. */
export const makeGenerateEmbedUrlForRegisteredUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      generateEmbedUrlForRegisteredUserOperation(),
    ),
  );

/** Generates an embed URL that you can use to embed an Amazon Quick Sight experience in your website. This action can be used for any type of user that is registered in an Amazon Quick Sight account that uses IAM Identity Center for authentication. This API requires identity-enhanced IAM Role sessions for the authenticated user that the API call is being made for. */
export const makeGenerateEmbedUrlForRegisteredUserWithIdentity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      generateEmbedUrlForRegisteredUserWithIdentityOperation(),
    ),
  );

/** Generates a temporary session URL and authorization code(bearer token) that you can use to embed an Amazon Quick Sight read-only dashboard in your website or application. Before you use this command, make sure that you have configured the dashboards and permissions. */
export const makeGetDashboardEmbedUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(getDashboardEmbedUrlOperation()),
  );

/** Retrieves the metadata of a flow, not including its definition specifying the steps. */
export const makeGetFlowMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(getFlowMetadataOperation()),
  );

/** Get permissions for a flow. */
export const makeGetFlowPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(getFlowPermissionsOperation()),
  );

/** Retrieves the identity context for a Quick Sight user in a specified namespace, allowing you to obtain identity tokens that can be used with identity-enhanced IAM role sessions to call identity-aware APIs. */
export const makeGetIdentityContext = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(getIdentityContextOperation()),
  );

/** Describes the policy of the specified type that an Amazon Quick Sight principal has. If the principal has no policy of that type, the response contains no policy details. */
export const makeGetPolicyAssignment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(getPolicyAssignmentOperation()),
  );

/** Generates a session URL and authorization code that you can use to embed the Amazon Amazon Quick Sight console in your web server code. Use GetSessionEmbedUrl where you want to provide an authoring portal that allows users to create data sources, datasets, analyses, and dashboards. The users who access an embedded Amazon Quick Sight console need belong to the author or admin security cohort. If you want to restrict permissions to some of these features, add a custom permissions profile to the user with the UpdateUser API operation. Use RegisterUser API operation to add a new user with a custom permission profile attached. For more information, see the following sections in the Quick User Guide: */
export const makeGetSessionEmbedUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(getSessionEmbedUrlOperation()),
  );

/** Lists the access control applications in a Quick Sight account in the current Amazon Web Services Region. You can filter the results by namespace. Quick Sight paginates the results. To retrieve additional results, use the NextToken parameter. This call returns one page. Use listAccessControlApplicationsPages to read subsequent pages. */
export const makeListAccessControlApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      listAccessControlApplicationsOperation(),
    ),
  );

/** Lists all action connectors in the specified Amazon Web Services account. Returns summary information for each connector including its name, type, creation time, and status. This call returns one page. Use listActionConnectorsPages to read subsequent pages. */
export const makeListActionConnectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listActionConnectorsOperation()),
  );

/** Lists all agents in an Amazon QuickSight account. */
export const makeListAgents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listAgentsOperation()),
  );

/** Lists Amazon Quick Sight analyses that exist in the specified Amazon Web Services account. This call returns one page. Use listAnalysesPages to read subsequent pages. */
export const makeListAnalyses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listAnalysesOperation()),
  );

/** Lists all approval policies in the specified Quick Sight account. The results are paginated. If the response includes a NextToken value, pass it in a subsequent call to retrieve the next set of results. This call returns one page. Use listApprovalPoliciesPages to read subsequent pages. */
export const makeListApprovalPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listApprovalPoliciesOperation()),
  );

/** Lists the apps in an Amazon Web Services account. Results are paginated; use the NextToken parameter to retrieve additional results. This call returns one page. Use listAppsPages to read subsequent pages. */
export const makeListApps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listAppsOperation()),
  );

/** Lists all asset bundle export jobs that have been taken place in the last 14 days. Jobs created more than 14 days ago are deleted forever and are not returned. If you are using the same job ID for multiple jobs, ListAssetBundleExportJobs only returns the most recent job that uses the repeated job ID. This call returns one page. Use listAssetBundleExportJobsPages to read subsequent pages. */
export const makeListAssetBundleExportJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listAssetBundleExportJobsOperation()),
  );

/** Lists all asset bundle import jobs that have taken place in the last 14 days. Jobs created more than 14 days ago are deleted forever and are not returned. If you are using the same job ID for multiple jobs, ListAssetBundleImportJobs only returns the most recent job that uses the repeated job ID. This call returns one page. Use listAssetBundleImportJobsPages to read subsequent pages. */
export const makeListAssetBundleImportJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listAssetBundleImportJobsOperation()),
  );

/** Lists all brands in an Quick Sight account. This call returns one page. Use listBrandsPages to read subsequent pages. */
export const makeListBrands = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listBrandsOperation()),
  );

/** Returns a list of all the custom permissions profiles. This call returns one page. Use listCustomPermissionsPages to read subsequent pages. */
export const makeListCustomPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listCustomPermissionsOperation()),
  );

/** Lists all the versions of the dashboards in the Amazon Quick Sight subscription. This call returns one page. Use listDashboardVersionsPages to read subsequent pages. */
export const makeListDashboardVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listDashboardVersionsOperation()),
  );

/** Lists dashboards in an Amazon Web Services account. This call returns one page. Use listDashboardsPages to read subsequent pages. */
export const makeListDashboards = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listDashboardsOperation()),
  );

/** Lists all of the datasets belonging to the current Amazon Web Services account in an Amazon Web Services Region. This call returns one page. Use listDataSetsPages to read subsequent pages. */
export const makeListDataSets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listDataSetsOperation()),
  );

/** Lists data sources in current Amazon Web Services Region that belong to this Amazon Web Services account. This call returns one page. Use listDataSourcesPages to read subsequent pages. */
export const makeListDataSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listDataSourcesOperation()),
  );

/** Lists all DLP settings in an Amazon Web Services account. This call returns one page. Use listDlpSettingsPages to read subsequent pages. */
export const makeListDlpSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listDlpSettingsOperation()),
  );

/** Lists flows in an Amazon Web Services account. This call returns one page. Use listFlowsPages to read subsequent pages. */
export const makeListFlows = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listFlowsOperation()),
  );

/** List all assets (DASHBOARD, ANALYSIS, and DATASET) in a folder. This call returns one page. Use listFolderMembersPages to read subsequent pages. */
export const makeListFolderMembers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listFolderMembersOperation()),
  );

/** Lists all folders in an account. This call returns one page. Use listFoldersPages to read subsequent pages. */
export const makeListFolders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listFoldersOperation()),
  );

/** List all folders that a resource is a member of. This call returns one page. Use listFoldersForResourcePages to read subsequent pages. */
export const makeListFoldersForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listFoldersForResourceOperation()),
  );

/** Lists member users in a group. This call returns one page. Use listGroupMembershipsPages to read subsequent pages. */
export const makeListGroupMemberships = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listGroupMembershipsOperation()),
  );

/** Lists all user groups in Amazon Quick Sight. This call returns one page. Use listGroupsPages to read subsequent pages. */
export const makeListGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listGroupsOperation()),
  );

/** Lists the IAM policy assignments in the current Amazon Quick Sight account. This call returns one page. Use listIAMPolicyAssignmentsPages to read subsequent pages. */
export const makeListIAMPolicyAssignments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listIAMPolicyAssignmentsOperation()),
  );

/** Lists all of the IAM policy assignments, including the Amazon Resource Names (ARNs), for the IAM policies assigned to the specified user and group, or groups that the user belongs to. This call returns one page. Use listIAMPolicyAssignmentsForUserPages to read subsequent pages. */
export const makeListIAMPolicyAssignmentsForUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      listIAMPolicyAssignmentsForUserOperation(),
    ),
  );

/** Lists all services and authorized targets that the Quick Sight IAM Identity Center application can access. */
export const makeListIdentityPropagationConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      listIdentityPropagationConfigsOperation(),
    ),
  );

/** Lists the access control applications that are associated with an inbound connector. Quick Sight paginates the results. To retrieve additional results, use the NextToken parameter. This call returns one page. Use listInboundConnectorApplicationAssociationsPages to read subsequent pages. */
export const makeListInboundConnectorApplicationAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      listInboundConnectorApplicationAssociationsOperation(),
    ),
  );

/** Lists the inbound connectors in a Quick Sight account. You can filter the results by connector type. Quick Sight paginates the results. To retrieve additional results, use the NextToken parameter. This call returns one page. Use listInboundConnectorsPages to read subsequent pages. */
export const makeListInboundConnectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listInboundConnectorsOperation()),
  );

/** Lists the history of SPICE ingestions for a dataset. Limited to 5 TPS per user and 25 TPS per account. This call returns one page. Use listIngestionsPages to read subsequent pages. */
export const makeListIngestions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listIngestionsOperation()),
  );

/** Lists the refresh schedules for an Amazon Quick Sight knowledge base. Currently, a knowledge base can have only one refresh schedule, so the list contains at most one schedule. Results are paginated. To retrieve the next page of results, use the NextToken value from the previous response. This call returns one page. Use listKnowledgeBaseRefreshSchedulesPages to read subsequent pages. */
export const makeListKnowledgeBaseRefreshSchedules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      listKnowledgeBaseRefreshSchedulesOperation(),
    ),
  );

/** Lists all knowledge bases in an Amazon QuickSight account. This call returns one page. Use listKnowledgeBasesPages to read subsequent pages. */
export const makeListKnowledgeBases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listKnowledgeBasesOperation()),
  );

/** Lists all limits profiles in an Amazon Quick Sight account. Results are paginated. Use the maxResults parameter to limit the number of results returned in a single call, and use the nextToken parameter to retrieve the next page of results. This call returns one page. Use listLimitsProfilesPages to read subsequent pages. */
export const makeListLimitsProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listLimitsProfilesOperation()),
  );

/** Lists the namespaces for the specified Amazon Web Services account. This operation doesn't list deleted namespaces. This call returns one page. Use listNamespacesPages to read subsequent pages. */
export const makeListNamespaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listNamespacesOperation()),
  );

/** Lists all OAuthClientApplications in the current Amazon Web Services Region that belong to this Amazon Web Services account. This call returns one page. Use listOAuthClientApplicationsPages to read subsequent pages. */
export const makeListOAuthClientApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      listOAuthClientApplicationsOperation(),
    ),
  );

/** Lists the Amazon Quick Sight principals that have a governance policy. This operation returns paginated results. A page can contain fewer results than MaxResults, or none, and still include a NextToken. Continue to call the operation until the response doesn't include a NextToken. We recommend that you use pagination to make sure that the operation returns quickly and successfully. This call returns one page. Use listPrincipalsForPolicyPages to read subsequent pages. */
export const makeListPrincipalsForPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listPrincipalsForPolicyOperation()),
  );

/** Lists the refresh schedules of a dataset. Each dataset can have up to 5 schedules. */
export const makeListRefreshSchedules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listRefreshSchedulesOperation()),
  );

/** Lists all groups that are associated with a role. This call returns one page. Use listRoleMembershipsPages to read subsequent pages. */
export const makeListRoleMemberships = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listRoleMembershipsOperation()),
  );

/** Lists all self-upgrade requests for a Quick account. */
export const makeListSelfUpgrades = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listSelfUpgradesOperation()),
  );

/** Lists the resources in an Amazon QuickSight space. */
export const makeListSpaceResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listSpaceResourcesOperation()),
  );

/** Lists all Amazon QuickSight spaces in an Amazon Web Services account. */
export const makeListSpaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listSpacesOperation()),
  );

/** Lists the tags assigned to a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listTagsForResourceOperation()),
  );

/** Lists all the aliases of a template. This call returns one page. Use listTemplateAliasesPages to read subsequent pages. */
export const makeListTemplateAliases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listTemplateAliasesOperation()),
  );

/** Lists all the versions of the templates in the current Amazon Quick Sight account. This call returns one page. Use listTemplateVersionsPages to read subsequent pages. */
export const makeListTemplateVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listTemplateVersionsOperation()),
  );

/** Lists all the templates in the current Amazon Quick Sight account. This call returns one page. Use listTemplatesPages to read subsequent pages. */
export const makeListTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listTemplatesOperation()),
  );

/** Lists all the aliases of a theme. */
export const makeListThemeAliases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listThemeAliasesOperation()),
  );

/** Lists all the versions of the themes in the current Amazon Web Services account. This call returns one page. Use listThemeVersionsPages to read subsequent pages. */
export const makeListThemeVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listThemeVersionsOperation()),
  );

/** Lists all the themes in the current Amazon Web Services account. This call returns one page. Use listThemesPages to read subsequent pages. */
export const makeListThemes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listThemesOperation()),
  );

/** Lists all of the refresh schedules for a topic. */
export const makeListTopicRefreshSchedules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listTopicRefreshSchedulesOperation()),
  );

/** Lists all reviewed answers for a Q Topic. */
export const makeListTopicReviewedAnswers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listTopicReviewedAnswersOperation()),
  );

/** Lists all of the topics within an account. This call returns one page. Use listTopicsPages to read subsequent pages. */
export const makeListTopics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listTopicsOperation()),
  );

/** Lists all of the Q topics in the specified Amazon Web Services account in an Amazon Web Services Region. This call returns one page. Use listTopicsV2Pages to read subsequent pages. */
export const makeListTopicsV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listTopicsV2Operation()),
  );

/** Lists the Amazon Quick Sight groups that an Amazon Quick Sight user is a member of. This call returns one page. Use listUserGroupsPages to read subsequent pages. */
export const makeListUserGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listUserGroupsOperation()),
  );

/** Returns a list of all of the Amazon Quick Sight users belonging to this account. This call returns one page. Use listUsersPages to read subsequent pages. */
export const makeListUsers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listUsersOperation()),
  );

/** Lists per-user index capacity consumption for an account. */
export const makeListUsersIndexCapacity = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listUsersIndexCapacityOperation()),
  );

/** Lists all of the VPC connections in the current set Amazon Web Services Region of an Amazon Web Services account. This call returns one page. Use listVPCConnectionsPages to read subsequent pages. */
export const makeListVPCConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(listVPCConnectionsOperation()),
  );

/** Predicts existing visuals or generates new visuals to answer a given query. */
export const makePredictQAResults = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(predictQAResultsOperation()),
  );

/** Creates or updates the dataset refresh properties for the dataset. */
export const makePutDataSetRefreshProperties = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      putDataSetRefreshPropertiesOperation(),
    ),
  );

/** Assigns a governance policy to an Amazon Quick Sight principal. A principal can have one policy of each policy type. If the principal already has a policy of the same type, this operation replaces it. */
export const makePutPolicyAssignment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(putPolicyAssignmentOperation()),
  );

/** Creates an Amazon Quick Sight user whose identity is associated with the Identity and Access Management (IAM) identity or role specified in the request. When you register a new user from the Quick Sight API, Quick Sight generates a registration URL. The user accesses this registration URL to create their account. Quick Sight doesn't send a registration email to users who are registered from the Quick Sight API. If you want new users to receive a registration email, then add those users in the Quick Sight console. For more information on registering a new user in the Quick Sight console, see Inviting users to access Quick Sight. */
export const makeRegisterUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(registerUserOperation()),
  );

/** Restores an analysis. */
export const makeRestoreAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(restoreAnalysisOperation()),
  );

/** Searches for action connectors in the specified Amazon Web Services account using filters. You can search by connector name, type, or user permissions. This call returns one page. Use searchActionConnectorsPages to read subsequent pages. */
export const makeSearchActionConnectors = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(searchActionConnectorsOperation()),
  );

/** Searches for agents based on specified filters. */
export const makeSearchAgents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(searchAgentsOperation()),
  );

/** Searches for analyses that belong to the user specified in the filter. This call returns one page. Use searchAnalysesPages to read subsequent pages. */
export const makeSearchAnalyses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(searchAnalysesOperation()),
  );

/** Searches for apps in an Amazon Web Services account using the specified filters. This operation is eventually consistent; the results might not reflect very recent updates. Results are paginated; use the NextToken parameter to retrieve additional results. This call returns one page. Use searchAppsPages to read subsequent pages. */
export const makeSearchApps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(searchAppsOperation()),
  );

/** Searches for dashboards that belong to a user. This call returns one page. Use searchDashboardsPages to read subsequent pages. */
export const makeSearchDashboards = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(searchDashboardsOperation()),
  );

/** Use the SearchDataSets operation to search for datasets that belong to an account. This call returns one page. Use searchDataSetsPages to read subsequent pages. */
export const makeSearchDataSets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(searchDataSetsOperation()),
  );

/** Use the SearchDataSources operation to search for data sources that belong to an account. This call returns one page. Use searchDataSourcesPages to read subsequent pages. */
export const makeSearchDataSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(searchDataSourcesOperation()),
  );

/** Search for the flows in an Amazon Web Services account. This call returns one page. Use searchFlowsPages to read subsequent pages. */
export const makeSearchFlows = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(searchFlowsOperation()),
  );

/** Searches the subfolders in a folder. This call returns one page. Use searchFoldersPages to read subsequent pages. */
export const makeSearchFolders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(searchFoldersOperation()),
  );

/** Use the SearchGroups operation to search groups in a specified Quick Sight namespace using the supplied filters. This call returns one page. Use searchGroupsPages to read subsequent pages. */
export const makeSearchGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(searchGroupsOperation()),
  );

/** Searches for a subset of knowledge bases based on specified filters. This call returns one page. Use searchKnowledgeBasesPages to read subsequent pages. */
export const makeSearchKnowledgeBases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(searchKnowledgeBasesOperation()),
  );

/** Searches for Amazon QuickSight spaces that match the specified filters. */
export const makeSearchSpaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(searchSpacesOperation()),
  );

/** Searches for any Q topic that exists in an Quick account. This call returns one page. Use searchTopicsPages to read subsequent pages. */
export const makeSearchTopics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(searchTopicsOperation()),
  );

/** Searches for any Q topic that exists in an Amazon Web Services account. This call returns one page. Use searchTopicsV2Pages to read subsequent pages. */
export const makeSearchTopicsV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(searchTopicsV2Operation()),
  );

/** Starts an Asset Bundle export job. */
export const makeStartAssetBundleExportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(startAssetBundleExportJobOperation()),
  );

/** Starts an Asset Bundle import job. */
export const makeStartAssetBundleImportJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(startAssetBundleImportJobOperation()),
  );

/** Starts a new job for a specified automation. The job runs the automation with the provided input payload. */
export const makeStartAutomationJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(startAutomationJobOperation()),
  );

/** Starts an asynchronous job that generates a snapshot of a dashboard's output. You can request one or several of the following format configurations in each API call. */
export const makeStartDashboardSnapshotJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(startDashboardSnapshotJobOperation()),
  );

/** Starts an asynchronous job that runs an existing dashboard schedule and sends the dashboard snapshot through email. */
export const makeStartDashboardSnapshotJobSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      startDashboardSnapshotJobScheduleOperation(),
    ),
  );

/** Assigns one or more tags (key-value pairs) to the specified Amazon Quick Sight resource. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(tagResourceOperation()),
  );

/** Removes a tag or tags from a resource. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(untagResourceOperation()),
  );

/** Updates an access control application. You can change its name, description, status, IdP settings such as the client ID and issuer URL, and its Quick Sight authentication settings such as redirect URIs. */
export const makeUpdateAccessControlApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      updateAccessControlApplicationOperation(),
    ),
  );

/** Updates the Amazon Web Services Secrets Manager secret ARNs of an IdP-provided client secret. You can add, replace, or remove the ARN for a Region, but you can't remove the last remaining Region. To remove it, delete the client secret. */
export const makeUpdateAccessControlApplicationSecret = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      updateAccessControlApplicationSecretOperation(),
    ),
  );

/** Applies a custom permissions profile to an account. */
export const makeUpdateAccountCustomPermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      updateAccountCustomPermissionOperation(),
    ),
  );

/** Updates Amazon Quick Sight customizations. Currently, the only customization that you can use is a theme. */
export const makeUpdateAccountCustomization = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateAccountCustomizationOperation()),
  );

/** Updates the Amazon Quick Sight settings in your Amazon Web Services account. */
export const makeUpdateAccountSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateAccountSettingsOperation()),
  );

/** Updates an existing action connector with new configuration details, authentication settings, or enabled actions. You can modify the connector's name, description, authentication configuration, and which actions are enabled. For more information, https://docs.aws.amazon.com/quicksuite/latest/userguide/quick-action-auth.html. */
export const makeUpdateActionConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateActionConnectorOperation()),
  );

/** Updates the permissions for an action connector by granting or revoking access for specific users and groups. You can control who can view, use, or manage the action connector. */
export const makeUpdateActionConnectorPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      updateActionConnectorPermissionsOperation(),
    ),
  );

/** Updates an existing agent. */
export const makeUpdateAgent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateAgentOperation()),
  );

/** Updates the resource permissions for an agent. */
export const makeUpdateAgentPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateAgentPermissionsOperation()),
  );

/** Updates an analysis in Amazon Quick Sight */
export const makeUpdateAnalysis = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateAnalysisOperation()),
  );

/** Updates the read and write permissions for an analysis. */
export const makeUpdateAnalysisPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateAnalysisPermissionsOperation()),
  );

/** Updates the resource permissions for an app. You can grant or revoke permissions and, optionally, change the app's visibility. */
export const makeUpdateAppPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateAppPermissionsOperation()),
  );

/** Updates an Quick application with a token exchange grant. This operation only supports Quick applications that are registered with IAM Identity Center. */
export const makeUpdateApplicationWithTokenExchangeGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      updateApplicationWithTokenExchangeGrantOperation(),
    ),
  );

/** Updates an approval policy in Quick Sight. */
export const makeUpdateApprovalPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateApprovalPolicyOperation()),
  );

/** Updates a brand. */
export const makeUpdateBrand = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateBrandOperation()),
  );

/** Updates a brand assignment. */
export const makeUpdateBrandAssignment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateBrandAssignmentOperation()),
  );

/** Updates the published version of a brand. */
export const makeUpdateBrandPublishedVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      updateBrandPublishedVersionOperation(),
    ),
  );

/** Updates a custom permissions profile. */
export const makeUpdateCustomPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateCustomPermissionsOperation()),
  );

/** Updates a dashboard in an Amazon Web Services account. */
export const makeUpdateDashboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateDashboardOperation()),
  );

/** Updates the linked analyses on a dashboard. */
export const makeUpdateDashboardLinks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateDashboardLinksOperation()),
  );

/** Updates read and write permissions on a dashboard. */
export const makeUpdateDashboardPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateDashboardPermissionsOperation()),
  );

/** Updates the published version of a dashboard. */
export const makeUpdateDashboardPublishedVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      updateDashboardPublishedVersionOperation(),
    ),
  );

/** Updates a Dashboard QA configuration. */
export const makeUpdateDashboardsQAConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      updateDashboardsQAConfigurationOperation(),
    ),
  );

/** Updates a dataset. Partial updates are not supported by this operation. */
export const makeUpdateDataSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateDataSetOperation()),
  );

/** Updates the permissions on a dataset. */
export const makeUpdateDataSetPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateDataSetPermissionsOperation()),
  );

/** Updates a data source. */
export const makeUpdateDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateDataSourceOperation()),
  );

/** Updates the permissions to a data source. */
export const makeUpdateDataSourcePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      updateDataSourcePermissionsOperation(),
    ),
  );

/** Updates a Amazon Q Business application that is linked to a Quick Sight account. */
export const makeUpdateDefaultQBusinessApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      updateDefaultQBusinessApplicationOperation(),
    ),
  );

/** Updates an existing DLP setting configuration in an Amazon Web Services account. Fields that are omitted from the request retain their current values. */
export const makeUpdateDlpSetting = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateDlpSettingOperation()),
  );

/** Updates an existing flow. Supply only the fields you want to change. Updates both DRAFT and PUBLISHED versions. When FlowDefinition is provided, all existing steps are replaced with the new definition. */
export const makeUpdateFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateFlowOperation()),
  );

/** Updates permissions against principals on a flow. */
export const makeUpdateFlowPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateFlowPermissionsOperation()),
  );

/** Updates the name of a folder. */
export const makeUpdateFolder = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateFolderOperation()),
  );

/** Updates permissions of a folder. */
export const makeUpdateFolderPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateFolderPermissionsOperation()),
  );

/** Changes a group description. */
export const makeUpdateGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateGroupOperation()),
  );

/** Updates an existing IAM policy assignment. This operation updates only the optional parameter or parameters that are specified in the request. This overwrites all of the users included in Identities. */
export const makeUpdateIAMPolicyAssignment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateIAMPolicyAssignmentOperation()),
  );

/** Adds or updates services and authorized targets to configure what the Quick Sight IAM Identity Center application can access. */
export const makeUpdateIdentityPropagationConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      updateIdentityPropagationConfigOperation(),
    ),
  );

/** Updates an inbound connector. You can change its name, description, status, and configuration. You can't change the connector type after the connector is created. */
export const makeUpdateInboundConnector = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateInboundConnectorOperation()),
  );

/** Associates access control applications with an inbound connector, disassociates them from it, or both. You can add up to 20 associations and remove up to 20 associations in each request. An inbound connector supports up to 6,000 associations. */
export const makeUpdateInboundConnectorApplicationAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      updateInboundConnectorApplicationAssociationsOperation(),
    ),
  );

/** Updates the content and status of IP rules. Traffic from a source is allowed when the source satisfies either the IpRestrictionRule, VpcIdRestrictionRule, or VpcEndpointIdRestrictionRule. To use this operation, you must provide the entire map of rules. You can use the DescribeIpRestriction operation to get the current rule map. */
export const makeUpdateIpRestriction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateIpRestrictionOperation()),
  );

/** Updates a customer managed key in a Quick Sight account. */
export const makeUpdateKeyRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateKeyRegistrationOperation()),
  );

/** Updates the properties of an existing knowledge base. */
export const makeUpdateKnowledgeBase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateKnowledgeBaseOperation()),
  );

/** Updates the resource permissions for a knowledge base. */
export const makeUpdateKnowledgeBasePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      updateKnowledgeBasePermissionsOperation(),
    ),
  );

/** Updates the refresh schedule for an Amazon Quick Sight knowledge base. Use this operation to change how often the knowledge base refreshes, or to enable or disable the schedule. Specify the schedule by its ScheduleId. The operation changes only the fields that you provide. Any field that you omit keeps its existing value. */
export const makeUpdateKnowledgeBaseRefreshSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      updateKnowledgeBaseRefreshScheduleOperation(),
    ),
  );

/** Updates the properties of an existing limits profile. */
export const makeUpdateLimitsProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateLimitsProfileOperation()),
  );

/** Updates an OAuthClientApplication. */
export const makeUpdateOAuthClientApplication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      updateOAuthClientApplicationOperation(),
    ),
  );

/** This API controls public sharing settings for your entire Quick Sight account, affecting data security and access. When you enable public sharing: */
export const makeUpdatePublicSharingSettings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      updatePublicSharingSettingsOperation(),
    ),
  );

/** Updates a personalization configuration. */
export const makeUpdateQPersonalizationConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      updateQPersonalizationConfigurationOperation(),
    ),
  );

/** Updates the state of a Quick Sight Q Search configuration. */
export const makeUpdateQuickSightQSearchConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      updateQuickSightQSearchConfigurationOperation(),
    ),
  );

/** Updates a refresh schedule for a dataset. */
export const makeUpdateRefreshSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateRefreshScheduleOperation()),
  );

/** Updates the service role configuration that Amazon Quick Sight uses to access resources in your Amazon Web Services account. To use this operation, you must have the quicksight:UpdateResourcePermissions and iam:PassRole permissions. */
export const makeUpdateResourcePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateResourcePermissionsOperation()),
  );

/** Updates the custom permissions that are associated with a role. */
export const makeUpdateRoleCustomPermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateRoleCustomPermissionOperation()),
  );

/** Updates the SPICE capacity configuration for a Quick Sight account. */
export const makeUpdateSPICECapacityConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      updateSPICECapacityConfigurationOperation(),
    ),
  );

/** Updates a self-upgrade request for a Quick user by approving, denying, or verifying the request. */
export const makeUpdateSelfUpgrade = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateSelfUpgradeOperation()),
  );

/** Updates the self-upgrade configuration for a Quick account. */
export const makeUpdateSelfUpgradeConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(
      updateSelfUpgradeConfigurationOperation(),
    ),
  );

/** Updates the metadata of an Amazon QuickSight space. */
export const makeUpdateSpace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateSpaceOperation()),
  );

/** Updates the permissions for an Amazon QuickSight space. */
export const makeUpdateSpacePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateSpacePermissionsOperation()),
  );

/** Adds or removes resources from an Amazon QuickSight space. */
export const makeUpdateSpaceResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateSpaceResourcesOperation()),
  );

/** Updates a template from an existing Amazon Quick Sight analysis or another template. */
export const makeUpdateTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateTemplateOperation()),
  );

/** Updates the template alias of a template. */
export const makeUpdateTemplateAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateTemplateAliasOperation()),
  );

/** Updates the resource permissions for a template. */
export const makeUpdateTemplatePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateTemplatePermissionsOperation()),
  );

/** Updates a theme. */
export const makeUpdateTheme = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateThemeOperation()),
  );

/** Updates an alias of a theme. */
export const makeUpdateThemeAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateThemeAliasOperation()),
  );

/** Updates the resource permissions for a theme. Permissions apply to the action to grant or revoke permissions on, for example "quicksight:DescribeTheme". */
export const makeUpdateThemePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateThemePermissionsOperation()),
  );

/** Updates a topic. */
export const makeUpdateTopic = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateTopicOperation()),
  );

/** Updates the permissions of a topic. */
export const makeUpdateTopicPermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateTopicPermissionsOperation()),
  );

/** Updates the permissions of a topic. */
export const makeUpdateTopicPermissionsV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateTopicPermissionsV2Operation()),
  );

/** Updates a topic refresh schedule. */
export const makeUpdateTopicRefreshSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateTopicRefreshScheduleOperation()),
  );

/** Updates the definition of a Q topic. */
export const makeUpdateTopicV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateTopicV2Operation()),
  );

/** Updates an Amazon Quick Sight user. */
export const makeUpdateUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateUserOperation()),
  );

/** Updates a custom permissions profile for a user. */
export const makeUpdateUserCustomPermission = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateUserCustomPermissionOperation()),
  );

/** Updates a VPC connection. */
export const makeUpdateVPCConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(quickSightService)(updateVPCConnectionOperation()),
  );

/** The makeQuickSightClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeQuickSightClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(quickSightService);
  const bindOperationPages = aws.bindOperationPages(quickSightService);
  const describeFolderPermissionsOperationDefinition =
    describeFolderPermissionsOperation();
  const describeFolderResolvedPermissionsOperationDefinition =
    describeFolderResolvedPermissionsOperation();
  const listAccessControlApplicationsOperationDefinition =
    listAccessControlApplicationsOperation();
  const listActionConnectorsOperationDefinition =
    listActionConnectorsOperation();
  const listAnalysesOperationDefinition = listAnalysesOperation();
  const listApprovalPoliciesOperationDefinition =
    listApprovalPoliciesOperation();
  const listAppsOperationDefinition = listAppsOperation();
  const listAssetBundleExportJobsOperationDefinition =
    listAssetBundleExportJobsOperation();
  const listAssetBundleImportJobsOperationDefinition =
    listAssetBundleImportJobsOperation();
  const listBrandsOperationDefinition = listBrandsOperation();
  const listCustomPermissionsOperationDefinition =
    listCustomPermissionsOperation();
  const listDashboardVersionsOperationDefinition =
    listDashboardVersionsOperation();
  const listDashboardsOperationDefinition = listDashboardsOperation();
  const listDataSetsOperationDefinition = listDataSetsOperation();
  const listDataSourcesOperationDefinition = listDataSourcesOperation();
  const listDlpSettingsOperationDefinition = listDlpSettingsOperation();
  const listFlowsOperationDefinition = listFlowsOperation();
  const listFolderMembersOperationDefinition = listFolderMembersOperation();
  const listFoldersOperationDefinition = listFoldersOperation();
  const listFoldersForResourceOperationDefinition =
    listFoldersForResourceOperation();
  const listGroupMembershipsOperationDefinition =
    listGroupMembershipsOperation();
  const listGroupsOperationDefinition = listGroupsOperation();
  const listIAMPolicyAssignmentsOperationDefinition =
    listIAMPolicyAssignmentsOperation();
  const listIAMPolicyAssignmentsForUserOperationDefinition =
    listIAMPolicyAssignmentsForUserOperation();
  const listInboundConnectorApplicationAssociationsOperationDefinition =
    listInboundConnectorApplicationAssociationsOperation();
  const listInboundConnectorsOperationDefinition =
    listInboundConnectorsOperation();
  const listIngestionsOperationDefinition = listIngestionsOperation();
  const listKnowledgeBaseRefreshSchedulesOperationDefinition =
    listKnowledgeBaseRefreshSchedulesOperation();
  const listKnowledgeBasesOperationDefinition = listKnowledgeBasesOperation();
  const listLimitsProfilesOperationDefinition = listLimitsProfilesOperation();
  const listNamespacesOperationDefinition = listNamespacesOperation();
  const listOAuthClientApplicationsOperationDefinition =
    listOAuthClientApplicationsOperation();
  const listPrincipalsForPolicyOperationDefinition =
    listPrincipalsForPolicyOperation();
  const listRoleMembershipsOperationDefinition = listRoleMembershipsOperation();
  const listTemplateAliasesOperationDefinition = listTemplateAliasesOperation();
  const listTemplateVersionsOperationDefinition =
    listTemplateVersionsOperation();
  const listTemplatesOperationDefinition = listTemplatesOperation();
  const listThemeVersionsOperationDefinition = listThemeVersionsOperation();
  const listThemesOperationDefinition = listThemesOperation();
  const listTopicsOperationDefinition = listTopicsOperation();
  const listTopicsV2OperationDefinition = listTopicsV2Operation();
  const listUserGroupsOperationDefinition = listUserGroupsOperation();
  const listUsersOperationDefinition = listUsersOperation();
  const listVPCConnectionsOperationDefinition = listVPCConnectionsOperation();
  const searchActionConnectorsOperationDefinition =
    searchActionConnectorsOperation();
  const searchAnalysesOperationDefinition = searchAnalysesOperation();
  const searchAppsOperationDefinition = searchAppsOperation();
  const searchDashboardsOperationDefinition = searchDashboardsOperation();
  const searchDataSetsOperationDefinition = searchDataSetsOperation();
  const searchDataSourcesOperationDefinition = searchDataSourcesOperation();
  const searchFlowsOperationDefinition = searchFlowsOperation();
  const searchFoldersOperationDefinition = searchFoldersOperation();
  const searchGroupsOperationDefinition = searchGroupsOperation();
  const searchKnowledgeBasesOperationDefinition =
    searchKnowledgeBasesOperation();
  const searchTopicsOperationDefinition = searchTopicsOperation();
  const searchTopicsV2OperationDefinition = searchTopicsV2Operation();
  return {
    /** Creates new reviewed answers for a Q Topic. */
    batchCreateTopicReviewedAnswer: bindOperation(
      batchCreateTopicReviewedAnswerOperation(),
    ),
    /** Deletes one or more knowledge bases. */
    batchDeleteKnowledgeBase: bindOperation(
      batchDeleteKnowledgeBaseOperation(),
    ),
    /** Removes a governance policy from multiple Amazon Quick Sight principals in a single request. A principal that doesn't have the policy is reported as a success. */
    batchDeletePolicyAssignmentByPolicy: bindOperation(
      batchDeletePolicyAssignmentByPolicyOperation(),
    ),
    /** Deletes reviewed answers for Q Topic. */
    batchDeleteTopicReviewedAnswer: bindOperation(
      batchDeleteTopicReviewedAnswerOperation(),
    ),
    /** Describes the effective resource limits for one or more Amazon Quick Sight users, including the limits that apply to each user based on their profile assignments. */
    batchDescribeUserLimits: bindOperation(batchDescribeUserLimitsOperation()),
    /** Assigns a governance policy to multiple Amazon Quick Sight principals in a single request. If a principal already has a policy of the same type, this operation replaces it. */
    batchPutPolicyAssignmentByPolicy: bindOperation(
      batchPutPolicyAssignmentByPolicyOperation(),
    ),
    /** Cancels an ongoing ingestion of data into SPICE. */
    cancelIngestion: bindOperation(cancelIngestionOperation()),
    /** Creates an access control application in an Amazon Quick Sight account. You use an access control application to define how an external client signs in to Quick Sight with OAuth 2.0. */
    createAccessControlApplication: bindOperation(
      createAccessControlApplicationOperation(),
    ),
    /** Creates a client secret for an access control application. An access control application can have up to two client secrets, so that you can rotate a secret without downtime. */
    createAccessControlApplicationSecret: bindOperation(
      createAccessControlApplicationSecretOperation(),
    ),
    /** Creates Amazon Quick Sight customizations. Currently, you can add a custom default theme by using the CreateAccountCustomization or UpdateAccountCustomization API operation. To further customize Amazon Quick Sight by removing Amazon Quick Sight sample assets and videos for all new users, see Customizing Quick Sight in the Amazon Quick Sight User Guide. */
    createAccountCustomization: bindOperation(
      createAccountCustomizationOperation(),
    ),
    /** Creates an Amazon Quick Sight account, or subscribes to Amazon Quick Sight Q. */
    createAccountSubscription: bindOperation(
      createAccountSubscriptionOperation(),
    ),
    /** Creates an action connector that enables Amazon Quick Sight to connect to external services and perform actions. Action connectors support various authentication methods and can be configured with specific actions from supported connector types like Amazon S3, Salesforce, JIRA. */
    createActionConnector: bindOperation(createActionConnectorOperation()),
    /** Creates an agent in Amazon QuickSight. */
    createAgent: bindOperation(createAgentOperation()),
    /** Creates an analysis in Amazon Quick Sight. Analyses can be created either from a template or from an AnalysisDefinition. */
    createAnalysis: bindOperation(createAnalysisOperation()),
    /** Creates an approval policy in Quick Sight. */
    createApprovalPolicy: bindOperation(createApprovalPolicyOperation()),
    /** Creates an Quick Sight brand. */
    createBrand: bindOperation(createBrandOperation()),
    /** Creates a custom permissions profile. */
    createCustomPermissions: bindOperation(createCustomPermissionsOperation()),
    /** Creates a dashboard from either a template or directly with a DashboardDefinition. To first create a template, see the CreateTemplate API operation. */
    createDashboard: bindOperation(createDashboardOperation()),
    /** Creates a dataset. */
    createDataSet: bindOperation(createDataSetOperation()),
    /** Creates a data source. */
    createDataSource: bindOperation(createDataSourceOperation()),
    /** Creates a data loss prevention (DLP) setting configuration for an Amazon Web Services account. A DLP setting defines the DLP provider, the enforcement behavior, and the Quick capabilities that the setting applies to. */
    createDlpSetting: bindOperation(createDlpSettingOperation()),
    /** Creates a new flow in the specified Amazon Web Services account. Creates both a DRAFT and PUBLISHED (auto-published) version. */
    createFlow: bindOperation(createFlowOperation()),
    /** Creates an empty shared folder. */
    createFolder: bindOperation(createFolderOperation()),
    /** Adds an asset, such as a dashboard, analysis, or dataset into a folder. */
    createFolderMembership: bindOperation(createFolderMembershipOperation()),
    /** Use the CreateGroup operation to create a group in Quick Sight. You can create up to 10,000 groups in a namespace. If you want to create more than 10,000 groups in a namespace, contact Amazon Web Services Support. */
    createGroup: bindOperation(createGroupOperation()),
    /** Adds an Amazon Quick Sight user to an Amazon Quick Sight group. */
    createGroupMembership: bindOperation(createGroupMembershipOperation()),
    /** Creates an assignment with one specified IAM policy, identified by its Amazon Resource Name (ARN). This policy assignment is attached to the specified groups or users of Amazon Quick Sight. Assignment names are unique per Amazon Web Services account. To avoid overwriting rules in other namespaces, use assignment names that are unique. */
    createIAMPolicyAssignment: bindOperation(
      createIAMPolicyAssignmentOperation(),
    ),
    /** Creates an inbound connector in a Quick Sight account. An inbound connector is the endpoint that an external client, such as the Quick Sight desktop application, uses to reach Quick Sight in your account. */
    createInboundConnector: bindOperation(createInboundConnectorOperation()),
    /** Creates and starts a new SPICE ingestion for a dataset. You can manually refresh datasets in an Enterprise edition account 32 times in a 24-hour period. You can manually refresh datasets in a Standard edition account 8 times in a 24-hour period. Each 24-hour period is measured starting 24 hours before the current date and time. */
    createIngestion: bindOperation(createIngestionOperation()),
    /** Creates a knowledge base from a specified data source. Supported data source connector types include: */
    createKnowledgeBase: bindOperation(createKnowledgeBaseOperation()),
    /** Creates a schedule that periodically refreshes an Amazon Quick Sight knowledge base at the frequency that you specify. */
    createKnowledgeBaseRefreshSchedule: bindOperation(
      createKnowledgeBaseRefreshScheduleOperation(),
    ),
    /** Creates a limits profile that defines resource usage limits for Amazon Quick Sight users. */
    createLimitsProfile: bindOperation(createLimitsProfileOperation()),
    /** (Enterprise edition only) Creates a new namespace for you to use with Amazon Quick Sight. */
    createNamespace: bindOperation(createNamespaceOperation()),
    /** Creates an OAuthClientApplication. */
    createOAuthClientApplication: bindOperation(
      createOAuthClientApplicationOperation(),
    ),
    /** Creates a refresh schedule for a dataset. You can create up to 5 different schedules for a single dataset. */
    createRefreshSchedule: bindOperation(createRefreshScheduleOperation()),
    /** Use CreateRoleMembership to add an existing Quick Sight group to an existing role. */
    createRoleMembership: bindOperation(createRoleMembershipOperation()),
    /** Creates a new Amazon QuickSight space. A space is a collection of resources that can be used to organize and manage QuickSight assets. */
    createSpace: bindOperation(createSpaceOperation()),
    /** Creates a template either from a TemplateDefinition or from an existing Quick Sight analysis or template. You can use the resulting template to create additional dashboards, templates, or analyses. */
    createTemplate: bindOperation(createTemplateOperation()),
    /** Creates a template alias for a template. */
    createTemplateAlias: bindOperation(createTemplateAliasOperation()),
    /** Creates a theme. */
    createTheme: bindOperation(createThemeOperation()),
    /** Creates a theme alias for a theme. */
    createThemeAlias: bindOperation(createThemeAliasOperation()),
    /** Creates a new Q topic. */
    createTopic: bindOperation(createTopicOperation()),
    /** Creates a topic refresh schedule. */
    createTopicRefreshSchedule: bindOperation(
      createTopicRefreshScheduleOperation(),
    ),
    /** Creates a new Q topic. */
    createTopicV2: bindOperation(createTopicV2Operation()),
    /** Creates a new VPC connection. */
    createVPCConnection: bindOperation(createVPCConnectionOperation()),
    /** Deletes an access control application. You can't delete an access control application that is associated with an inbound connector whose status is ENABLED. */
    deleteAccessControlApplication: bindOperation(
      deleteAccessControlApplicationOperation(),
    ),
    /** Deletes a client secret from an access control application. */
    deleteAccessControlApplicationSecret: bindOperation(
      deleteAccessControlApplicationSecretOperation(),
    ),
    /** Unapplies a custom permissions profile from an account. */
    deleteAccountCustomPermission: bindOperation(
      deleteAccountCustomPermissionOperation(),
    ),
    /** This API permanently deletes all Quick Sight customizations for the specified Amazon Web Services account and namespace. When you delete account customizations: */
    deleteAccountCustomization: bindOperation(
      deleteAccountCustomizationOperation(),
    ),
    /** Deleting your Quick Sight account subscription has permanent, irreversible consequences across all Amazon Web Services regions: */
    deleteAccountSubscription: bindOperation(
      deleteAccountSubscriptionOperation(),
    ),
    /** Hard deletes an action connector, making it unrecoverable. This operation removes the connector and all its associated configurations. Any resources currently using this action connector will no longer be able to perform actions through it. */
    deleteActionConnector: bindOperation(deleteActionConnectorOperation()),
    /** Deletes an agent. */
    deleteAgent: bindOperation(deleteAgentOperation()),
    /** Deletes an analysis from Amazon Quick Sight. You can optionally include a recovery window during which you can restore the analysis. If you don't specify a recovery window value, the operation defaults to 30 days. Amazon Quick Sight attaches a DeletionTime stamp to the response that specifies the end of the recovery window. At the end of the recovery window, Amazon Quick Sight deletes the analysis permanently. */
    deleteAnalysis: bindOperation(deleteAnalysisOperation()),
    /** Deletes an app. */
    deleteApp: bindOperation(deleteAppOperation()),
    /** Deletes an approval policy in Quick Sight. Success means AWS accepted the request. */
    deleteApprovalPolicy: bindOperation(deleteApprovalPolicyOperation()),
    /** This API permanently deletes the specified Quick Sight brand. When you delete a brand: */
    deleteBrand: bindOperation(deleteBrandOperation()),
    /** Deletes a brand assignment. */
    deleteBrandAssignment: bindOperation(deleteBrandAssignmentOperation()),
    /** Deletes a custom permissions profile. */
    deleteCustomPermissions: bindOperation(deleteCustomPermissionsOperation()),
    /** Deletes a dashboard. */
    deleteDashboard: bindOperation(deleteDashboardOperation()),
    /** Deletes a dataset. */
    deleteDataSet: bindOperation(deleteDataSetOperation()),
    /** Deletes the dataset refresh properties of the dataset. */
    deleteDataSetRefreshProperties: bindOperation(
      deleteDataSetRefreshPropertiesOperation(),
    ),
    /** Deletes the data source permanently. This operation breaks all the datasets that reference the deleted data source. */
    deleteDataSource: bindOperation(deleteDataSourceOperation()),
    /** Deletes a linked Amazon Q Business application from an Quick Sight account */
    deleteDefaultQBusinessApplication: bindOperation(
      deleteDefaultQBusinessApplicationOperation(),
    ),
    /** Deletes a DLP setting configuration from an Amazon Web Services account. */
    deleteDlpSetting: bindOperation(deleteDlpSettingOperation()),
    /** Permanently deletes a flow from the specified Amazon Web Services account. This operation cannot be undone. */
    deleteFlow: bindOperation(deleteFlowOperation()),
    /** Deletes an empty folder. */
    deleteFolder: bindOperation(deleteFolderOperation()),
    /** Removes an asset, such as a dashboard, analysis, or dataset, from a folder. */
    deleteFolderMembership: bindOperation(deleteFolderMembershipOperation()),
    /** Removes a user group from Amazon Quick Sight. */
    deleteGroup: bindOperation(deleteGroupOperation()),
    /** Removes a user from a group so that the user is no longer a member of the group. */
    deleteGroupMembership: bindOperation(deleteGroupMembershipOperation()),
    /** Deletes an existing IAM policy assignment. */
    deleteIAMPolicyAssignment: bindOperation(
      deleteIAMPolicyAssignmentOperation(),
    ),
    /** Deletes all access scopes and authorized targets that are associated with a service from the Quick Sight IAM Identity Center application. */
    deleteIdentityPropagationConfig: bindOperation(
      deleteIdentityPropagationConfigOperation(),
    ),
    /** Deletes an inbound connector. You must disable the connector before you can delete it. When you delete a connector, Quick Sight doesn't delete the access control applications that are associated with it. */
    deleteInboundConnector: bindOperation(deleteInboundConnectorOperation()),
    /** Deletes a knowledge base. */
    deleteKnowledgeBase: bindOperation(deleteKnowledgeBaseOperation()),
    /** Deletes the refresh schedule for an Amazon Quick Sight knowledge base. Delete the schedule when you no longer want the knowledge base to refresh automatically. */
    deleteKnowledgeBaseRefreshSchedule: bindOperation(
      deleteKnowledgeBaseRefreshScheduleOperation(),
    ),
    /** Deletes a limits profile. */
    deleteLimitsProfile: bindOperation(deleteLimitsProfileOperation()),
    /** Deletes a namespace and the users and groups that are associated with the namespace. This is an asynchronous process. Assets including dashboards, analyses, datasets and data sources are not deleted. To delete these assets, you use the API operations for the relevant asset. */
    deleteNamespace: bindOperation(deleteNamespaceOperation()),
    /** Deletes an OAuthClientApplication. */
    deleteOAuthClientApplication: bindOperation(
      deleteOAuthClientApplicationOperation(),
    ),
    /** Removes a governance policy from an Amazon Quick Sight principal. If the principal doesn't have the specified policy, the request succeeds and makes no change. If the principal has a different policy of the same type, the request fails with a ConflictException. Success means AWS accepted the request. */
    deletePolicyAssignment: bindOperation(deletePolicyAssignmentOperation()),
    /** Deletes a refresh schedule from a dataset. */
    deleteRefreshSchedule: bindOperation(deleteRefreshScheduleOperation()),
    /** Removes custom permissions from the role. */
    deleteRoleCustomPermission: bindOperation(
      deleteRoleCustomPermissionOperation(),
    ),
    /** Removes a group from a role. */
    deleteRoleMembership: bindOperation(deleteRoleMembershipOperation()),
    /** Deletes an Amazon QuickSight space. */
    deleteSpace: bindOperation(deleteSpaceOperation()),
    /** Deletes a template. */
    deleteTemplate: bindOperation(deleteTemplateOperation()),
    /** Deletes the item that the specified template alias points to. If you provide a specific alias, you delete the version of the template that the alias points to. */
    deleteTemplateAlias: bindOperation(deleteTemplateAliasOperation()),
    /** Deletes a theme. */
    deleteTheme: bindOperation(deleteThemeOperation()),
    /** Deletes the version of the theme that the specified theme alias points to. If you provide a specific alias, you delete the version of the theme that the alias points to. */
    deleteThemeAlias: bindOperation(deleteThemeAliasOperation()),
    /** Deletes a topic. */
    deleteTopic: bindOperation(deleteTopicOperation()),
    /** Deletes a topic refresh schedule. */
    deleteTopicRefreshSchedule: bindOperation(
      deleteTopicRefreshScheduleOperation(),
    ),
    /** Deletes a Q topic. */
    deleteTopicV2: bindOperation(deleteTopicV2Operation()),
    /** Deletes the Amazon Quick Sight user that is associated with the identity of the IAM user or role that's making the call. The IAM user isn't deleted as a result of this call. */
    deleteUser: bindOperation(deleteUserOperation()),
    /** Deletes a user identified by its principal ID. */
    deleteUserByPrincipalId: bindOperation(deleteUserByPrincipalIdOperation()),
    /** Deletes a custom permissions profile from a user. */
    deleteUserCustomPermission: bindOperation(
      deleteUserCustomPermissionOperation(),
    ),
    /** Deletes a VPC connection. */
    deleteVPCConnection: bindOperation(deleteVPCConnectionOperation()),
    /** Describes an access control application. The response includes client secret metadata, but never client secret values. */
    describeAccessControlApplication: bindOperation(
      describeAccessControlApplicationOperation(),
    ),
    /** Describes the custom permissions profile that is applied to an account. */
    describeAccountCustomPermission: bindOperation(
      describeAccountCustomPermissionOperation(),
    ),
    /** Describes the customizations associated with the provided Amazon Web Services account and Amazon Quick Sight namespace. The Quick Sight console evaluates which customizations to apply by running this API operation with the Resolved flag included. */
    describeAccountCustomization: bindOperation(
      describeAccountCustomizationOperation(),
    ),
    /** Describes the settings that were used when your Quick Sight subscription was first created in this Amazon Web Services account. */
    describeAccountSettings: bindOperation(describeAccountSettingsOperation()),
    /** Use the DescribeAccountSubscription operation to receive a description of an Quick Sight account's subscription. A successful API call returns an AccountInfo object that includes an account's name, subscription status, authentication type, edition, and notification email address. */
    describeAccountSubscription: bindOperation(
      describeAccountSubscriptionOperation(),
    ),
    /** Retrieves detailed information about an action connector, including its configuration, authentication settings, enabled actions, and current status. */
    describeActionConnector: bindOperation(describeActionConnectorOperation()),
    /** Retrieves the permissions configuration for an action connector, showing which users, groups, and namespaces have access and what operations they can perform. */
    describeActionConnectorPermissions: bindOperation(
      describeActionConnectorPermissionsOperation(),
    ),
    /** Describes an agent. */
    describeAgent: bindOperation(describeAgentOperation()),
    /** Describes the resource permissions for an agent. */
    describeAgentPermissions: bindOperation(
      describeAgentPermissionsOperation(),
    ),
    /** Provides a summary of the metadata for an analysis. */
    describeAnalysis: bindOperation(describeAnalysisOperation()),
    /** Provides a detailed description of the definition of an analysis. */
    describeAnalysisDefinition: bindOperation(
      describeAnalysisDefinitionOperation(),
    ),
    /** Provides the read and write permissions for an analysis. */
    describeAnalysisPermissions: bindOperation(
      describeAnalysisPermissionsOperation(),
    ),
    /** Describes an app. */
    describeApp: bindOperation(describeAppOperation()),
    /** Describes the resource permissions for an app. */
    describeAppPermissions: bindOperation(describeAppPermissionsOperation()),
    /** Describes an approval policy in Quick Sight. */
    describeApprovalPolicy: bindOperation(describeApprovalPolicyOperation()),
    /** Describes an existing export job. */
    describeAssetBundleExportJob: bindOperation(
      describeAssetBundleExportJobOperation(),
    ),
    /** Describes an existing import job. */
    describeAssetBundleImportJob: bindOperation(
      describeAssetBundleImportJobOperation(),
    ),
    /** Retrieves the status and details of a specified automation job, including its status and outputs. */
    describeAutomationJob: bindOperation(describeAutomationJobOperation()),
    /** Describes a brand. */
    describeBrand: bindOperation(describeBrandOperation()),
    /** Describes a brand assignment. */
    describeBrandAssignment: bindOperation(describeBrandAssignmentOperation()),
    /** Describes the published version of the brand. */
    describeBrandPublishedVersion: bindOperation(
      describeBrandPublishedVersionOperation(),
    ),
    /** Describes a custom permissions profile. */
    describeCustomPermissions: bindOperation(
      describeCustomPermissionsOperation(),
    ),
    /** Provides a summary for a dashboard. */
    describeDashboard: bindOperation(describeDashboardOperation()),
    /** Provides a detailed description of the definition of a dashboard. */
    describeDashboardDefinition: bindOperation(
      describeDashboardDefinitionOperation(),
    ),
    /** Describes read and write permissions for a dashboard. */
    describeDashboardPermissions: bindOperation(
      describeDashboardPermissionsOperation(),
    ),
    /** Describes an existing snapshot job. */
    describeDashboardSnapshotJob: bindOperation(
      describeDashboardSnapshotJobOperation(),
    ),
    /** Describes the result of an existing snapshot job that has finished running. */
    describeDashboardSnapshotJobResult: bindOperation(
      describeDashboardSnapshotJobResultOperation(),
    ),
    /** Describes an existing dashboard QA configuration. */
    describeDashboardsQAConfiguration: bindOperation(
      describeDashboardsQAConfigurationOperation(),
    ),
    /** Describes a dataset. */
    describeDataSet: bindOperation(describeDataSetOperation()),
    /** Describes the permissions on a dataset. */
    describeDataSetPermissions: bindOperation(
      describeDataSetPermissionsOperation(),
    ),
    /** Describes the refresh properties of a dataset. */
    describeDataSetRefreshProperties: bindOperation(
      describeDataSetRefreshPropertiesOperation(),
    ),
    /** Describes a data source. */
    describeDataSource: bindOperation(describeDataSourceOperation()),
    /** Describes the resource permissions for a data source. */
    describeDataSourcePermissions: bindOperation(
      describeDataSourcePermissionsOperation(),
    ),
    /** Describes a Amazon Q Business application that is linked to an Quick Sight account. */
    describeDefaultQBusinessApplication: bindOperation(
      describeDefaultQBusinessApplicationOperation(),
    ),
    /** Describes the full configuration of a DLP setting in an Amazon Web Services account. */
    describeDlpSetting: bindOperation(describeDlpSettingOperation()),
    /** Returns the full details of a flow for the latest version of the requested publish state. */
    describeFlow: bindOperation(describeFlowOperation()),
    /** Describes a folder. */
    describeFolder: bindOperation(describeFolderOperation()),
    /** Describes permissions for a folder. This call returns one page. Use describeFolderPermissionsPages to read subsequent pages. */
    describeFolderPermissions: bindOperation(
      describeFolderPermissionsOperationDefinition,
    ),
    /** Describes the folder resolved permissions. Permissions consists of both folder direct permissions and the inherited permissions from the ancestor folders. This call returns one page. Use describeFolderResolvedPermissionsPages to read subsequent pages. */
    describeFolderResolvedPermissions: bindOperation(
      describeFolderResolvedPermissionsOperationDefinition,
    ),
    /** Returns an Amazon Quick Sight group's description and Amazon Resource Name (ARN). */
    describeGroup: bindOperation(describeGroupOperation()),
    /** Use the DescribeGroupMembership operation to determine if a user is a member of the specified group. If the user exists and is a member of the specified group, an associated GroupMember object is returned. */
    describeGroupMembership: bindOperation(describeGroupMembershipOperation()),
    /** Describes an existing IAM policy assignment, as specified by the assignment name. */
    describeIAMPolicyAssignment: bindOperation(
      describeIAMPolicyAssignmentOperation(),
    ),
    /** Describes an inbound connector. */
    describeInboundConnector: bindOperation(
      describeInboundConnectorOperation(),
    ),
    /** Describes a SPICE ingestion. */
    describeIngestion: bindOperation(describeIngestionOperation()),
    /** Provides a summary and status of IP rules. */
    describeIpRestriction: bindOperation(describeIpRestrictionOperation()),
    /** Describes all customer managed key registrations in a Quick Sight account. */
    describeKeyRegistration: bindOperation(describeKeyRegistrationOperation()),
    /** Describes a knowledge base. */
    describeKnowledgeBase: bindOperation(describeKnowledgeBaseOperation()),
    /** Describes the resource permissions for a knowledge base. */
    describeKnowledgeBasePermissions: bindOperation(
      describeKnowledgeBasePermissionsOperation(),
    ),
    /** Describes the refresh schedule for an Amazon Quick Sight knowledge base, including the schedule's frequency, start time, and state. */
    describeKnowledgeBaseRefreshSchedule: bindOperation(
      describeKnowledgeBaseRefreshScheduleOperation(),
    ),
    /** Describes the properties of an existing limits profile. */
    describeLimitsProfile: bindOperation(describeLimitsProfileOperation()),
    /** Describes the current namespace. */
    describeNamespace: bindOperation(describeNamespaceOperation()),
    /** Describes an OAuthClientApplication. */
    describeOAuthClientApplication: bindOperation(
      describeOAuthClientApplicationOperation(),
    ),
    /** Describes a personalization configuration. */
    describeQPersonalizationConfiguration: bindOperation(
      describeQPersonalizationConfigurationOperation(),
    ),
    /** Describes the state of a Quick Sight Q Search configuration. */
    describeQuickSightQSearchConfiguration: bindOperation(
      describeQuickSightQSearchConfigurationOperation(),
    ),
    /** Provides a summary of a refresh schedule. */
    describeRefreshSchedule: bindOperation(describeRefreshScheduleOperation()),
    /** Describes the service role configuration for your Amazon Quick Sight account. */
    describeResourcePermissions: bindOperation(
      describeResourcePermissionsOperation(),
    ),
    /** Describes all custom permissions that are mapped to a role. */
    describeRoleCustomPermission: bindOperation(
      describeRoleCustomPermissionOperation(),
    ),
    /** Describes the self-upgrade configuration for a Quick account. */
    describeSelfUpgradeConfiguration: bindOperation(
      describeSelfUpgradeConfigurationOperation(),
    ),
    /** Describes an Amazon QuickSight space. */
    describeSpace: bindOperation(describeSpaceOperation()),
    /** Describes the permissions for an Amazon QuickSight space. */
    describeSpacePermissions: bindOperation(
      describeSpacePermissionsOperation(),
    ),
    /** Describes a template's metadata. */
    describeTemplate: bindOperation(describeTemplateOperation()),
    /** Describes the template alias for a template. */
    describeTemplateAlias: bindOperation(describeTemplateAliasOperation()),
    /** Provides a detailed description of the definition of a template. */
    describeTemplateDefinition: bindOperation(
      describeTemplateDefinitionOperation(),
    ),
    /** Describes read and write permissions on a template. */
    describeTemplatePermissions: bindOperation(
      describeTemplatePermissionsOperation(),
    ),
    /** Describes a theme. */
    describeTheme: bindOperation(describeThemeOperation()),
    /** Describes the alias for a theme. */
    describeThemeAlias: bindOperation(describeThemeAliasOperation()),
    /** Describes the read and write permissions for a theme. */
    describeThemePermissions: bindOperation(
      describeThemePermissionsOperation(),
    ),
    /** Describes a topic. */
    describeTopic: bindOperation(describeTopicOperation()),
    /** Describes the permissions of a topic. */
    describeTopicPermissions: bindOperation(
      describeTopicPermissionsOperation(),
    ),
    /** Describes the permissions of a topic. */
    describeTopicPermissionsV2: bindOperation(
      describeTopicPermissionsV2Operation(),
    ),
    /** Describes the status of a topic refresh. */
    describeTopicRefresh: bindOperation(describeTopicRefreshOperation()),
    /** Deletes a topic refresh schedule. */
    describeTopicRefreshSchedule: bindOperation(
      describeTopicRefreshScheduleOperation(),
    ),
    /** Describes a Q topic. */
    describeTopicV2: bindOperation(describeTopicV2Operation()),
    /** Returns information about a user, given the user name. */
    describeUser: bindOperation(describeUserOperation()),
    /** Describes a VPC connection. */
    describeVPCConnection: bindOperation(describeVPCConnectionOperation()),
    /** Generates an embed URL that you can use to embed an Quick dashboard or visual in your website, without having to register any reader users. Before you use this action, make sure that you have configured the dashboards and permissions. */
    generateEmbedUrlForAnonymousUser: bindOperation(
      generateEmbedUrlForAnonymousUserOperation(),
    ),
    /** Generates an embed URL that you can use to embed an Quick experience in your website. This action can be used for any type of user registered in an Quick account. Before you use this action, make sure that you have configured the relevant Quick resource and permissions. */
    generateEmbedUrlForRegisteredUser: bindOperation(
      generateEmbedUrlForRegisteredUserOperation(),
    ),
    /** Generates an embed URL that you can use to embed an Amazon Quick Sight experience in your website. This action can be used for any type of user that is registered in an Amazon Quick Sight account that uses IAM Identity Center for authentication. This API requires identity-enhanced IAM Role sessions for the authenticated user that the API call is being made for. */
    generateEmbedUrlForRegisteredUserWithIdentity: bindOperation(
      generateEmbedUrlForRegisteredUserWithIdentityOperation(),
    ),
    /** Generates a temporary session URL and authorization code(bearer token) that you can use to embed an Amazon Quick Sight read-only dashboard in your website or application. Before you use this command, make sure that you have configured the dashboards and permissions. */
    getDashboardEmbedUrl: bindOperation(getDashboardEmbedUrlOperation()),
    /** Retrieves the metadata of a flow, not including its definition specifying the steps. */
    getFlowMetadata: bindOperation(getFlowMetadataOperation()),
    /** Get permissions for a flow. */
    getFlowPermissions: bindOperation(getFlowPermissionsOperation()),
    /** Retrieves the identity context for a Quick Sight user in a specified namespace, allowing you to obtain identity tokens that can be used with identity-enhanced IAM role sessions to call identity-aware APIs. */
    getIdentityContext: bindOperation(getIdentityContextOperation()),
    /** Describes the policy of the specified type that an Amazon Quick Sight principal has. If the principal has no policy of that type, the response contains no policy details. */
    getPolicyAssignment: bindOperation(getPolicyAssignmentOperation()),
    /** Generates a session URL and authorization code that you can use to embed the Amazon Amazon Quick Sight console in your web server code. Use GetSessionEmbedUrl where you want to provide an authoring portal that allows users to create data sources, datasets, analyses, and dashboards. The users who access an embedded Amazon Quick Sight console need belong to the author or admin security cohort. If you want to restrict permissions to some of these features, add a custom permissions profile to the user with the UpdateUser API operation. Use RegisterUser API operation to add a new user with a custom permission profile attached. For more information, see the following sections in the Quick User Guide: */
    getSessionEmbedUrl: bindOperation(getSessionEmbedUrlOperation()),
    /** Lists the access control applications in a Quick Sight account in the current Amazon Web Services Region. You can filter the results by namespace. Quick Sight paginates the results. To retrieve additional results, use the NextToken parameter. This call returns one page. Use listAccessControlApplicationsPages to read subsequent pages. */
    listAccessControlApplications: bindOperation(
      listAccessControlApplicationsOperationDefinition,
    ),
    /** Lists all action connectors in the specified Amazon Web Services account. Returns summary information for each connector including its name, type, creation time, and status. This call returns one page. Use listActionConnectorsPages to read subsequent pages. */
    listActionConnectors: bindOperation(
      listActionConnectorsOperationDefinition,
    ),
    /** Lists all agents in an Amazon QuickSight account. */
    listAgents: bindOperation(listAgentsOperation()),
    /** Lists Amazon Quick Sight analyses that exist in the specified Amazon Web Services account. This call returns one page. Use listAnalysesPages to read subsequent pages. */
    listAnalyses: bindOperation(listAnalysesOperationDefinition),
    /** Lists all approval policies in the specified Quick Sight account. The results are paginated. If the response includes a NextToken value, pass it in a subsequent call to retrieve the next set of results. This call returns one page. Use listApprovalPoliciesPages to read subsequent pages. */
    listApprovalPolicies: bindOperation(
      listApprovalPoliciesOperationDefinition,
    ),
    /** Lists the apps in an Amazon Web Services account. Results are paginated; use the NextToken parameter to retrieve additional results. This call returns one page. Use listAppsPages to read subsequent pages. */
    listApps: bindOperation(listAppsOperationDefinition),
    /** Lists all asset bundle export jobs that have been taken place in the last 14 days. Jobs created more than 14 days ago are deleted forever and are not returned. If you are using the same job ID for multiple jobs, ListAssetBundleExportJobs only returns the most recent job that uses the repeated job ID. This call returns one page. Use listAssetBundleExportJobsPages to read subsequent pages. */
    listAssetBundleExportJobs: bindOperation(
      listAssetBundleExportJobsOperationDefinition,
    ),
    /** Lists all asset bundle import jobs that have taken place in the last 14 days. Jobs created more than 14 days ago are deleted forever and are not returned. If you are using the same job ID for multiple jobs, ListAssetBundleImportJobs only returns the most recent job that uses the repeated job ID. This call returns one page. Use listAssetBundleImportJobsPages to read subsequent pages. */
    listAssetBundleImportJobs: bindOperation(
      listAssetBundleImportJobsOperationDefinition,
    ),
    /** Lists all brands in an Quick Sight account. This call returns one page. Use listBrandsPages to read subsequent pages. */
    listBrands: bindOperation(listBrandsOperationDefinition),
    /** Returns a list of all the custom permissions profiles. This call returns one page. Use listCustomPermissionsPages to read subsequent pages. */
    listCustomPermissions: bindOperation(
      listCustomPermissionsOperationDefinition,
    ),
    /** Lists all the versions of the dashboards in the Amazon Quick Sight subscription. This call returns one page. Use listDashboardVersionsPages to read subsequent pages. */
    listDashboardVersions: bindOperation(
      listDashboardVersionsOperationDefinition,
    ),
    /** Lists dashboards in an Amazon Web Services account. This call returns one page. Use listDashboardsPages to read subsequent pages. */
    listDashboards: bindOperation(listDashboardsOperationDefinition),
    /** Lists all of the datasets belonging to the current Amazon Web Services account in an Amazon Web Services Region. This call returns one page. Use listDataSetsPages to read subsequent pages. */
    listDataSets: bindOperation(listDataSetsOperationDefinition),
    /** Lists data sources in current Amazon Web Services Region that belong to this Amazon Web Services account. This call returns one page. Use listDataSourcesPages to read subsequent pages. */
    listDataSources: bindOperation(listDataSourcesOperationDefinition),
    /** Lists all DLP settings in an Amazon Web Services account. This call returns one page. Use listDlpSettingsPages to read subsequent pages. */
    listDlpSettings: bindOperation(listDlpSettingsOperationDefinition),
    /** Lists flows in an Amazon Web Services account. This call returns one page. Use listFlowsPages to read subsequent pages. */
    listFlows: bindOperation(listFlowsOperationDefinition),
    /** List all assets (DASHBOARD, ANALYSIS, and DATASET) in a folder. This call returns one page. Use listFolderMembersPages to read subsequent pages. */
    listFolderMembers: bindOperation(listFolderMembersOperationDefinition),
    /** Lists all folders in an account. This call returns one page. Use listFoldersPages to read subsequent pages. */
    listFolders: bindOperation(listFoldersOperationDefinition),
    /** List all folders that a resource is a member of. This call returns one page. Use listFoldersForResourcePages to read subsequent pages. */
    listFoldersForResource: bindOperation(
      listFoldersForResourceOperationDefinition,
    ),
    /** Lists member users in a group. This call returns one page. Use listGroupMembershipsPages to read subsequent pages. */
    listGroupMemberships: bindOperation(
      listGroupMembershipsOperationDefinition,
    ),
    /** Lists all user groups in Amazon Quick Sight. This call returns one page. Use listGroupsPages to read subsequent pages. */
    listGroups: bindOperation(listGroupsOperationDefinition),
    /** Lists the IAM policy assignments in the current Amazon Quick Sight account. This call returns one page. Use listIAMPolicyAssignmentsPages to read subsequent pages. */
    listIAMPolicyAssignments: bindOperation(
      listIAMPolicyAssignmentsOperationDefinition,
    ),
    /** Lists all of the IAM policy assignments, including the Amazon Resource Names (ARNs), for the IAM policies assigned to the specified user and group, or groups that the user belongs to. This call returns one page. Use listIAMPolicyAssignmentsForUserPages to read subsequent pages. */
    listIAMPolicyAssignmentsForUser: bindOperation(
      listIAMPolicyAssignmentsForUserOperationDefinition,
    ),
    /** Lists all services and authorized targets that the Quick Sight IAM Identity Center application can access. */
    listIdentityPropagationConfigs: bindOperation(
      listIdentityPropagationConfigsOperation(),
    ),
    /** Lists the access control applications that are associated with an inbound connector. Quick Sight paginates the results. To retrieve additional results, use the NextToken parameter. This call returns one page. Use listInboundConnectorApplicationAssociationsPages to read subsequent pages. */
    listInboundConnectorApplicationAssociations: bindOperation(
      listInboundConnectorApplicationAssociationsOperationDefinition,
    ),
    /** Lists the inbound connectors in a Quick Sight account. You can filter the results by connector type. Quick Sight paginates the results. To retrieve additional results, use the NextToken parameter. This call returns one page. Use listInboundConnectorsPages to read subsequent pages. */
    listInboundConnectors: bindOperation(
      listInboundConnectorsOperationDefinition,
    ),
    /** Lists the history of SPICE ingestions for a dataset. Limited to 5 TPS per user and 25 TPS per account. This call returns one page. Use listIngestionsPages to read subsequent pages. */
    listIngestions: bindOperation(listIngestionsOperationDefinition),
    /** Lists the refresh schedules for an Amazon Quick Sight knowledge base. Currently, a knowledge base can have only one refresh schedule, so the list contains at most one schedule. Results are paginated. To retrieve the next page of results, use the NextToken value from the previous response. This call returns one page. Use listKnowledgeBaseRefreshSchedulesPages to read subsequent pages. */
    listKnowledgeBaseRefreshSchedules: bindOperation(
      listKnowledgeBaseRefreshSchedulesOperationDefinition,
    ),
    /** Lists all knowledge bases in an Amazon QuickSight account. This call returns one page. Use listKnowledgeBasesPages to read subsequent pages. */
    listKnowledgeBases: bindOperation(listKnowledgeBasesOperationDefinition),
    /** Lists all limits profiles in an Amazon Quick Sight account. Results are paginated. Use the maxResults parameter to limit the number of results returned in a single call, and use the nextToken parameter to retrieve the next page of results. This call returns one page. Use listLimitsProfilesPages to read subsequent pages. */
    listLimitsProfiles: bindOperation(listLimitsProfilesOperationDefinition),
    /** Lists the namespaces for the specified Amazon Web Services account. This operation doesn't list deleted namespaces. This call returns one page. Use listNamespacesPages to read subsequent pages. */
    listNamespaces: bindOperation(listNamespacesOperationDefinition),
    /** Lists all OAuthClientApplications in the current Amazon Web Services Region that belong to this Amazon Web Services account. This call returns one page. Use listOAuthClientApplicationsPages to read subsequent pages. */
    listOAuthClientApplications: bindOperation(
      listOAuthClientApplicationsOperationDefinition,
    ),
    /** Lists the Amazon Quick Sight principals that have a governance policy. This operation returns paginated results. A page can contain fewer results than MaxResults, or none, and still include a NextToken. Continue to call the operation until the response doesn't include a NextToken. We recommend that you use pagination to make sure that the operation returns quickly and successfully. This call returns one page. Use listPrincipalsForPolicyPages to read subsequent pages. */
    listPrincipalsForPolicy: bindOperation(
      listPrincipalsForPolicyOperationDefinition,
    ),
    /** Lists the refresh schedules of a dataset. Each dataset can have up to 5 schedules. */
    listRefreshSchedules: bindOperation(listRefreshSchedulesOperation()),
    /** Lists all groups that are associated with a role. This call returns one page. Use listRoleMembershipsPages to read subsequent pages. */
    listRoleMemberships: bindOperation(listRoleMembershipsOperationDefinition),
    /** Lists all self-upgrade requests for a Quick account. */
    listSelfUpgrades: bindOperation(listSelfUpgradesOperation()),
    /** Lists the resources in an Amazon QuickSight space. */
    listSpaceResources: bindOperation(listSpaceResourcesOperation()),
    /** Lists all Amazon QuickSight spaces in an Amazon Web Services account. */
    listSpaces: bindOperation(listSpacesOperation()),
    /** Lists the tags assigned to a resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Lists all the aliases of a template. This call returns one page. Use listTemplateAliasesPages to read subsequent pages. */
    listTemplateAliases: bindOperation(listTemplateAliasesOperationDefinition),
    /** Lists all the versions of the templates in the current Amazon Quick Sight account. This call returns one page. Use listTemplateVersionsPages to read subsequent pages. */
    listTemplateVersions: bindOperation(
      listTemplateVersionsOperationDefinition,
    ),
    /** Lists all the templates in the current Amazon Quick Sight account. This call returns one page. Use listTemplatesPages to read subsequent pages. */
    listTemplates: bindOperation(listTemplatesOperationDefinition),
    /** Lists all the aliases of a theme. */
    listThemeAliases: bindOperation(listThemeAliasesOperation()),
    /** Lists all the versions of the themes in the current Amazon Web Services account. This call returns one page. Use listThemeVersionsPages to read subsequent pages. */
    listThemeVersions: bindOperation(listThemeVersionsOperationDefinition),
    /** Lists all the themes in the current Amazon Web Services account. This call returns one page. Use listThemesPages to read subsequent pages. */
    listThemes: bindOperation(listThemesOperationDefinition),
    /** Lists all of the refresh schedules for a topic. */
    listTopicRefreshSchedules: bindOperation(
      listTopicRefreshSchedulesOperation(),
    ),
    /** Lists all reviewed answers for a Q Topic. */
    listTopicReviewedAnswers: bindOperation(
      listTopicReviewedAnswersOperation(),
    ),
    /** Lists all of the topics within an account. This call returns one page. Use listTopicsPages to read subsequent pages. */
    listTopics: bindOperation(listTopicsOperationDefinition),
    /** Lists all of the Q topics in the specified Amazon Web Services account in an Amazon Web Services Region. This call returns one page. Use listTopicsV2Pages to read subsequent pages. */
    listTopicsV2: bindOperation(listTopicsV2OperationDefinition),
    /** Lists the Amazon Quick Sight groups that an Amazon Quick Sight user is a member of. This call returns one page. Use listUserGroupsPages to read subsequent pages. */
    listUserGroups: bindOperation(listUserGroupsOperationDefinition),
    /** Returns a list of all of the Amazon Quick Sight users belonging to this account. This call returns one page. Use listUsersPages to read subsequent pages. */
    listUsers: bindOperation(listUsersOperationDefinition),
    /** Lists per-user index capacity consumption for an account. */
    listUsersIndexCapacity: bindOperation(listUsersIndexCapacityOperation()),
    /** Lists all of the VPC connections in the current set Amazon Web Services Region of an Amazon Web Services account. This call returns one page. Use listVPCConnectionsPages to read subsequent pages. */
    listVPCConnections: bindOperation(listVPCConnectionsOperationDefinition),
    /** Predicts existing visuals or generates new visuals to answer a given query. */
    predictQAResults: bindOperation(predictQAResultsOperation()),
    /** Creates or updates the dataset refresh properties for the dataset. */
    putDataSetRefreshProperties: bindOperation(
      putDataSetRefreshPropertiesOperation(),
    ),
    /** Assigns a governance policy to an Amazon Quick Sight principal. A principal can have one policy of each policy type. If the principal already has a policy of the same type, this operation replaces it. */
    putPolicyAssignment: bindOperation(putPolicyAssignmentOperation()),
    /** Creates an Amazon Quick Sight user whose identity is associated with the Identity and Access Management (IAM) identity or role specified in the request. When you register a new user from the Quick Sight API, Quick Sight generates a registration URL. The user accesses this registration URL to create their account. Quick Sight doesn't send a registration email to users who are registered from the Quick Sight API. If you want new users to receive a registration email, then add those users in the Quick Sight console. For more information on registering a new user in the Quick Sight console, see Inviting users to access Quick Sight. */
    registerUser: bindOperation(registerUserOperation()),
    /** Restores an analysis. */
    restoreAnalysis: bindOperation(restoreAnalysisOperation()),
    /** Searches for action connectors in the specified Amazon Web Services account using filters. You can search by connector name, type, or user permissions. This call returns one page. Use searchActionConnectorsPages to read subsequent pages. */
    searchActionConnectors: bindOperation(
      searchActionConnectorsOperationDefinition,
    ),
    /** Searches for agents based on specified filters. */
    searchAgents: bindOperation(searchAgentsOperation()),
    /** Searches for analyses that belong to the user specified in the filter. This call returns one page. Use searchAnalysesPages to read subsequent pages. */
    searchAnalyses: bindOperation(searchAnalysesOperationDefinition),
    /** Searches for apps in an Amazon Web Services account using the specified filters. This operation is eventually consistent; the results might not reflect very recent updates. Results are paginated; use the NextToken parameter to retrieve additional results. This call returns one page. Use searchAppsPages to read subsequent pages. */
    searchApps: bindOperation(searchAppsOperationDefinition),
    /** Searches for dashboards that belong to a user. This call returns one page. Use searchDashboardsPages to read subsequent pages. */
    searchDashboards: bindOperation(searchDashboardsOperationDefinition),
    /** Use the SearchDataSets operation to search for datasets that belong to an account. This call returns one page. Use searchDataSetsPages to read subsequent pages. */
    searchDataSets: bindOperation(searchDataSetsOperationDefinition),
    /** Use the SearchDataSources operation to search for data sources that belong to an account. This call returns one page. Use searchDataSourcesPages to read subsequent pages. */
    searchDataSources: bindOperation(searchDataSourcesOperationDefinition),
    /** Search for the flows in an Amazon Web Services account. This call returns one page. Use searchFlowsPages to read subsequent pages. */
    searchFlows: bindOperation(searchFlowsOperationDefinition),
    /** Searches the subfolders in a folder. This call returns one page. Use searchFoldersPages to read subsequent pages. */
    searchFolders: bindOperation(searchFoldersOperationDefinition),
    /** Use the SearchGroups operation to search groups in a specified Quick Sight namespace using the supplied filters. This call returns one page. Use searchGroupsPages to read subsequent pages. */
    searchGroups: bindOperation(searchGroupsOperationDefinition),
    /** Searches for a subset of knowledge bases based on specified filters. This call returns one page. Use searchKnowledgeBasesPages to read subsequent pages. */
    searchKnowledgeBases: bindOperation(
      searchKnowledgeBasesOperationDefinition,
    ),
    /** Searches for Amazon QuickSight spaces that match the specified filters. */
    searchSpaces: bindOperation(searchSpacesOperation()),
    /** Searches for any Q topic that exists in an Quick account. This call returns one page. Use searchTopicsPages to read subsequent pages. */
    searchTopics: bindOperation(searchTopicsOperationDefinition),
    /** Searches for any Q topic that exists in an Amazon Web Services account. This call returns one page. Use searchTopicsV2Pages to read subsequent pages. */
    searchTopicsV2: bindOperation(searchTopicsV2OperationDefinition),
    /** Starts an Asset Bundle export job. */
    startAssetBundleExportJob: bindOperation(
      startAssetBundleExportJobOperation(),
    ),
    /** Starts an Asset Bundle import job. */
    startAssetBundleImportJob: bindOperation(
      startAssetBundleImportJobOperation(),
    ),
    /** Starts a new job for a specified automation. The job runs the automation with the provided input payload. */
    startAutomationJob: bindOperation(startAutomationJobOperation()),
    /** Starts an asynchronous job that generates a snapshot of a dashboard's output. You can request one or several of the following format configurations in each API call. */
    startDashboardSnapshotJob: bindOperation(
      startDashboardSnapshotJobOperation(),
    ),
    /** Starts an asynchronous job that runs an existing dashboard schedule and sends the dashboard snapshot through email. */
    startDashboardSnapshotJobSchedule: bindOperation(
      startDashboardSnapshotJobScheduleOperation(),
    ),
    /** Assigns one or more tags (key-value pairs) to the specified Amazon Quick Sight resource. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes a tag or tags from a resource. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates an access control application. You can change its name, description, status, IdP settings such as the client ID and issuer URL, and its Quick Sight authentication settings such as redirect URIs. */
    updateAccessControlApplication: bindOperation(
      updateAccessControlApplicationOperation(),
    ),
    /** Updates the Amazon Web Services Secrets Manager secret ARNs of an IdP-provided client secret. You can add, replace, or remove the ARN for a Region, but you can't remove the last remaining Region. To remove it, delete the client secret. */
    updateAccessControlApplicationSecret: bindOperation(
      updateAccessControlApplicationSecretOperation(),
    ),
    /** Applies a custom permissions profile to an account. */
    updateAccountCustomPermission: bindOperation(
      updateAccountCustomPermissionOperation(),
    ),
    /** Updates Amazon Quick Sight customizations. Currently, the only customization that you can use is a theme. */
    updateAccountCustomization: bindOperation(
      updateAccountCustomizationOperation(),
    ),
    /** Updates the Amazon Quick Sight settings in your Amazon Web Services account. */
    updateAccountSettings: bindOperation(updateAccountSettingsOperation()),
    /** Updates an existing action connector with new configuration details, authentication settings, or enabled actions. You can modify the connector's name, description, authentication configuration, and which actions are enabled. For more information, https://docs.aws.amazon.com/quicksuite/latest/userguide/quick-action-auth.html. */
    updateActionConnector: bindOperation(updateActionConnectorOperation()),
    /** Updates the permissions for an action connector by granting or revoking access for specific users and groups. You can control who can view, use, or manage the action connector. */
    updateActionConnectorPermissions: bindOperation(
      updateActionConnectorPermissionsOperation(),
    ),
    /** Updates an existing agent. */
    updateAgent: bindOperation(updateAgentOperation()),
    /** Updates the resource permissions for an agent. */
    updateAgentPermissions: bindOperation(updateAgentPermissionsOperation()),
    /** Updates an analysis in Amazon Quick Sight */
    updateAnalysis: bindOperation(updateAnalysisOperation()),
    /** Updates the read and write permissions for an analysis. */
    updateAnalysisPermissions: bindOperation(
      updateAnalysisPermissionsOperation(),
    ),
    /** Updates the resource permissions for an app. You can grant or revoke permissions and, optionally, change the app's visibility. */
    updateAppPermissions: bindOperation(updateAppPermissionsOperation()),
    /** Updates an Quick application with a token exchange grant. This operation only supports Quick applications that are registered with IAM Identity Center. */
    updateApplicationWithTokenExchangeGrant: bindOperation(
      updateApplicationWithTokenExchangeGrantOperation(),
    ),
    /** Updates an approval policy in Quick Sight. */
    updateApprovalPolicy: bindOperation(updateApprovalPolicyOperation()),
    /** Updates a brand. */
    updateBrand: bindOperation(updateBrandOperation()),
    /** Updates a brand assignment. */
    updateBrandAssignment: bindOperation(updateBrandAssignmentOperation()),
    /** Updates the published version of a brand. */
    updateBrandPublishedVersion: bindOperation(
      updateBrandPublishedVersionOperation(),
    ),
    /** Updates a custom permissions profile. */
    updateCustomPermissions: bindOperation(updateCustomPermissionsOperation()),
    /** Updates a dashboard in an Amazon Web Services account. */
    updateDashboard: bindOperation(updateDashboardOperation()),
    /** Updates the linked analyses on a dashboard. */
    updateDashboardLinks: bindOperation(updateDashboardLinksOperation()),
    /** Updates read and write permissions on a dashboard. */
    updateDashboardPermissions: bindOperation(
      updateDashboardPermissionsOperation(),
    ),
    /** Updates the published version of a dashboard. */
    updateDashboardPublishedVersion: bindOperation(
      updateDashboardPublishedVersionOperation(),
    ),
    /** Updates a Dashboard QA configuration. */
    updateDashboardsQAConfiguration: bindOperation(
      updateDashboardsQAConfigurationOperation(),
    ),
    /** Updates a dataset. Partial updates are not supported by this operation. */
    updateDataSet: bindOperation(updateDataSetOperation()),
    /** Updates the permissions on a dataset. */
    updateDataSetPermissions: bindOperation(
      updateDataSetPermissionsOperation(),
    ),
    /** Updates a data source. */
    updateDataSource: bindOperation(updateDataSourceOperation()),
    /** Updates the permissions to a data source. */
    updateDataSourcePermissions: bindOperation(
      updateDataSourcePermissionsOperation(),
    ),
    /** Updates a Amazon Q Business application that is linked to a Quick Sight account. */
    updateDefaultQBusinessApplication: bindOperation(
      updateDefaultQBusinessApplicationOperation(),
    ),
    /** Updates an existing DLP setting configuration in an Amazon Web Services account. Fields that are omitted from the request retain their current values. */
    updateDlpSetting: bindOperation(updateDlpSettingOperation()),
    /** Updates an existing flow. Supply only the fields you want to change. Updates both DRAFT and PUBLISHED versions. When FlowDefinition is provided, all existing steps are replaced with the new definition. */
    updateFlow: bindOperation(updateFlowOperation()),
    /** Updates permissions against principals on a flow. */
    updateFlowPermissions: bindOperation(updateFlowPermissionsOperation()),
    /** Updates the name of a folder. */
    updateFolder: bindOperation(updateFolderOperation()),
    /** Updates permissions of a folder. */
    updateFolderPermissions: bindOperation(updateFolderPermissionsOperation()),
    /** Changes a group description. */
    updateGroup: bindOperation(updateGroupOperation()),
    /** Updates an existing IAM policy assignment. This operation updates only the optional parameter or parameters that are specified in the request. This overwrites all of the users included in Identities. */
    updateIAMPolicyAssignment: bindOperation(
      updateIAMPolicyAssignmentOperation(),
    ),
    /** Adds or updates services and authorized targets to configure what the Quick Sight IAM Identity Center application can access. */
    updateIdentityPropagationConfig: bindOperation(
      updateIdentityPropagationConfigOperation(),
    ),
    /** Updates an inbound connector. You can change its name, description, status, and configuration. You can't change the connector type after the connector is created. */
    updateInboundConnector: bindOperation(updateInboundConnectorOperation()),
    /** Associates access control applications with an inbound connector, disassociates them from it, or both. You can add up to 20 associations and remove up to 20 associations in each request. An inbound connector supports up to 6,000 associations. */
    updateInboundConnectorApplicationAssociations: bindOperation(
      updateInboundConnectorApplicationAssociationsOperation(),
    ),
    /** Updates the content and status of IP rules. Traffic from a source is allowed when the source satisfies either the IpRestrictionRule, VpcIdRestrictionRule, or VpcEndpointIdRestrictionRule. To use this operation, you must provide the entire map of rules. You can use the DescribeIpRestriction operation to get the current rule map. */
    updateIpRestriction: bindOperation(updateIpRestrictionOperation()),
    /** Updates a customer managed key in a Quick Sight account. */
    updateKeyRegistration: bindOperation(updateKeyRegistrationOperation()),
    /** Updates the properties of an existing knowledge base. */
    updateKnowledgeBase: bindOperation(updateKnowledgeBaseOperation()),
    /** Updates the resource permissions for a knowledge base. */
    updateKnowledgeBasePermissions: bindOperation(
      updateKnowledgeBasePermissionsOperation(),
    ),
    /** Updates the refresh schedule for an Amazon Quick Sight knowledge base. Use this operation to change how often the knowledge base refreshes, or to enable or disable the schedule. Specify the schedule by its ScheduleId. The operation changes only the fields that you provide. Any field that you omit keeps its existing value. */
    updateKnowledgeBaseRefreshSchedule: bindOperation(
      updateKnowledgeBaseRefreshScheduleOperation(),
    ),
    /** Updates the properties of an existing limits profile. */
    updateLimitsProfile: bindOperation(updateLimitsProfileOperation()),
    /** Updates an OAuthClientApplication. */
    updateOAuthClientApplication: bindOperation(
      updateOAuthClientApplicationOperation(),
    ),
    /** This API controls public sharing settings for your entire Quick Sight account, affecting data security and access. When you enable public sharing: */
    updatePublicSharingSettings: bindOperation(
      updatePublicSharingSettingsOperation(),
    ),
    /** Updates a personalization configuration. */
    updateQPersonalizationConfiguration: bindOperation(
      updateQPersonalizationConfigurationOperation(),
    ),
    /** Updates the state of a Quick Sight Q Search configuration. */
    updateQuickSightQSearchConfiguration: bindOperation(
      updateQuickSightQSearchConfigurationOperation(),
    ),
    /** Updates a refresh schedule for a dataset. */
    updateRefreshSchedule: bindOperation(updateRefreshScheduleOperation()),
    /** Updates the service role configuration that Amazon Quick Sight uses to access resources in your Amazon Web Services account. To use this operation, you must have the quicksight:UpdateResourcePermissions and iam:PassRole permissions. */
    updateResourcePermissions: bindOperation(
      updateResourcePermissionsOperation(),
    ),
    /** Updates the custom permissions that are associated with a role. */
    updateRoleCustomPermission: bindOperation(
      updateRoleCustomPermissionOperation(),
    ),
    /** Updates the SPICE capacity configuration for a Quick Sight account. */
    updateSPICECapacityConfiguration: bindOperation(
      updateSPICECapacityConfigurationOperation(),
    ),
    /** Updates a self-upgrade request for a Quick user by approving, denying, or verifying the request. */
    updateSelfUpgrade: bindOperation(updateSelfUpgradeOperation()),
    /** Updates the self-upgrade configuration for a Quick account. */
    updateSelfUpgradeConfiguration: bindOperation(
      updateSelfUpgradeConfigurationOperation(),
    ),
    /** Updates the metadata of an Amazon QuickSight space. */
    updateSpace: bindOperation(updateSpaceOperation()),
    /** Updates the permissions for an Amazon QuickSight space. */
    updateSpacePermissions: bindOperation(updateSpacePermissionsOperation()),
    /** Adds or removes resources from an Amazon QuickSight space. */
    updateSpaceResources: bindOperation(updateSpaceResourcesOperation()),
    /** Updates a template from an existing Amazon Quick Sight analysis or another template. */
    updateTemplate: bindOperation(updateTemplateOperation()),
    /** Updates the template alias of a template. */
    updateTemplateAlias: bindOperation(updateTemplateAliasOperation()),
    /** Updates the resource permissions for a template. */
    updateTemplatePermissions: bindOperation(
      updateTemplatePermissionsOperation(),
    ),
    /** Updates a theme. */
    updateTheme: bindOperation(updateThemeOperation()),
    /** Updates an alias of a theme. */
    updateThemeAlias: bindOperation(updateThemeAliasOperation()),
    /** Updates the resource permissions for a theme. Permissions apply to the action to grant or revoke permissions on, for example "quicksight:DescribeTheme". */
    updateThemePermissions: bindOperation(updateThemePermissionsOperation()),
    /** Updates a topic. */
    updateTopic: bindOperation(updateTopicOperation()),
    /** Updates the permissions of a topic. */
    updateTopicPermissions: bindOperation(updateTopicPermissionsOperation()),
    /** Updates the permissions of a topic. */
    updateTopicPermissionsV2: bindOperation(
      updateTopicPermissionsV2Operation(),
    ),
    /** Updates a topic refresh schedule. */
    updateTopicRefreshSchedule: bindOperation(
      updateTopicRefreshScheduleOperation(),
    ),
    /** Updates the definition of a Q topic. */
    updateTopicV2: bindOperation(updateTopicV2Operation()),
    /** Updates an Amazon Quick Sight user. */
    updateUser: bindOperation(updateUserOperation()),
    /** Updates a custom permissions profile for a user. */
    updateUserCustomPermission: bindOperation(
      updateUserCustomPermissionOperation(),
    ),
    /** Updates a VPC connection. */
    updateVPCConnection: bindOperation(updateVPCConnectionOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeFolderPermissionsPages: bindOperationPages(
      describeFolderPermissionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeFolderResolvedPermissionsPages: bindOperationPages(
      describeFolderResolvedPermissionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAccessControlApplicationsPages: bindOperationPages(
      listAccessControlApplicationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listActionConnectorsPages: bindOperationPages(
      listActionConnectorsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAnalysesPages: bindOperationPages(listAnalysesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApprovalPoliciesPages: bindOperationPages(
      listApprovalPoliciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAppsPages: bindOperationPages(listAppsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAssetBundleExportJobsPages: bindOperationPages(
      listAssetBundleExportJobsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAssetBundleImportJobsPages: bindOperationPages(
      listAssetBundleImportJobsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBrandsPages: bindOperationPages(listBrandsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listCustomPermissionsPages: bindOperationPages(
      listCustomPermissionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDashboardVersionsPages: bindOperationPages(
      listDashboardVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDashboardsPages: bindOperationPages(listDashboardsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDataSetsPages: bindOperationPages(listDataSetsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDataSourcesPages: bindOperationPages(
      listDataSourcesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDlpSettingsPages: bindOperationPages(
      listDlpSettingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFlowsPages: bindOperationPages(listFlowsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFolderMembersPages: bindOperationPages(
      listFolderMembersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFoldersPages: bindOperationPages(listFoldersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFoldersForResourcePages: bindOperationPages(
      listFoldersForResourceOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGroupMembershipsPages: bindOperationPages(
      listGroupMembershipsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listGroupsPages: bindOperationPages(listGroupsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIAMPolicyAssignmentsPages: bindOperationPages(
      listIAMPolicyAssignmentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIAMPolicyAssignmentsForUserPages: bindOperationPages(
      listIAMPolicyAssignmentsForUserOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInboundConnectorApplicationAssociationsPages: bindOperationPages(
      listInboundConnectorApplicationAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInboundConnectorsPages: bindOperationPages(
      listInboundConnectorsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIngestionsPages: bindOperationPages(listIngestionsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listKnowledgeBaseRefreshSchedulesPages: bindOperationPages(
      listKnowledgeBaseRefreshSchedulesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listKnowledgeBasesPages: bindOperationPages(
      listKnowledgeBasesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLimitsProfilesPages: bindOperationPages(
      listLimitsProfilesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listNamespacesPages: bindOperationPages(listNamespacesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listOAuthClientApplicationsPages: bindOperationPages(
      listOAuthClientApplicationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPrincipalsForPolicyPages: bindOperationPages(
      listPrincipalsForPolicyOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRoleMembershipsPages: bindOperationPages(
      listRoleMembershipsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTemplateAliasesPages: bindOperationPages(
      listTemplateAliasesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTemplateVersionsPages: bindOperationPages(
      listTemplateVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTemplatesPages: bindOperationPages(listTemplatesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listThemeVersionsPages: bindOperationPages(
      listThemeVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listThemesPages: bindOperationPages(listThemesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTopicsPages: bindOperationPages(listTopicsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTopicsV2Pages: bindOperationPages(listTopicsV2OperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUserGroupsPages: bindOperationPages(listUserGroupsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUsersPages: bindOperationPages(listUsersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listVPCConnectionsPages: bindOperationPages(
      listVPCConnectionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchActionConnectorsPages: bindOperationPages(
      searchActionConnectorsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchAnalysesPages: bindOperationPages(searchAnalysesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchAppsPages: bindOperationPages(searchAppsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchDashboardsPages: bindOperationPages(
      searchDashboardsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchDataSetsPages: bindOperationPages(searchDataSetsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchDataSourcesPages: bindOperationPages(
      searchDataSourcesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchFlowsPages: bindOperationPages(searchFlowsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchFoldersPages: bindOperationPages(searchFoldersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchGroupsPages: bindOperationPages(searchGroupsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchKnowledgeBasesPages: bindOperationPages(
      searchKnowledgeBasesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchTopicsPages: bindOperationPages(searchTopicsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchTopicsV2Pages: bindOperationPages(searchTopicsV2OperationDefinition),
  };
});
