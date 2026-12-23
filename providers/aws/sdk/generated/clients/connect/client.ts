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
  ActivateEvaluationFormRequest,
  ActivateEvaluationFormResponseContent,
  AssociateAnalyticsDataSetRequest,
  AssociateAnalyticsDataSetResponseContent,
  AssociateApprovedOriginRequest,
  AssociateBotRequest,
  AssociateContactWithUserRequest,
  AssociateDefaultVocabularyRequest,
  AssociateEmailAddressAliasRequest,
  AssociateFlowRequest,
  AssociateHoursOfOperationsRequest,
  AssociateInstanceStorageConfigRequest,
  AssociateInstanceStorageConfigResponseContent,
  AssociateLambdaFunctionRequest,
  AssociateLexBotRequest,
  AssociatePhoneNumberContactFlowRequest,
  AssociateQueueEmailAddressesRequest,
  AssociateQueueQuickConnectsRequest,
  AssociateRoutingProfileQueuesRequest,
  AssociateSecurityKeyRequest,
  AssociateSecurityKeyResponseContent,
  AssociateSecurityProfilesRequest,
  AssociateTrafficDistributionGroupUserRequest,
  AssociateUserProficienciesRequest,
  AssociateWorkspaceRequest,
  AssociateWorkspaceResponseContent,
  BatchAssociateAnalyticsDataSetRequest,
  BatchAssociateAnalyticsDataSetResponseContent,
  BatchCreateDataTableValueRequest,
  BatchCreateDataTableValueResponseContent,
  BatchDeleteDataTableValueRequest,
  BatchDeleteDataTableValueResponseContent,
  BatchDescribeDataTableValueRequest,
  BatchDescribeDataTableValueResponseContent,
  BatchDisassociateAnalyticsDataSetRequest,
  BatchDisassociateAnalyticsDataSetResponseContent,
  BatchGetAttachedFileMetadataRequest,
  BatchGetAttachedFileMetadataResponseContent,
  BatchGetFlowAssociationRequest,
  BatchGetFlowAssociationResponseContent,
  BatchPutContactRequest,
  BatchPutContactResponseContent,
  BatchUpdateDataTableValueRequest,
  BatchUpdateDataTableValueResponseContent,
  ClaimPhoneNumberRequest,
  ClaimPhoneNumberResponseContent,
  CompleteAttachedFileUploadRequest,
  ConditionalOperationFailedException,
  ConflictException,
  ContactFlowNotPublishedException,
  ContactNotFoundException,
  ContactNotTerminatedException,
  CreateAgentStatusRequest,
  CreateAgentStatusResponseContent,
  CreateAnalyticsDashboardRequest,
  CreateAnalyticsDashboardResponseContent,
  CreateAnalyticsWidgetRequest,
  CreateAnalyticsWidgetResponseContent,
  CreateAttachedFileRequest,
  CreateAttachedFileResponseContent,
  CreateAuthCodeRequest,
  CreateAuthCodeResponseContent,
  CreateContactFlowAliasRequest,
  CreateContactFlowAliasResponseContent,
  CreateContactFlowModuleAliasRequest,
  CreateContactFlowModuleAliasResponseContent,
  CreateContactFlowModuleRequest,
  CreateContactFlowModuleResponseContent,
  CreateContactFlowModuleVersionRequest,
  CreateContactFlowModuleVersionResponseContent,
  CreateContactFlowRequest,
  CreateContactFlowResponseContent,
  CreateContactFlowVersionRequest,
  CreateContactFlowVersionResponseContent,
  CreateContactRequest,
  CreateContactResponseContent,
  CreateDataTableAttributeRequest,
  CreateDataTableAttributeResponseContent,
  CreateDataTableRequest,
  CreateDataTableResponseContent,
  CreateEmailAddressRequest,
  CreateEmailAddressResponseContent,
  CreateEvaluationFormRequest,
  CreateEvaluationFormResponseContent,
  CreateExtractionDefinitionRequest,
  CreateExtractionDefinitionResponseContent,
  CreateHoursOfOperationOverrideRequest,
  CreateHoursOfOperationOverrideResponseContent,
  CreateHoursOfOperationRequest,
  CreateHoursOfOperationResponseContent,
  CreateInstanceRequest,
  CreateInstanceResponseContent,
  CreateIntegrationAssociationRequest,
  CreateIntegrationAssociationResponseContent,
  CreateMetricRequest,
  CreateMetricResponseContent,
  CreateNotificationRequest,
  CreateNotificationResponseContent,
  CreateParticipantRequest,
  CreateParticipantResponseContent,
  CreatePersistentContactAssociationRequest,
  CreatePersistentContactAssociationResponseContent,
  CreatePredefinedAttributeRequest,
  CreatePromptRequest,
  CreatePromptResponseContent,
  CreatePushNotificationRegistrationRequest,
  CreatePushNotificationRegistrationResponseContent,
  CreateQueueRequest,
  CreateQueueResponseContent,
  CreateQuickConnectRequest,
  CreateQuickConnectResponseContent,
  CreateRoutingProfileRequest,
  CreateRoutingProfileResponseContent,
  CreateRuleRequest,
  CreateRuleResponseContent,
  CreateSecurityProfileRequest,
  CreateSecurityProfileResponseContent,
  CreateTaskTemplateRequest,
  CreateTaskTemplateResponseContent,
  CreateTestCaseRequest,
  CreateTestCaseResponseContent,
  CreateTrafficDistributionGroupRequest,
  CreateTrafficDistributionGroupResponseContent,
  CreateUseCaseRequest,
  CreateUseCaseResponseContent,
  CreateUserHierarchyGroupRequest,
  CreateUserHierarchyGroupResponseContent,
  CreateUserRequest,
  CreateUserResponseContent,
  CreateViewRequest,
  CreateViewResponseContent,
  CreateViewVersionRequest,
  CreateViewVersionResponseContent,
  CreateVocabularyRequest,
  CreateVocabularyResponseContent,
  CreateWorkspacePageRequest,
  CreateWorkspaceRequest,
  CreateWorkspaceResponseContent,
  DeactivateEvaluationFormRequest,
  DeactivateEvaluationFormResponseContent,
  DeleteAllEntitySessionsRequest,
  DeleteAnalyticsDashboardRequest,
  DeleteAnalyticsWidgetRequest,
  DeleteAttachedFileRequest,
  DeleteContactDataRequest,
  DeleteContactEvaluationRequest,
  DeleteContactFlowAliasRequest,
  DeleteContactFlowModuleAliasRequest,
  DeleteContactFlowModuleRequest,
  DeleteContactFlowModuleVersionRequest,
  DeleteContactFlowRequest,
  DeleteContactFlowVersionRequest,
  DeleteDataTableAttributeRequest,
  DeleteDataTableAttributeResponseContent,
  DeleteDataTableRequest,
  DeleteEmailAddressRequest,
  DeleteEvaluationFormRequest,
  DeleteExtractionDefinitionRequest,
  DeleteHoursOfOperationOverrideRequest,
  DeleteHoursOfOperationRequest,
  DeleteInstanceRequest,
  DeleteIntegrationAssociationRequest,
  DeleteMetricRequest,
  DeleteNotificationRequest,
  DeletePredefinedAttributeRequest,
  DeletePromptRequest,
  DeletePushNotificationRegistrationRequest,
  DeleteQueueRequest,
  DeleteQuickConnectRequest,
  DeleteRoutingProfileRequest,
  DeleteRuleRequest,
  DeleteSecurityProfileRequest,
  DeleteSessionRequest,
  DeleteTaskTemplateRequest,
  DeleteTestCaseRequest,
  DeleteTrafficDistributionGroupRequest,
  DeleteUseCaseRequest,
  DeleteUserHierarchyGroupRequest,
  DeleteUserRequest,
  DeleteViewRequest,
  DeleteViewVersionRequest,
  DeleteVocabularyRequest,
  DeleteVocabularyResponseContent,
  DeleteWorkspaceMediaRequest,
  DeleteWorkspacePageRequest,
  DeleteWorkspaceRequest,
  DescribeAgentStatusRequest,
  DescribeAgentStatusResponseContent,
  DescribeAnalyticsDashboardRequest,
  DescribeAnalyticsDashboardResponseContent,
  DescribeAnalyticsWidgetRequest,
  DescribeAnalyticsWidgetResponseContent,
  DescribeAttachedFilesConfigurationRequest,
  DescribeAttachedFilesConfigurationResponseContent,
  DescribeAuthenticationProfileRequest,
  DescribeAuthenticationProfileResponseContent,
  DescribeContactEvaluationRequest,
  DescribeContactEvaluationResponseContent,
  DescribeContactFlowAliasRequest,
  DescribeContactFlowAliasResponseContent,
  DescribeContactFlowModuleAliasRequest,
  DescribeContactFlowModuleAliasResponseContent,
  DescribeContactFlowModuleRequest,
  DescribeContactFlowModuleResponseContent,
  DescribeContactFlowRequest,
  DescribeContactFlowResponseContent,
  DescribeContactRequest,
  DescribeContactResponseContent,
  DescribeDataTableAttributeRequest,
  DescribeDataTableAttributeResponseContent,
  DescribeDataTableRequest,
  DescribeDataTableResponseContent,
  DescribeEmailAddressRequest,
  DescribeEmailAddressResponseContent,
  DescribeEvaluationFormRequest,
  DescribeEvaluationFormResponseContent,
  DescribeExtractionDefinitionRequest,
  DescribeExtractionDefinitionResponseContent,
  DescribeHoursOfOperationOverrideRequest,
  DescribeHoursOfOperationOverrideResponseContent,
  DescribeHoursOfOperationRequest,
  DescribeHoursOfOperationResponseContent,
  DescribeInstanceAttributeRequest,
  DescribeInstanceAttributeResponseContent,
  DescribeInstanceRequest,
  DescribeInstanceResponseContent,
  DescribeInstanceStorageConfigRequest,
  DescribeInstanceStorageConfigResponseContent,
  DescribeMetricRequest,
  DescribeMetricResponseContent,
  DescribeNotificationRequest,
  DescribeNotificationResponseContent,
  DescribePhoneNumberRequest,
  DescribePhoneNumberResponseContent,
  DescribePredefinedAttributeRequest,
  DescribePredefinedAttributeResponseContent,
  DescribePromptRequest,
  DescribePromptResponseContent,
  DescribeQueueRequest,
  DescribeQueueResponseContent,
  DescribeQuickConnectRequest,
  DescribeQuickConnectResponseContent,
  DescribeRoutingProfileRequest,
  DescribeRoutingProfileResponseContent,
  DescribeRuleRequest,
  DescribeRuleResponseContent,
  DescribeSecurityProfileRequest,
  DescribeSecurityProfileResponseContent,
  DescribeTestCaseRequest,
  DescribeTestCaseResponseContent,
  DescribeTrafficDistributionGroupRequest,
  DescribeTrafficDistributionGroupResponseContent,
  DescribeUserHierarchyGroupRequest,
  DescribeUserHierarchyGroupResponseContent,
  DescribeUserHierarchyStructureRequest,
  DescribeUserHierarchyStructureResponseContent,
  DescribeUserRequest,
  DescribeUserResponseContent,
  DescribeViewRequest,
  DescribeViewResponseContent,
  DescribeVocabularyRequest,
  DescribeVocabularyResponseContent,
  DescribeWorkspaceRequest,
  DescribeWorkspaceResponseContent,
  DestinationNotAllowedException,
  DisassociateAnalyticsDataSetRequest,
  DisassociateApprovedOriginRequest,
  DisassociateBotRequest,
  DisassociateEmailAddressAliasRequest,
  DisassociateFlowRequest,
  DisassociateHoursOfOperationsRequest,
  DisassociateInstanceStorageConfigRequest,
  DisassociateLambdaFunctionRequest,
  DisassociateLexBotRequest,
  DisassociatePhoneNumberContactFlowRequest,
  DisassociateQueueEmailAddressesRequest,
  DisassociateQueueQuickConnectsRequest,
  DisassociateRoutingProfileQueuesRequest,
  DisassociateSecurityKeyRequest,
  DisassociateSecurityProfilesRequest,
  DisassociateTrafficDistributionGroupUserRequest,
  DisassociateUserProficienciesRequest,
  DisassociateWorkspaceRequest,
  DisassociateWorkspaceResponseContent,
  DismissUserContactRequest,
  DuplicateResourceException,
  EvaluateDataTableValuesRequest,
  EvaluateDataTableValuesResponseContent,
  GetAttachedFileRequest,
  GetAttachedFileResponseContent,
  GetContactAttributesRequest,
  GetContactAttributesResponseContent,
  GetContactMetricsRequest,
  GetContactMetricsResponseContent,
  GetCrossRegionRoutingRequest,
  GetCrossRegionRoutingResponseContent,
  GetCurrentMetricDataRequest,
  GetCurrentMetricDataResponseContent,
  GetCurrentUserDataRequest,
  GetCurrentUserDataResponseContent,
  GetEffectiveHoursOfOperationsRequest,
  GetEffectiveHoursOfOperationsResponseContent,
  GetEvaluationFormValidationRequest,
  GetEvaluationFormValidationResponseContent,
  GetFederationTokenRequest,
  GetFederationTokenResponseContent,
  GetFlowAssociationRequest,
  GetFlowAssociationResponseContent,
  GetMetricDataRequest,
  GetMetricDataResponseContent,
  GetMetricDataV2Request,
  GetMetricDataV2ResponseContent,
  GetPromptFileRequest,
  GetPromptFileResponseContent,
  GetTaskTemplateRequest,
  GetTaskTemplateResponseContent,
  GetTestCaseExecutionSummaryRequest,
  GetTestCaseExecutionSummaryResponseContent,
  GetTrafficDistributionRequest,
  GetTrafficDistributionResponseContent,
  IdempotencyException,
  ImportPhoneNumberRequest,
  ImportPhoneNumberResponseContent,
  ImportWorkspaceMediaRequest,
  InternalServiceException,
  InvalidActiveRegionException,
  InvalidContactFlowException,
  InvalidContactFlowModuleException,
  InvalidParameterException,
  InvalidRequestException,
  InvalidTestCaseException,
  LimitExceededException,
  ListAgentStatusesResponseContent,
  ListAgentStatusRequest,
  ListAnalyticsDashboardsRequest,
  ListAnalyticsDashboardsResponseContent,
  ListAnalyticsDataAssociationsRequest,
  ListAnalyticsDataAssociationsResponseContent,
  ListAnalyticsDataLakeDataSetsRequest,
  ListAnalyticsDataLakeDataSetsResponseContent,
  ListAnalyticsWidgetsRequest,
  ListAnalyticsWidgetsResponseContent,
  ListApprovedOriginsRequest,
  ListApprovedOriginsResponseContent,
  ListAssociatedContactsRequest,
  ListAssociatedContactsResponseContent,
  ListAttachedFilesConfigurationsRequest,
  ListAttachedFilesConfigurationsResponseContent,
  ListAuthenticationProfilesRequest,
  ListAuthenticationProfilesResponseContent,
  ListBotsRequest,
  ListBotsResponseContent,
  ListChildHoursOfOperationsRequest,
  ListChildHoursOfOperationsResponseContent,
  ListContactEvaluationsRequest,
  ListContactEvaluationsResponseContent,
  ListContactFlowAliasesRequest,
  ListContactFlowAliasesResponseContent,
  ListContactFlowModuleAliasesRequest,
  ListContactFlowModuleAliasesResponseContent,
  ListContactFlowModulesRequest,
  ListContactFlowModulesResponseContent,
  ListContactFlowModuleVersionsRequest,
  ListContactFlowModuleVersionsResponseContent,
  ListContactFlowsRequest,
  ListContactFlowsResponseContent,
  ListContactFlowVersionsRequest,
  ListContactFlowVersionsResponseContent,
  ListContactReferencesRequest,
  ListContactReferencesResponseContent,
  ListDataTableAttributesRequest,
  ListDataTableAttributesResponseContent,
  ListDataTablePrimaryValuesRequest,
  ListDataTablePrimaryValuesResponseContent,
  ListDataTablesRequest,
  ListDataTablesResponseContent,
  ListDataTableValuesRequest,
  ListDataTableValuesResponseContent,
  ListDefaultVocabulariesRequest,
  ListDefaultVocabulariesResponseContent,
  ListEntitySecurityProfilesRequest,
  ListEntitySecurityProfilesResponseContent,
  ListEvaluationFormAIVersionsRequest,
  ListEvaluationFormAIVersionsResponseContent,
  ListEvaluationFormsRequest,
  ListEvaluationFormsResponseContent,
  ListEvaluationFormVersionsRequest,
  ListEvaluationFormVersionsResponseContent,
  ListExtractionDefinitionsRequest,
  ListExtractionDefinitionsResponseContent,
  ListFlowAssociationsRequest,
  ListFlowAssociationsResponseContent,
  ListHoursOfOperationOverridesRequest,
  ListHoursOfOperationOverridesResponseContent,
  ListHoursOfOperationsRequest,
  ListHoursOfOperationsResponseContent,
  ListInstanceAttributesRequest,
  ListInstanceAttributesResponseContent,
  ListInstanceStorageConfigsRequest,
  ListInstanceStorageConfigsResponseContent,
  ListInstancesRequest,
  ListInstancesResponseContent,
  ListIntegrationAssociationsRequest,
  ListIntegrationAssociationsResponseContent,
  ListLambdaFunctionsRequest,
  ListLambdaFunctionsResponseContent,
  ListLexBotsRequest,
  ListLexBotsResponseContent,
  ListMetricsRequest,
  ListMetricsResponseContent,
  ListNotificationsRequest,
  ListNotificationsResponseContent,
  ListPhoneNumbersRequest,
  ListPhoneNumbersResponseContent,
  ListPhoneNumbersV2Request,
  ListPhoneNumbersV2ResponseContent,
  ListPredefinedAttributesRequest,
  ListPredefinedAttributesResponseContent,
  ListPromptsRequest,
  ListPromptsResponseContent,
  ListQueueEmailAddressesRequest,
  ListQueueEmailAddressesResponseContent,
  ListQueueQuickConnectsRequest,
  ListQueueQuickConnectsResponseContent,
  ListQueuesRequest,
  ListQueuesResponseContent,
  ListQuickConnectsRequest,
  ListQuickConnectsResponseContent,
  ListRealtimeContactAnalysisSegmentsV2Request,
  ListRealtimeContactAnalysisSegmentsV2ResponseContent,
  ListReplicationFindingsRequest,
  ListReplicationFindingsResponseContent,
  ListRoutingProfileManualAssignmentQueuesRequest,
  ListRoutingProfileManualAssignmentQueuesResponseContent,
  ListRoutingProfileQueuesRequest,
  ListRoutingProfileQueuesResponseContent,
  ListRoutingProfilesRequest,
  ListRoutingProfilesResponseContent,
  ListRulesRequest,
  ListRulesResponseContent,
  ListSecurityKeysRequest,
  ListSecurityKeysResponseContent,
  ListSecurityProfileAIAgentsRequest,
  ListSecurityProfileAIAgentsResponseContent,
  ListSecurityProfileApplicationsRequest,
  ListSecurityProfileApplicationsResponseContent,
  ListSecurityProfileFlowModulesRequest,
  ListSecurityProfileFlowModulesResponseContent,
  ListSecurityProfilePermissionsRequest,
  ListSecurityProfilePermissionsResponseContent,
  ListSecurityProfilesRequest,
  ListSecurityProfilesResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListTaskTemplatesRequest,
  ListTaskTemplatesResponseContent,
  ListTestCaseExecutionRecordsRequest,
  ListTestCaseExecutionRecordsResponseContent,
  ListTestCaseExecutionsRequest,
  ListTestCaseExecutionsResponseContent,
  ListTestCasesRequest,
  ListTestCasesResponseContent,
  ListTrafficDistributionGroupsRequest,
  ListTrafficDistributionGroupsResponseContent,
  ListTrafficDistributionGroupUsersRequest,
  ListTrafficDistributionGroupUsersResponseContent,
  ListUseCasesRequest,
  ListUseCasesResponseContent,
  ListUserHierarchyGroupsRequest,
  ListUserHierarchyGroupsResponseContent,
  ListUserNotificationsRequest,
  ListUserNotificationsResponseContent,
  ListUserProficienciesRequest,
  ListUserProficienciesResponseContent,
  ListUsersRequest,
  ListUsersResponseContent,
  ListViewsRequest,
  ListViewsResponseContent,
  ListViewVersionsRequest,
  ListViewVersionsResponseContent,
  ListWorkspaceMediaRequest,
  ListWorkspaceMediaResponseContent,
  ListWorkspacePagesRequest,
  ListWorkspacePagesResponseContent,
  ListWorkspacesRequest,
  ListWorkspacesResponseContent,
  MaximumResultReturnedException,
  MonitorContactRequest,
  MonitorContactResponseContent,
  OutboundContactNotPermittedException,
  OutputTypeNotFoundException,
  PauseContactRequest,
  PropertyValidationException,
  PutUserStatusRequest,
  ReleasePhoneNumberRequest,
  ReplicateInstanceRequest,
  ReplicateInstanceResponseContent,
  ResourceConflictException,
  ResourceInUseException,
  ResourceNotFoundException,
  ResourceNotReadyException,
  ResumeContactRecordingRequest,
  ResumeContactRequest,
  SearchAgentStatusesRequest,
  SearchAgentStatusesResponseContent,
  SearchAnalyticsDashboardsRequest,
  SearchAnalyticsDashboardsResponseContent,
  SearchAnalyticsWidgetsRequest,
  SearchAnalyticsWidgetsResponseContent,
  SearchAvailablePhoneNumbersRequest,
  SearchAvailablePhoneNumbersResponseContent,
  SearchContactEvaluationsRequest,
  SearchContactEvaluationsResponseContent,
  SearchContactFlowModulesRequest,
  SearchContactFlowModulesResponseContent,
  SearchContactFlowsRequest,
  SearchContactFlowsResponseContent,
  SearchContactsRequest,
  SearchContactsResponseContent,
  SearchDataTablesRequest,
  SearchDataTablesResponseContent,
  SearchEmailAddressesRequest,
  SearchEmailAddressesResponseContent,
  SearchEvaluationFormsRequest,
  SearchEvaluationFormsResponseContent,
  SearchHoursOfOperationOverridesRequest,
  SearchHoursOfOperationOverridesResponseContent,
  SearchHoursOfOperationsRequest,
  SearchHoursOfOperationsResponseContent,
  SearchMetricsRequest,
  SearchMetricsResponseContent,
  SearchNotificationsRequest,
  SearchNotificationsResponseContent,
  SearchPredefinedAttributesRequest,
  SearchPredefinedAttributesResponseContent,
  SearchPromptsRequest,
  SearchPromptsResponseContent,
  SearchQueuesRequest,
  SearchQueuesResponseContent,
  SearchQuickConnectsRequest,
  SearchQuickConnectsResponseContent,
  SearchResourceTagsRequest,
  SearchResourceTagsResponseContent,
  SearchRoutingProfilesRequest,
  SearchRoutingProfilesResponseContent,
  SearchRulesRequest,
  SearchRulesResponseContent,
  SearchSecurityProfilesRequest,
  SearchSecurityProfilesResponseContent,
  SearchTestCasesRequest,
  SearchTestCasesResponseContent,
  SearchUserHierarchyGroupsRequest,
  SearchUserHierarchyGroupsResponseContent,
  SearchUsersRequest,
  SearchUsersResponseContent,
  SearchViewsRequest,
  SearchViewsResponseContent,
  SearchVocabulariesRequest,
  SearchVocabulariesResponseContent,
  SearchWorkspaceAssociationsRequest,
  SearchWorkspaceAssociationsResponseContent,
  SearchWorkspacesRequest,
  SearchWorkspacesResponseContent,
  SendChatIntegrationEventRequest,
  SendChatIntegrationEventResponseContent,
  SendOutboundEmailRequest,
  SendOutboundWebNotificationRequest,
  ServiceQuotaExceededException,
  StartAssistantContactRequest,
  StartAssistantContactResponseContent,
  StartAttachedFileUploadRequest,
  StartAttachedFileUploadResponseContent,
  StartChatContactRequest,
  StartChatContactResponseContent,
  StartContactConversationalAnalyticsJobRequest,
  StartContactConversationalAnalyticsJobResponseContent,
  StartContactEvaluationRequest,
  StartContactEvaluationResponseContent,
  StartContactMediaProcessingRequest,
  StartContactRecordingRequest,
  StartContactStreamingRequest,
  StartContactStreamingResponseContent,
  StartEmailContactRequest,
  StartEmailContactResponseContent,
  StartEvaluationFormValidationRequest,
  StartEvaluationFormValidationResponseContent,
  StartOutboundChatContactRequest,
  StartOutboundChatContactResponseContent,
  StartOutboundEmailContactRequest,
  StartOutboundEmailContactResponseContent,
  StartOutboundVoiceContactRequest,
  StartOutboundVoiceContactResponseContent,
  StartScreenSharingRequest,
  StartTaskContactRequest,
  StartTaskContactResponseContent,
  StartTestCaseExecutionRequest,
  StartTestCaseExecutionResponseContent,
  StartWebRTCContactRequest,
  StartWebRTCContactResponseContent,
  StopContactMediaProcessingRequest,
  StopContactRecordingRequest,
  StopContactRequest,
  StopContactStreamingRequest,
  StopTestCaseExecutionRequest,
  SubmitContactEvaluationRequest,
  SubmitContactEvaluationResponseContent,
  SuspendContactRecordingRequest,
  TagContactRequest,
  TagResourceRequest,
  ThrottlingException,
  TooManyRequestsException,
  TransferContactRequest,
  TransferContactResponseContent,
  UntagContactRequest,
  UntagResourceRequest,
  UpdateAgentStatusRequest,
  UpdateAnalyticsDashboardContentRequest,
  UpdateAnalyticsDashboardMetadataRequest,
  UpdateAnalyticsWidgetContentRequest,
  UpdateAnalyticsWidgetMetadataRequest,
  UpdateAttachedFilesConfigurationRequest,
  UpdateAttachedFilesConfigurationResponseContent,
  UpdateAuthenticationProfileRequest,
  UpdateContactAttributesRequest,
  UpdateContactEvaluationRequest,
  UpdateContactEvaluationResponseContent,
  UpdateContactFlowAliasRequest,
  UpdateContactFlowContentRequest,
  UpdateContactFlowMetadataRequest,
  UpdateContactFlowModuleAliasRequest,
  UpdateContactFlowModuleContentRequest,
  UpdateContactFlowModuleMetadataRequest,
  UpdateContactFlowNameRequest,
  UpdateContactRequest,
  UpdateContactRoutingDataRequest,
  UpdateContactScheduleRequest,
  UpdateContactTaskTemplateRequest,
  UpdateCrossRegionRoutingRequest,
  UpdateDataTableAttributeRequest,
  UpdateDataTableAttributeResponseContent,
  UpdateDataTableMetadataRequest,
  UpdateDataTableMetadataResponseContent,
  UpdateDataTablePrimaryValuesRequest,
  UpdateDataTablePrimaryValuesResponseContent,
  UpdateEmailAddressMetadataRequest,
  UpdateEmailAddressMetadataResponseContent,
  UpdateEvaluationFormRequest,
  UpdateEvaluationFormResponseContent,
  UpdateExtractionDefinitionRequest,
  UpdateHoursOfOperationOverrideRequest,
  UpdateHoursOfOperationRequest,
  UpdateInstanceAttributeRequest,
  UpdateInstanceStorageConfigRequest,
  UpdateMetricContentRequest,
  UpdateMetricMetadataRequest,
  UpdateNotificationContentRequest,
  UpdateOutboundEmailContactMessageRequest,
  UpdateOutboundEmailContactMessageResponseContent,
  UpdateParticipantAuthenticationRequest,
  UpdateParticipantRoleConfigRequest,
  UpdatePhoneNumberMetadataRequest,
  UpdatePhoneNumberRequest,
  UpdatePhoneNumberResponseContent,
  UpdatePredefinedAttributeRequest,
  UpdatePromptRequest,
  UpdatePromptResponseContent,
  UpdateQueueHoursOfOperationRequest,
  UpdateQueueMaxContactsRequest,
  UpdateQueueNameRequest,
  UpdateQueueOutboundCallerConfigRequest,
  UpdateQueueOutboundEmailConfigRequest,
  UpdateQueueStatusRequest,
  UpdateQuickConnectConfigRequest,
  UpdateQuickConnectNameRequest,
  UpdateRoutingProfileAgentAvailabilityTimerRequest,
  UpdateRoutingProfileConcurrencyRequest,
  UpdateRoutingProfileDefaultOutboundQueueRequest,
  UpdateRoutingProfileNameRequest,
  UpdateRoutingProfileQueuesRequest,
  UpdateRuleRequest,
  UpdateSecurityProfileRequest,
  UpdateTaskTemplateRequest,
  UpdateTaskTemplateResponseContent,
  UpdateTestCaseRequest,
  UpdateTrafficDistributionRequest,
  UpdateUserConfigRequest,
  UpdateUserHierarchyGroupNameRequest,
  UpdateUserHierarchyRequest,
  UpdateUserHierarchyStructureRequest,
  UpdateUserIdentityInfoRequest,
  UpdateUserNotificationStatusRequest,
  UpdateUserPhoneConfigRequest,
  UpdateUserProficienciesRequest,
  UpdateUserRoutingProfileRequest,
  UpdateUserSecurityProfilesRequest,
  UpdateViewContentRequest,
  UpdateViewContentResponseContent,
  UpdateViewMetadataRequest,
  UpdateWorkspaceMetadataRequest,
  UpdateWorkspacePageRequest,
  UpdateWorkspaceThemeRequest,
  UpdateWorkspaceVisibilityRequest,
  UserNotFoundException,
} from "./schemas.js";

export const connectService: AwsServiceDefinition = {
  service: "com.amazonaws.connect#AmazonConnectService",
  version: "2017-08-08",
  protocol: "restJson1",
  signingName: "connect",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://connect.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://connect.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://connect.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://connect.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://connect.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://connect.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://connect-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://connect.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://connect-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://connect-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://connect-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://connect-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://connect-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://connect.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://connect.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://connect.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://connect.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://connect.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://connect.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://connect-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://connect-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://connect-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://connect-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://connect-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://connect-fips.{region}.api.amazonwebservices.eu",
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

const connectErrorInternalServiceException = {
  name: "InternalServiceException",
  retryable: null,
  schema: InternalServiceException,
};

const connectErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: InvalidParameterException,
};

const connectErrorResourceConflictException = {
  name: "ResourceConflictException",
  retryable: null,
  schema: ResourceConflictException,
};

const connectErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const connectErrorThrottlingException = {
  name: "ThrottlingException",
  code: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const connectErrorInvalidRequestException = {
  name: "InvalidRequestException",
  retryable: null,
  schema: InvalidRequestException,
};

const connectErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const connectErrorLimitExceededException = {
  name: "LimitExceededException",
  code: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const connectErrorAccessDeniedException = {
  name: "AccessDeniedException",
  code: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const connectErrorIdempotencyException = {
  name: "IdempotencyException",
  retryable: null,
  schema: IdempotencyException,
};

const connectErrorConditionalOperationFailedException = {
  name: "ConditionalOperationFailedException",
  retryable: null,
  schema: ConditionalOperationFailedException,
};

const connectErrorDuplicateResourceException = {
  name: "DuplicateResourceException",
  retryable: null,
  schema: DuplicateResourceException,
};

const connectErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const connectErrorInvalidContactFlowException = {
  name: "InvalidContactFlowException",
  retryable: null,
  schema: InvalidContactFlowException,
};

const connectErrorInvalidContactFlowModuleException = {
  name: "InvalidContactFlowModuleException",
  retryable: null,
  schema: InvalidContactFlowModuleException,
};

const connectErrorPropertyValidationException = {
  name: "PropertyValidationException",
  retryable: null,
  schema: PropertyValidationException,
};

const connectErrorInvalidTestCaseException = {
  name: "InvalidTestCaseException",
  retryable: null,
  schema: InvalidTestCaseException,
};

const connectErrorResourceNotReadyException = {
  name: "ResourceNotReadyException",
  retryable: null,
  schema: ResourceNotReadyException,
};

const connectErrorResourceInUseException = {
  name: "ResourceInUseException",
  retryable: null,
  schema: ResourceInUseException,
};

const connectErrorTooManyRequestsException = {
  name: "TooManyRequestsException",
  retryable: null,
  schema: TooManyRequestsException,
};

const connectErrorContactNotTerminatedException = {
  name: "ContactNotTerminatedException",
  retryable: null,
  schema: ContactNotTerminatedException,
};

const connectErrorContactFlowNotPublishedException = {
  name: "ContactFlowNotPublishedException",
  retryable: null,
  schema: ContactFlowNotPublishedException,
};

const connectErrorUserNotFoundException = {
  name: "UserNotFoundException",
  retryable: null,
  schema: UserNotFoundException,
};

const connectErrorOutputTypeNotFoundException = {
  name: "OutputTypeNotFoundException",
  retryable: null,
  schema: OutputTypeNotFoundException,
};

const connectErrorInvalidActiveRegionException = {
  name: "InvalidActiveRegionException",
  retryable: null,
  schema: InvalidActiveRegionException,
};

const connectErrorMaximumResultReturnedException = {
  name: "MaximumResultReturnedException",
  retryable: null,
  schema: MaximumResultReturnedException,
};

const connectErrorDestinationNotAllowedException = {
  name: "DestinationNotAllowedException",
  code: "DestinationNotAllowedException",
  retryable: null,
  schema: DestinationNotAllowedException,
};

const connectErrorOutboundContactNotPermittedException = {
  name: "OutboundContactNotPermittedException",
  code: "OutboundContactNotPermittedException",
  retryable: null,
  schema: OutboundContactNotPermittedException,
};

const connectErrorContactNotFoundException = {
  name: "ContactNotFoundException",
  code: "ContactNotFoundException",
  retryable: null,
  schema: ContactNotFoundException,
};

const activateEvaluationFormOperation = () =>
  ({
    name: "ActivateEvaluationForm",
    method: "POST",
    path: "/evaluation-forms/:InstanceId/:EvaluationFormId/activate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ActivateEvaluationFormRequest.mapFields(
        pick(["EvaluationFormId", "InstanceId"]),
      ),
      payload: ActivateEvaluationFormRequest.mapFields(
        pick(["EvaluationFormVersion"]),
      ),
    },
    input: ActivateEvaluationFormRequest,
    output: ActivateEvaluationFormResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const associateAnalyticsDataSetOperation = () =>
  ({
    name: "AssociateAnalyticsDataSet",
    method: "PUT",
    path: "/analytics-data/instance/:InstanceId/association",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateAnalyticsDataSetRequest.mapFields(pick(["InstanceId"])),
      payload: AssociateAnalyticsDataSetRequest.mapFields(
        pick(["DataSetId", "TargetAccountId"]),
      ),
    },
    input: AssociateAnalyticsDataSetRequest,
    output: AssociateAnalyticsDataSetResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const associateApprovedOriginOperation = () =>
  ({
    name: "AssociateApprovedOrigin",
    method: "PUT",
    path: "/instance/:InstanceId/approved-origin",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateApprovedOriginRequest.mapFields(pick(["InstanceId"])),
      payload: AssociateApprovedOriginRequest.mapFields(
        pick(["Origin", "ClientToken"]),
      ),
    },
    input: AssociateApprovedOriginRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const associateBotOperation = () =>
  ({
    name: "AssociateBot",
    method: "PUT",
    path: "/instance/:InstanceId/bot",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateBotRequest.mapFields(pick(["InstanceId"])),
      payload: AssociateBotRequest.mapFields(
        pick(["LexV2Bot", "ClientToken", "LexBot"]),
      ),
    },
    input: AssociateBotRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const associateContactWithUserOperation = () =>
  ({
    name: "AssociateContactWithUser",
    method: "POST",
    path: "/contacts/:InstanceId/:ContactId/associate-user",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateContactWithUserRequest.mapFields(
        pick(["InstanceId", "ContactId"]),
      ),
      payload: AssociateContactWithUserRequest.mapFields(pick(["UserId"])),
    },
    input: AssociateContactWithUserRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const associateDefaultVocabularyOperation = () =>
  ({
    name: "AssociateDefaultVocabulary",
    method: "PUT",
    path: "/default-vocabulary/:InstanceId/:LanguageCode",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateDefaultVocabularyRequest.mapFields(
        pick(["LanguageCode", "InstanceId"]),
      ),
      payload: AssociateDefaultVocabularyRequest.mapFields(
        pick(["VocabularyId"]),
      ),
    },
    input: AssociateDefaultVocabularyRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const associateEmailAddressAliasOperation = () =>
  ({
    name: "AssociateEmailAddressAlias",
    method: "POST",
    path: "/email-addresses/:InstanceId/:EmailAddressId/associate-alias",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateEmailAddressAliasRequest.mapFields(
        pick(["InstanceId", "EmailAddressId"]),
      ),
      payload: AssociateEmailAddressAliasRequest.mapFields(
        pick(["AliasConfiguration", "ClientToken"]),
      ),
    },
    input: AssociateEmailAddressAliasRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorIdempotencyException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const associateFlowOperation = () =>
  ({
    name: "AssociateFlow",
    method: "PUT",
    path: "/flow-associations/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateFlowRequest.mapFields(pick(["InstanceId"])),
      payload: AssociateFlowRequest.mapFields(
        pick(["FlowId", "ResourceId", "ResourceType"]),
      ),
    },
    input: AssociateFlowRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const associateHoursOfOperationsOperation = () =>
  ({
    name: "AssociateHoursOfOperations",
    method: "POST",
    path: "/hours-of-operations/:InstanceId/:HoursOfOperationId/associate-hours",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateHoursOfOperationsRequest.mapFields(
        pick(["InstanceId", "HoursOfOperationId"]),
      ),
      payload: AssociateHoursOfOperationsRequest.mapFields(
        pick(["ParentHoursOfOperationConfigs"]),
      ),
    },
    input: AssociateHoursOfOperationsRequest,
    output: Empty(200),
    errors: [
      connectErrorConditionalOperationFailedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const associateInstanceStorageConfigOperation = () =>
  ({
    name: "AssociateInstanceStorageConfig",
    method: "PUT",
    path: "/instance/:InstanceId/storage-config",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateInstanceStorageConfigRequest.mapFields(
        pick(["InstanceId"]),
      ),
      payload: AssociateInstanceStorageConfigRequest.mapFields(
        pick(["StorageConfig", "ResourceType", "ClientToken"]),
      ),
    },
    input: AssociateInstanceStorageConfigRequest,
    output: AssociateInstanceStorageConfigResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const associateLambdaFunctionOperation = () =>
  ({
    name: "AssociateLambdaFunction",
    method: "PUT",
    path: "/instance/:InstanceId/lambda-function",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateLambdaFunctionRequest.mapFields(pick(["InstanceId"])),
      payload: AssociateLambdaFunctionRequest.mapFields(
        pick(["FunctionArn", "ClientToken"]),
      ),
    },
    input: AssociateLambdaFunctionRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const associateLexBotOperation = () =>
  ({
    name: "AssociateLexBot",
    method: "PUT",
    path: "/instance/:InstanceId/lex-bot",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateLexBotRequest.mapFields(pick(["InstanceId"])),
      payload: AssociateLexBotRequest.mapFields(
        pick(["ClientToken", "LexBot"]),
      ),
    },
    input: AssociateLexBotRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const associatePhoneNumberContactFlowOperation = () =>
  ({
    name: "AssociatePhoneNumberContactFlow",
    method: "PUT",
    path: "/phone-number/:PhoneNumberId/contact-flow",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociatePhoneNumberContactFlowRequest.mapFields(
        pick(["PhoneNumberId"]),
      ),
      payload: AssociatePhoneNumberContactFlowRequest.mapFields(
        pick(["InstanceId", "ContactFlowId"]),
      ),
    },
    input: AssociatePhoneNumberContactFlowRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const associateQueueEmailAddressesOperation = () =>
  ({
    name: "AssociateQueueEmailAddresses",
    method: "POST",
    path: "/queues/:InstanceId/:QueueId/associate-email-addresses",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateQueueEmailAddressesRequest.mapFields(
        pick(["InstanceId", "QueueId"]),
      ),
      payload: AssociateQueueEmailAddressesRequest.mapFields(
        pick(["ClientToken", "EmailAddressesConfig"]),
      ),
    },
    input: AssociateQueueEmailAddressesRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const associateQueueQuickConnectsOperation = () =>
  ({
    name: "AssociateQueueQuickConnects",
    method: "POST",
    path: "/queues/:InstanceId/:QueueId/associate-quick-connects",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateQueueQuickConnectsRequest.mapFields(
        pick(["InstanceId", "QueueId"]),
      ),
      payload: AssociateQueueQuickConnectsRequest.mapFields(
        pick(["QuickConnectIds"]),
      ),
    },
    input: AssociateQueueQuickConnectsRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const associateRoutingProfileQueuesOperation = () =>
  ({
    name: "AssociateRoutingProfileQueues",
    method: "POST",
    path: "/routing-profiles/:InstanceId/:RoutingProfileId/associate-queues",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateRoutingProfileQueuesRequest.mapFields(
        pick(["InstanceId", "RoutingProfileId"]),
      ),
      payload: AssociateRoutingProfileQueuesRequest.mapFields(
        pick(["ManualAssignmentQueueConfigs", "QueueConfigs"]),
      ),
    },
    input: AssociateRoutingProfileQueuesRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const associateSecurityKeyOperation = () =>
  ({
    name: "AssociateSecurityKey",
    method: "PUT",
    path: "/instance/:InstanceId/security-key",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateSecurityKeyRequest.mapFields(pick(["InstanceId"])),
      payload: AssociateSecurityKeyRequest.mapFields(
        pick(["ClientToken", "Key"]),
      ),
    },
    input: AssociateSecurityKeyRequest,
    output: AssociateSecurityKeyResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const associateSecurityProfilesOperation = () =>
  ({
    name: "AssociateSecurityProfiles",
    method: "POST",
    path: "/associate-security-profiles/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateSecurityProfilesRequest.mapFields(pick(["InstanceId"])),
      payload: AssociateSecurityProfilesRequest.mapFields(
        pick(["EntityType", "SecurityProfiles", "EntityArn"]),
      ),
    },
    input: AssociateSecurityProfilesRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConditionalOperationFailedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
    ],
  }) as const;

const associateTrafficDistributionGroupUserOperation = () =>
  ({
    name: "AssociateTrafficDistributionGroupUser",
    method: "PUT",
    path: "/traffic-distribution-group/:TrafficDistributionGroupId/user",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateTrafficDistributionGroupUserRequest.mapFields(
        pick(["TrafficDistributionGroupId"]),
      ),
      payload: AssociateTrafficDistributionGroupUserRequest.mapFields(
        pick(["InstanceId", "UserId"]),
      ),
    },
    input: AssociateTrafficDistributionGroupUserRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const associateUserProficienciesOperation = () =>
  ({
    name: "AssociateUserProficiencies",
    method: "POST",
    path: "/users/:InstanceId/:UserId/associate-proficiencies",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateUserProficienciesRequest.mapFields(
        pick(["InstanceId", "UserId"]),
      ),
      payload: AssociateUserProficienciesRequest.mapFields(
        pick(["UserProficiencies"]),
      ),
    },
    input: AssociateUserProficienciesRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const associateWorkspaceOperation = () =>
  ({
    name: "AssociateWorkspace",
    method: "POST",
    path: "/workspaces/:InstanceId/:WorkspaceId/associate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: AssociateWorkspaceRequest.mapFields(
        pick(["InstanceId", "WorkspaceId"]),
      ),
      payload: AssociateWorkspaceRequest.mapFields(pick(["ResourceArns"])),
    },
    input: AssociateWorkspaceRequest,
    output: AssociateWorkspaceResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const batchAssociateAnalyticsDataSetOperation = () =>
  ({
    name: "BatchAssociateAnalyticsDataSet",
    method: "PUT",
    path: "/analytics-data/instance/:InstanceId/associations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchAssociateAnalyticsDataSetRequest.mapFields(
        pick(["InstanceId"]),
      ),
      payload: BatchAssociateAnalyticsDataSetRequest.mapFields(
        pick(["DataSetIds", "TargetAccountId"]),
      ),
    },
    input: BatchAssociateAnalyticsDataSetRequest,
    output: BatchAssociateAnalyticsDataSetResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const batchCreateDataTableValueOperation = () =>
  ({
    name: "BatchCreateDataTableValue",
    method: "POST",
    path: "/data-tables/:InstanceId/:DataTableId/values/create",
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchCreateDataTableValueRequest.mapFields(
        pick(["InstanceId", "DataTableId"]),
      ),
      payload: BatchCreateDataTableValueRequest.mapFields(pick(["Values"])),
    },
    input: BatchCreateDataTableValueRequest,
    output: BatchCreateDataTableValueResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConflictException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const batchDeleteDataTableValueOperation = () =>
  ({
    name: "BatchDeleteDataTableValue",
    method: "POST",
    path: "/data-tables/:InstanceId/:DataTableId/values/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchDeleteDataTableValueRequest.mapFields(
        pick(["InstanceId", "DataTableId"]),
      ),
      payload: BatchDeleteDataTableValueRequest.mapFields(pick(["Values"])),
    },
    input: BatchDeleteDataTableValueRequest,
    output: BatchDeleteDataTableValueResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConflictException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const batchDescribeDataTableValueOperation = () =>
  ({
    name: "BatchDescribeDataTableValue",
    method: "POST",
    path: "/data-tables/:InstanceId/:DataTableId/values/describe",
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchDescribeDataTableValueRequest.mapFields(
        pick(["InstanceId", "DataTableId"]),
      ),
      payload: BatchDescribeDataTableValueRequest.mapFields(pick(["Values"])),
    },
    input: BatchDescribeDataTableValueRequest,
    output: BatchDescribeDataTableValueResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const batchDisassociateAnalyticsDataSetOperation = () =>
  ({
    name: "BatchDisassociateAnalyticsDataSet",
    method: "POST",
    path: "/analytics-data/instance/:InstanceId/associations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchDisassociateAnalyticsDataSetRequest.mapFields(
        pick(["InstanceId"]),
      ),
      payload: BatchDisassociateAnalyticsDataSetRequest.mapFields(
        pick(["DataSetIds", "TargetAccountId"]),
      ),
    },
    input: BatchDisassociateAnalyticsDataSetRequest,
    output: BatchDisassociateAnalyticsDataSetResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const batchGetAttachedFileMetadataOperation = () =>
  ({
    name: "BatchGetAttachedFileMetadata",
    method: "POST",
    path: "/attached-files/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchGetAttachedFileMetadataRequest.mapFields(
        pick(["InstanceId"]),
      ),
      query: BatchGetAttachedFileMetadataRequest.mapFields(
        pick(["AssociatedResourceArn"]),
      ).pipe(
        encodeKeys({
          AssociatedResourceArn: "associatedResourceArn",
        }),
      ),
      payload: BatchGetAttachedFileMetadataRequest.mapFields(pick(["FileIds"])),
    },
    input: BatchGetAttachedFileMetadataRequest,
    output: BatchGetAttachedFileMetadataResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const batchGetFlowAssociationOperation = () =>
  ({
    name: "BatchGetFlowAssociation",
    method: "POST",
    path: "/flow-associations-batch/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchGetFlowAssociationRequest.mapFields(pick(["InstanceId"])),
      payload: BatchGetFlowAssociationRequest.mapFields(
        pick(["ResourceIds", "ResourceType"]),
      ),
    },
    input: BatchGetFlowAssociationRequest,
    output: BatchGetFlowAssociationResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const batchPutContactOperation = () =>
  ({
    name: "BatchPutContact",
    method: "PUT",
    path: "/contact/batch/:InstanceId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchPutContactRequest.mapFields(pick(["InstanceId"])),
      payload: BatchPutContactRequest.mapFields(
        pick(["ContactDataRequestList", "ClientToken"]),
      ),
    },
    input: BatchPutContactRequest,
    output: BatchPutContactResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorIdempotencyException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
    ],
  }) as const;

const batchUpdateDataTableValueOperation = () =>
  ({
    name: "BatchUpdateDataTableValue",
    method: "POST",
    path: "/data-tables/:InstanceId/:DataTableId/values/update",
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchUpdateDataTableValueRequest.mapFields(
        pick(["InstanceId", "DataTableId"]),
      ),
      payload: BatchUpdateDataTableValueRequest.mapFields(pick(["Values"])),
    },
    input: BatchUpdateDataTableValueRequest,
    output: BatchUpdateDataTableValueResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConflictException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const claimPhoneNumberOperation = () =>
  ({
    name: "ClaimPhoneNumber",
    method: "POST",
    path: "/phone-number/claim",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ClaimPhoneNumberRequest.mapFields(
        pick([
          "InstanceId",
          "TargetArn",
          "PhoneNumber",
          "ClientToken",
          "Tags",
          "PhoneNumberDescription",
        ]),
      ),
    },
    input: ClaimPhoneNumberRequest,
    output: ClaimPhoneNumberResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorIdempotencyException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const completeAttachedFileUploadOperation = () =>
  ({
    name: "CompleteAttachedFileUpload",
    method: "POST",
    path: "/attached-files/:InstanceId/:FileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CompleteAttachedFileUploadRequest.mapFields(
        pick(["InstanceId", "FileId"]),
      ),
      query: CompleteAttachedFileUploadRequest.mapFields(
        pick(["AssociatedResourceArn"]),
      ).pipe(
        encodeKeys({
          AssociatedResourceArn: "associatedResourceArn",
        }),
      ),
    },
    input: CompleteAttachedFileUploadRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createAgentStatusOperation = () =>
  ({
    name: "CreateAgentStatus",
    method: "PUT",
    path: "/agent-status/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateAgentStatusRequest.mapFields(pick(["InstanceId"])),
      payload: CreateAgentStatusRequest.mapFields(
        pick(["Description", "DisplayOrder", "State", "Tags", "Name"]),
      ),
    },
    input: CreateAgentStatusRequest,
    output: CreateAgentStatusResponseContent,
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createAnalyticsDashboardOperation = () =>
  ({
    name: "CreateAnalyticsDashboard",
    method: "PUT",
    path: "/analytics-dashboards/:InstanceId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateAnalyticsDashboardRequest.mapFields(pick(["InstanceId"])),
      payload: CreateAnalyticsDashboardRequest.mapFields(
        pick([
          "Status",
          "Description",
          "TemplateVersion",
          "TemplateType",
          "Name",
          "Filters",
          "Widgets",
          "OwnerId",
          "DataSegments",
          "ClientToken",
          "FilterOptions",
          "Tags",
        ]),
      ),
    },
    input: CreateAnalyticsDashboardRequest,
    output: CreateAnalyticsDashboardResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createAnalyticsWidgetOperation = () =>
  ({
    name: "CreateAnalyticsWidget",
    method: "PUT",
    path: "/analytics-widgets/:InstanceId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateAnalyticsWidgetRequest.mapFields(pick(["InstanceId"])),
      payload: CreateAnalyticsWidgetRequest.mapFields(
        pick([
          "Status",
          "Description",
          "MetricConfiguration",
          "TemplateVersion",
          "TemplateType",
          "Presentation",
          "ClientToken",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateAnalyticsWidgetRequest,
    output: CreateAnalyticsWidgetResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createAttachedFileOperation = () =>
  ({
    name: "CreateAttachedFile",
    method: "PUT",
    path: "/attached-files/:InstanceId/files",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateAttachedFileRequest.mapFields(pick(["InstanceId"])),
      query: CreateAttachedFileRequest.mapFields(
        pick(["AssociatedResourceArn"]),
      ).pipe(
        encodeKeys({
          AssociatedResourceArn: "associatedResourceArn",
        }),
      ),
      payload: CreateAttachedFileRequest.mapFields(
        pick(["FileUseCaseType", "ClientToken", "FileSourceUri", "Tags"]),
      ),
    },
    input: CreateAttachedFileRequest,
    output: CreateAttachedFileResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createAuthCodeOperation = () =>
  ({
    name: "CreateAuthCode",
    method: "POST",
    path: "/auth/code/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateAuthCodeRequest.mapFields(pick(["InstanceId"])),
      payload: CreateAuthCodeRequest.mapFields(
        pick([
          "Scope",
          "MaxSessionDurationMinutes",
          "SessionInactivityDurationMinutes",
        ]),
      ),
    },
    input: CreateAuthCodeRequest,
    output: CreateAuthCodeResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createContactOperation = () =>
  ({
    name: "CreateContact",
    method: "PUT",
    path: "/contact/create-contact",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateContactRequest.mapFields(
        pick([
          "Description",
          "InstanceId",
          "Channel",
          "Attributes",
          "RelatedContactId",
          "UserInfo",
          "InitiateAs",
          "PreviousContactId",
          "Name",
          "InitiationMethod",
          "ExpiryDurationInMinutes",
          "References",
          "SegmentAttributes",
          "ClientToken",
        ]),
      ),
    },
    input: CreateContactRequest,
    output: CreateContactResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConflictException,
      connectErrorIdempotencyException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createContactFlowOperation = () =>
  ({
    name: "CreateContactFlow",
    method: "PUT",
    path: "/contact-flows/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateContactFlowRequest.mapFields(pick(["InstanceId"])),
      payload: CreateContactFlowRequest.mapFields(
        pick(["Status", "Type", "Description", "Content", "Tags", "Name"]),
      ),
    },
    input: CreateContactFlowRequest,
    output: CreateContactFlowResponseContent,
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidContactFlowException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createContactFlowAliasOperation = () =>
  ({
    name: "CreateContactFlowAlias",
    method: "PUT",
    path: "/contact-flows/:InstanceId/:ContactFlowId/alias",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateContactFlowAliasRequest.mapFields(
        pick(["InstanceId", "ContactFlowId"]),
      ),
      payload: CreateContactFlowAliasRequest.mapFields(
        pick(["Description", "ContactFlowVersion", "AliasName"]),
      ),
    },
    input: CreateContactFlowAliasRequest,
    output: CreateContactFlowAliasResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createContactFlowModuleOperation = () =>
  ({
    name: "CreateContactFlowModule",
    method: "PUT",
    path: "/contact-flow-modules/:InstanceId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateContactFlowModuleRequest.mapFields(pick(["InstanceId"])),
      payload: CreateContactFlowModuleRequest.mapFields(
        pick([
          "ExternalInvocationConfiguration",
          "Description",
          "Content",
          "ClientToken",
          "Tags",
          "Settings",
          "Name",
        ]),
      ),
    },
    input: CreateContactFlowModuleRequest,
    output: CreateContactFlowModuleResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorDuplicateResourceException,
      connectErrorIdempotencyException,
      connectErrorInternalServiceException,
      connectErrorInvalidContactFlowModuleException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createContactFlowModuleAliasOperation = () =>
  ({
    name: "CreateContactFlowModuleAlias",
    method: "PUT",
    path: "/contact-flow-modules/:InstanceId/:ContactFlowModuleId/alias",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateContactFlowModuleAliasRequest.mapFields(
        pick(["InstanceId", "ContactFlowModuleId"]),
      ),
      payload: CreateContactFlowModuleAliasRequest.mapFields(
        pick(["Description", "AliasName", "ContactFlowModuleVersion"]),
      ),
    },
    input: CreateContactFlowModuleAliasRequest,
    output: CreateContactFlowModuleAliasResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createContactFlowModuleVersionOperation = () =>
  ({
    name: "CreateContactFlowModuleVersion",
    method: "PUT",
    path: "/contact-flow-modules/:InstanceId/:ContactFlowModuleId/version",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateContactFlowModuleVersionRequest.mapFields(
        pick(["InstanceId", "ContactFlowModuleId"]),
      ),
      payload: CreateContactFlowModuleVersionRequest.mapFields(
        pick(["Description", "FlowModuleContentSha256"]),
      ),
    },
    input: CreateContactFlowModuleVersionRequest,
    output: CreateContactFlowModuleVersionResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createContactFlowVersionOperation = () =>
  ({
    name: "CreateContactFlowVersion",
    method: "PUT",
    path: "/contact-flows/:InstanceId/:ContactFlowId/version",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateContactFlowVersionRequest.mapFields(
        pick(["InstanceId", "ContactFlowId"]),
      ),
      payload: CreateContactFlowVersionRequest.mapFields(
        pick([
          "FlowContentSha256",
          "Description",
          "ContactFlowVersion",
          "LastModifiedTime",
          "LastModifiedRegion",
        ]),
      ),
    },
    input: CreateContactFlowVersionRequest,
    output: CreateContactFlowVersionResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createDataTableOperation = () =>
  ({
    name: "CreateDataTable",
    method: "PUT",
    path: "/data-tables/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateDataTableRequest.mapFields(pick(["InstanceId"])),
      payload: CreateDataTableRequest.mapFields(
        pick([
          "Status",
          "ValueLockLevel",
          "TimeZone",
          "Description",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateDataTableRequest,
    output: CreateDataTableResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConflictException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createDataTableAttributeOperation = () =>
  ({
    name: "CreateDataTableAttribute",
    method: "PUT",
    path: "/data-tables/:InstanceId/:DataTableId/attributes",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateDataTableAttributeRequest.mapFields(
        pick(["InstanceId", "DataTableId"]),
      ),
      payload: CreateDataTableAttributeRequest.mapFields(
        pick(["Validation", "Description", "ValueType", "Primary", "Name"]),
      ),
    },
    input: CreateDataTableAttributeRequest,
    output: CreateDataTableAttributeResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConflictException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createEmailAddressOperation = () =>
  ({
    name: "CreateEmailAddress",
    method: "PUT",
    path: "/email-addresses/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateEmailAddressRequest.mapFields(pick(["InstanceId"])),
      payload: CreateEmailAddressRequest.mapFields(
        pick([
          "Description",
          "DisplayName",
          "ClientToken",
          "EmailAddress",
          "Tags",
        ]),
      ),
    },
    input: CreateEmailAddressRequest,
    output: CreateEmailAddressResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorDuplicateResourceException,
      connectErrorIdempotencyException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createEvaluationFormOperation = () =>
  ({
    name: "CreateEvaluationForm",
    method: "PUT",
    path: "/evaluation-forms/:InstanceId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateEvaluationFormRequest.mapFields(pick(["InstanceId"])),
      payload: CreateEvaluationFormRequest.mapFields(
        pick([
          "ScoringStrategy",
          "ReviewConfiguration",
          "AutoEvaluationConfiguration",
          "Description",
          "TargetConfiguration",
          "Title",
          "AsDraft",
          "AIVersion",
          "Items",
          "LanguageConfiguration",
          "ClientToken",
          "Tags",
        ]),
      ),
    },
    input: CreateEvaluationFormRequest,
    output: CreateEvaluationFormResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createExtractionDefinitionOperation = () =>
  ({
    name: "CreateExtractionDefinition",
    method: "POST",
    path: "/extraction-definitions/:InstanceId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateExtractionDefinitionRequest.mapFields(pick(["InstanceId"])),
      payload: CreateExtractionDefinitionRequest.mapFields(
        pick([
          "ExtractionConfiguration",
          "ClientToken",
          "Tags",
          "Name",
          "Display",
        ]),
      ),
    },
    input: CreateExtractionDefinitionRequest,
    output: CreateExtractionDefinitionResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createHoursOfOperationOperation = () =>
  ({
    name: "CreateHoursOfOperation",
    method: "PUT",
    path: "/hours-of-operations/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateHoursOfOperationRequest.mapFields(pick(["InstanceId"])),
      payload: CreateHoursOfOperationRequest.mapFields(
        pick([
          "TimeZone",
          "Description",
          "Config",
          "ParentHoursOfOperationConfigs",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateHoursOfOperationRequest,
    output: CreateHoursOfOperationResponseContent,
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createHoursOfOperationOverrideOperation = () =>
  ({
    name: "CreateHoursOfOperationOverride",
    method: "PUT",
    path: "/hours-of-operations/:InstanceId/:HoursOfOperationId/overrides",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateHoursOfOperationOverrideRequest.mapFields(
        pick(["InstanceId", "HoursOfOperationId"]),
      ),
      payload: CreateHoursOfOperationOverrideRequest.mapFields(
        pick([
          "RecurrenceConfig",
          "Description",
          "Config",
          "OverrideType",
          "EffectiveFrom",
          "EffectiveTill",
          "Name",
        ]),
      ),
    },
    input: CreateHoursOfOperationOverrideRequest,
    output: CreateHoursOfOperationOverrideResponseContent,
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createInstanceOperation = () =>
  ({
    name: "CreateInstance",
    method: "PUT",
    path: "/instance",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateInstanceRequest.mapFields(
        pick([
          "DirectoryId",
          "IdentityManagementType",
          "InstanceAlias",
          "InboundCallsEnabled",
          "ClientToken",
          "Tags",
          "OutboundCallsEnabled",
        ]),
      ),
    },
    input: CreateInstanceRequest,
    output: CreateInstanceResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createIntegrationAssociationOperation = () =>
  ({
    name: "CreateIntegrationAssociation",
    method: "PUT",
    path: "/instance/:InstanceId/integration-associations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateIntegrationAssociationRequest.mapFields(
        pick(["InstanceId"]),
      ),
      payload: CreateIntegrationAssociationRequest.mapFields(
        pick([
          "IntegrationArn",
          "SourceType",
          "SourceApplicationUrl",
          "IntegrationType",
          "SourceApplicationName",
          "Tags",
        ]),
      ),
    },
    input: CreateIntegrationAssociationRequest,
    output: CreateIntegrationAssociationResponseContent,
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createMetricOperation = () =>
  ({
    name: "CreateMetric",
    method: "PUT",
    path: "/metrics/definitions/:InstanceId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateMetricRequest.mapFields(pick(["InstanceId"])),
      payload: CreateMetricRequest.mapFields(
        pick([
          "Status",
          "MetricCalculation",
          "Description",
          "PositiveTrendIndicator",
          "Unit",
          "ClientToken",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateMetricRequest,
    output: CreateMetricResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createNotificationOperation = () =>
  ({
    name: "CreateNotification",
    method: "PUT",
    path: "/notifications/:InstanceId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateNotificationRequest.mapFields(pick(["InstanceId"])),
      payload: CreateNotificationRequest.mapFields(
        pick([
          "Recipients",
          "PredefinedNotificationId",
          "Priority",
          "Content",
          "ExpiresAt",
          "ClientToken",
          "Tags",
        ]),
      ),
    },
    input: CreateNotificationRequest,
    output: CreateNotificationResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createParticipantOperation = () =>
  ({
    name: "CreateParticipant",
    method: "POST",
    path: "/contact/create-participant",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateParticipantRequest.mapFields(
        pick(["InstanceId", "ParticipantDetails", "ContactId", "ClientToken"]),
      ),
    },
    input: CreateParticipantRequest,
    output: CreateParticipantResponseContent,
    errors: [
      connectErrorConflictException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createPersistentContactAssociationOperation = () =>
  ({
    name: "CreatePersistentContactAssociation",
    method: "POST",
    path: "/contact/persistent-contact-association/:InstanceId/:InitialContactId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreatePersistentContactAssociationRequest.mapFields(
        pick(["InitialContactId", "InstanceId"]),
      ),
      payload: CreatePersistentContactAssociationRequest.mapFields(
        pick(["RehydrationType", "SourceContactId", "ClientToken"]),
      ),
    },
    input: CreatePersistentContactAssociationRequest,
    output: CreatePersistentContactAssociationResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createPredefinedAttributeOperation = () =>
  ({
    name: "CreatePredefinedAttribute",
    method: "PUT",
    path: "/predefined-attributes/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreatePredefinedAttributeRequest.mapFields(pick(["InstanceId"])),
      payload: CreatePredefinedAttributeRequest.mapFields(
        pick(["AttributeConfiguration", "Values", "Purposes", "Name"]),
      ),
    },
    input: CreatePredefinedAttributeRequest,
    output: Empty(200),
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createPromptOperation = () =>
  ({
    name: "CreatePrompt",
    method: "PUT",
    path: "/prompts/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreatePromptRequest.mapFields(pick(["InstanceId"])),
      payload: CreatePromptRequest.mapFields(
        pick(["Description", "S3Uri", "Tags", "Name"]),
      ),
    },
    input: CreatePromptRequest,
    output: CreatePromptResponseContent,
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createPushNotificationRegistrationOperation = () =>
  ({
    name: "CreatePushNotificationRegistration",
    method: "PUT",
    path: "/push-notification/:InstanceId/registrations",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreatePushNotificationRegistrationRequest.mapFields(
        pick(["InstanceId"]),
      ),
      payload: CreatePushNotificationRegistrationRequest.mapFields(
        pick([
          "PinpointAppArn",
          "DeviceType",
          "ContactConfiguration",
          "DeviceToken",
          "ClientToken",
        ]),
      ),
    },
    input: CreatePushNotificationRegistrationRequest,
    output: CreatePushNotificationRegistrationResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createQueueOperation = () =>
  ({
    name: "CreateQueue",
    method: "PUT",
    path: "/queues/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateQueueRequest.mapFields(pick(["InstanceId"])),
      payload: CreateQueueRequest.mapFields(
        pick([
          "Description",
          "OutboundEmailConfig",
          "HoursOfOperationId",
          "OutboundCallerConfig",
          "QuickConnectIds",
          "MaxContacts",
          "Tags",
          "Name",
          "EmailAddressesConfig",
        ]),
      ),
    },
    input: CreateQueueRequest,
    output: CreateQueueResponseContent,
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createQuickConnectOperation = () =>
  ({
    name: "CreateQuickConnect",
    method: "PUT",
    path: "/quick-connects/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateQuickConnectRequest.mapFields(pick(["InstanceId"])),
      payload: CreateQuickConnectRequest.mapFields(
        pick(["Description", "QuickConnectConfig", "Tags", "Name"]),
      ),
    },
    input: CreateQuickConnectRequest,
    output: CreateQuickConnectResponseContent,
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createRoutingProfileOperation = () =>
  ({
    name: "CreateRoutingProfile",
    method: "PUT",
    path: "/routing-profiles/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateRoutingProfileRequest.mapFields(pick(["InstanceId"])),
      payload: CreateRoutingProfileRequest.mapFields(
        pick([
          "ManualAssignmentQueueConfigs",
          "Description",
          "MediaConcurrencies",
          "AgentAvailabilityTimer",
          "QueueConfigs",
          "DefaultOutboundQueueId",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateRoutingProfileRequest,
    output: CreateRoutingProfileResponseContent,
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createRuleOperation = () =>
  ({
    name: "CreateRule",
    method: "POST",
    path: "/rules/:InstanceId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateRuleRequest.mapFields(pick(["InstanceId"])),
      payload: CreateRuleRequest.mapFields(
        pick([
          "Function",
          "TriggerEventSource",
          "Actions",
          "ClientToken",
          "PreEvaluationFilters",
          "Tags",
          "Name",
          "PublishStatus",
        ]),
      ),
    },
    input: CreateRuleRequest,
    output: CreateRuleResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createSecurityProfileOperation = () =>
  ({
    name: "CreateSecurityProfile",
    method: "PUT",
    path: "/security-profiles/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateSecurityProfileRequest.mapFields(pick(["InstanceId"])),
      payload: CreateSecurityProfileRequest.mapFields(
        pick([
          "Description",
          "Applications",
          "AllowedAccessControlHierarchyGroupId",
          "TagRestrictedResources",
          "HierarchyRestrictedResources",
          "AllowedAIAgents",
          "AllowedAccessControlTags",
          "GranularAccessControlConfiguration",
          "Permissions",
          "SecurityProfileName",
          "AllowedFlowModules",
          "Tags",
        ]),
      ),
    },
    input: CreateSecurityProfileRequest,
    output: CreateSecurityProfileResponseContent,
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createTaskTemplateOperation = () =>
  ({
    name: "CreateTaskTemplate",
    method: "PUT",
    path: "/instance/:InstanceId/task/template",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateTaskTemplateRequest.mapFields(pick(["InstanceId"])),
      payload: CreateTaskTemplateRequest.mapFields(
        pick([
          "ContactHooks",
          "Status",
          "Description",
          "Constraints",
          "Defaults",
          "Fields",
          "ContactFlowId",
          "SelfAssignFlowId",
          "ClientToken",
          "Name",
        ]),
      ),
    },
    input: CreateTaskTemplateRequest,
    output: CreateTaskTemplateResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorPropertyValidationException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createTestCaseOperation = () =>
  ({
    name: "CreateTestCase",
    method: "PUT",
    path: "/test-cases/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateTestCaseRequest.mapFields(pick(["InstanceId"])),
      headers: CreateTestCaseRequest.mapFields(
        pick(["LastModifiedTime", "TestCaseId", "LastModifiedRegion"]),
      ).pipe(
        encodeKeys({
          LastModifiedTime: "x-amz-last-modified-time",
          TestCaseId: "x-amz-resource-id",
          LastModifiedRegion: "x-amz-last-modified-region",
        }),
      ),
      payload: CreateTestCaseRequest.mapFields(
        pick([
          "Status",
          "Description",
          "Content",
          "SyntheticCustomerConfiguration",
          "EntryPoint",
          "InitializationData",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateTestCaseRequest,
    output: CreateTestCaseResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorDuplicateResourceException,
      connectErrorIdempotencyException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorInvalidTestCaseException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createTrafficDistributionGroupOperation = () =>
  ({
    name: "CreateTrafficDistributionGroup",
    method: "PUT",
    path: "/traffic-distribution-group",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateTrafficDistributionGroupRequest.mapFields(
        pick(["Description", "InstanceId", "ClientToken", "Tags", "Name"]),
      ),
    },
    input: CreateTrafficDistributionGroupRequest,
    output: CreateTrafficDistributionGroupResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorResourceNotReadyException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createUseCaseOperation = () =>
  ({
    name: "CreateUseCase",
    method: "PUT",
    path: "/instance/:InstanceId/integration-associations/:IntegrationAssociationId/use-cases",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateUseCaseRequest.mapFields(
        pick(["InstanceId", "IntegrationAssociationId"]),
      ),
      payload: CreateUseCaseRequest.mapFields(pick(["UseCaseType", "Tags"])),
    },
    input: CreateUseCaseRequest,
    output: CreateUseCaseResponseContent,
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createUserOperation = () =>
  ({
    name: "CreateUser",
    method: "PUT",
    path: "/users/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateUserRequest.mapFields(pick(["InstanceId"])),
      payload: CreateUserRequest.mapFields(
        pick([
          "AfterContactWorkConfigs",
          "PhoneConfig",
          "DirectoryUserId",
          "PersistentConnectionConfigs",
          "VoiceEnhancementConfigs",
          "PhoneNumberConfigs",
          "Username",
          "RoutingProfileId",
          "IdentityInfo",
          "HierarchyGroupId",
          "SecurityProfileIds",
          "AutoAcceptConfigs",
          "Tags",
          "Password",
        ]),
      ),
    },
    input: CreateUserRequest,
    output: CreateUserResponseContent,
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createUserHierarchyGroupOperation = () =>
  ({
    name: "CreateUserHierarchyGroup",
    method: "PUT",
    path: "/user-hierarchy-groups/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateUserHierarchyGroupRequest.mapFields(pick(["InstanceId"])),
      payload: CreateUserHierarchyGroupRequest.mapFields(
        pick(["ParentGroupId", "Tags", "Name"]),
      ),
    },
    input: CreateUserHierarchyGroupRequest,
    output: CreateUserHierarchyGroupResponseContent,
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createViewOperation = () =>
  ({
    name: "CreateView",
    method: "PUT",
    path: "/views/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateViewRequest.mapFields(pick(["InstanceId"])),
      payload: CreateViewRequest.mapFields(
        pick([
          "Status",
          "Description",
          "Content",
          "ClientToken",
          "Tags",
          "Name",
        ]),
      ),
    },
    input: CreateViewRequest,
    output: CreateViewResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceInUseException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorTooManyRequestsException,
    ],
  }) as const;

const createViewVersionOperation = () =>
  ({
    name: "CreateViewVersion",
    method: "PUT",
    path: "/views/:InstanceId/:ViewId/versions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateViewVersionRequest.mapFields(
        pick(["InstanceId", "ViewId"]),
      ),
      payload: CreateViewVersionRequest.mapFields(
        pick(["VersionDescription", "ViewContentSha256"]),
      ),
    },
    input: CreateViewVersionRequest,
    output: CreateViewVersionResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceInUseException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorTooManyRequestsException,
    ],
  }) as const;

const createVocabularyOperation = () =>
  ({
    name: "CreateVocabulary",
    method: "POST",
    path: "/vocabulary/:InstanceId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateVocabularyRequest.mapFields(pick(["InstanceId"])),
      payload: CreateVocabularyRequest.mapFields(
        pick([
          "LanguageCode",
          "VocabularyName",
          "Content",
          "ClientToken",
          "Tags",
        ]),
      ),
    },
    input: CreateVocabularyRequest,
    output: CreateVocabularyResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createWorkspaceOperation = () =>
  ({
    name: "CreateWorkspace",
    method: "PUT",
    path: "/workspaces/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateWorkspaceRequest.mapFields(pick(["InstanceId"])),
      payload: CreateWorkspaceRequest.mapFields(
        pick(["Description", "Theme", "Title", "Tags", "Name"]),
      ),
    },
    input: CreateWorkspaceRequest,
    output: CreateWorkspaceResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const createWorkspacePageOperation = () =>
  ({
    name: "CreateWorkspacePage",
    method: "PUT",
    path: "/workspaces/:InstanceId/:WorkspaceId/pages",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateWorkspacePageRequest.mapFields(
        pick(["InstanceId", "WorkspaceId"]),
      ),
      payload: CreateWorkspacePageRequest.mapFields(
        pick(["ResourceArn", "Page", "Slug", "InputData"]),
      ),
    },
    input: CreateWorkspacePageRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deactivateEvaluationFormOperation = () =>
  ({
    name: "DeactivateEvaluationForm",
    method: "POST",
    path: "/evaluation-forms/:InstanceId/:EvaluationFormId/deactivate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeactivateEvaluationFormRequest.mapFields(
        pick(["EvaluationFormId", "InstanceId"]),
      ),
      payload: DeactivateEvaluationFormRequest.mapFields(
        pick(["EvaluationFormVersion"]),
      ),
    },
    input: DeactivateEvaluationFormRequest,
    output: DeactivateEvaluationFormResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteAllEntitySessionsOperation = () =>
  ({
    name: "DeleteAllEntitySessions",
    method: "POST",
    path: "/auth/sessions/delete-all-entity-sessions",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteAllEntitySessionsRequest.mapFields(
        pick(["EntityId", "EntityType", "InstanceId"]),
      ),
    },
    input: DeleteAllEntitySessionsRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteAnalyticsDashboardOperation = () =>
  ({
    name: "DeleteAnalyticsDashboard",
    method: "DELETE",
    path: "/analytics-dashboards/:InstanceId/:DashboardId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteAnalyticsDashboardRequest.mapFields(
        pick(["InstanceId", "DashboardId"]),
      ),
    },
    input: DeleteAnalyticsDashboardRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteAnalyticsWidgetOperation = () =>
  ({
    name: "DeleteAnalyticsWidget",
    method: "DELETE",
    path: "/analytics-widgets/:InstanceId/:WidgetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteAnalyticsWidgetRequest.mapFields(
        pick(["InstanceId", "WidgetId"]),
      ),
    },
    input: DeleteAnalyticsWidgetRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceInUseException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteAttachedFileOperation = () =>
  ({
    name: "DeleteAttachedFile",
    method: "DELETE",
    path: "/attached-files/:InstanceId/:FileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteAttachedFileRequest.mapFields(
        pick(["InstanceId", "FileId"]),
      ),
      query: DeleteAttachedFileRequest.mapFields(
        pick(["AssociatedResourceArn"]),
      ).pipe(
        encodeKeys({
          AssociatedResourceArn: "associatedResourceArn",
        }),
      ),
    },
    input: DeleteAttachedFileRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteContactDataOperation = () =>
  ({
    name: "DeleteContactData",
    method: "POST",
    path: "/contact/delete/:InstanceId/:ContactId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteContactDataRequest.mapFields(
        pick(["InstanceId", "ContactId"]),
      ),
      payload: DeleteContactDataRequest.mapFields(pick(["ContactFields"])),
    },
    input: DeleteContactDataRequest,
    output: Empty(200),
    errors: [
      connectErrorContactNotTerminatedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteContactEvaluationOperation = () =>
  ({
    name: "DeleteContactEvaluation",
    method: "DELETE",
    path: "/contact-evaluations/:InstanceId/:EvaluationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteContactEvaluationRequest.mapFields(
        pick(["InstanceId", "EvaluationId"]),
      ),
    },
    input: DeleteContactEvaluationRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteContactFlowOperation = () =>
  ({
    name: "DeleteContactFlow",
    method: "DELETE",
    path: "/contact-flows/:InstanceId/:ContactFlowId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteContactFlowRequest.mapFields(
        pick(["InstanceId", "ContactFlowId"]),
      ),
    },
    input: DeleteContactFlowRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteContactFlowAliasOperation = () =>
  ({
    name: "DeleteContactFlowAlias",
    method: "DELETE",
    path: "/contact-flows/:InstanceId/:ContactFlowId/alias/:AliasId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteContactFlowAliasRequest.mapFields(
        pick(["InstanceId", "ContactFlowId", "AliasId"]),
      ),
    },
    input: DeleteContactFlowAliasRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteContactFlowModuleOperation = () =>
  ({
    name: "DeleteContactFlowModule",
    method: "DELETE",
    path: "/contact-flow-modules/:InstanceId/:ContactFlowModuleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteContactFlowModuleRequest.mapFields(
        pick(["InstanceId", "ContactFlowModuleId"]),
      ),
    },
    input: DeleteContactFlowModuleRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteContactFlowModuleAliasOperation = () =>
  ({
    name: "DeleteContactFlowModuleAlias",
    method: "DELETE",
    path: "/contact-flow-modules/:InstanceId/:ContactFlowModuleId/alias/:AliasId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteContactFlowModuleAliasRequest.mapFields(
        pick(["InstanceId", "ContactFlowModuleId", "AliasId"]),
      ),
    },
    input: DeleteContactFlowModuleAliasRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteContactFlowModuleVersionOperation = () =>
  ({
    name: "DeleteContactFlowModuleVersion",
    method: "DELETE",
    path: "/contact-flow-modules/:InstanceId/:ContactFlowModuleId/version/:ContactFlowModuleVersion",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteContactFlowModuleVersionRequest.mapFields(
        pick(["InstanceId", "ContactFlowModuleId", "ContactFlowModuleVersion"]),
      ),
    },
    input: DeleteContactFlowModuleVersionRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteContactFlowVersionOperation = () =>
  ({
    name: "DeleteContactFlowVersion",
    method: "DELETE",
    path: "/contact-flows/:InstanceId/:ContactFlowId/version/:ContactFlowVersion",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteContactFlowVersionRequest.mapFields(
        pick(["InstanceId", "ContactFlowId", "ContactFlowVersion"]),
      ),
    },
    input: DeleteContactFlowVersionRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteDataTableOperation = () =>
  ({
    name: "DeleteDataTable",
    method: "DELETE",
    path: "/data-tables/:InstanceId/:DataTableId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteDataTableRequest.mapFields(
        pick(["InstanceId", "DataTableId"]),
      ),
    },
    input: DeleteDataTableRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConflictException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteDataTableAttributeOperation = () =>
  ({
    name: "DeleteDataTableAttribute",
    method: "DELETE",
    path: "/data-tables/:InstanceId/:DataTableId/attributes/:AttributeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteDataTableAttributeRequest.mapFields(
        pick(["InstanceId", "AttributeName", "DataTableId"]),
      ),
    },
    input: DeleteDataTableAttributeRequest,
    output: DeleteDataTableAttributeResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConflictException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteEmailAddressOperation = () =>
  ({
    name: "DeleteEmailAddress",
    method: "DELETE",
    path: "/email-addresses/:InstanceId/:EmailAddressId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteEmailAddressRequest.mapFields(
        pick(["InstanceId", "EmailAddressId"]),
      ),
    },
    input: DeleteEmailAddressRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteEvaluationFormOperation = () =>
  ({
    name: "DeleteEvaluationForm",
    method: "DELETE",
    path: "/evaluation-forms/:InstanceId/:EvaluationFormId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteEvaluationFormRequest.mapFields(
        pick(["EvaluationFormId", "InstanceId"]),
      ),
      query: DeleteEvaluationFormRequest.mapFields(
        pick(["EvaluationFormVersion"]),
      ).pipe(
        encodeKeys({
          EvaluationFormVersion: "version",
        }),
      ),
    },
    input: DeleteEvaluationFormRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteExtractionDefinitionOperation = () =>
  ({
    name: "DeleteExtractionDefinition",
    method: "DELETE",
    path: "/extraction-definitions/:InstanceId/:ExtractionDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteExtractionDefinitionRequest.mapFields(
        pick(["ExtractionDefinitionId", "InstanceId"]),
      ),
    },
    input: DeleteExtractionDefinitionRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteHoursOfOperationOperation = () =>
  ({
    name: "DeleteHoursOfOperation",
    method: "DELETE",
    path: "/hours-of-operations/:InstanceId/:HoursOfOperationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteHoursOfOperationRequest.mapFields(
        pick(["InstanceId", "HoursOfOperationId"]),
      ),
    },
    input: DeleteHoursOfOperationRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteHoursOfOperationOverrideOperation = () =>
  ({
    name: "DeleteHoursOfOperationOverride",
    method: "DELETE",
    path: "/hours-of-operations/:InstanceId/:HoursOfOperationId/overrides/:HoursOfOperationOverrideId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteHoursOfOperationOverrideRequest.mapFields(
        pick([
          "HoursOfOperationOverrideId",
          "InstanceId",
          "HoursOfOperationId",
        ]),
      ),
    },
    input: DeleteHoursOfOperationOverrideRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteInstanceOperation = () =>
  ({
    name: "DeleteInstance",
    method: "DELETE",
    path: "/instance/:InstanceId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteInstanceRequest.mapFields(pick(["InstanceId"])),
      query: DeleteInstanceRequest.mapFields(pick(["ClientToken"])).pipe(
        encodeKeys({
          ClientToken: "clientToken",
        }),
      ),
    },
    input: DeleteInstanceRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
    ],
  }) as const;

const deleteIntegrationAssociationOperation = () =>
  ({
    name: "DeleteIntegrationAssociation",
    method: "DELETE",
    path: "/instance/:InstanceId/integration-associations/:IntegrationAssociationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteIntegrationAssociationRequest.mapFields(
        pick(["InstanceId", "IntegrationAssociationId"]),
      ),
    },
    input: DeleteIntegrationAssociationRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteMetricOperation = () =>
  ({
    name: "DeleteMetric",
    method: "DELETE",
    path: "/metrics/definitions/:InstanceId/:MetricId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteMetricRequest.mapFields(pick(["MetricId", "InstanceId"])),
    },
    input: DeleteMetricRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceInUseException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteNotificationOperation = () =>
  ({
    name: "DeleteNotification",
    method: "DELETE",
    path: "/notifications/:InstanceId/:NotificationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteNotificationRequest.mapFields(
        pick(["NotificationId", "InstanceId"]),
      ),
    },
    input: DeleteNotificationRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deletePredefinedAttributeOperation = () =>
  ({
    name: "DeletePredefinedAttribute",
    method: "DELETE",
    path: "/predefined-attributes/:InstanceId/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeletePredefinedAttributeRequest.mapFields(
        pick(["InstanceId", "Name"]),
      ),
    },
    input: DeletePredefinedAttributeRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceInUseException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deletePromptOperation = () =>
  ({
    name: "DeletePrompt",
    method: "DELETE",
    path: "/prompts/:InstanceId/:PromptId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeletePromptRequest.mapFields(pick(["InstanceId", "PromptId"])),
    },
    input: DeletePromptRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deletePushNotificationRegistrationOperation = () =>
  ({
    name: "DeletePushNotificationRegistration",
    method: "DELETE",
    path: "/push-notification/:InstanceId/registrations/:RegistrationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeletePushNotificationRegistrationRequest.mapFields(
        pick(["InstanceId", "RegistrationId"]),
      ),
      query: DeletePushNotificationRegistrationRequest.mapFields(
        pick(["ContactId"]),
      ).pipe(
        encodeKeys({
          ContactId: "contactId",
        }),
      ),
    },
    input: DeletePushNotificationRegistrationRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteQueueOperation = () =>
  ({
    name: "DeleteQueue",
    method: "DELETE",
    path: "/queues/:InstanceId/:QueueId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteQueueRequest.mapFields(pick(["InstanceId", "QueueId"])),
    },
    input: DeleteQueueRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceInUseException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteQuickConnectOperation = () =>
  ({
    name: "DeleteQuickConnect",
    method: "DELETE",
    path: "/quick-connects/:InstanceId/:QuickConnectId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteQuickConnectRequest.mapFields(
        pick(["QuickConnectId", "InstanceId"]),
      ),
    },
    input: DeleteQuickConnectRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteRoutingProfileOperation = () =>
  ({
    name: "DeleteRoutingProfile",
    method: "DELETE",
    path: "/routing-profiles/:InstanceId/:RoutingProfileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteRoutingProfileRequest.mapFields(
        pick(["InstanceId", "RoutingProfileId"]),
      ),
    },
    input: DeleteRoutingProfileRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceInUseException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteRuleOperation = () =>
  ({
    name: "DeleteRule",
    method: "DELETE",
    path: "/rules/:InstanceId/:RuleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteRuleRequest.mapFields(pick(["InstanceId", "RuleId"])),
    },
    input: DeleteRuleRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteSecurityProfileOperation = () =>
  ({
    name: "DeleteSecurityProfile",
    method: "DELETE",
    path: "/security-profiles/:InstanceId/:SecurityProfileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteSecurityProfileRequest.mapFields(
        pick(["InstanceId", "SecurityProfileId"]),
      ),
    },
    input: DeleteSecurityProfileRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceInUseException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteSessionOperation = () =>
  ({
    name: "DeleteSession",
    method: "DELETE",
    path: "/auth/sessions/:InstanceId/:SessionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteSessionRequest.mapFields(pick(["InstanceId", "SessionId"])),
    },
    input: DeleteSessionRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteTaskTemplateOperation = () =>
  ({
    name: "DeleteTaskTemplate",
    method: "DELETE",
    path: "/instance/:InstanceId/task/template/:TaskTemplateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteTaskTemplateRequest.mapFields(
        pick(["TaskTemplateId", "InstanceId"]),
      ),
    },
    input: DeleteTaskTemplateRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteTestCaseOperation = () =>
  ({
    name: "DeleteTestCase",
    method: "DELETE",
    path: "/test-cases/:InstanceId/:TestCaseId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteTestCaseRequest.mapFields(
        pick(["InstanceId", "TestCaseId"]),
      ),
    },
    input: DeleteTestCaseRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteTrafficDistributionGroupOperation = () =>
  ({
    name: "DeleteTrafficDistributionGroup",
    method: "DELETE",
    path: "/traffic-distribution-group/:TrafficDistributionGroupId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteTrafficDistributionGroupRequest.mapFields(
        pick(["TrafficDistributionGroupId"]),
      ),
    },
    input: DeleteTrafficDistributionGroupRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceInUseException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteUseCaseOperation = () =>
  ({
    name: "DeleteUseCase",
    method: "DELETE",
    path: "/instance/:InstanceId/integration-associations/:IntegrationAssociationId/use-cases/:UseCaseId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteUseCaseRequest.mapFields(
        pick(["UseCaseId", "InstanceId", "IntegrationAssociationId"]),
      ),
    },
    input: DeleteUseCaseRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteUserOperation = () =>
  ({
    name: "DeleteUser",
    method: "DELETE",
    path: "/users/:InstanceId/:UserId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteUserRequest.mapFields(pick(["InstanceId", "UserId"])),
    },
    input: DeleteUserRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteUserHierarchyGroupOperation = () =>
  ({
    name: "DeleteUserHierarchyGroup",
    method: "DELETE",
    path: "/user-hierarchy-groups/:InstanceId/:HierarchyGroupId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteUserHierarchyGroupRequest.mapFields(
        pick(["InstanceId", "HierarchyGroupId"]),
      ),
    },
    input: DeleteUserHierarchyGroupRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceInUseException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteViewOperation = () =>
  ({
    name: "DeleteView",
    method: "DELETE",
    path: "/views/:InstanceId/:ViewId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteViewRequest.mapFields(pick(["InstanceId", "ViewId"])),
    },
    input: DeleteViewRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceInUseException,
      connectErrorResourceNotFoundException,
      connectErrorTooManyRequestsException,
    ],
  }) as const;

const deleteViewVersionOperation = () =>
  ({
    name: "DeleteViewVersion",
    method: "DELETE",
    path: "/views/:InstanceId/:ViewId/versions/:ViewVersion",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteViewVersionRequest.mapFields(
        pick(["InstanceId", "ViewId", "ViewVersion"]),
      ),
    },
    input: DeleteViewVersionRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceInUseException,
      connectErrorResourceNotFoundException,
      connectErrorTooManyRequestsException,
    ],
  }) as const;

const deleteVocabularyOperation = () =>
  ({
    name: "DeleteVocabulary",
    method: "POST",
    path: "/vocabulary-remove/:InstanceId/:VocabularyId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteVocabularyRequest.mapFields(
        pick(["VocabularyId", "InstanceId"]),
      ),
    },
    input: DeleteVocabularyRequest,
    output: DeleteVocabularyResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceInUseException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteWorkspaceOperation = () =>
  ({
    name: "DeleteWorkspace",
    method: "DELETE",
    path: "/workspaces/:InstanceId/:WorkspaceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteWorkspaceRequest.mapFields(
        pick(["InstanceId", "WorkspaceId"]),
      ),
    },
    input: DeleteWorkspaceRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteWorkspaceMediaOperation = () =>
  ({
    name: "DeleteWorkspaceMedia",
    method: "DELETE",
    path: "/workspaces/:InstanceId/:WorkspaceId/media",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteWorkspaceMediaRequest.mapFields(
        pick(["InstanceId", "WorkspaceId"]),
      ),
      query: DeleteWorkspaceMediaRequest.mapFields(pick(["MediaType"])).pipe(
        encodeKeys({
          MediaType: "mediaType",
        }),
      ),
    },
    input: DeleteWorkspaceMediaRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const deleteWorkspacePageOperation = () =>
  ({
    name: "DeleteWorkspacePage",
    method: "DELETE",
    path: "/workspaces/:InstanceId/:WorkspaceId/pages/:Page",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteWorkspacePageRequest.mapFields(
        pick(["InstanceId", "WorkspaceId", "Page"]),
      ),
    },
    input: DeleteWorkspacePageRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeAgentStatusOperation = () =>
  ({
    name: "DescribeAgentStatus",
    method: "GET",
    path: "/agent-status/:InstanceId/:AgentStatusId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeAgentStatusRequest.mapFields(
        pick(["InstanceId", "AgentStatusId"]),
      ),
    },
    input: DescribeAgentStatusRequest,
    output: DescribeAgentStatusResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeAnalyticsDashboardOperation = () =>
  ({
    name: "DescribeAnalyticsDashboard",
    method: "GET",
    path: "/analytics-dashboards/:InstanceId/:DashboardId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeAnalyticsDashboardRequest.mapFields(
        pick(["InstanceId", "DashboardId"]),
      ),
    },
    input: DescribeAnalyticsDashboardRequest,
    output: DescribeAnalyticsDashboardResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeAnalyticsWidgetOperation = () =>
  ({
    name: "DescribeAnalyticsWidget",
    method: "GET",
    path: "/analytics-widgets/:InstanceId/:WidgetId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeAnalyticsWidgetRequest.mapFields(
        pick(["InstanceId", "WidgetId"]),
      ),
    },
    input: DescribeAnalyticsWidgetRequest,
    output: DescribeAnalyticsWidgetResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeAttachedFilesConfigurationOperation = () =>
  ({
    name: "DescribeAttachedFilesConfiguration",
    method: "GET",
    path: "/attached-files-configurations/:InstanceId/:AttachmentScope",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeAttachedFilesConfigurationRequest.mapFields(
        pick(["InstanceId", "AttachmentScope"]),
      ),
    },
    input: DescribeAttachedFilesConfigurationRequest,
    output: DescribeAttachedFilesConfigurationResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeAuthenticationProfileOperation = () =>
  ({
    name: "DescribeAuthenticationProfile",
    method: "GET",
    path: "/authentication-profiles/:InstanceId/:AuthenticationProfileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeAuthenticationProfileRequest.mapFields(
        pick(["InstanceId", "AuthenticationProfileId"]),
      ),
    },
    input: DescribeAuthenticationProfileRequest,
    output: DescribeAuthenticationProfileResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeContactOperation = () =>
  ({
    name: "DescribeContact",
    method: "GET",
    path: "/contacts/:InstanceId/:ContactId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeContactRequest.mapFields(
        pick(["InstanceId", "ContactId"]),
      ),
    },
    input: DescribeContactRequest,
    output: DescribeContactResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeContactEvaluationOperation = () =>
  ({
    name: "DescribeContactEvaluation",
    method: "GET",
    path: "/contact-evaluations/:InstanceId/:EvaluationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeContactEvaluationRequest.mapFields(
        pick(["InstanceId", "EvaluationId"]),
      ),
    },
    input: DescribeContactEvaluationRequest,
    output: DescribeContactEvaluationResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeContactFlowOperation = () =>
  ({
    name: "DescribeContactFlow",
    method: "GET",
    path: "/contact-flows/:InstanceId/:ContactFlowId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeContactFlowRequest.mapFields(
        pick(["InstanceId", "ContactFlowId"]),
      ),
    },
    input: DescribeContactFlowRequest,
    output: DescribeContactFlowResponseContent,
    errors: [
      connectErrorContactFlowNotPublishedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeContactFlowAliasOperation = () =>
  ({
    name: "DescribeContactFlowAlias",
    method: "GET",
    path: "/contact-flows/:InstanceId/:ContactFlowId/alias/:AliasId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeContactFlowAliasRequest.mapFields(
        pick(["InstanceId", "ContactFlowId", "AliasId"]),
      ),
    },
    input: DescribeContactFlowAliasRequest,
    output: DescribeContactFlowAliasResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeContactFlowModuleOperation = () =>
  ({
    name: "DescribeContactFlowModule",
    method: "GET",
    path: "/contact-flow-modules/:InstanceId/:ContactFlowModuleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeContactFlowModuleRequest.mapFields(
        pick(["InstanceId", "ContactFlowModuleId"]),
      ),
    },
    input: DescribeContactFlowModuleRequest,
    output: DescribeContactFlowModuleResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeContactFlowModuleAliasOperation = () =>
  ({
    name: "DescribeContactFlowModuleAlias",
    method: "GET",
    path: "/contact-flow-modules/:InstanceId/:ContactFlowModuleId/alias/:AliasId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeContactFlowModuleAliasRequest.mapFields(
        pick(["InstanceId", "ContactFlowModuleId", "AliasId"]),
      ),
    },
    input: DescribeContactFlowModuleAliasRequest,
    output: DescribeContactFlowModuleAliasResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeDataTableOperation = () =>
  ({
    name: "DescribeDataTable",
    method: "GET",
    path: "/data-tables/:InstanceId/:DataTableId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeDataTableRequest.mapFields(
        pick(["InstanceId", "DataTableId"]),
      ),
    },
    input: DescribeDataTableRequest,
    output: DescribeDataTableResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeDataTableAttributeOperation = () =>
  ({
    name: "DescribeDataTableAttribute",
    method: "GET",
    path: "/data-tables/:InstanceId/:DataTableId/attributes/:AttributeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeDataTableAttributeRequest.mapFields(
        pick(["InstanceId", "AttributeName", "DataTableId"]),
      ),
    },
    input: DescribeDataTableAttributeRequest,
    output: DescribeDataTableAttributeResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeEmailAddressOperation = () =>
  ({
    name: "DescribeEmailAddress",
    method: "GET",
    path: "/email-addresses/:InstanceId/:EmailAddressId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeEmailAddressRequest.mapFields(
        pick(["InstanceId", "EmailAddressId"]),
      ),
    },
    input: DescribeEmailAddressRequest,
    output: DescribeEmailAddressResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeEvaluationFormOperation = () =>
  ({
    name: "DescribeEvaluationForm",
    method: "GET",
    path: "/evaluation-forms/:InstanceId/:EvaluationFormId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeEvaluationFormRequest.mapFields(
        pick(["EvaluationFormId", "InstanceId"]),
      ),
      query: DescribeEvaluationFormRequest.mapFields(
        pick(["EvaluationFormVersion"]),
      ).pipe(
        encodeKeys({
          EvaluationFormVersion: "version",
        }),
      ),
    },
    input: DescribeEvaluationFormRequest,
    output: DescribeEvaluationFormResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeExtractionDefinitionOperation = () =>
  ({
    name: "DescribeExtractionDefinition",
    method: "GET",
    path: "/extraction-definitions/:InstanceId/:ExtractionDefinitionId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeExtractionDefinitionRequest.mapFields(
        pick(["ExtractionDefinitionId", "InstanceId"]),
      ),
    },
    input: DescribeExtractionDefinitionRequest,
    output: DescribeExtractionDefinitionResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeHoursOfOperationOperation = () =>
  ({
    name: "DescribeHoursOfOperation",
    method: "GET",
    path: "/hours-of-operations/:InstanceId/:HoursOfOperationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeHoursOfOperationRequest.mapFields(
        pick(["InstanceId", "HoursOfOperationId"]),
      ),
    },
    input: DescribeHoursOfOperationRequest,
    output: DescribeHoursOfOperationResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeHoursOfOperationOverrideOperation = () =>
  ({
    name: "DescribeHoursOfOperationOverride",
    method: "GET",
    path: "/hours-of-operations/:InstanceId/:HoursOfOperationId/overrides/:HoursOfOperationOverrideId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeHoursOfOperationOverrideRequest.mapFields(
        pick([
          "HoursOfOperationOverrideId",
          "InstanceId",
          "HoursOfOperationId",
        ]),
      ),
    },
    input: DescribeHoursOfOperationOverrideRequest,
    output: DescribeHoursOfOperationOverrideResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeInstanceOperation = () =>
  ({
    name: "DescribeInstance",
    method: "GET",
    path: "/instance/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeInstanceRequest.mapFields(pick(["InstanceId"])),
    },
    input: DescribeInstanceRequest,
    output: DescribeInstanceResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
    ],
  }) as const;

const describeInstanceAttributeOperation = () =>
  ({
    name: "DescribeInstanceAttribute",
    method: "GET",
    path: "/instance/:InstanceId/attribute/:AttributeType",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeInstanceAttributeRequest.mapFields(
        pick(["InstanceId", "AttributeType"]),
      ),
    },
    input: DescribeInstanceAttributeRequest,
    output: DescribeInstanceAttributeResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeInstanceStorageConfigOperation = () =>
  ({
    name: "DescribeInstanceStorageConfig",
    method: "GET",
    path: "/instance/:InstanceId/storage-config/:AssociationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeInstanceStorageConfigRequest.mapFields(
        pick(["InstanceId", "AssociationId"]),
      ),
      query: DescribeInstanceStorageConfigRequest.mapFields(
        pick(["ResourceType"]),
      ).pipe(
        encodeKeys({
          ResourceType: "resourceType",
        }),
      ),
    },
    input: DescribeInstanceStorageConfigRequest,
    output: DescribeInstanceStorageConfigResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeMetricOperation = () =>
  ({
    name: "DescribeMetric",
    method: "GET",
    path: "/metrics/definitions/:InstanceId/:MetricId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeMetricRequest.mapFields(pick(["MetricId", "InstanceId"])),
    },
    input: DescribeMetricRequest,
    output: DescribeMetricResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeNotificationOperation = () =>
  ({
    name: "DescribeNotification",
    method: "GET",
    path: "/notifications/:InstanceId/:NotificationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeNotificationRequest.mapFields(
        pick(["NotificationId", "InstanceId"]),
      ),
    },
    input: DescribeNotificationRequest,
    output: DescribeNotificationResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describePhoneNumberOperation = () =>
  ({
    name: "DescribePhoneNumber",
    method: "GET",
    path: "/phone-number/:PhoneNumberId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribePhoneNumberRequest.mapFields(pick(["PhoneNumberId"])),
    },
    input: DescribePhoneNumberRequest,
    output: DescribePhoneNumberResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describePredefinedAttributeOperation = () =>
  ({
    name: "DescribePredefinedAttribute",
    method: "GET",
    path: "/predefined-attributes/:InstanceId/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribePredefinedAttributeRequest.mapFields(
        pick(["InstanceId", "Name"]),
      ),
    },
    input: DescribePredefinedAttributeRequest,
    output: DescribePredefinedAttributeResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describePromptOperation = () =>
  ({
    name: "DescribePrompt",
    method: "GET",
    path: "/prompts/:InstanceId/:PromptId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribePromptRequest.mapFields(pick(["InstanceId", "PromptId"])),
    },
    input: DescribePromptRequest,
    output: DescribePromptResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeQueueOperation = () =>
  ({
    name: "DescribeQueue",
    method: "GET",
    path: "/queues/:InstanceId/:QueueId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeQueueRequest.mapFields(pick(["InstanceId", "QueueId"])),
    },
    input: DescribeQueueRequest,
    output: DescribeQueueResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeQuickConnectOperation = () =>
  ({
    name: "DescribeQuickConnect",
    method: "GET",
    path: "/quick-connects/:InstanceId/:QuickConnectId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeQuickConnectRequest.mapFields(
        pick(["QuickConnectId", "InstanceId"]),
      ),
    },
    input: DescribeQuickConnectRequest,
    output: DescribeQuickConnectResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeRoutingProfileOperation = () =>
  ({
    name: "DescribeRoutingProfile",
    method: "GET",
    path: "/routing-profiles/:InstanceId/:RoutingProfileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeRoutingProfileRequest.mapFields(
        pick(["InstanceId", "RoutingProfileId"]),
      ),
    },
    input: DescribeRoutingProfileRequest,
    output: DescribeRoutingProfileResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeRuleOperation = () =>
  ({
    name: "DescribeRule",
    method: "GET",
    path: "/rules/:InstanceId/:RuleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeRuleRequest.mapFields(pick(["InstanceId", "RuleId"])),
    },
    input: DescribeRuleRequest,
    output: DescribeRuleResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeSecurityProfileOperation = () =>
  ({
    name: "DescribeSecurityProfile",
    method: "GET",
    path: "/security-profiles/:InstanceId/:SecurityProfileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeSecurityProfileRequest.mapFields(
        pick(["InstanceId", "SecurityProfileId"]),
      ),
    },
    input: DescribeSecurityProfileRequest,
    output: DescribeSecurityProfileResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeTestCaseOperation = () =>
  ({
    name: "DescribeTestCase",
    method: "GET",
    path: "/test-cases/:InstanceId/:TestCaseId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeTestCaseRequest.mapFields(
        pick(["InstanceId", "TestCaseId"]),
      ),
      query: DescribeTestCaseRequest.mapFields(pick(["Status"])).pipe(
        encodeKeys({
          Status: "status",
        }),
      ),
    },
    input: DescribeTestCaseRequest,
    output: DescribeTestCaseResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeTrafficDistributionGroupOperation = () =>
  ({
    name: "DescribeTrafficDistributionGroup",
    method: "GET",
    path: "/traffic-distribution-group/:TrafficDistributionGroupId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeTrafficDistributionGroupRequest.mapFields(
        pick(["TrafficDistributionGroupId"]),
      ),
    },
    input: DescribeTrafficDistributionGroupRequest,
    output: DescribeTrafficDistributionGroupResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeUserOperation = () =>
  ({
    name: "DescribeUser",
    method: "GET",
    path: "/users/:InstanceId/:UserId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeUserRequest.mapFields(pick(["InstanceId", "UserId"])),
    },
    input: DescribeUserRequest,
    output: DescribeUserResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeUserHierarchyGroupOperation = () =>
  ({
    name: "DescribeUserHierarchyGroup",
    method: "GET",
    path: "/user-hierarchy-groups/:InstanceId/:HierarchyGroupId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeUserHierarchyGroupRequest.mapFields(
        pick(["InstanceId", "HierarchyGroupId"]),
      ),
    },
    input: DescribeUserHierarchyGroupRequest,
    output: DescribeUserHierarchyGroupResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeUserHierarchyStructureOperation = () =>
  ({
    name: "DescribeUserHierarchyStructure",
    method: "GET",
    path: "/user-hierarchy-structure/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeUserHierarchyStructureRequest.mapFields(
        pick(["InstanceId"]),
      ),
    },
    input: DescribeUserHierarchyStructureRequest,
    output: DescribeUserHierarchyStructureResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeViewOperation = () =>
  ({
    name: "DescribeView",
    method: "GET",
    path: "/views/:InstanceId/:ViewId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeViewRequest.mapFields(pick(["InstanceId", "ViewId"])),
    },
    input: DescribeViewRequest,
    output: DescribeViewResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorTooManyRequestsException,
    ],
  }) as const;

const describeVocabularyOperation = () =>
  ({
    name: "DescribeVocabulary",
    method: "GET",
    path: "/vocabulary/:InstanceId/:VocabularyId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeVocabularyRequest.mapFields(
        pick(["VocabularyId", "InstanceId"]),
      ),
    },
    input: DescribeVocabularyRequest,
    output: DescribeVocabularyResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const describeWorkspaceOperation = () =>
  ({
    name: "DescribeWorkspace",
    method: "GET",
    path: "/workspaces/:InstanceId/:WorkspaceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DescribeWorkspaceRequest.mapFields(
        pick(["InstanceId", "WorkspaceId"]),
      ),
    },
    input: DescribeWorkspaceRequest,
    output: DescribeWorkspaceResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const disassociateAnalyticsDataSetOperation = () =>
  ({
    name: "DisassociateAnalyticsDataSet",
    method: "POST",
    path: "/analytics-data/instance/:InstanceId/association",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateAnalyticsDataSetRequest.mapFields(
        pick(["InstanceId"]),
      ),
      payload: DisassociateAnalyticsDataSetRequest.mapFields(
        pick(["DataSetId", "TargetAccountId"]),
      ),
    },
    input: DisassociateAnalyticsDataSetRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const disassociateApprovedOriginOperation = () =>
  ({
    name: "DisassociateApprovedOrigin",
    method: "DELETE",
    path: "/instance/:InstanceId/approved-origin",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateApprovedOriginRequest.mapFields(pick(["InstanceId"])),
      query: DisassociateApprovedOriginRequest.mapFields(
        pick(["Origin", "ClientToken"]),
      ).pipe(
        encodeKeys({
          Origin: "origin",
          ClientToken: "clientToken",
        }),
      ),
    },
    input: DisassociateApprovedOriginRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const disassociateBotOperation = () =>
  ({
    name: "DisassociateBot",
    method: "POST",
    path: "/instance/:InstanceId/bot",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateBotRequest.mapFields(pick(["InstanceId"])),
      payload: DisassociateBotRequest.mapFields(
        pick(["LexV2Bot", "ClientToken", "LexBot"]),
      ),
    },
    input: DisassociateBotRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const disassociateEmailAddressAliasOperation = () =>
  ({
    name: "DisassociateEmailAddressAlias",
    method: "POST",
    path: "/email-addresses/:InstanceId/:EmailAddressId/disassociate-alias",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateEmailAddressAliasRequest.mapFields(
        pick(["InstanceId", "EmailAddressId"]),
      ),
      payload: DisassociateEmailAddressAliasRequest.mapFields(
        pick(["AliasConfiguration", "ClientToken"]),
      ),
    },
    input: DisassociateEmailAddressAliasRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const disassociateFlowOperation = () =>
  ({
    name: "DisassociateFlow",
    method: "DELETE",
    path: "/flow-associations/:InstanceId/:ResourceId/:ResourceType",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateFlowRequest.mapFields(
        pick(["InstanceId", "ResourceId", "ResourceType"]),
      ),
    },
    input: DisassociateFlowRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const disassociateHoursOfOperationsOperation = () =>
  ({
    name: "DisassociateHoursOfOperations",
    method: "POST",
    path: "/hours-of-operations/:InstanceId/:HoursOfOperationId/disassociate-hours",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateHoursOfOperationsRequest.mapFields(
        pick(["InstanceId", "HoursOfOperationId"]),
      ),
      payload: DisassociateHoursOfOperationsRequest.mapFields(
        pick(["ParentHoursOfOperationIds"]),
      ),
    },
    input: DisassociateHoursOfOperationsRequest,
    output: Empty(200),
    errors: [
      connectErrorConditionalOperationFailedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const disassociateInstanceStorageConfigOperation = () =>
  ({
    name: "DisassociateInstanceStorageConfig",
    method: "DELETE",
    path: "/instance/:InstanceId/storage-config/:AssociationId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateInstanceStorageConfigRequest.mapFields(
        pick(["InstanceId", "AssociationId"]),
      ),
      query: DisassociateInstanceStorageConfigRequest.mapFields(
        pick(["ResourceType", "ClientToken"]),
      ).pipe(
        encodeKeys({
          ResourceType: "resourceType",
          ClientToken: "clientToken",
        }),
      ),
    },
    input: DisassociateInstanceStorageConfigRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const disassociateLambdaFunctionOperation = () =>
  ({
    name: "DisassociateLambdaFunction",
    method: "DELETE",
    path: "/instance/:InstanceId/lambda-function",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateLambdaFunctionRequest.mapFields(pick(["InstanceId"])),
      query: DisassociateLambdaFunctionRequest.mapFields(
        pick(["FunctionArn", "ClientToken"]),
      ).pipe(
        encodeKeys({
          FunctionArn: "functionArn",
          ClientToken: "clientToken",
        }),
      ),
    },
    input: DisassociateLambdaFunctionRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const disassociateLexBotOperation = () =>
  ({
    name: "DisassociateLexBot",
    method: "DELETE",
    path: "/instance/:InstanceId/lex-bot",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateLexBotRequest.mapFields(pick(["InstanceId"])),
      query: DisassociateLexBotRequest.mapFields(
        pick(["LexRegion", "ClientToken", "BotName"]),
      ).pipe(
        encodeKeys({
          LexRegion: "lexRegion",
          ClientToken: "clientToken",
          BotName: "botName",
        }),
      ),
    },
    input: DisassociateLexBotRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const disassociatePhoneNumberContactFlowOperation = () =>
  ({
    name: "DisassociatePhoneNumberContactFlow",
    method: "DELETE",
    path: "/phone-number/:PhoneNumberId/contact-flow",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociatePhoneNumberContactFlowRequest.mapFields(
        pick(["PhoneNumberId"]),
      ),
      query: DisassociatePhoneNumberContactFlowRequest.mapFields(
        pick(["InstanceId"]),
      ).pipe(
        encodeKeys({
          InstanceId: "instanceId",
        }),
      ),
    },
    input: DisassociatePhoneNumberContactFlowRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const disassociateQueueEmailAddressesOperation = () =>
  ({
    name: "DisassociateQueueEmailAddresses",
    method: "POST",
    path: "/queues/:InstanceId/:QueueId/disassociate-email-addresses",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateQueueEmailAddressesRequest.mapFields(
        pick(["InstanceId", "QueueId"]),
      ),
      payload: DisassociateQueueEmailAddressesRequest.mapFields(
        pick(["ClientToken", "EmailAddressesId"]),
      ),
    },
    input: DisassociateQueueEmailAddressesRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const disassociateQueueQuickConnectsOperation = () =>
  ({
    name: "DisassociateQueueQuickConnects",
    method: "POST",
    path: "/queues/:InstanceId/:QueueId/disassociate-quick-connects",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateQueueQuickConnectsRequest.mapFields(
        pick(["InstanceId", "QueueId"]),
      ),
      payload: DisassociateQueueQuickConnectsRequest.mapFields(
        pick(["QuickConnectIds"]),
      ),
    },
    input: DisassociateQueueQuickConnectsRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const disassociateRoutingProfileQueuesOperation = () =>
  ({
    name: "DisassociateRoutingProfileQueues",
    method: "POST",
    path: "/routing-profiles/:InstanceId/:RoutingProfileId/disassociate-queues",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateRoutingProfileQueuesRequest.mapFields(
        pick(["InstanceId", "RoutingProfileId"]),
      ),
      payload: DisassociateRoutingProfileQueuesRequest.mapFields(
        pick(["ManualAssignmentQueueReferences", "QueueReferences"]),
      ),
    },
    input: DisassociateRoutingProfileQueuesRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const disassociateSecurityKeyOperation = () =>
  ({
    name: "DisassociateSecurityKey",
    method: "DELETE",
    path: "/instance/:InstanceId/security-key/:AssociationId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateSecurityKeyRequest.mapFields(
        pick(["InstanceId", "AssociationId"]),
      ),
      query: DisassociateSecurityKeyRequest.mapFields(
        pick(["ClientToken"]),
      ).pipe(
        encodeKeys({
          ClientToken: "clientToken",
        }),
      ),
    },
    input: DisassociateSecurityKeyRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const disassociateSecurityProfilesOperation = () =>
  ({
    name: "DisassociateSecurityProfiles",
    method: "POST",
    path: "/disassociate-security-profiles/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateSecurityProfilesRequest.mapFields(
        pick(["InstanceId"]),
      ),
      payload: DisassociateSecurityProfilesRequest.mapFields(
        pick(["EntityType", "SecurityProfiles", "EntityArn"]),
      ),
    },
    input: DisassociateSecurityProfilesRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConditionalOperationFailedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
    ],
  }) as const;

const disassociateTrafficDistributionGroupUserOperation = () =>
  ({
    name: "DisassociateTrafficDistributionGroupUser",
    method: "DELETE",
    path: "/traffic-distribution-group/:TrafficDistributionGroupId/user",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateTrafficDistributionGroupUserRequest.mapFields(
        pick(["TrafficDistributionGroupId"]),
      ),
      query: DisassociateTrafficDistributionGroupUserRequest.mapFields(
        pick(["InstanceId", "UserId"]),
      ),
    },
    input: DisassociateTrafficDistributionGroupUserRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const disassociateUserProficienciesOperation = () =>
  ({
    name: "DisassociateUserProficiencies",
    method: "POST",
    path: "/users/:InstanceId/:UserId/disassociate-proficiencies",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateUserProficienciesRequest.mapFields(
        pick(["InstanceId", "UserId"]),
      ),
      payload: DisassociateUserProficienciesRequest.mapFields(
        pick(["UserProficiencies"]),
      ),
    },
    input: DisassociateUserProficienciesRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const disassociateWorkspaceOperation = () =>
  ({
    name: "DisassociateWorkspace",
    method: "POST",
    path: "/workspaces/:InstanceId/:WorkspaceId/disassociate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DisassociateWorkspaceRequest.mapFields(
        pick(["InstanceId", "WorkspaceId"]),
      ),
      payload: DisassociateWorkspaceRequest.mapFields(pick(["ResourceArns"])),
    },
    input: DisassociateWorkspaceRequest,
    output: DisassociateWorkspaceResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const dismissUserContactOperation = () =>
  ({
    name: "DismissUserContact",
    method: "POST",
    path: "/users/:InstanceId/:UserId/contact",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DismissUserContactRequest.mapFields(
        pick(["InstanceId", "UserId"]),
      ),
      payload: DismissUserContactRequest.mapFields(pick(["ContactId"])),
    },
    input: DismissUserContactRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const evaluateDataTableValuesOperation = () =>
  ({
    name: "EvaluateDataTableValues",
    method: "POST",
    path: "/data-tables/:InstanceId/:DataTableId/values/evaluate",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: EvaluateDataTableValuesRequest.mapFields(
        pick(["InstanceId", "DataTableId"]),
      ),
      query: EvaluateDataTableValuesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: EvaluateDataTableValuesRequest.mapFields(
        pick(["TimeZone", "Values"]),
      ),
    },
    input: EvaluateDataTableValuesRequest,
    output: EvaluateDataTableValuesResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const getAttachedFileOperation = () =>
  ({
    name: "GetAttachedFile",
    method: "GET",
    path: "/attached-files/:InstanceId/:FileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetAttachedFileRequest.mapFields(pick(["InstanceId", "FileId"])),
      query: GetAttachedFileRequest.mapFields(
        pick([
          "UrlExpiryInSeconds",
          "AssociatedResourceArn",
          "UrlContentDisposition",
        ]),
      ).pipe(
        encodeKeys({
          UrlExpiryInSeconds: "urlExpiryInSeconds",
          AssociatedResourceArn: "associatedResourceArn",
          UrlContentDisposition: "urlContentDisposition",
        }),
      ),
    },
    input: GetAttachedFileRequest,
    output: GetAttachedFileResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const getContactAttributesOperation = () =>
  ({
    name: "GetContactAttributes",
    method: "GET",
    path: "/contact/attributes/:InstanceId/:InitialContactId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetContactAttributesRequest.mapFields(
        pick(["InitialContactId", "InstanceId"]),
      ),
    },
    input: GetContactAttributesRequest,
    output: GetContactAttributesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
    ],
  }) as const;

const getContactMetricsOperation = () =>
  ({
    name: "GetContactMetrics",
    method: "POST",
    path: "/metrics/contact",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetContactMetricsRequest.mapFields(
        pick(["Metrics", "InstanceId", "ContactId"]),
      ),
    },
    input: GetContactMetricsRequest,
    output: GetContactMetricsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const getCrossRegionRoutingOperation = () =>
  ({
    name: "GetCrossRegionRouting",
    method: "GET",
    path: "/cross-region-routing/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCrossRegionRoutingRequest.mapFields(pick(["InstanceId"])),
    },
    input: GetCrossRegionRoutingRequest,
    output: GetCrossRegionRoutingResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const getCurrentMetricDataOperation = () =>
  ({
    name: "GetCurrentMetricData",
    method: "POST",
    path: "/metrics/current/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCurrentMetricDataRequest.mapFields(pick(["InstanceId"])),
      payload: GetCurrentMetricDataRequest.mapFields(
        pick([
          "SortCriteria",
          "CurrentMetrics",
          "Filters",
          "NextToken",
          "Groupings",
          "MaxResults",
        ]),
      ),
    },
    input: GetCurrentMetricDataRequest,
    output: GetCurrentMetricDataResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const getCurrentUserDataOperation = () =>
  ({
    name: "GetCurrentUserData",
    method: "POST",
    path: "/metrics/userdata/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetCurrentUserDataRequest.mapFields(pick(["InstanceId"])),
      payload: GetCurrentUserDataRequest.mapFields(
        pick(["Filters", "NextToken", "MaxResults"]),
      ),
    },
    input: GetCurrentUserDataRequest,
    output: GetCurrentUserDataResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const getEffectiveHoursOfOperationsOperation = () =>
  ({
    name: "GetEffectiveHoursOfOperations",
    method: "GET",
    path: "/effective-hours-of-operations/:InstanceId/:HoursOfOperationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetEffectiveHoursOfOperationsRequest.mapFields(
        pick(["InstanceId", "HoursOfOperationId"]),
      ),
      query: GetEffectiveHoursOfOperationsRequest.mapFields(
        pick(["FromDate", "ToDate"]),
      ).pipe(
        encodeKeys({
          FromDate: "fromDate",
          ToDate: "toDate",
        }),
      ),
    },
    input: GetEffectiveHoursOfOperationsRequest,
    output: GetEffectiveHoursOfOperationsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const getEvaluationFormValidationOperation = () =>
  ({
    name: "GetEvaluationFormValidation",
    method: "GET",
    path: "/evaluation-forms/:InstanceId/:EvaluationFormId/validation-results",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetEvaluationFormValidationRequest.mapFields(
        pick(["EvaluationFormId", "InstanceId"]),
      ),
      query: GetEvaluationFormValidationRequest.mapFields(
        pick(["EvaluationFormVersion"]),
      ).pipe(
        encodeKeys({
          EvaluationFormVersion: "version",
        }),
      ),
    },
    input: GetEvaluationFormValidationRequest,
    output: GetEvaluationFormValidationResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const getFederationTokenOperation = () =>
  ({
    name: "GetFederationToken",
    method: "GET",
    path: "/user/federate/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetFederationTokenRequest.mapFields(pick(["InstanceId"])),
    },
    input: GetFederationTokenRequest,
    output: GetFederationTokenResponseContent,
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
      connectErrorUserNotFoundException,
    ],
  }) as const;

const getFlowAssociationOperation = () =>
  ({
    name: "GetFlowAssociation",
    method: "GET",
    path: "/flow-associations/:InstanceId/:ResourceId/:ResourceType",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetFlowAssociationRequest.mapFields(
        pick(["InstanceId", "ResourceId", "ResourceType"]),
      ),
    },
    input: GetFlowAssociationRequest,
    output: GetFlowAssociationResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const getMetricDataOperation = () =>
  ({
    name: "GetMetricData",
    method: "POST",
    path: "/metrics/historical/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetMetricDataRequest.mapFields(pick(["InstanceId"])),
      payload: GetMetricDataRequest.mapFields(
        pick([
          "HistoricalMetrics",
          "Filters",
          "EndTime",
          "NextToken",
          "Groupings",
          "MaxResults",
          "StartTime",
        ]),
      ),
    },
    input: GetMetricDataRequest,
    output: GetMetricDataResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const getMetricDataV2Operation = () =>
  ({
    name: "GetMetricDataV2",
    method: "POST",
    path: "/metrics/data",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetMetricDataV2Request.mapFields(
        pick([
          "ResourceArn",
          "Filters",
          "Metrics",
          "EndTime",
          "NextToken",
          "Groupings",
          "MaxResults",
          "StartTime",
          "Interval",
        ]),
      ),
    },
    input: GetMetricDataV2Request,
    output: GetMetricDataV2ResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const getPromptFileOperation = () =>
  ({
    name: "GetPromptFile",
    method: "GET",
    path: "/prompts/:InstanceId/:PromptId/file",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetPromptFileRequest.mapFields(pick(["InstanceId", "PromptId"])),
    },
    input: GetPromptFileRequest,
    output: GetPromptFileResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const getTaskTemplateOperation = () =>
  ({
    name: "GetTaskTemplate",
    method: "GET",
    path: "/instance/:InstanceId/task/template/:TaskTemplateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetTaskTemplateRequest.mapFields(
        pick(["TaskTemplateId", "InstanceId"]),
      ),
      query: GetTaskTemplateRequest.mapFields(pick(["SnapshotVersion"])).pipe(
        encodeKeys({
          SnapshotVersion: "snapshotVersion",
        }),
      ),
    },
    input: GetTaskTemplateRequest,
    output: GetTaskTemplateResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const getTestCaseExecutionSummaryOperation = () =>
  ({
    name: "GetTestCaseExecutionSummary",
    method: "GET",
    path: "/test-cases/:InstanceId/:TestCaseId/:TestCaseExecutionId/summary",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetTestCaseExecutionSummaryRequest.mapFields(
        pick(["TestCaseExecutionId", "InstanceId", "TestCaseId"]),
      ),
    },
    input: GetTestCaseExecutionSummaryRequest,
    output: GetTestCaseExecutionSummaryResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const getTrafficDistributionOperation = () =>
  ({
    name: "GetTrafficDistribution",
    method: "GET",
    path: "/traffic-distribution/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetTrafficDistributionRequest.mapFields(pick(["Id"])),
    },
    input: GetTrafficDistributionRequest,
    output: GetTrafficDistributionResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const importPhoneNumberOperation = () =>
  ({
    name: "ImportPhoneNumber",
    method: "POST",
    path: "/phone-number/import",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ImportPhoneNumberRequest.mapFields(
        pick([
          "InstanceId",
          "ClientToken",
          "SourcePhoneNumberArn",
          "Tags",
          "PhoneNumberDescription",
        ]),
      ),
    },
    input: ImportPhoneNumberRequest,
    output: ImportPhoneNumberResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorIdempotencyException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const importWorkspaceMediaOperation = () =>
  ({
    name: "ImportWorkspaceMedia",
    method: "POST",
    path: "/workspaces/:InstanceId/:WorkspaceId/media",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ImportWorkspaceMediaRequest.mapFields(
        pick(["InstanceId", "WorkspaceId"]),
      ),
      payload: ImportWorkspaceMediaRequest.mapFields(
        pick(["MediaSource", "MediaType"]),
      ),
    },
    input: ImportWorkspaceMediaRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listAgentStatusesOperation = () =>
  ({
    name: "ListAgentStatuses",
    method: "GET",
    path: "/agent-status/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAgentStatusRequest.mapFields(pick(["InstanceId"])),
      query: ListAgentStatusRequest.mapFields(
        pick(["NextToken", "MaxResults", "AgentStatusTypes"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListAgentStatusRequest,
    output: ListAgentStatusesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listAnalyticsDashboardsOperation = () =>
  ({
    name: "ListAnalyticsDashboards",
    method: "GET",
    path: "/analytics-dashboards/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAnalyticsDashboardsRequest.mapFields(pick(["InstanceId"])),
      query: ListAnalyticsDashboardsRequest.mapFields(
        pick(["Type", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          Type: "type",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListAnalyticsDashboardsRequest,
    output: ListAnalyticsDashboardsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listAnalyticsDataAssociationsOperation = () =>
  ({
    name: "ListAnalyticsDataAssociations",
    method: "GET",
    path: "/analytics-data/instance/:InstanceId/association",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAnalyticsDataAssociationsRequest.mapFields(
        pick(["InstanceId"]),
      ),
      query: ListAnalyticsDataAssociationsRequest.mapFields(
        pick(["NextToken", "MaxResults", "DataSetId"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListAnalyticsDataAssociationsRequest,
    output: ListAnalyticsDataAssociationsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listAnalyticsDataLakeDataSetsOperation = () =>
  ({
    name: "ListAnalyticsDataLakeDataSets",
    method: "GET",
    path: "/analytics-data/instance/:InstanceId/datasets",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAnalyticsDataLakeDataSetsRequest.mapFields(
        pick(["InstanceId"]),
      ),
      query: ListAnalyticsDataLakeDataSetsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListAnalyticsDataLakeDataSetsRequest,
    output: ListAnalyticsDataLakeDataSetsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listAnalyticsWidgetsOperation = () =>
  ({
    name: "ListAnalyticsWidgets",
    method: "GET",
    path: "/analytics-widgets/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAnalyticsWidgetsRequest.mapFields(pick(["InstanceId"])),
      query: ListAnalyticsWidgetsRequest.mapFields(
        pick(["Type", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          Type: "type",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListAnalyticsWidgetsRequest,
    output: ListAnalyticsWidgetsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listApprovedOriginsOperation = () =>
  ({
    name: "ListApprovedOrigins",
    method: "GET",
    path: "/instance/:InstanceId/approved-origins",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListApprovedOriginsRequest.mapFields(pick(["InstanceId"])),
      query: ListApprovedOriginsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListApprovedOriginsRequest,
    output: ListApprovedOriginsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listAssociatedContactsOperation = () =>
  ({
    name: "ListAssociatedContacts",
    method: "GET",
    path: "/contact/associated/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAssociatedContactsRequest.mapFields(pick(["InstanceId"])),
      query: ListAssociatedContactsRequest.mapFields(
        pick(["NextToken", "MaxResults", "ContactId"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ContactId: "contactId",
        }),
      ),
    },
    input: ListAssociatedContactsRequest,
    output: ListAssociatedContactsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listAttachedFilesConfigurationsOperation = () =>
  ({
    name: "ListAttachedFilesConfigurations",
    method: "GET",
    path: "/attached-files-configurations/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAttachedFilesConfigurationsRequest.mapFields(
        pick(["InstanceId"]),
      ),
      query: ListAttachedFilesConfigurationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListAttachedFilesConfigurationsRequest,
    output: ListAttachedFilesConfigurationsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listAuthenticationProfilesOperation = () =>
  ({
    name: "ListAuthenticationProfiles",
    method: "GET",
    path: "/authentication-profiles-summary/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListAuthenticationProfilesRequest.mapFields(pick(["InstanceId"])),
      query: ListAuthenticationProfilesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListAuthenticationProfilesRequest,
    output: ListAuthenticationProfilesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listBotsOperation = () =>
  ({
    name: "ListBots",
    method: "GET",
    path: "/instance/:InstanceId/bots",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListBotsRequest.mapFields(pick(["InstanceId"])),
      query: ListBotsRequest.mapFields(
        pick(["LexVersion", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          LexVersion: "lexVersion",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListBotsRequest,
    output: ListBotsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listChildHoursOfOperationsOperation = () =>
  ({
    name: "ListChildHoursOfOperations",
    method: "GET",
    path: "/hours-of-operations/:InstanceId/:HoursOfOperationId/hours",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListChildHoursOfOperationsRequest.mapFields(
        pick(["InstanceId", "HoursOfOperationId"]),
      ),
      query: ListChildHoursOfOperationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListChildHoursOfOperationsRequest,
    output: ListChildHoursOfOperationsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listContactEvaluationsOperation = () =>
  ({
    name: "ListContactEvaluations",
    method: "GET",
    path: "/contact-evaluations/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListContactEvaluationsRequest.mapFields(pick(["InstanceId"])),
      query: ListContactEvaluationsRequest.mapFields(
        pick(["NextToken", "ContactId"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          ContactId: "contactId",
        }),
      ),
    },
    input: ListContactEvaluationsRequest,
    output: ListContactEvaluationsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listContactFlowAliasesOperation = () =>
  ({
    name: "ListContactFlowAliases",
    method: "GET",
    path: "/contact-flows/:InstanceId/:ContactFlowId/aliases",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListContactFlowAliasesRequest.mapFields(
        pick(["InstanceId", "ContactFlowId"]),
      ),
      query: ListContactFlowAliasesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListContactFlowAliasesRequest,
    output: ListContactFlowAliasesResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listContactFlowModuleAliasesOperation = () =>
  ({
    name: "ListContactFlowModuleAliases",
    method: "GET",
    path: "/contact-flow-modules/:InstanceId/:ContactFlowModuleId/aliases",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListContactFlowModuleAliasesRequest.mapFields(
        pick(["InstanceId", "ContactFlowModuleId"]),
      ),
      query: ListContactFlowModuleAliasesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListContactFlowModuleAliasesRequest,
    output: ListContactFlowModuleAliasesResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listContactFlowModuleVersionsOperation = () =>
  ({
    name: "ListContactFlowModuleVersions",
    method: "GET",
    path: "/contact-flow-modules/:InstanceId/:ContactFlowModuleId/versions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListContactFlowModuleVersionsRequest.mapFields(
        pick(["InstanceId", "ContactFlowModuleId"]),
      ),
      query: ListContactFlowModuleVersionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListContactFlowModuleVersionsRequest,
    output: ListContactFlowModuleVersionsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listContactFlowModulesOperation = () =>
  ({
    name: "ListContactFlowModules",
    method: "GET",
    path: "/contact-flow-modules-summary/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListContactFlowModulesRequest.mapFields(pick(["InstanceId"])),
      query: ListContactFlowModulesRequest.mapFields(
        pick(["NextToken", "MaxResults", "ContactFlowModuleState"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ContactFlowModuleState: "state",
        }),
      ),
    },
    input: ListContactFlowModulesRequest,
    output: ListContactFlowModulesResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listContactFlowVersionsOperation = () =>
  ({
    name: "ListContactFlowVersions",
    method: "GET",
    path: "/contact-flows/:InstanceId/:ContactFlowId/versions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListContactFlowVersionsRequest.mapFields(
        pick(["InstanceId", "ContactFlowId"]),
      ),
      query: ListContactFlowVersionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListContactFlowVersionsRequest,
    output: ListContactFlowVersionsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listContactFlowsOperation = () =>
  ({
    name: "ListContactFlows",
    method: "GET",
    path: "/contact-flows-summary/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListContactFlowsRequest.mapFields(pick(["InstanceId"])),
      query: ListContactFlowsRequest.mapFields(
        pick(["NextToken", "MaxResults", "ContactFlowTypes"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ContactFlowTypes: "contactFlowTypes",
        }),
      ),
    },
    input: ListContactFlowsRequest,
    output: ListContactFlowsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listContactReferencesOperation = () =>
  ({
    name: "ListContactReferences",
    method: "GET",
    path: "/contact/references/:InstanceId/:ContactId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListContactReferencesRequest.mapFields(
        pick(["InstanceId", "ContactId"]),
      ),
      query: ListContactReferencesRequest.mapFields(
        pick(["ReferenceTypes", "NextToken"]),
      ).pipe(
        encodeKeys({
          ReferenceTypes: "referenceTypes",
          NextToken: "nextToken",
        }),
      ),
    },
    input: ListContactReferencesRequest,
    output: ListContactReferencesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listDataTableAttributesOperation = () =>
  ({
    name: "ListDataTableAttributes",
    method: "POST",
    path: "/data-tables/:InstanceId/:DataTableId/attributes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDataTableAttributesRequest.mapFields(
        pick(["InstanceId", "DataTableId"]),
      ),
      query: ListDataTableAttributesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: ListDataTableAttributesRequest.mapFields(pick(["AttributeIds"])),
    },
    input: ListDataTableAttributesRequest,
    output: ListDataTableAttributesResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listDataTablePrimaryValuesOperation = () =>
  ({
    name: "ListDataTablePrimaryValues",
    method: "POST",
    path: "/data-tables/:InstanceId/:DataTableId/values/list-primary",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDataTablePrimaryValuesRequest.mapFields(
        pick(["InstanceId", "DataTableId"]),
      ),
      query: ListDataTablePrimaryValuesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: ListDataTablePrimaryValuesRequest.mapFields(
        pick(["PrimaryAttributeValues", "RecordIds"]),
      ),
    },
    input: ListDataTablePrimaryValuesRequest,
    output: ListDataTablePrimaryValuesResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listDataTableValuesOperation = () =>
  ({
    name: "ListDataTableValues",
    method: "POST",
    path: "/data-tables/:InstanceId/:DataTableId/values/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDataTableValuesRequest.mapFields(
        pick(["InstanceId", "DataTableId"]),
      ),
      query: ListDataTableValuesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
      payload: ListDataTableValuesRequest.mapFields(
        pick(["PrimaryAttributeValues", "RecordIds"]),
      ),
    },
    input: ListDataTableValuesRequest,
    output: ListDataTableValuesResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listDataTablesOperation = () =>
  ({
    name: "ListDataTables",
    method: "GET",
    path: "/data-tables/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDataTablesRequest.mapFields(pick(["InstanceId"])),
      query: ListDataTablesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListDataTablesRequest,
    output: ListDataTablesResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listDefaultVocabulariesOperation = () =>
  ({
    name: "ListDefaultVocabularies",
    method: "POST",
    path: "/default-vocabulary-summary/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDefaultVocabulariesRequest.mapFields(pick(["InstanceId"])),
      payload: ListDefaultVocabulariesRequest.mapFields(
        pick(["LanguageCode", "NextToken", "MaxResults"]),
      ),
    },
    input: ListDefaultVocabulariesRequest,
    output: ListDefaultVocabulariesResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listEntitySecurityProfilesOperation = () =>
  ({
    name: "ListEntitySecurityProfiles",
    method: "POST",
    path: "/entity-security-profiles-summary/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListEntitySecurityProfilesRequest.mapFields(pick(["InstanceId"])),
      payload: ListEntitySecurityProfilesRequest.mapFields(
        pick(["EntityType", "NextToken", "EntityArn", "MaxResults"]),
      ),
    },
    input: ListEntitySecurityProfilesRequest,
    output: ListEntitySecurityProfilesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listEvaluationFormAIVersionsOperation = () =>
  ({
    name: "ListEvaluationFormAIVersions",
    method: "GET",
    path: "/instances/:InstanceId/evaluation-form-ai-versions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListEvaluationFormAIVersionsRequest.mapFields(
        pick(["InstanceId"]),
      ),
      query: ListEvaluationFormAIVersionsRequest.mapFields(
        pick(["ContactInteractionType", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          ContactInteractionType: "contactInteractionType",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListEvaluationFormAIVersionsRequest,
    output: ListEvaluationFormAIVersionsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listEvaluationFormVersionsOperation = () =>
  ({
    name: "ListEvaluationFormVersions",
    method: "GET",
    path: "/evaluation-forms/:InstanceId/:EvaluationFormId/versions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListEvaluationFormVersionsRequest.mapFields(
        pick(["EvaluationFormId", "InstanceId"]),
      ),
      query: ListEvaluationFormVersionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListEvaluationFormVersionsRequest,
    output: ListEvaluationFormVersionsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listEvaluationFormsOperation = () =>
  ({
    name: "ListEvaluationForms",
    method: "GET",
    path: "/evaluation-forms/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListEvaluationFormsRequest.mapFields(pick(["InstanceId"])),
      query: ListEvaluationFormsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListEvaluationFormsRequest,
    output: ListEvaluationFormsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listExtractionDefinitionsOperation = () =>
  ({
    name: "ListExtractionDefinitions",
    method: "GET",
    path: "/extraction-definitions/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListExtractionDefinitionsRequest.mapFields(pick(["InstanceId"])),
      query: ListExtractionDefinitionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListExtractionDefinitionsRequest,
    output: ListExtractionDefinitionsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listFlowAssociationsOperation = () =>
  ({
    name: "ListFlowAssociations",
    method: "GET",
    path: "/flow-associations-summary/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListFlowAssociationsRequest.mapFields(pick(["InstanceId"])),
      query: ListFlowAssociationsRequest.mapFields(
        pick(["NextToken", "MaxResults", "ResourceType"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListFlowAssociationsRequest,
    output: ListFlowAssociationsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listHoursOfOperationOverridesOperation = () =>
  ({
    name: "ListHoursOfOperationOverrides",
    method: "GET",
    path: "/hours-of-operations/:InstanceId/:HoursOfOperationId/overrides",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListHoursOfOperationOverridesRequest.mapFields(
        pick(["InstanceId", "HoursOfOperationId"]),
      ),
      query: ListHoursOfOperationOverridesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListHoursOfOperationOverridesRequest,
    output: ListHoursOfOperationOverridesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listHoursOfOperationsOperation = () =>
  ({
    name: "ListHoursOfOperations",
    method: "GET",
    path: "/hours-of-operations-summary/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListHoursOfOperationsRequest.mapFields(pick(["InstanceId"])),
      query: ListHoursOfOperationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListHoursOfOperationsRequest,
    output: ListHoursOfOperationsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listInstanceAttributesOperation = () =>
  ({
    name: "ListInstanceAttributes",
    method: "GET",
    path: "/instance/:InstanceId/attributes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListInstanceAttributesRequest.mapFields(pick(["InstanceId"])),
      query: ListInstanceAttributesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListInstanceAttributesRequest,
    output: ListInstanceAttributesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listInstanceStorageConfigsOperation = () =>
  ({
    name: "ListInstanceStorageConfigs",
    method: "GET",
    path: "/instance/:InstanceId/storage-configs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListInstanceStorageConfigsRequest.mapFields(pick(["InstanceId"])),
      query: ListInstanceStorageConfigsRequest.mapFields(
        pick(["NextToken", "MaxResults", "ResourceType"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ResourceType: "resourceType",
        }),
      ),
    },
    input: ListInstanceStorageConfigsRequest,
    output: ListInstanceStorageConfigsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listInstancesOperation = () =>
  ({
    name: "ListInstances",
    method: "GET",
    path: "/instance",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListInstancesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListInstancesRequest,
    output: ListInstancesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
    ],
  }) as const;

const listIntegrationAssociationsOperation = () =>
  ({
    name: "ListIntegrationAssociations",
    method: "GET",
    path: "/instance/:InstanceId/integration-associations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListIntegrationAssociationsRequest.mapFields(
        pick(["InstanceId"]),
      ),
      query: ListIntegrationAssociationsRequest.mapFields(
        pick(["IntegrationArn", "NextToken", "MaxResults", "IntegrationType"]),
      ).pipe(
        encodeKeys({
          IntegrationArn: "integrationArn",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          IntegrationType: "integrationType",
        }),
      ),
    },
    input: ListIntegrationAssociationsRequest,
    output: ListIntegrationAssociationsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listLambdaFunctionsOperation = () =>
  ({
    name: "ListLambdaFunctions",
    method: "GET",
    path: "/instance/:InstanceId/lambda-functions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListLambdaFunctionsRequest.mapFields(pick(["InstanceId"])),
      query: ListLambdaFunctionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListLambdaFunctionsRequest,
    output: ListLambdaFunctionsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listLexBotsOperation = () =>
  ({
    name: "ListLexBots",
    method: "GET",
    path: "/instance/:InstanceId/lex-bots",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListLexBotsRequest.mapFields(pick(["InstanceId"])),
      query: ListLexBotsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListLexBotsRequest,
    output: ListLexBotsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listMetricsOperation = () =>
  ({
    name: "ListMetrics",
    method: "GET",
    path: "/metrics/definitions/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListMetricsRequest.mapFields(pick(["InstanceId"])),
      query: ListMetricsRequest.mapFields(
        pick(["Type", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          Type: "type",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListMetricsRequest,
    output: ListMetricsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listNotificationsOperation = () =>
  ({
    name: "ListNotifications",
    method: "GET",
    path: "/notifications/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListNotificationsRequest.mapFields(pick(["InstanceId"])),
      query: ListNotificationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListNotificationsRequest,
    output: ListNotificationsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listPhoneNumbersOperation = () =>
  ({
    name: "ListPhoneNumbers",
    method: "GET",
    path: "/phone-numbers-summary/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListPhoneNumbersRequest.mapFields(pick(["InstanceId"])),
      query: ListPhoneNumbersRequest.mapFields(
        pick([
          "PhoneNumberTypes",
          "NextToken",
          "MaxResults",
          "PhoneNumberCountryCodes",
        ]),
      ).pipe(
        encodeKeys({
          PhoneNumberTypes: "phoneNumberTypes",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          PhoneNumberCountryCodes: "phoneNumberCountryCodes",
        }),
      ),
    },
    input: ListPhoneNumbersRequest,
    output: ListPhoneNumbersResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listPhoneNumbersV2Operation = () =>
  ({
    name: "ListPhoneNumbersV2",
    method: "POST",
    path: "/phone-number/list",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ListPhoneNumbersV2Request.mapFields(
        pick([
          "PhoneNumberTypes",
          "NextToken",
          "PhoneNumberPrefix",
          "InstanceId",
          "MaxResults",
          "TargetArn",
          "PhoneNumberCountryCodes",
        ]),
      ),
    },
    input: ListPhoneNumbersV2Request,
    output: ListPhoneNumbersV2ResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listPredefinedAttributesOperation = () =>
  ({
    name: "ListPredefinedAttributes",
    method: "GET",
    path: "/predefined-attributes/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListPredefinedAttributesRequest.mapFields(pick(["InstanceId"])),
      query: ListPredefinedAttributesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListPredefinedAttributesRequest,
    output: ListPredefinedAttributesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listPromptsOperation = () =>
  ({
    name: "ListPrompts",
    method: "GET",
    path: "/prompts-summary/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListPromptsRequest.mapFields(pick(["InstanceId"])),
      query: ListPromptsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListPromptsRequest,
    output: ListPromptsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listQueueEmailAddressesOperation = () =>
  ({
    name: "ListQueueEmailAddresses",
    method: "GET",
    path: "/queues/:InstanceId/:QueueId/email-addresses",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListQueueEmailAddressesRequest.mapFields(
        pick(["InstanceId", "QueueId"]),
      ),
      query: ListQueueEmailAddressesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListQueueEmailAddressesRequest,
    output: ListQueueEmailAddressesResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listQueueQuickConnectsOperation = () =>
  ({
    name: "ListQueueQuickConnects",
    method: "GET",
    path: "/queues/:InstanceId/:QueueId/quick-connects",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListQueueQuickConnectsRequest.mapFields(
        pick(["InstanceId", "QueueId"]),
      ),
      query: ListQueueQuickConnectsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListQueueQuickConnectsRequest,
    output: ListQueueQuickConnectsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listQueuesOperation = () =>
  ({
    name: "ListQueues",
    method: "GET",
    path: "/queues-summary/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListQueuesRequest.mapFields(pick(["InstanceId"])),
      query: ListQueuesRequest.mapFields(
        pick(["NextToken", "MaxResults", "QueueTypes"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          QueueTypes: "queueTypes",
        }),
      ),
    },
    input: ListQueuesRequest,
    output: ListQueuesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listQuickConnectsOperation = () =>
  ({
    name: "ListQuickConnects",
    method: "GET",
    path: "/quick-connects/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListQuickConnectsRequest.mapFields(pick(["InstanceId"])),
      query: ListQuickConnectsRequest.mapFields(
        pick(["NextToken", "QuickConnectTypes", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListQuickConnectsRequest,
    output: ListQuickConnectsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listRealtimeContactAnalysisSegmentsV2Operation = () =>
  ({
    name: "ListRealtimeContactAnalysisSegmentsV2",
    method: "POST",
    path: "/contact/list-real-time-analysis-segments-v2/:InstanceId/:ContactId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListRealtimeContactAnalysisSegmentsV2Request.mapFields(
        pick(["InstanceId", "ContactId"]),
      ),
      payload: ListRealtimeContactAnalysisSegmentsV2Request.mapFields(
        pick([
          "ListFilter",
          "NextToken",
          "MaxResults",
          "SegmentTypes",
          "OutputType",
        ]),
      ),
    },
    input: ListRealtimeContactAnalysisSegmentsV2Request,
    output: ListRealtimeContactAnalysisSegmentsV2ResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorOutputTypeNotFoundException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listReplicationFindingsOperation = () =>
  ({
    name: "ListReplicationFindings",
    method: "GET",
    path: "/replication-findings/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListReplicationFindingsRequest.mapFields(pick(["InstanceId"])),
      query: ListReplicationFindingsRequest.mapFields(
        pick(["NextToken", "MaxResults", "ResourceType"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
          ResourceType: "resourceType",
        }),
      ),
    },
    input: ListReplicationFindingsRequest,
    output: ListReplicationFindingsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listRoutingProfileManualAssignmentQueuesOperation = () =>
  ({
    name: "ListRoutingProfileManualAssignmentQueues",
    method: "GET",
    path: "/routing-profiles/:InstanceId/:RoutingProfileId/manual-assignment-queues",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListRoutingProfileManualAssignmentQueuesRequest.mapFields(
        pick(["InstanceId", "RoutingProfileId"]),
      ),
      query: ListRoutingProfileManualAssignmentQueuesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListRoutingProfileManualAssignmentQueuesRequest,
    output: ListRoutingProfileManualAssignmentQueuesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listRoutingProfileQueuesOperation = () =>
  ({
    name: "ListRoutingProfileQueues",
    method: "GET",
    path: "/routing-profiles/:InstanceId/:RoutingProfileId/queues",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListRoutingProfileQueuesRequest.mapFields(
        pick(["InstanceId", "RoutingProfileId"]),
      ),
      query: ListRoutingProfileQueuesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListRoutingProfileQueuesRequest,
    output: ListRoutingProfileQueuesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listRoutingProfilesOperation = () =>
  ({
    name: "ListRoutingProfiles",
    method: "GET",
    path: "/routing-profiles-summary/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListRoutingProfilesRequest.mapFields(pick(["InstanceId"])),
      query: ListRoutingProfilesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListRoutingProfilesRequest,
    output: ListRoutingProfilesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listRulesOperation = () =>
  ({
    name: "ListRules",
    method: "GET",
    path: "/rules/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListRulesRequest.mapFields(pick(["InstanceId"])),
      query: ListRulesRequest.mapFields(
        pick(["NextToken", "EventSourceName", "MaxResults", "PublishStatus"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          EventSourceName: "eventSourceName",
          MaxResults: "maxResults",
          PublishStatus: "publishStatus",
        }),
      ),
    },
    input: ListRulesRequest,
    output: ListRulesResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listSecurityKeysOperation = () =>
  ({
    name: "ListSecurityKeys",
    method: "GET",
    path: "/instance/:InstanceId/security-keys",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListSecurityKeysRequest.mapFields(pick(["InstanceId"])),
      query: ListSecurityKeysRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListSecurityKeysRequest,
    output: ListSecurityKeysResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listSecurityProfileAIAgentsOperation = () =>
  ({
    name: "ListSecurityProfileAIAgents",
    method: "GET",
    path: "/security-profiles-ai-agents/:InstanceId/:SecurityProfileId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListSecurityProfileAIAgentsRequest.mapFields(
        pick(["InstanceId", "SecurityProfileId"]),
      ),
      query: ListSecurityProfileAIAgentsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListSecurityProfileAIAgentsRequest,
    output: ListSecurityProfileAIAgentsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listSecurityProfileApplicationsOperation = () =>
  ({
    name: "ListSecurityProfileApplications",
    method: "GET",
    path: "/security-profiles-applications/:InstanceId/:SecurityProfileId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListSecurityProfileApplicationsRequest.mapFields(
        pick(["InstanceId", "SecurityProfileId"]),
      ),
      query: ListSecurityProfileApplicationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListSecurityProfileApplicationsRequest,
    output: ListSecurityProfileApplicationsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listSecurityProfileFlowModulesOperation = () =>
  ({
    name: "ListSecurityProfileFlowModules",
    method: "GET",
    path: "/security-profiles-flow-modules/:InstanceId/:SecurityProfileId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListSecurityProfileFlowModulesRequest.mapFields(
        pick(["InstanceId", "SecurityProfileId"]),
      ),
      query: ListSecurityProfileFlowModulesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListSecurityProfileFlowModulesRequest,
    output: ListSecurityProfileFlowModulesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listSecurityProfilePermissionsOperation = () =>
  ({
    name: "ListSecurityProfilePermissions",
    method: "GET",
    path: "/security-profiles-permissions/:InstanceId/:SecurityProfileId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListSecurityProfilePermissionsRequest.mapFields(
        pick(["InstanceId", "SecurityProfileId"]),
      ),
      query: ListSecurityProfilePermissionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListSecurityProfilePermissionsRequest,
    output: ListSecurityProfilePermissionsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listSecurityProfilesOperation = () =>
  ({
    name: "ListSecurityProfiles",
    method: "GET",
    path: "/security-profiles-summary/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListSecurityProfilesRequest.mapFields(pick(["InstanceId"])),
      query: ListSecurityProfilesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListSecurityProfilesRequest,
    output: ListSecurityProfilesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listTaskTemplatesOperation = () =>
  ({
    name: "ListTaskTemplates",
    method: "GET",
    path: "/instance/:InstanceId/task/template",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTaskTemplatesRequest.mapFields(pick(["InstanceId"])),
      query: ListTaskTemplatesRequest.mapFields(
        pick(["Status", "NextToken", "MaxResults", "Name"]),
      ).pipe(
        encodeKeys({
          Status: "status",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          Name: "name",
        }),
      ),
    },
    input: ListTaskTemplatesRequest,
    output: ListTaskTemplatesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listTestCaseExecutionRecordsOperation = () =>
  ({
    name: "ListTestCaseExecutionRecords",
    method: "GET",
    path: "/test-cases/:InstanceId/:TestCaseId/:TestCaseExecutionId/records",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTestCaseExecutionRecordsRequest.mapFields(
        pick(["TestCaseExecutionId", "InstanceId", "TestCaseId"]),
      ),
      query: ListTestCaseExecutionRecordsRequest.mapFields(
        pick(["Status", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          Status: "status",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListTestCaseExecutionRecordsRequest,
    output: ListTestCaseExecutionRecordsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listTestCaseExecutionsOperation = () =>
  ({
    name: "ListTestCaseExecutions",
    method: "GET",
    path: "/test-case-executions/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTestCaseExecutionsRequest.mapFields(pick(["InstanceId"])),
      query: ListTestCaseExecutionsRequest.mapFields(
        pick([
          "Status",
          "EndTime",
          "NextToken",
          "MaxResults",
          "StartTime",
          "TestCaseId",
          "TestCaseName",
        ]),
      ).pipe(
        encodeKeys({
          Status: "status",
          EndTime: "endTime",
          NextToken: "nextToken",
          MaxResults: "maxResults",
          StartTime: "startTime",
          TestCaseId: "testCaseId",
          TestCaseName: "testCaseName",
        }),
      ),
    },
    input: ListTestCaseExecutionsRequest,
    output: ListTestCaseExecutionsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listTestCasesOperation = () =>
  ({
    name: "ListTestCases",
    method: "GET",
    path: "/test-cases-summary/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTestCasesRequest.mapFields(pick(["InstanceId"])),
      query: ListTestCasesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListTestCasesRequest,
    output: ListTestCasesResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listTrafficDistributionGroupUsersOperation = () =>
  ({
    name: "ListTrafficDistributionGroupUsers",
    method: "GET",
    path: "/traffic-distribution-group/:TrafficDistributionGroupId/user",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListTrafficDistributionGroupUsersRequest.mapFields(
        pick(["TrafficDistributionGroupId"]),
      ),
      query: ListTrafficDistributionGroupUsersRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListTrafficDistributionGroupUsersRequest,
    output: ListTrafficDistributionGroupUsersResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listTrafficDistributionGroupsOperation = () =>
  ({
    name: "ListTrafficDistributionGroups",
    method: "GET",
    path: "/traffic-distribution-groups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListTrafficDistributionGroupsRequest.mapFields(
        pick(["NextToken", "InstanceId", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          InstanceId: "instanceId",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListTrafficDistributionGroupsRequest,
    output: ListTrafficDistributionGroupsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listUseCasesOperation = () =>
  ({
    name: "ListUseCases",
    method: "GET",
    path: "/instance/:InstanceId/integration-associations/:IntegrationAssociationId/use-cases",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListUseCasesRequest.mapFields(
        pick(["InstanceId", "IntegrationAssociationId"]),
      ),
      query: ListUseCasesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListUseCasesRequest,
    output: ListUseCasesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listUserHierarchyGroupsOperation = () =>
  ({
    name: "ListUserHierarchyGroups",
    method: "GET",
    path: "/user-hierarchy-groups-summary/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListUserHierarchyGroupsRequest.mapFields(pick(["InstanceId"])),
      query: ListUserHierarchyGroupsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListUserHierarchyGroupsRequest,
    output: ListUserHierarchyGroupsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listUserNotificationsOperation = () =>
  ({
    name: "ListUserNotifications",
    method: "GET",
    path: "/users/:InstanceId/:UserId/notifications",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListUserNotificationsRequest.mapFields(
        pick(["InstanceId", "UserId"]),
      ),
      query: ListUserNotificationsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListUserNotificationsRequest,
    output: ListUserNotificationsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listUserProficienciesOperation = () =>
  ({
    name: "ListUserProficiencies",
    method: "GET",
    path: "/users/:InstanceId/:UserId/proficiencies",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListUserProficienciesRequest.mapFields(
        pick(["InstanceId", "UserId"]),
      ),
      query: ListUserProficienciesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListUserProficienciesRequest,
    output: ListUserProficienciesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listUsersOperation = () =>
  ({
    name: "ListUsers",
    method: "GET",
    path: "/users-summary/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListUsersRequest.mapFields(pick(["InstanceId"])),
      query: ListUsersRequest.mapFields(pick(["NextToken", "MaxResults"])).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListUsersRequest,
    output: ListUsersResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listViewVersionsOperation = () =>
  ({
    name: "ListViewVersions",
    method: "GET",
    path: "/views/:InstanceId/:ViewId/versions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListViewVersionsRequest.mapFields(pick(["InstanceId", "ViewId"])),
      query: ListViewVersionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListViewVersionsRequest,
    output: ListViewVersionsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorTooManyRequestsException,
    ],
  }) as const;

const listViewsOperation = () =>
  ({
    name: "ListViews",
    method: "GET",
    path: "/views/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListViewsRequest.mapFields(pick(["InstanceId"])),
      query: ListViewsRequest.mapFields(
        pick(["Type", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          Type: "type",
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListViewsRequest,
    output: ListViewsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorTooManyRequestsException,
    ],
  }) as const;

const listWorkspaceMediaOperation = () =>
  ({
    name: "ListWorkspaceMedia",
    method: "GET",
    path: "/workspaces/:InstanceId/:WorkspaceId/media",
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListWorkspaceMediaRequest.mapFields(
        pick(["InstanceId", "WorkspaceId"]),
      ),
    },
    input: ListWorkspaceMediaRequest,
    output: ListWorkspaceMediaResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listWorkspacePagesOperation = () =>
  ({
    name: "ListWorkspacePages",
    method: "GET",
    path: "/workspaces/:InstanceId/:WorkspaceId/pages",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListWorkspacePagesRequest.mapFields(
        pick(["InstanceId", "WorkspaceId"]),
      ),
      query: ListWorkspacePagesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListWorkspacePagesRequest,
    output: ListWorkspacePagesResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const listWorkspacesOperation = () =>
  ({
    name: "ListWorkspaces",
    method: "GET",
    path: "/workspaces/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListWorkspacesRequest.mapFields(pick(["InstanceId"])),
      query: ListWorkspacesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "nextToken",
          MaxResults: "maxResults",
        }),
      ),
    },
    input: ListWorkspacesRequest,
    output: ListWorkspacesResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const monitorContactOperation = () =>
  ({
    name: "MonitorContact",
    method: "POST",
    path: "/contact/monitor",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: MonitorContactRequest.mapFields(
        pick([
          "InstanceId",
          "UserId",
          "ContactId",
          "AllowedMonitorCapabilities",
          "ClientToken",
        ]),
      ),
    },
    input: MonitorContactRequest,
    output: MonitorContactResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorIdempotencyException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const pauseContactOperation = () =>
  ({
    name: "PauseContact",
    method: "POST",
    path: "/contact/pause",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PauseContactRequest.mapFields(
        pick(["InstanceId", "ContactFlowId", "ContactId"]),
      ),
    },
    input: PauseContactRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConflictException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const putUserStatusOperation = () =>
  ({
    name: "PutUserStatus",
    method: "PUT",
    path: "/users/:InstanceId/:UserId/status",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutUserStatusRequest.mapFields(pick(["InstanceId", "UserId"])),
      payload: PutUserStatusRequest.mapFields(pick(["AgentStatusId"])),
    },
    input: PutUserStatusRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const releasePhoneNumberOperation = () =>
  ({
    name: "ReleasePhoneNumber",
    method: "DELETE",
    path: "/phone-number/:PhoneNumberId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: ReleasePhoneNumberRequest.mapFields(pick(["PhoneNumberId"])),
      query: ReleasePhoneNumberRequest.mapFields(pick(["ClientToken"])).pipe(
        encodeKeys({
          ClientToken: "clientToken",
        }),
      ),
    },
    input: ReleasePhoneNumberRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorIdempotencyException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceInUseException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const replicateInstanceOperation = () =>
  ({
    name: "ReplicateInstance",
    method: "POST",
    path: "/instance/:InstanceId/replicate",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: ReplicateInstanceRequest.mapFields(pick(["InstanceId"])),
      payload: ReplicateInstanceRequest.mapFields(
        pick(["ReplicaAlias", "ReplicaRegion", "ClientToken"]),
      ),
    },
    input: ReplicateInstanceRequest,
    output: ReplicateInstanceResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorResourceNotReadyException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const resumeContactOperation = () =>
  ({
    name: "ResumeContact",
    method: "POST",
    path: "/contact/resume",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ResumeContactRequest.mapFields(
        pick(["InstanceId", "ContactFlowId", "ContactId"]),
      ),
    },
    input: ResumeContactRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConflictException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const resumeContactRecordingOperation = () =>
  ({
    name: "ResumeContactRecording",
    method: "POST",
    path: "/contact/resume-recording",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: ResumeContactRecordingRequest.mapFields(
        pick([
          "InitialContactId",
          "ContactRecordingType",
          "InstanceId",
          "ContactId",
        ]),
      ),
    },
    input: ResumeContactRecordingRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidActiveRegionException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
    ],
  }) as const;

const searchAgentStatusesOperation = () =>
  ({
    name: "SearchAgentStatuses",
    method: "POST",
    path: "/search-agent-statuses",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchAgentStatusesRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchAgentStatusesRequest,
    output: SearchAgentStatusesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchAnalyticsDashboardsOperation = () =>
  ({
    name: "SearchAnalyticsDashboards",
    method: "POST",
    path: "/search-analytics-dashboards",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchAnalyticsDashboardsRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchAnalyticsDashboardsRequest,
    output: SearchAnalyticsDashboardsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchAnalyticsWidgetsOperation = () =>
  ({
    name: "SearchAnalyticsWidgets",
    method: "POST",
    path: "/search-analytics-widgets",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchAnalyticsWidgetsRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchAnalyticsWidgetsRequest,
    output: SearchAnalyticsWidgetsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchAvailablePhoneNumbersOperation = () =>
  ({
    name: "SearchAvailablePhoneNumbers",
    method: "POST",
    path: "/phone-number/search-available",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchAvailablePhoneNumbersRequest.mapFields(
        pick([
          "PhoneNumberPrefix",
          "NextToken",
          "InstanceId",
          "PhoneNumberCountryCode",
          "MaxResults",
          "TargetArn",
          "PhoneNumberType",
        ]),
      ),
    },
    input: SearchAvailablePhoneNumbersRequest,
    output: SearchAvailablePhoneNumbersResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchContactEvaluationsOperation = () =>
  ({
    name: "SearchContactEvaluations",
    method: "POST",
    path: "/search-contact-evaluations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchContactEvaluationsRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchContactEvaluationsRequest,
    output: SearchContactEvaluationsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchContactFlowModulesOperation = () =>
  ({
    name: "SearchContactFlowModules",
    method: "POST",
    path: "/search-contact-flow-modules",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchContactFlowModulesRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchContactFlowModulesRequest,
    output: SearchContactFlowModulesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchContactFlowsOperation = () =>
  ({
    name: "SearchContactFlows",
    method: "POST",
    path: "/search-contact-flows",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchContactFlowsRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchContactFlowsRequest,
    output: SearchContactFlowsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchContactsOperation = () =>
  ({
    name: "SearchContacts",
    method: "POST",
    path: "/search-contacts",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchContactsRequest.mapFields(
        pick([
          "TimeRange",
          "NextToken",
          "InstanceId",
          "MaxResults",
          "Sort",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchContactsRequest,
    output: SearchContactsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchDataTablesOperation = () =>
  ({
    name: "SearchDataTables",
    method: "POST",
    path: "/search-data-tables",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchDataTablesRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchDataTablesRequest,
    output: SearchDataTablesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchEmailAddressesOperation = () =>
  ({
    name: "SearchEmailAddresses",
    method: "POST",
    path: "/search-email-addresses",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchEmailAddressesRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchEmailAddressesRequest,
    output: SearchEmailAddressesResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchEvaluationFormsOperation = () =>
  ({
    name: "SearchEvaluationForms",
    method: "POST",
    path: "/search-evaluation-forms",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchEvaluationFormsRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchEvaluationFormsRequest,
    output: SearchEvaluationFormsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchHoursOfOperationOverridesOperation = () =>
  ({
    name: "SearchHoursOfOperationOverrides",
    method: "POST",
    path: "/search-hours-of-operation-overrides",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchHoursOfOperationOverridesRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchHoursOfOperationOverridesRequest,
    output: SearchHoursOfOperationOverridesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchHoursOfOperationsOperation = () =>
  ({
    name: "SearchHoursOfOperations",
    method: "POST",
    path: "/search-hours-of-operations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchHoursOfOperationsRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchHoursOfOperationsRequest,
    output: SearchHoursOfOperationsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchMetricsOperation = () =>
  ({
    name: "SearchMetrics",
    method: "POST",
    path: "/search-metrics",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchMetricsRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchMetricsRequest,
    output: SearchMetricsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchNotificationsOperation = () =>
  ({
    name: "SearchNotifications",
    method: "POST",
    path: "/search-notifications",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchNotificationsRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchNotificationsRequest,
    output: SearchNotificationsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchPredefinedAttributesOperation = () =>
  ({
    name: "SearchPredefinedAttributes",
    method: "POST",
    path: "/search-predefined-attributes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchPredefinedAttributesRequest.mapFields(
        pick(["NextToken", "InstanceId", "MaxResults", "SearchCriteria"]),
      ),
    },
    input: SearchPredefinedAttributesRequest,
    output: SearchPredefinedAttributesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchPromptsOperation = () =>
  ({
    name: "SearchPrompts",
    method: "POST",
    path: "/search-prompts",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchPromptsRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchPromptsRequest,
    output: SearchPromptsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchQueuesOperation = () =>
  ({
    name: "SearchQueues",
    method: "POST",
    path: "/search-queues",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchQueuesRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchQueuesRequest,
    output: SearchQueuesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchQuickConnectsOperation = () =>
  ({
    name: "SearchQuickConnects",
    method: "POST",
    path: "/search-quick-connects",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchQuickConnectsRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchQuickConnectsRequest,
    output: SearchQuickConnectsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchResourceTagsOperation = () =>
  ({
    name: "SearchResourceTags",
    method: "POST",
    path: "/search-resource-tags",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchResourceTagsRequest.mapFields(
        pick([
          "ResourceTypes",
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchResourceTagsRequest,
    output: SearchResourceTagsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorMaximumResultReturnedException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchRoutingProfilesOperation = () =>
  ({
    name: "SearchRoutingProfiles",
    method: "POST",
    path: "/search-routing-profiles",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchRoutingProfilesRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchRoutingProfilesRequest,
    output: SearchRoutingProfilesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchRulesOperation = () =>
  ({
    name: "SearchRules",
    method: "POST",
    path: "/search-rules",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchRulesRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchRulesRequest,
    output: SearchRulesResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchSecurityProfilesOperation = () =>
  ({
    name: "SearchSecurityProfiles",
    method: "POST",
    path: "/search-security-profiles",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchSecurityProfilesRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchSecurityProfilesRequest,
    output: SearchSecurityProfilesResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchTestCasesOperation = () =>
  ({
    name: "SearchTestCases",
    method: "POST",
    path: "/search-test-cases",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchTestCasesRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchTestCasesRequest,
    output: SearchTestCasesResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchUserHierarchyGroupsOperation = () =>
  ({
    name: "SearchUserHierarchyGroups",
    method: "POST",
    path: "/search-user-hierarchy-groups",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchUserHierarchyGroupsRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchUserHierarchyGroupsRequest,
    output: SearchUserHierarchyGroupsResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchUsersOperation = () =>
  ({
    name: "SearchUsers",
    method: "POST",
    path: "/search-users",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchUsersRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchUsersRequest,
    output: SearchUsersResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchViewsOperation = () =>
  ({
    name: "SearchViews",
    method: "POST",
    path: "/search-views",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchViewsRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchViewsRequest,
    output: SearchViewsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchVocabulariesOperation = () =>
  ({
    name: "SearchVocabularies",
    method: "POST",
    path: "/vocabulary-summary/:InstanceId",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: SearchVocabulariesRequest.mapFields(pick(["InstanceId"])),
      payload: SearchVocabulariesRequest.mapFields(
        pick([
          "LanguageCode",
          "NameStartsWith",
          "NextToken",
          "State",
          "MaxResults",
        ]),
      ),
    },
    input: SearchVocabulariesRequest,
    output: SearchVocabulariesResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchWorkspaceAssociationsOperation = () =>
  ({
    name: "SearchWorkspaceAssociations",
    method: "POST",
    path: "/search-workspace-associations",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchWorkspaceAssociationsRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchWorkspaceAssociationsRequest,
    output: SearchWorkspaceAssociationsResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const searchWorkspacesOperation = () =>
  ({
    name: "SearchWorkspaces",
    method: "POST",
    path: "/search-workspaces",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SearchWorkspacesRequest.mapFields(
        pick([
          "NextToken",
          "InstanceId",
          "MaxResults",
          "SearchFilter",
          "SearchCriteria",
        ]),
      ),
    },
    input: SearchWorkspacesRequest,
    output: SearchWorkspacesResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const sendChatIntegrationEventOperation = () =>
  ({
    name: "SendChatIntegrationEvent",
    method: "POST",
    path: "/chat-integration-event",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SendChatIntegrationEventRequest.mapFields(
        pick([
          "NewSessionDetails",
          "SourceId",
          "Event",
          "DestinationId",
          "Subtype",
        ]),
      ),
    },
    input: SendChatIntegrationEventRequest,
    output: SendChatIntegrationEventResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const sendOutboundEmailOperation = () =>
  ({
    name: "SendOutboundEmail",
    method: "PUT",
    path: "/instance/:InstanceId/outbound-email",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: SendOutboundEmailRequest.mapFields(pick(["InstanceId"])),
      payload: SendOutboundEmailRequest.mapFields(
        pick([
          "FromEmailAddress",
          "SourceCampaign",
          "EmailMessage",
          "AdditionalRecipients",
          "DestinationEmailAddress",
          "ClientToken",
          "TrafficType",
        ]),
      ),
    },
    input: SendOutboundEmailRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorIdempotencyException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const sendOutboundWebNotificationOperation = () =>
  ({
    name: "SendOutboundWebNotification",
    method: "POST",
    path: "/instance/:InstanceId/outbound-web-notification",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: SendOutboundWebNotificationRequest.mapFields(
        pick(["InstanceId"]),
      ),
      payload: SendOutboundWebNotificationRequest.mapFields(
        pick([
          "BrowserId",
          "Destination",
          "Content",
          "ClientToken",
          "ExpiresAt",
          "SessionId",
          "Source",
        ]),
      ),
    },
    input: SendOutboundWebNotificationRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const startAssistantContactOperation = () =>
  ({
    name: "StartAssistantContact",
    method: "PUT",
    path: "/contact/assistant",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartAssistantContactRequest.mapFields(
        pick([
          "PersistentChat",
          "InstanceId",
          "ParticipantDetails",
          "Attributes",
          "InitialMessage",
          "RelatedContactId",
          "AiAgent",
          "ClientToken",
        ]),
      ),
    },
    input: StartAssistantContactRequest,
    output: StartAssistantContactResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const startAttachedFileUploadOperation = () =>
  ({
    name: "StartAttachedFileUpload",
    method: "PUT",
    path: "/attached-files/:InstanceId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartAttachedFileUploadRequest.mapFields(pick(["InstanceId"])),
      query: StartAttachedFileUploadRequest.mapFields(
        pick(["AssociatedResourceArn"]),
      ).pipe(
        encodeKeys({
          AssociatedResourceArn: "associatedResourceArn",
        }),
      ),
      payload: StartAttachedFileUploadRequest.mapFields(
        pick([
          "CreatedBy",
          "FileUseCaseType",
          "FileName",
          "UrlExpiryInSeconds",
          "FileSizeInBytes",
          "ClientToken",
          "Tags",
        ]),
      ),
    },
    input: StartAttachedFileUploadRequest,
    output: StartAttachedFileUploadResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const startChatContactOperation = () =>
  ({
    name: "StartChatContact",
    method: "PUT",
    path: "/contact/chat",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartChatContactRequest.mapFields(
        pick([
          "ConnectionTypes",
          "PersistentChat",
          "DisconnectOnCustomerExit",
          "InstanceId",
          "ContactFlowId",
          "ChatStreamingConfiguration",
          "Attributes",
          "RelatedContactId",
          "CustomerId",
          "ParticipantConfiguration",
          "ChatDurationInMinutes",
          "ParticipantDetails",
          "SegmentAttributes",
          "SupportedMessagingContentTypes",
          "InitialMessage",
          "ClientToken",
        ]),
      ),
    },
    input: StartChatContactRequest,
    output: StartChatContactResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
    ],
  }) as const;

const startContactConversationalAnalyticsJobOperation = () =>
  ({
    name: "StartContactConversationalAnalyticsJob",
    method: "POST",
    path: "/contact/start-conversational-analytics-job/:InstanceId/:ContactId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartContactConversationalAnalyticsJobRequest.mapFields(
        pick(["InstanceId", "ContactId"]),
      ),
      payload: StartContactConversationalAnalyticsJobRequest.mapFields(
        pick(["AnalyticsConfiguration", "AnalyticsModes", "ClientToken"]),
      ),
    },
    input: StartContactConversationalAnalyticsJobRequest,
    output: StartContactConversationalAnalyticsJobResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorIdempotencyException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const startContactEvaluationOperation = () =>
  ({
    name: "StartContactEvaluation",
    method: "PUT",
    path: "/contact-evaluations/:InstanceId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartContactEvaluationRequest.mapFields(pick(["InstanceId"])),
      payload: StartContactEvaluationRequest.mapFields(
        pick([
          "AutoEvaluationConfiguration",
          "EvaluationFormId",
          "ContactParticipant",
          "ContactId",
          "ClientToken",
          "Tags",
        ]),
      ),
    },
    input: StartContactEvaluationRequest,
    output: StartContactEvaluationResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const startContactMediaProcessingOperation = () =>
  ({
    name: "StartContactMediaProcessing",
    method: "POST",
    path: "/contact/start-contact-media-processing",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartContactMediaProcessingRequest.mapFields(
        pick(["ProcessorArn", "InstanceId", "ContactId", "FailureMode"]),
      ),
    },
    input: StartContactMediaProcessingRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
    ],
  }) as const;

const startContactRecordingOperation = () =>
  ({
    name: "StartContactRecording",
    method: "POST",
    path: "/contact/start-recording",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartContactRecordingRequest.mapFields(
        pick([
          "InitialContactId",
          "InstanceId",
          "VoiceRecordingConfiguration",
          "ContactId",
        ]),
      ),
    },
    input: StartContactRecordingRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidActiveRegionException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
    ],
  }) as const;

const startContactStreamingOperation = () =>
  ({
    name: "StartContactStreaming",
    method: "POST",
    path: "/contact/start-streaming",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartContactStreamingRequest.mapFields(
        pick([
          "InstanceId",
          "ChatStreamingConfiguration",
          "ContactId",
          "ClientToken",
        ]),
      ),
    },
    input: StartContactStreamingRequest,
    output: StartContactStreamingResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
    ],
  }) as const;

const startEmailContactOperation = () =>
  ({
    name: "StartEmailContact",
    method: "PUT",
    path: "/contact/email",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartEmailContactRequest.mapFields(
        pick([
          "FromEmailAddress",
          "EmailMessage",
          "Description",
          "InstanceId",
          "ContactFlowId",
          "AdditionalRecipients",
          "Attributes",
          "RelatedContactId",
          "DestinationEmailAddress",
          "Attachments",
          "Name",
          "References",
          "SegmentAttributes",
          "ClientToken",
        ]),
      ),
    },
    input: StartEmailContactRequest,
    output: StartEmailContactResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorIdempotencyException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const startEvaluationFormValidationOperation = () =>
  ({
    name: "StartEvaluationFormValidation",
    method: "POST",
    path: "/evaluation-forms/:InstanceId/:EvaluationFormId/validate",
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartEvaluationFormValidationRequest.mapFields(
        pick(["EvaluationFormId", "InstanceId"]),
      ),
      payload: StartEvaluationFormValidationRequest.mapFields(
        pick(["EvaluationFormVersion"]),
      ),
    },
    input: StartEvaluationFormValidationRequest,
    output: StartEvaluationFormValidationResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const startOutboundChatContactOperation = () =>
  ({
    name: "StartOutboundChatContact",
    method: "PUT",
    path: "/contact/outbound-chat",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartOutboundChatContactRequest.mapFields(
        pick([
          "InstanceId",
          "ContactFlowId",
          "Attributes",
          "RelatedContactId",
          "ChatDurationInMinutes",
          "InitialTemplatedSystemMessage",
          "DestinationEndpoint",
          "SegmentAttributes",
          "ParticipantDetails",
          "SourceEndpoint",
          "InitialSystemMessage",
          "SupportedMessagingContentTypes",
          "ClientToken",
        ]),
      ),
    },
    input: StartOutboundChatContactRequest,
    output: StartOutboundChatContactResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConflictException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const startOutboundEmailContactOperation = () =>
  ({
    name: "StartOutboundEmailContact",
    method: "PUT",
    path: "/contact/outbound-email",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartOutboundEmailContactRequest.mapFields(
        pick([
          "FromEmailAddress",
          "EmailMessage",
          "InstanceId",
          "AdditionalRecipients",
          "ContactId",
          "DestinationEmailAddress",
          "ClientToken",
        ]),
      ),
    },
    input: StartOutboundEmailContactRequest,
    output: StartOutboundEmailContactResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorIdempotencyException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const startOutboundVoiceContactOperation = () =>
  ({
    name: "StartOutboundVoiceContact",
    method: "PUT",
    path: "/contact/outbound-voice",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartOutboundVoiceContactRequest.mapFields(
        pick([
          "Description",
          "ContactFlowId",
          "InstanceId",
          "Attributes",
          "QueueId",
          "RelatedContactId",
          "Name",
          "OutboundStrategy",
          "SourcePhoneNumber",
          "RingTimeoutInSeconds",
          "CampaignId",
          "References",
          "AnswerMachineDetectionConfig",
          "DestinationPhoneNumber",
          "ClientToken",
          "TrafficType",
        ]),
      ),
    },
    input: StartOutboundVoiceContactRequest,
    output: StartOutboundVoiceContactResponseContent,
    errors: [
      connectErrorDestinationNotAllowedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorOutboundContactNotPermittedException,
      connectErrorResourceNotFoundException,
    ],
  }) as const;

const startScreenSharingOperation = () =>
  ({
    name: "StartScreenSharing",
    method: "PUT",
    path: "/contact/screen-sharing",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartScreenSharingRequest.mapFields(
        pick(["InstanceId", "ContactId", "ClientToken"]),
      ),
    },
    input: StartScreenSharingRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const startTaskContactOperation = () =>
  ({
    name: "StartTaskContact",
    method: "PUT",
    path: "/contact/task",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartTaskContactRequest.mapFields(
        pick([
          "TaskTemplateId",
          "ScheduledTime",
          "Description",
          "QuickConnectId",
          "InstanceId",
          "ContactFlowId",
          "Attributes",
          "PreviousContactId",
          "RelatedContactId",
          "Attachments",
          "Name",
          "References",
          "SegmentAttributes",
          "ClientToken",
        ]),
      ),
    },
    input: StartTaskContactRequest,
    output: StartTaskContactResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const startTestCaseExecutionOperation = () =>
  ({
    name: "StartTestCaseExecution",
    method: "PUT",
    path: "/test-cases/:InstanceId/:TestCaseId/start-execution",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: StartTestCaseExecutionRequest.mapFields(
        pick(["InstanceId", "TestCaseId"]),
      ),
      payload: StartTestCaseExecutionRequest.mapFields(pick(["ClientToken"])),
    },
    input: StartTestCaseExecutionRequest,
    output: StartTestCaseExecutionResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const startWebRTCContactOperation = () =>
  ({
    name: "StartWebRTCContact",
    method: "PUT",
    path: "/contact/webrtc",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StartWebRTCContactRequest.mapFields(
        pick([
          "Description",
          "ContactFlowId",
          "InstanceId",
          "References",
          "ParticipantDetails",
          "SegmentAttributes",
          "Attributes",
          "AllowedCapabilities",
          "RelatedContactId",
          "ClientToken",
        ]),
      ),
    },
    input: StartWebRTCContactRequest,
    output: StartWebRTCContactResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
    ],
  }) as const;

const stopContactOperation = () =>
  ({
    name: "StopContact",
    method: "POST",
    path: "/contact/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StopContactRequest.mapFields(
        pick(["InstanceId", "DisconnectReason", "ContactId"]),
      ),
    },
    input: StopContactRequest,
    output: Empty(200),
    errors: [
      connectErrorContactNotFoundException,
      connectErrorInternalServiceException,
      connectErrorInvalidActiveRegionException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
    ],
  }) as const;

const stopContactMediaProcessingOperation = () =>
  ({
    name: "StopContactMediaProcessing",
    method: "POST",
    path: "/contact/stop-contact-media-processing",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StopContactMediaProcessingRequest.mapFields(
        pick(["InstanceId", "ContactId"]),
      ),
    },
    input: StopContactMediaProcessingRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
    ],
  }) as const;

const stopContactRecordingOperation = () =>
  ({
    name: "StopContactRecording",
    method: "POST",
    path: "/contact/stop-recording",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StopContactRecordingRequest.mapFields(
        pick([
          "InitialContactId",
          "ContactRecordingType",
          "InstanceId",
          "ContactId",
        ]),
      ),
    },
    input: StopContactRecordingRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidActiveRegionException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
    ],
  }) as const;

const stopContactStreamingOperation = () =>
  ({
    name: "StopContactStreaming",
    method: "POST",
    path: "/contact/stop-streaming",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: StopContactStreamingRequest.mapFields(
        pick(["InstanceId", "StreamingId", "ContactId"]),
      ),
    },
    input: StopContactStreamingRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
    ],
  }) as const;

const stopTestCaseExecutionOperation = () =>
  ({
    name: "StopTestCaseExecution",
    method: "POST",
    path: "/test-cases/:InstanceId/:TestCaseId/:TestCaseExecutionId/stop-execution",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: StopTestCaseExecutionRequest.mapFields(
        pick(["TestCaseExecutionId", "InstanceId", "TestCaseId"]),
      ),
      payload: StopTestCaseExecutionRequest.mapFields(pick(["ClientToken"])),
    },
    input: StopTestCaseExecutionRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const submitContactEvaluationOperation = () =>
  ({
    name: "SubmitContactEvaluation",
    method: "POST",
    path: "/contact-evaluations/:InstanceId/:EvaluationId/submit",
    rest: {
      status: 200,
    },
    requestFields: {
      params: SubmitContactEvaluationRequest.mapFields(
        pick(["InstanceId", "EvaluationId"]),
      ),
      payload: SubmitContactEvaluationRequest.mapFields(
        pick(["Answers", "SubmittedBy", "Notes"]),
      ),
    },
    input: SubmitContactEvaluationRequest,
    output: SubmitContactEvaluationResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const suspendContactRecordingOperation = () =>
  ({
    name: "SuspendContactRecording",
    method: "POST",
    path: "/contact/suspend-recording",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: SuspendContactRecordingRequest.mapFields(
        pick([
          "InitialContactId",
          "ContactRecordingType",
          "InstanceId",
          "ContactId",
        ]),
      ),
    },
    input: SuspendContactRecordingRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidActiveRegionException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
    ],
  }) as const;

const tagContactOperation = () =>
  ({
    name: "TagContact",
    method: "POST",
    path: "/contact/tags",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: TagContactRequest.mapFields(
        pick(["InstanceId", "ContactId", "Tags"]),
      ),
    },
    input: TagContactRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidActiveRegionException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const transferContactOperation = () =>
  ({
    name: "TransferContact",
    method: "POST",
    path: "/contact/transfer",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: TransferContactRequest.mapFields(
        pick([
          "InstanceId",
          "ContactFlowId",
          "UserId",
          "QueueId",
          "ContactId",
          "ClientToken",
        ]),
      ),
    },
    input: TransferContactRequest,
    output: TransferContactResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorIdempotencyException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const untagContactOperation = () =>
  ({
    name: "UntagContact",
    method: "DELETE",
    path: "/contact/tags/:InstanceId/:ContactId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UntagContactRequest.mapFields(pick(["InstanceId", "ContactId"])),
      query: UntagContactRequest.mapFields(pick(["TagKeys"])),
    },
    input: UntagContactRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidActiveRegionException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateAgentStatusOperation = () =>
  ({
    name: "UpdateAgentStatus",
    method: "POST",
    path: "/agent-status/:InstanceId/:AgentStatusId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAgentStatusRequest.mapFields(
        pick(["InstanceId", "AgentStatusId"]),
      ),
      payload: UpdateAgentStatusRequest.mapFields(
        pick([
          "ResetOrderNumber",
          "Description",
          "DisplayOrder",
          "State",
          "Name",
        ]),
      ),
    },
    input: UpdateAgentStatusRequest,
    output: Empty(200),
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateAnalyticsDashboardContentOperation = () =>
  ({
    name: "UpdateAnalyticsDashboardContent",
    method: "POST",
    path: "/analytics-dashboards/:InstanceId/:DashboardId/content",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAnalyticsDashboardContentRequest.mapFields(
        pick(["InstanceId", "DashboardId"]),
      ),
      payload: UpdateAnalyticsDashboardContentRequest.mapFields(
        pick([
          "Filters",
          "Widgets",
          "TemplateVersion",
          "TemplateType",
          "DataSegments",
          "FilterOptions",
        ]),
      ),
    },
    input: UpdateAnalyticsDashboardContentRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateAnalyticsDashboardMetadataOperation = () =>
  ({
    name: "UpdateAnalyticsDashboardMetadata",
    method: "POST",
    path: "/analytics-dashboards/:InstanceId/:DashboardId/metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAnalyticsDashboardMetadataRequest.mapFields(
        pick(["InstanceId", "DashboardId"]),
      ),
      payload: UpdateAnalyticsDashboardMetadataRequest.mapFields(
        pick(["Status", "Description", "OwnerId", "Name"]),
      ),
    },
    input: UpdateAnalyticsDashboardMetadataRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateAnalyticsWidgetContentOperation = () =>
  ({
    name: "UpdateAnalyticsWidgetContent",
    method: "POST",
    path: "/analytics-widgets/:InstanceId/:WidgetId/content",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAnalyticsWidgetContentRequest.mapFields(
        pick(["InstanceId", "WidgetId"]),
      ),
      payload: UpdateAnalyticsWidgetContentRequest.mapFields(
        pick([
          "MetricConfiguration",
          "TemplateVersion",
          "TemplateType",
          "Presentation",
        ]),
      ),
    },
    input: UpdateAnalyticsWidgetContentRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateAnalyticsWidgetMetadataOperation = () =>
  ({
    name: "UpdateAnalyticsWidgetMetadata",
    method: "POST",
    path: "/analytics-widgets/:InstanceId/:WidgetId/metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAnalyticsWidgetMetadataRequest.mapFields(
        pick(["InstanceId", "WidgetId"]),
      ),
      payload: UpdateAnalyticsWidgetMetadataRequest.mapFields(
        pick(["Status", "Description", "Name"]),
      ),
    },
    input: UpdateAnalyticsWidgetMetadataRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateAttachedFilesConfigurationOperation = () =>
  ({
    name: "UpdateAttachedFilesConfiguration",
    method: "POST",
    path: "/attached-files-configurations/:InstanceId/:AttachmentScope",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAttachedFilesConfigurationRequest.mapFields(
        pick(["InstanceId", "AttachmentScope"]),
      ),
      payload: UpdateAttachedFilesConfigurationRequest.mapFields(
        pick(["ExtensionConfiguration", "MaximumSizeLimitInBytes"]),
      ),
    },
    input: UpdateAttachedFilesConfigurationRequest,
    output: UpdateAttachedFilesConfigurationResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateAuthenticationProfileOperation = () =>
  ({
    name: "UpdateAuthenticationProfile",
    method: "POST",
    path: "/authentication-profiles/:InstanceId/:AuthenticationProfileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateAuthenticationProfileRequest.mapFields(
        pick(["InstanceId", "AuthenticationProfileId"]),
      ),
      payload: UpdateAuthenticationProfileRequest.mapFields(
        pick([
          "AllowedIps",
          "Description",
          "PeriodicSessionDuration",
          "SessionInactivityHandlingEnabled",
          "BlockedIps",
          "SessionInactivityDuration",
          "Name",
        ]),
      ),
    },
    input: UpdateAuthenticationProfileRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateContactOperation = () =>
  ({
    name: "UpdateContact",
    method: "POST",
    path: "/contacts/:InstanceId/:ContactId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateContactRequest.mapFields(pick(["InstanceId", "ContactId"])),
      payload: UpdateContactRequest.mapFields(
        pick([
          "QueueInfo",
          "Description",
          "CustomerEndpoint",
          "References",
          "SegmentAttributes",
          "SystemEndpoint",
          "AdditionalRecipients",
          "UserInfo",
          "Name",
        ]),
      ),
    },
    input: UpdateContactRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConflictException,
      connectErrorInternalServiceException,
      connectErrorInvalidActiveRegionException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateContactAttributesOperation = () =>
  ({
    name: "UpdateContactAttributes",
    method: "POST",
    path: "/contact/attributes",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateContactAttributesRequest.mapFields(
        pick(["InitialContactId", "InstanceId", "Attributes"]),
      ),
    },
    input: UpdateContactAttributesRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidActiveRegionException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
    ],
  }) as const;

const updateContactEvaluationOperation = () =>
  ({
    name: "UpdateContactEvaluation",
    method: "POST",
    path: "/contact-evaluations/:InstanceId/:EvaluationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateContactEvaluationRequest.mapFields(
        pick(["InstanceId", "EvaluationId"]),
      ),
      payload: UpdateContactEvaluationRequest.mapFields(
        pick(["UpdatedBy", "Answers", "Notes"]),
      ),
    },
    input: UpdateContactEvaluationRequest,
    output: UpdateContactEvaluationResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateContactFlowAliasOperation = () =>
  ({
    name: "UpdateContactFlowAlias",
    method: "POST",
    path: "/contact-flows/:InstanceId/:ContactFlowId/alias/:AliasId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateContactFlowAliasRequest.mapFields(
        pick(["InstanceId", "ContactFlowId", "AliasId"]),
      ),
      payload: UpdateContactFlowAliasRequest.mapFields(
        pick(["Description", "ContactFlowVersion", "Name"]),
      ),
    },
    input: UpdateContactFlowAliasRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConditionalOperationFailedException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateContactFlowContentOperation = () =>
  ({
    name: "UpdateContactFlowContent",
    method: "POST",
    path: "/contact-flows/:InstanceId/:ContactFlowId/content",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateContactFlowContentRequest.mapFields(
        pick(["InstanceId", "ContactFlowId"]),
      ),
      payload: UpdateContactFlowContentRequest.mapFields(pick(["Content"])),
    },
    input: UpdateContactFlowContentRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidContactFlowException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateContactFlowMetadataOperation = () =>
  ({
    name: "UpdateContactFlowMetadata",
    method: "POST",
    path: "/contact-flows/:InstanceId/:ContactFlowId/metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateContactFlowMetadataRequest.mapFields(
        pick(["InstanceId", "ContactFlowId"]),
      ),
      payload: UpdateContactFlowMetadataRequest.mapFields(
        pick(["Description", "ContactFlowState", "Name"]),
      ),
    },
    input: UpdateContactFlowMetadataRequest,
    output: Empty(200),
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateContactFlowModuleAliasOperation = () =>
  ({
    name: "UpdateContactFlowModuleAlias",
    method: "POST",
    path: "/contact-flow-modules/:InstanceId/:ContactFlowModuleId/alias/:AliasId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateContactFlowModuleAliasRequest.mapFields(
        pick(["InstanceId", "ContactFlowModuleId", "AliasId"]),
      ),
      payload: UpdateContactFlowModuleAliasRequest.mapFields(
        pick(["Description", "Name", "ContactFlowModuleVersion"]),
      ),
    },
    input: UpdateContactFlowModuleAliasRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConditionalOperationFailedException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateContactFlowModuleContentOperation = () =>
  ({
    name: "UpdateContactFlowModuleContent",
    method: "POST",
    path: "/contact-flow-modules/:InstanceId/:ContactFlowModuleId/content",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateContactFlowModuleContentRequest.mapFields(
        pick(["InstanceId", "ContactFlowModuleId"]),
      ),
      payload: UpdateContactFlowModuleContentRequest.mapFields(
        pick(["Content", "Settings"]),
      ),
    },
    input: UpdateContactFlowModuleContentRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidContactFlowModuleException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateContactFlowModuleMetadataOperation = () =>
  ({
    name: "UpdateContactFlowModuleMetadata",
    method: "POST",
    path: "/contact-flow-modules/:InstanceId/:ContactFlowModuleId/metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateContactFlowModuleMetadataRequest.mapFields(
        pick(["InstanceId", "ContactFlowModuleId"]),
      ),
      payload: UpdateContactFlowModuleMetadataRequest.mapFields(
        pick(["Description", "State", "Name"]),
      ),
    },
    input: UpdateContactFlowModuleMetadataRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateContactFlowNameOperation = () =>
  ({
    name: "UpdateContactFlowName",
    method: "POST",
    path: "/contact-flows/:InstanceId/:ContactFlowId/name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateContactFlowNameRequest.mapFields(
        pick(["InstanceId", "ContactFlowId"]),
      ),
      payload: UpdateContactFlowNameRequest.mapFields(
        pick(["Description", "Name"]),
      ),
    },
    input: UpdateContactFlowNameRequest,
    output: Empty(200),
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateContactRoutingDataOperation = () =>
  ({
    name: "UpdateContactRoutingData",
    method: "POST",
    path: "/contacts/:InstanceId/:ContactId/routing-data",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateContactRoutingDataRequest.mapFields(
        pick(["InstanceId", "ContactId"]),
      ),
      payload: UpdateContactRoutingDataRequest.mapFields(
        pick([
          "QueuePriority",
          "RoutingCriteria",
          "QueueTimeAdjustmentSeconds",
        ]),
      ),
    },
    input: UpdateContactRoutingDataRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidActiveRegionException,
      connectErrorInvalidParameterException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateContactScheduleOperation = () =>
  ({
    name: "UpdateContactSchedule",
    method: "POST",
    path: "/contact/schedule",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateContactScheduleRequest.mapFields(
        pick(["ScheduledTime", "InstanceId", "ContactId"]),
      ),
    },
    input: UpdateContactScheduleRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateContactTaskTemplateOperation = () =>
  ({
    name: "UpdateContactTaskTemplate",
    method: "POST",
    path: "/contact/task-template",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateContactTaskTemplateRequest.mapFields(
        pick(["TaskTemplateId", "InstanceId", "ContactId"]),
      ),
    },
    input: UpdateContactTaskTemplateRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorPropertyValidationException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
    ],
  }) as const;

const updateCrossRegionRoutingOperation = () =>
  ({
    name: "UpdateCrossRegionRouting",
    method: "PUT",
    path: "/cross-region-routing/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateCrossRegionRoutingRequest.mapFields(pick(["InstanceId"])),
      payload: UpdateCrossRegionRoutingRequest.mapFields(pick(["IsolatedAll"])),
    },
    input: UpdateCrossRegionRoutingRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateDataTableAttributeOperation = () =>
  ({
    name: "UpdateDataTableAttribute",
    method: "POST",
    path: "/data-tables/:InstanceId/:DataTableId/attributes/:AttributeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateDataTableAttributeRequest.mapFields(
        pick(["InstanceId", "AttributeName", "DataTableId"]),
      ),
      payload: UpdateDataTableAttributeRequest.mapFields(
        pick(["Validation", "Description", "ValueType", "Primary", "Name"]),
      ),
    },
    input: UpdateDataTableAttributeRequest,
    output: UpdateDataTableAttributeResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConflictException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorLimitExceededException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateDataTableMetadataOperation = () =>
  ({
    name: "UpdateDataTableMetadata",
    method: "POST",
    path: "/data-tables/:InstanceId/:DataTableId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateDataTableMetadataRequest.mapFields(
        pick(["InstanceId", "DataTableId"]),
      ),
      payload: UpdateDataTableMetadataRequest.mapFields(
        pick(["ValueLockLevel", "TimeZone", "Description", "Name"]),
      ),
    },
    input: UpdateDataTableMetadataRequest,
    output: UpdateDataTableMetadataResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConflictException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateDataTablePrimaryValuesOperation = () =>
  ({
    name: "UpdateDataTablePrimaryValues",
    method: "POST",
    path: "/data-tables/:InstanceId/:DataTableId/values/update-primary",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateDataTablePrimaryValuesRequest.mapFields(
        pick(["InstanceId", "DataTableId"]),
      ),
      payload: UpdateDataTablePrimaryValuesRequest.mapFields(
        pick(["LockVersion", "PrimaryValues", "NewPrimaryValues"]),
      ),
    },
    input: UpdateDataTablePrimaryValuesRequest,
    output: UpdateDataTablePrimaryValuesResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConflictException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateEmailAddressMetadataOperation = () =>
  ({
    name: "UpdateEmailAddressMetadata",
    method: "POST",
    path: "/email-addresses/:InstanceId/:EmailAddressId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateEmailAddressMetadataRequest.mapFields(
        pick(["InstanceId", "EmailAddressId"]),
      ),
      payload: UpdateEmailAddressMetadataRequest.mapFields(
        pick(["Description", "DisplayName", "ClientToken"]),
      ),
    },
    input: UpdateEmailAddressMetadataRequest,
    output: UpdateEmailAddressMetadataResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorIdempotencyException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateEvaluationFormOperation = () =>
  ({
    name: "UpdateEvaluationForm",
    method: "PUT",
    path: "/evaluation-forms/:InstanceId/:EvaluationFormId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateEvaluationFormRequest.mapFields(
        pick(["InstanceId", "EvaluationFormId"]),
      ),
      payload: UpdateEvaluationFormRequest.mapFields(
        pick([
          "ScoringStrategy",
          "ReviewConfiguration",
          "AutoEvaluationConfiguration",
          "Description",
          "TargetConfiguration",
          "Title",
          "AsDraft",
          "CreateNewVersion",
          "AIVersion",
          "Items",
          "LanguageConfiguration",
          "ClientToken",
          "EvaluationFormVersion",
        ]),
      ),
    },
    input: UpdateEvaluationFormRequest,
    output: UpdateEvaluationFormResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateExtractionDefinitionOperation = () =>
  ({
    name: "UpdateExtractionDefinition",
    method: "PUT",
    path: "/extraction-definitions/:InstanceId/:ExtractionDefinitionId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateExtractionDefinitionRequest.mapFields(
        pick(["ExtractionDefinitionId", "InstanceId"]),
      ),
      payload: UpdateExtractionDefinitionRequest.mapFields(
        pick(["ExtractionConfiguration", "ClientToken", "Name", "Display"]),
      ),
    },
    input: UpdateExtractionDefinitionRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateHoursOfOperationOperation = () =>
  ({
    name: "UpdateHoursOfOperation",
    method: "POST",
    path: "/hours-of-operations/:InstanceId/:HoursOfOperationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateHoursOfOperationRequest.mapFields(
        pick(["InstanceId", "HoursOfOperationId"]),
      ),
      payload: UpdateHoursOfOperationRequest.mapFields(
        pick(["TimeZone", "Description", "Config", "Name"]),
      ),
    },
    input: UpdateHoursOfOperationRequest,
    output: Empty(200),
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateHoursOfOperationOverrideOperation = () =>
  ({
    name: "UpdateHoursOfOperationOverride",
    method: "POST",
    path: "/hours-of-operations/:InstanceId/:HoursOfOperationId/overrides/:HoursOfOperationOverrideId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateHoursOfOperationOverrideRequest.mapFields(
        pick([
          "HoursOfOperationOverrideId",
          "InstanceId",
          "HoursOfOperationId",
        ]),
      ),
      payload: UpdateHoursOfOperationOverrideRequest.mapFields(
        pick([
          "RecurrenceConfig",
          "Description",
          "Config",
          "OverrideType",
          "EffectiveFrom",
          "EffectiveTill",
          "Name",
        ]),
      ),
    },
    input: UpdateHoursOfOperationOverrideRequest,
    output: Empty(200),
    errors: [
      connectErrorConditionalOperationFailedException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateInstanceAttributeOperation = () =>
  ({
    name: "UpdateInstanceAttribute",
    method: "POST",
    path: "/instance/:InstanceId/attribute/:AttributeType",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateInstanceAttributeRequest.mapFields(
        pick(["InstanceId", "AttributeType"]),
      ),
      payload: UpdateInstanceAttributeRequest.mapFields(
        pick(["Value", "ClientToken"]),
      ),
    },
    input: UpdateInstanceAttributeRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateInstanceStorageConfigOperation = () =>
  ({
    name: "UpdateInstanceStorageConfig",
    method: "POST",
    path: "/instance/:InstanceId/storage-config/:AssociationId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateInstanceStorageConfigRequest.mapFields(
        pick(["InstanceId", "AssociationId"]),
      ),
      query: UpdateInstanceStorageConfigRequest.mapFields(
        pick(["ResourceType"]),
      ).pipe(
        encodeKeys({
          ResourceType: "resourceType",
        }),
      ),
      payload: UpdateInstanceStorageConfigRequest.mapFields(
        pick(["StorageConfig", "ClientToken"]),
      ),
    },
    input: UpdateInstanceStorageConfigRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateMetricContentOperation = () =>
  ({
    name: "UpdateMetricContent",
    method: "POST",
    path: "/metrics/definitions/:InstanceId/:MetricId/content",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateMetricContentRequest.mapFields(
        pick(["MetricId", "InstanceId"]),
      ),
      payload: UpdateMetricContentRequest.mapFields(
        pick(["MetricCalculation", "PositiveTrendIndicator", "Unit"]),
      ),
    },
    input: UpdateMetricContentRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateMetricMetadataOperation = () =>
  ({
    name: "UpdateMetricMetadata",
    method: "POST",
    path: "/metrics/definitions/:InstanceId/:MetricId/metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateMetricMetadataRequest.mapFields(
        pick(["MetricId", "InstanceId"]),
      ),
      payload: UpdateMetricMetadataRequest.mapFields(
        pick(["Description", "Name"]),
      ),
    },
    input: UpdateMetricMetadataRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateNotificationContentOperation = () =>
  ({
    name: "UpdateNotificationContent",
    method: "POST",
    path: "/notifications/:InstanceId/:NotificationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateNotificationContentRequest.mapFields(
        pick(["NotificationId", "InstanceId"]),
      ),
      payload: UpdateNotificationContentRequest.mapFields(pick(["Content"])),
    },
    input: UpdateNotificationContentRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateOutboundEmailContactMessageOperation = () =>
  ({
    name: "UpdateOutboundEmailContactMessage",
    method: "PUT",
    path: "/instances/:InstanceId/contacts/:ContactId/outbound-email-message",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateOutboundEmailContactMessageRequest.mapFields(
        pick(["InstanceId", "ContactId"]),
      ),
      payload: UpdateOutboundEmailContactMessageRequest.mapFields(
        pick(["EmailMessage"]),
      ),
    },
    input: UpdateOutboundEmailContactMessageRequest,
    output: UpdateOutboundEmailContactMessageResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateParticipantAuthenticationOperation = () =>
  ({
    name: "UpdateParticipantAuthentication",
    method: "POST",
    path: "/contact/update-participant-authentication",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateParticipantAuthenticationRequest.mapFields(
        pick(["ErrorDescription", "InstanceId", "State", "Error", "Code"]),
      ),
    },
    input: UpdateParticipantAuthenticationRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConflictException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateParticipantRoleConfigOperation = () =>
  ({
    name: "UpdateParticipantRoleConfig",
    method: "PUT",
    path: "/contact/participant-role-config/:InstanceId/:ContactId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateParticipantRoleConfigRequest.mapFields(
        pick(["InstanceId", "ContactId"]),
      ),
      payload: UpdateParticipantRoleConfigRequest.mapFields(
        pick(["ChannelConfiguration"]),
      ),
    },
    input: UpdateParticipantRoleConfigRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updatePhoneNumberOperation = () =>
  ({
    name: "UpdatePhoneNumber",
    method: "PUT",
    path: "/phone-number/:PhoneNumberId",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdatePhoneNumberRequest.mapFields(pick(["PhoneNumberId"])),
      payload: UpdatePhoneNumberRequest.mapFields(
        pick(["InstanceId", "TargetArn", "ClientToken"]),
      ),
    },
    input: UpdatePhoneNumberRequest,
    output: UpdatePhoneNumberResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorIdempotencyException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorResourceInUseException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updatePhoneNumberMetadataOperation = () =>
  ({
    name: "UpdatePhoneNumberMetadata",
    method: "PUT",
    path: "/phone-number/:PhoneNumberId/metadata",
    idempotencyTokens: ["ClientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdatePhoneNumberMetadataRequest.mapFields(
        pick(["PhoneNumberId"]),
      ),
      payload: UpdatePhoneNumberMetadataRequest.mapFields(
        pick(["ClientToken", "PhoneNumberDescription"]),
      ),
    },
    input: UpdatePhoneNumberMetadataRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorIdempotencyException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceInUseException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updatePredefinedAttributeOperation = () =>
  ({
    name: "UpdatePredefinedAttribute",
    method: "POST",
    path: "/predefined-attributes/:InstanceId/:Name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdatePredefinedAttributeRequest.mapFields(
        pick(["InstanceId", "Name"]),
      ),
      payload: UpdatePredefinedAttributeRequest.mapFields(
        pick(["AttributeConfiguration", "Values", "Purposes"]),
      ),
    },
    input: UpdatePredefinedAttributeRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updatePromptOperation = () =>
  ({
    name: "UpdatePrompt",
    method: "POST",
    path: "/prompts/:InstanceId/:PromptId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdatePromptRequest.mapFields(pick(["InstanceId", "PromptId"])),
      payload: UpdatePromptRequest.mapFields(
        pick(["Description", "S3Uri", "Name"]),
      ),
    },
    input: UpdatePromptRequest,
    output: UpdatePromptResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateQueueHoursOfOperationOperation = () =>
  ({
    name: "UpdateQueueHoursOfOperation",
    method: "POST",
    path: "/queues/:InstanceId/:QueueId/hours-of-operation",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateQueueHoursOfOperationRequest.mapFields(
        pick(["InstanceId", "QueueId"]),
      ),
      payload: UpdateQueueHoursOfOperationRequest.mapFields(
        pick(["HoursOfOperationId"]),
      ),
    },
    input: UpdateQueueHoursOfOperationRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateQueueMaxContactsOperation = () =>
  ({
    name: "UpdateQueueMaxContacts",
    method: "POST",
    path: "/queues/:InstanceId/:QueueId/max-contacts",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateQueueMaxContactsRequest.mapFields(
        pick(["InstanceId", "QueueId"]),
      ),
      payload: UpdateQueueMaxContactsRequest.mapFields(pick(["MaxContacts"])),
    },
    input: UpdateQueueMaxContactsRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateQueueNameOperation = () =>
  ({
    name: "UpdateQueueName",
    method: "POST",
    path: "/queues/:InstanceId/:QueueId/name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateQueueNameRequest.mapFields(pick(["InstanceId", "QueueId"])),
      payload: UpdateQueueNameRequest.mapFields(pick(["Description", "Name"])),
    },
    input: UpdateQueueNameRequest,
    output: Empty(200),
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateQueueOutboundCallerConfigOperation = () =>
  ({
    name: "UpdateQueueOutboundCallerConfig",
    method: "POST",
    path: "/queues/:InstanceId/:QueueId/outbound-caller-config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateQueueOutboundCallerConfigRequest.mapFields(
        pick(["InstanceId", "QueueId"]),
      ),
      payload: UpdateQueueOutboundCallerConfigRequest.mapFields(
        pick(["OutboundCallerConfig"]),
      ),
    },
    input: UpdateQueueOutboundCallerConfigRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateQueueOutboundEmailConfigOperation = () =>
  ({
    name: "UpdateQueueOutboundEmailConfig",
    method: "POST",
    path: "/queues/:InstanceId/:QueueId/outbound-email-config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateQueueOutboundEmailConfigRequest.mapFields(
        pick(["InstanceId", "QueueId"]),
      ),
      payload: UpdateQueueOutboundEmailConfigRequest.mapFields(
        pick(["OutboundEmailConfig"]),
      ),
    },
    input: UpdateQueueOutboundEmailConfigRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorConditionalOperationFailedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateQueueStatusOperation = () =>
  ({
    name: "UpdateQueueStatus",
    method: "POST",
    path: "/queues/:InstanceId/:QueueId/status",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateQueueStatusRequest.mapFields(
        pick(["InstanceId", "QueueId"]),
      ),
      payload: UpdateQueueStatusRequest.mapFields(pick(["Status"])),
    },
    input: UpdateQueueStatusRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateQuickConnectConfigOperation = () =>
  ({
    name: "UpdateQuickConnectConfig",
    method: "POST",
    path: "/quick-connects/:InstanceId/:QuickConnectId/config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateQuickConnectConfigRequest.mapFields(
        pick(["QuickConnectId", "InstanceId"]),
      ),
      payload: UpdateQuickConnectConfigRequest.mapFields(
        pick(["QuickConnectConfig"]),
      ),
    },
    input: UpdateQuickConnectConfigRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateQuickConnectNameOperation = () =>
  ({
    name: "UpdateQuickConnectName",
    method: "POST",
    path: "/quick-connects/:InstanceId/:QuickConnectId/name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateQuickConnectNameRequest.mapFields(
        pick(["QuickConnectId", "InstanceId"]),
      ),
      payload: UpdateQuickConnectNameRequest.mapFields(
        pick(["Description", "Name"]),
      ),
    },
    input: UpdateQuickConnectNameRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateRoutingProfileAgentAvailabilityTimerOperation = () =>
  ({
    name: "UpdateRoutingProfileAgentAvailabilityTimer",
    method: "POST",
    path: "/routing-profiles/:InstanceId/:RoutingProfileId/agent-availability-timer",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateRoutingProfileAgentAvailabilityTimerRequest.mapFields(
        pick(["InstanceId", "RoutingProfileId"]),
      ),
      payload: UpdateRoutingProfileAgentAvailabilityTimerRequest.mapFields(
        pick(["AgentAvailabilityTimer"]),
      ),
    },
    input: UpdateRoutingProfileAgentAvailabilityTimerRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateRoutingProfileConcurrencyOperation = () =>
  ({
    name: "UpdateRoutingProfileConcurrency",
    method: "POST",
    path: "/routing-profiles/:InstanceId/:RoutingProfileId/concurrency",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateRoutingProfileConcurrencyRequest.mapFields(
        pick(["InstanceId", "RoutingProfileId"]),
      ),
      payload: UpdateRoutingProfileConcurrencyRequest.mapFields(
        pick(["MediaConcurrencies"]),
      ),
    },
    input: UpdateRoutingProfileConcurrencyRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateRoutingProfileDefaultOutboundQueueOperation = () =>
  ({
    name: "UpdateRoutingProfileDefaultOutboundQueue",
    method: "POST",
    path: "/routing-profiles/:InstanceId/:RoutingProfileId/default-outbound-queue",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateRoutingProfileDefaultOutboundQueueRequest.mapFields(
        pick(["InstanceId", "RoutingProfileId"]),
      ),
      payload: UpdateRoutingProfileDefaultOutboundQueueRequest.mapFields(
        pick(["DefaultOutboundQueueId"]),
      ),
    },
    input: UpdateRoutingProfileDefaultOutboundQueueRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateRoutingProfileNameOperation = () =>
  ({
    name: "UpdateRoutingProfileName",
    method: "POST",
    path: "/routing-profiles/:InstanceId/:RoutingProfileId/name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateRoutingProfileNameRequest.mapFields(
        pick(["InstanceId", "RoutingProfileId"]),
      ),
      payload: UpdateRoutingProfileNameRequest.mapFields(
        pick(["Description", "Name"]),
      ),
    },
    input: UpdateRoutingProfileNameRequest,
    output: Empty(200),
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateRoutingProfileQueuesOperation = () =>
  ({
    name: "UpdateRoutingProfileQueues",
    method: "POST",
    path: "/routing-profiles/:InstanceId/:RoutingProfileId/queues",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateRoutingProfileQueuesRequest.mapFields(
        pick(["InstanceId", "RoutingProfileId"]),
      ),
      payload: UpdateRoutingProfileQueuesRequest.mapFields(
        pick(["QueueConfigs"]),
      ),
    },
    input: UpdateRoutingProfileQueuesRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateRuleOperation = () =>
  ({
    name: "UpdateRule",
    method: "PUT",
    path: "/rules/:InstanceId/:RuleId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateRuleRequest.mapFields(pick(["InstanceId", "RuleId"])),
      payload: UpdateRuleRequest.mapFields(
        pick([
          "Function",
          "Actions",
          "PreEvaluationFilters",
          "Name",
          "PublishStatus",
        ]),
      ),
    },
    input: UpdateRuleRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateSecurityProfileOperation = () =>
  ({
    name: "UpdateSecurityProfile",
    method: "POST",
    path: "/security-profiles/:InstanceId/:SecurityProfileId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateSecurityProfileRequest.mapFields(
        pick(["InstanceId", "SecurityProfileId"]),
      ),
      payload: UpdateSecurityProfileRequest.mapFields(
        pick([
          "Description",
          "AllowedAccessControlTags",
          "Applications",
          "AllowedAccessControlHierarchyGroupId",
          "GranularAccessControlConfiguration",
          "Permissions",
          "AllowedFlowModules",
          "TagRestrictedResources",
          "HierarchyRestrictedResources",
          "AllowedAIAgents",
        ]),
      ),
    },
    input: UpdateSecurityProfileRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateTaskTemplateOperation = () =>
  ({
    name: "UpdateTaskTemplate",
    method: "POST",
    path: "/instance/:InstanceId/task/template/:TaskTemplateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateTaskTemplateRequest.mapFields(
        pick(["TaskTemplateId", "InstanceId"]),
      ),
      payload: UpdateTaskTemplateRequest.mapFields(
        pick([
          "ContactHooks",
          "Status",
          "Description",
          "Constraints",
          "Defaults",
          "Fields",
          "ContactFlowId",
          "SelfAssignFlowId",
          "Name",
        ]),
      ),
    },
    input: UpdateTaskTemplateRequest,
    output: UpdateTaskTemplateResponseContent,
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorPropertyValidationException,
      connectErrorResourceNotFoundException,
      connectErrorServiceQuotaExceededException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateTestCaseOperation = () =>
  ({
    name: "UpdateTestCase",
    method: "POST",
    path: "/test-cases/:InstanceId/:TestCaseId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateTestCaseRequest.mapFields(
        pick(["InstanceId", "TestCaseId"]),
      ),
      headers: UpdateTestCaseRequest.mapFields(
        pick(["LastModifiedTime", "LastModifiedRegion"]),
      ).pipe(
        encodeKeys({
          LastModifiedTime: "x-amz-last-modified-time",
          LastModifiedRegion: "x-amz-last-modified-region",
        }),
      ),
      payload: UpdateTestCaseRequest.mapFields(
        pick([
          "Status",
          "Description",
          "Content",
          "SyntheticCustomerConfiguration",
          "EntryPoint",
          "InitializationData",
          "Name",
        ]),
      ),
    },
    input: UpdateTestCaseRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorInvalidTestCaseException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateTrafficDistributionOperation = () =>
  ({
    name: "UpdateTrafficDistribution",
    method: "PUT",
    path: "/traffic-distribution/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateTrafficDistributionRequest.mapFields(pick(["Id"])),
      payload: UpdateTrafficDistributionRequest.mapFields(
        pick([
          "AgentConfig",
          "SignInConfig",
          "ChannelsConfig",
          "TelephonyConfig",
        ]),
      ),
    },
    input: UpdateTrafficDistributionRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateUserConfigOperation = () =>
  ({
    name: "UpdateUserConfig",
    method: "POST",
    path: "/users/:InstanceId/:UserId/config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateUserConfigRequest.mapFields(pick(["InstanceId", "UserId"])),
      payload: UpdateUserConfigRequest.mapFields(
        pick([
          "AfterContactWorkConfigs",
          "VoiceEnhancementConfigs",
          "PhoneNumberConfigs",
          "PersistentConnectionConfigs",
          "AutoAcceptConfigs",
        ]),
      ),
    },
    input: UpdateUserConfigRequest,
    output: Empty(200),
    errors: [
      connectErrorConditionalOperationFailedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateUserHierarchyOperation = () =>
  ({
    name: "UpdateUserHierarchy",
    method: "POST",
    path: "/users/:InstanceId/:UserId/hierarchy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateUserHierarchyRequest.mapFields(
        pick(["InstanceId", "UserId"]),
      ),
      payload: UpdateUserHierarchyRequest.mapFields(pick(["HierarchyGroupId"])),
    },
    input: UpdateUserHierarchyRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateUserHierarchyGroupNameOperation = () =>
  ({
    name: "UpdateUserHierarchyGroupName",
    method: "POST",
    path: "/user-hierarchy-groups/:InstanceId/:HierarchyGroupId/name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateUserHierarchyGroupNameRequest.mapFields(
        pick(["InstanceId", "HierarchyGroupId"]),
      ),
      payload: UpdateUserHierarchyGroupNameRequest.mapFields(pick(["Name"])),
    },
    input: UpdateUserHierarchyGroupNameRequest,
    output: Empty(200),
    errors: [
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateUserHierarchyStructureOperation = () =>
  ({
    name: "UpdateUserHierarchyStructure",
    method: "POST",
    path: "/user-hierarchy-structure/:InstanceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateUserHierarchyStructureRequest.mapFields(
        pick(["InstanceId"]),
      ),
      payload: UpdateUserHierarchyStructureRequest.mapFields(
        pick(["HierarchyStructure"]),
      ),
    },
    input: UpdateUserHierarchyStructureRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceInUseException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateUserIdentityInfoOperation = () =>
  ({
    name: "UpdateUserIdentityInfo",
    method: "POST",
    path: "/users/:InstanceId/:UserId/identity-info",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateUserIdentityInfoRequest.mapFields(
        pick(["InstanceId", "UserId"]),
      ),
      payload: UpdateUserIdentityInfoRequest.mapFields(pick(["IdentityInfo"])),
    },
    input: UpdateUserIdentityInfoRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateUserNotificationStatusOperation = () =>
  ({
    name: "UpdateUserNotificationStatus",
    method: "POST",
    path: "/users/:InstanceId/:UserId/notifications/:NotificationId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateUserNotificationStatusRequest.mapFields(
        pick(["NotificationId", "InstanceId", "UserId"]),
      ),
      headers: UpdateUserNotificationStatusRequest.mapFields(
        pick(["LastModifiedTime", "LastModifiedRegion"]),
      ).pipe(
        encodeKeys({
          LastModifiedTime: "x-amz-last-modified-time",
          LastModifiedRegion: "x-amz-last-modified-region",
        }),
      ),
      payload: UpdateUserNotificationStatusRequest.mapFields(pick(["Status"])),
    },
    input: UpdateUserNotificationStatusRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateUserPhoneConfigOperation = () =>
  ({
    name: "UpdateUserPhoneConfig",
    method: "POST",
    path: "/users/:InstanceId/:UserId/phone-config",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateUserPhoneConfigRequest.mapFields(
        pick(["InstanceId", "UserId"]),
      ),
      payload: UpdateUserPhoneConfigRequest.mapFields(pick(["PhoneConfig"])),
    },
    input: UpdateUserPhoneConfigRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateUserProficienciesOperation = () =>
  ({
    name: "UpdateUserProficiencies",
    method: "POST",
    path: "/users/:InstanceId/:UserId/proficiencies",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateUserProficienciesRequest.mapFields(
        pick(["InstanceId", "UserId"]),
      ),
      payload: UpdateUserProficienciesRequest.mapFields(
        pick(["UserProficiencies"]),
      ),
    },
    input: UpdateUserProficienciesRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateUserRoutingProfileOperation = () =>
  ({
    name: "UpdateUserRoutingProfile",
    method: "POST",
    path: "/users/:InstanceId/:UserId/routing-profile",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateUserRoutingProfileRequest.mapFields(
        pick(["InstanceId", "UserId"]),
      ),
      payload: UpdateUserRoutingProfileRequest.mapFields(
        pick(["RoutingProfileId"]),
      ),
    },
    input: UpdateUserRoutingProfileRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateUserSecurityProfilesOperation = () =>
  ({
    name: "UpdateUserSecurityProfiles",
    method: "POST",
    path: "/users/:InstanceId/:UserId/security-profiles",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateUserSecurityProfilesRequest.mapFields(
        pick(["InstanceId", "UserId"]),
      ),
      payload: UpdateUserSecurityProfilesRequest.mapFields(
        pick(["SecurityProfileIds"]),
      ),
    },
    input: UpdateUserSecurityProfilesRequest,
    output: Empty(200),
    errors: [
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateViewContentOperation = () =>
  ({
    name: "UpdateViewContent",
    method: "POST",
    path: "/views/:InstanceId/:ViewId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateViewContentRequest.mapFields(
        pick(["InstanceId", "ViewId"]),
      ),
      payload: UpdateViewContentRequest.mapFields(pick(["Status", "Content"])),
    },
    input: UpdateViewContentRequest,
    output: UpdateViewContentResponseContent,
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceInUseException,
      connectErrorResourceNotFoundException,
      connectErrorTooManyRequestsException,
    ],
  }) as const;

const updateViewMetadataOperation = () =>
  ({
    name: "UpdateViewMetadata",
    method: "POST",
    path: "/views/:InstanceId/:ViewId/metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateViewMetadataRequest.mapFields(
        pick(["InstanceId", "ViewId"]),
      ),
      payload: UpdateViewMetadataRequest.mapFields(
        pick(["Description", "Name"]),
      ),
    },
    input: UpdateViewMetadataRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceInUseException,
      connectErrorResourceNotFoundException,
      connectErrorTooManyRequestsException,
    ],
  }) as const;

const updateWorkspaceMetadataOperation = () =>
  ({
    name: "UpdateWorkspaceMetadata",
    method: "POST",
    path: "/workspaces/:InstanceId/:WorkspaceId/metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateWorkspaceMetadataRequest.mapFields(
        pick(["InstanceId", "WorkspaceId"]),
      ),
      payload: UpdateWorkspaceMetadataRequest.mapFields(
        pick(["Description", "Title", "Name"]),
      ),
    },
    input: UpdateWorkspaceMetadataRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateWorkspacePageOperation = () =>
  ({
    name: "UpdateWorkspacePage",
    method: "POST",
    path: "/workspaces/:InstanceId/:WorkspaceId/pages/:Page",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateWorkspacePageRequest.mapFields(
        pick(["InstanceId", "WorkspaceId", "Page"]),
      ),
      payload: UpdateWorkspacePageRequest.mapFields(
        pick(["ResourceArn", "Slug", "InputData", "NewPage"]),
      ),
    },
    input: UpdateWorkspacePageRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorDuplicateResourceException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceConflictException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateWorkspaceThemeOperation = () =>
  ({
    name: "UpdateWorkspaceTheme",
    method: "POST",
    path: "/workspaces/:InstanceId/:WorkspaceId/theme",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateWorkspaceThemeRequest.mapFields(
        pick(["InstanceId", "WorkspaceId"]),
      ),
      payload: UpdateWorkspaceThemeRequest.mapFields(pick(["Theme"])),
    },
    input: UpdateWorkspaceThemeRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

const updateWorkspaceVisibilityOperation = () =>
  ({
    name: "UpdateWorkspaceVisibility",
    method: "POST",
    path: "/workspaces/:InstanceId/:WorkspaceId/visibility",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateWorkspaceVisibilityRequest.mapFields(
        pick(["InstanceId", "WorkspaceId"]),
      ),
      payload: UpdateWorkspaceVisibilityRequest.mapFields(pick(["Visibility"])),
    },
    input: UpdateWorkspaceVisibilityRequest,
    output: Empty(200),
    errors: [
      connectErrorAccessDeniedException,
      connectErrorInternalServiceException,
      connectErrorInvalidParameterException,
      connectErrorInvalidRequestException,
      connectErrorResourceNotFoundException,
      connectErrorThrottlingException,
    ],
  }) as const;

/** Activates an evaluation form in the specified Connect Customer instance. After the evaluation form is activated, it is available to start new evaluations based on the form. */
export const makeActivateEvaluationForm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(activateEvaluationFormOperation()),
  );

/** Associates the specified dataset for a Connect Customer instance with the target account. You can associate only one dataset in a single call. */
export const makeAssociateAnalyticsDataSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(associateAnalyticsDataSetOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
export const makeAssociateApprovedOrigin = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(associateApprovedOriginOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
export const makeAssociateBot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(associateBotOperation()),
  );

/** Associates a queued contact with an agent. Success means AWS accepted the request. */
export const makeAssociateContactWithUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(associateContactWithUserOperation()),
  );

/** Associates an existing vocabulary as the default. Contact Lens for Connect Customer uses the vocabulary in post-call and real-time analysis sessions for the given language. Success means AWS accepted the request. */
export const makeAssociateDefaultVocabulary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(associateDefaultVocabularyOperation()),
  );

/** Associates an email address alias with an existing email address in a Connect Customer instance. This creates a forwarding relationship where emails sent to the alias email address are automatically forwarded to the primary email address. Success means AWS accepted the request. */
export const makeAssociateEmailAddressAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(associateEmailAddressAliasOperation()),
  );

/** Associates a connect resource to a flow. Success means AWS accepted the request. */
export const makeAssociateFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(associateFlowOperation()),
  );

/** Associates a set of hours of operations with another hours of operation. For more information about inheriting overrides from parent hours of operation, see Hours of operation overrides in the Administrator Guide. Success means AWS accepted the request. */
export const makeAssociateHoursOfOperations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(associateHoursOfOperationsOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. */
export const makeAssociateInstanceStorageConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      associateInstanceStorageConfigOperation(),
    ),
  );

/** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
export const makeAssociateLambdaFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(associateLambdaFunctionOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
export const makeAssociateLexBot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(associateLexBotOperation()),
  );

/** Associates a flow with a phone number claimed to your Connect Customer instance. Success means AWS accepted the request. */
export const makeAssociatePhoneNumberContactFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      associatePhoneNumberContactFlowOperation(),
    ),
  );

/** Associates a set of email addresses with a queue to enable agents to select different "From" (system) email addresses when replying to inbound email contacts or initiating outbound email contacts. This allows agents to handle email contacts across different brands and business units within the same queue. Success means AWS accepted the request. */
export const makeAssociateQueueEmailAddresses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(associateQueueEmailAddressesOperation()),
  );

/** Associates a set of quick connects with a queue. Success means AWS accepted the request. */
export const makeAssociateQueueQuickConnects = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(associateQueueQuickConnectsOperation()),
  );

/** Associates a set of queues with a routing profile. Success means AWS accepted the request. */
export const makeAssociateRoutingProfileQueues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(associateRoutingProfileQueuesOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. */
export const makeAssociateSecurityKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(associateSecurityKeyOperation()),
  );

/** Associate security profiles with an Entity in an Amazon Connect instance. Success means AWS accepted the request. */
export const makeAssociateSecurityProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(associateSecurityProfilesOperation()),
  );

/** Associates an agent with a traffic distribution group. This API can be called only in the Region where the traffic distribution group is created. Success means AWS accepted the request. */
export const makeAssociateTrafficDistributionGroupUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      associateTrafficDistributionGroupUserOperation(),
    ),
  );

/** Associates a set of proficiencies with a user. Success means AWS accepted the request. */
export const makeAssociateUserProficiencies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(associateUserProficienciesOperation()),
  );

/** Associates a workspace with one or more users or routing profiles, allowing them to access the workspace's configured views and pages. */
export const makeAssociateWorkspace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(associateWorkspaceOperation()),
  );

/** Associates a list of analytics datasets for a given Connect Customer instance to a target account. You can associate multiple datasets in a single call. */
export const makeBatchAssociateAnalyticsDataSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      batchAssociateAnalyticsDataSetOperation(),
    ),
  );

/** Creates values for attributes in a data table. The value may be a default or it may be associated with a primary value. The value must pass all customer defined validation as well as the default validation for the value type. The operation must conform to Batch Operation API Standards. Although the standard specifies that successful and failed entities are listed separately in the response, authorization fails if any primary values or attributes are unauthorized. The combination of primary values and the attribute name serve as the identifier for the individual item request. */
export const makeBatchCreateDataTableValue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(batchCreateDataTableValueOperation()),
  );

/** Deletes multiple values from a data table. API users may delete values at any time. When deletion is requested from the admin website, a warning is shown alerting the user of the most recent time the attribute and its values were accessed. System managed values are not deletable by customers. */
export const makeBatchDeleteDataTableValue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(batchDeleteDataTableValueOperation()),
  );

/** Retrieves multiple values from a data table without evaluating expressions. Returns the raw stored values along with metadata such as lock versions and modification timestamps. "Describe" is a deprecated term but is allowed to maintain consistency with existing operations. */
export const makeBatchDescribeDataTableValue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(batchDescribeDataTableValueOperation()),
  );

/** Removes a list of analytics datasets associated with a given Connect Customer instance. You can disassociate multiple datasets in a single call. */
export const makeBatchDisassociateAnalyticsDataSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      batchDisassociateAnalyticsDataSetOperation(),
    ),
  );

/** Allows you to retrieve metadata about multiple attached files on an associated resource. Each attached file provided in the input list must be associated with the input AssociatedResourceArn. */
export const makeBatchGetAttachedFileMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(batchGetAttachedFileMetadataOperation()),
  );

/** Retrieve the flow associations for the given resources. */
export const makeBatchGetFlowAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(batchGetFlowAssociationOperation()),
  );

/** Only the Connect Customer outbound campaigns service principal is allowed to assume a role in your account and call this API. */
export const makeBatchPutContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(batchPutContactOperation()),
  );

/** Updates multiple data table values using all properties from BatchCreateDataTableValue. System managed values are not modifiable by customers. The operation requires proper lock versions to prevent concurrent modification conflicts. */
export const makeBatchUpdateDataTableValue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(batchUpdateDataTableValueOperation()),
  );

/** Claims an available phone number to your Connect Customer instance or traffic distribution group. You can call this API only in the same Amazon Web Services Region where the Connect Customer instance or traffic distribution group was created. */
export const makeClaimPhoneNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(claimPhoneNumberOperation()),
  );

/** Allows you to confirm that the attached file has been uploaded using the pre-signed URL provided in the StartAttachedFileUpload API. Success means AWS accepted the request. */
export const makeCompleteAttachedFileUpload = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(completeAttachedFileUploadOperation()),
  );

/** Creates an agent status for the specified Connect Customer instance. */
export const makeCreateAgentStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createAgentStatusOperation()),
  );

/** Creates an analytics dashboard for the specified Connect Customer instance. A dashboard contains data segments, optional filters and filter options, and a list of widgets. Each widget is either a link to a saved analytics widget or an inline widget that is defined in the dashboard itself. */
export const makeCreateAnalyticsDashboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createAnalyticsDashboardOperation()),
  );

/** Creates an analytics widget for the specified Connect Customer instance. A widget defines the metrics, groupings, data segments, filters, and presentation of a visualization. You can link a saved widget from one or more dashboards. */
export const makeCreateAnalyticsWidget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createAnalyticsWidgetOperation()),
  );

/** Creates an attached file for a completed voice contact by copying a recording from a source S3 URI into Connect Customer managed storage. Use this API to attach voice recordings to contacts for downstream processing such as conversational analytics. */
export const makeCreateAttachedFile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createAttachedFileOperation()),
  );

/** Creates an authorization code for the specified Connect Customer instance. The authorization code can be used to establish a session with scoped permissions defined by the specified scope parameters. */
export const makeCreateAuthCode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createAuthCodeOperation()),
  );

/** Only the VOICE, EMAIL, and TASK channels are supported. */
export const makeCreateContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createContactOperation()),
  );

/** Creates a flow for the specified Connect Customer instance. */
export const makeCreateContactFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createContactFlowOperation()),
  );

/** Creates a named alias that points to a specific version of a flow. */
export const makeCreateContactFlowAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createContactFlowAliasOperation()),
  );

/** Creates a flow module for the specified Connect Customer instance. */
export const makeCreateContactFlowModule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createContactFlowModuleOperation()),
  );

/** Creates a named alias that points to a specific version of a contact flow module. */
export const makeCreateContactFlowModuleAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createContactFlowModuleAliasOperation()),
  );

/** Creates an immutable snapshot of a contact flow module, preserving its content and settings at a specific point in time for version control and rollback capabilities. */
export const makeCreateContactFlowModuleVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      createContactFlowModuleVersionOperation(),
    ),
  );

/** Publishes a new version of the flow provided. Versions are immutable and monotonically increasing. If the FlowContentSha256 provided is different from the FlowContentSha256 of the $LATEST published flow content, then an error is returned. */
export const makeCreateContactFlowVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createContactFlowVersionOperation()),
  );

/** Creates a new data table with the specified properties. Supports the creation of all table properties except for attributes and values. A table with no attributes and values is a valid state for a table. The number of tables per instance is limited to 100 per instance. Customers can request an increase by using Amazon Web Services Service Quotas. */
export const makeCreateDataTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createDataTableOperation()),
  );

/** Adds an attribute to an existing data table. Creating a new primary attribute uses the empty value for the specified value type for all existing records. This should not affect uniqueness of published data tables since the existing primary values will already be unique. Creating attributes does not create any values. System managed tables may not allow customers to create new attributes. */
export const makeCreateDataTableAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createDataTableAttributeOperation()),
  );

/** Create new email address in the specified Connect Customer instance. For more information about email addresses, see Create email addresses in the Connect Customer Administrator Guide. */
export const makeCreateEmailAddress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createEmailAddressOperation()),
  );

/** Creates an evaluation form in the specified Connect Customer instance. The form can be used to define questions related to agent performance, and create sections to organize such questions. Question and section identifiers cannot be duplicated within the same evaluation form. */
export const makeCreateEvaluationForm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createEvaluationFormOperation()),
  );

/** Creates an extraction definition in the specified Connect Customer instance. An extraction definition specifies how structured data is extracted from customer interactions using generative AI, including the prompt hint that guides extraction and the behavior when a value cannot be found. */
export const makeCreateExtractionDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createExtractionDefinitionOperation()),
  );

/** Creates hours of operation. */
export const makeCreateHoursOfOperation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createHoursOfOperationOperation()),
  );

/** Creates an hours of operation override in a Connect Customer hours of operation resource. */
export const makeCreateHoursOfOperationOverride = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      createHoursOfOperationOverrideOperation(),
    ),
  );

/** This API is in preview release for Connect Customer and is subject to change. */
export const makeCreateInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createInstanceOperation()),
  );

/** Creates an Amazon Web Services resource association with a Connect Customer instance. */
export const makeCreateIntegrationAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createIntegrationAssociationOperation()),
  );

/** Creates a new metric definition for the specified Connect Customer instance. You can create custom metrics that use formulas referencing existing Amazon Web Services-managed metrics, optionally with filters applied. */
export const makeCreateMetric = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createMetricOperation()),
  );

/** Creates a new notification to be delivered to specified recipients. Notifications can include localized content with links, and an optional expiration time. Recipients can be specified as individual user ARNs or instance ARNs to target all users in an instance. */
export const makeCreateNotification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createNotificationOperation()),
  );

/** Adds a new participant into an on-going chat contact or webRTC call. For more information, see Customize chat flow experiences by integrating custom participants or Enable multi-user web, in-app, and video calling. */
export const makeCreateParticipant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createParticipantOperation()),
  );

/** Enables rehydration of chats for the lifespan of a contact. For more information about chat rehydration, see Enable persistent chat in the Connect Customer Administrator Guide. */
export const makeCreatePersistentContactAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      createPersistentContactAssociationOperation(),
    ),
  );

/** Creates a new predefined attribute for the specified Connect Customer instance. A predefined attribute is made up of a name and a value. Success means AWS accepted the request. */
export const makeCreatePredefinedAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createPredefinedAttributeOperation()),
  );

/** Creates a prompt. For more information about prompts, such as supported file types and maximum length, see Create prompts in the Connect Customer Administrator Guide. */
export const makeCreatePrompt = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createPromptOperation()),
  );

/** Creates registration for a device token and a chat contact to receive real-time push notifications. For more information about push notifications, see Set up push notifications in Connect Customer for mobile chat in the Connect Customer Administrator Guide. */
export const makeCreatePushNotificationRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      createPushNotificationRegistrationOperation(),
    ),
  );

/** Creates a new queue for the specified Connect Customer instance. */
export const makeCreateQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createQueueOperation()),
  );

/** Creates a quick connect for the specified Connect Customer instance. */
export const makeCreateQuickConnect = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createQuickConnectOperation()),
  );

/** Creates a new routing profile. */
export const makeCreateRoutingProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createRoutingProfileOperation()),
  );

/** Creates a rule for the specified Connect Customer instance. */
export const makeCreateRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createRuleOperation()),
  );

/** Creates a security profile. */
export const makeCreateSecurityProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createSecurityProfileOperation()),
  );

/** Creates a new task template in the specified Connect Customer instance. */
export const makeCreateTaskTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createTaskTemplateOperation()),
  );

/** Creates a test case with its content and metadata for the specified Amazon Connect instance. */
export const makeCreateTestCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createTestCaseOperation()),
  );

/** Creates a traffic distribution group given a Connect Customer instance that has been replicated. */
export const makeCreateTrafficDistributionGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      createTrafficDistributionGroupOperation(),
    ),
  );

/** Creates a use case for an integration association. */
export const makeCreateUseCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createUseCaseOperation()),
  );

/** Creates a user account for the specified Connect Customer instance. */
export const makeCreateUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createUserOperation()),
  );

/** Creates a new user hierarchy group. */
export const makeCreateUserHierarchyGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createUserHierarchyGroupOperation()),
  );

/** Creates a new view with the possible status of SAVED or PUBLISHED. */
export const makeCreateView = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createViewOperation()),
  );

/** Publishes a new version of the view identifier. */
export const makeCreateViewVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createViewVersionOperation()),
  );

/** Creates a custom vocabulary associated with your Connect Customer instance. You can set a custom vocabulary to be your default vocabulary for a given language. Contact Lens for Connect Customer uses the default vocabulary in post-call and real-time contact analysis sessions for that language. */
export const makeCreateVocabulary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createVocabularyOperation()),
  );

/** Creates a workspace that defines the user experience by mapping views to pages. Workspaces can be assigned to users or routing profiles. */
export const makeCreateWorkspace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createWorkspaceOperation()),
  );

/** Associates a view with a page in a workspace, defining what users see when they navigate to that page. Success means AWS accepted the request. */
export const makeCreateWorkspacePage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(createWorkspacePageOperation()),
  );

/** Deactivates an evaluation form in the specified Connect Customer instance. After a form is deactivated, it is no longer available for users to start new evaluations based on the form. */
export const makeDeactivateEvaluationForm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deactivateEvaluationFormOperation()),
  );

/** Deletes all active sessions for the specified entity in the specified Connect Customer instance. The operation supports only the USER entity type, so you can use it to sign out all of a user's active sessions. Use it when you need to end a user's access right away, for example when they leave your organization or you suspect that their credentials are compromised. Success means AWS accepted the request. */
export const makeDeleteAllEntitySessions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteAllEntitySessionsOperation()),
  );

/** Deletes an analytics dashboard from the specified Connect Customer instance. Success means AWS accepted the request. */
export const makeDeleteAnalyticsDashboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteAnalyticsDashboardOperation()),
  );

/** Deletes an analytics widget from the specified Connect Customer instance. This operation fails with ResourceInUseException if the widget is linked from a dashboard. Success means AWS accepted the request. */
export const makeDeleteAnalyticsWidget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteAnalyticsWidgetOperation()),
  );

/** Deletes an attached file along with the underlying S3 Object. Success means AWS accepted the request. */
export const makeDeleteAttachedFile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteAttachedFileOperation()),
  );

/** Deletes the specified fields containing personally identifiable information (PII) from a contact in the specified Connect Customer instance. We redact PII (such as customer endpoints, additional email recipients, and the email subject) from the contact and its associated contact trace record (CTR). The contact must be in a terminated state. Success means AWS accepted the request. */
export const makeDeleteContactData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteContactDataOperation()),
  );

/** Deletes a contact evaluation in the specified Connect Customer instance. Success means AWS accepted the request. */
export const makeDeleteContactEvaluation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteContactEvaluationOperation()),
  );

/** Deletes a flow for the specified Connect Customer instance. Success means AWS accepted the request. */
export const makeDeleteContactFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteContactFlowOperation()),
  );

/** Deletes an alias from a flow without deleting the version that the alias points to. Success means AWS accepted the request. */
export const makeDeleteContactFlowAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteContactFlowAliasOperation()),
  );

/** Deletes the specified flow module. Success means AWS accepted the request. */
export const makeDeleteContactFlowModule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteContactFlowModuleOperation()),
  );

/** Removes an alias reference, breaking the named connection to the underlying module version without affecting the version itself. Success means AWS accepted the request. */
export const makeDeleteContactFlowModuleAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteContactFlowModuleAliasOperation()),
  );

/** Removes a specific version of a contact flow module. Success means AWS accepted the request. */
export const makeDeleteContactFlowModuleVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      deleteContactFlowModuleVersionOperation(),
    ),
  );

/** Deletes the particular version specified in flow version identifier. Success means AWS accepted the request. */
export const makeDeleteContactFlowVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteContactFlowVersionOperation()),
  );

/** Deletes a data table and all associated attributes, versions, audits, and values. Does not update any references to the data table, even from other data tables. This includes dynamic values and conditional validations. System managed data tables are not deletable by customers. API users may delete the table at any time. When deletion is requested from the admin website, a warning is shown alerting the user of the most recent time the table and its values were accessed. Success means AWS accepted the request. */
export const makeDeleteDataTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteDataTableOperation()),
  );

/** Deletes an attribute and all its values from a data table. */
export const makeDeleteDataTableAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteDataTableAttributeOperation()),
  );

/** Deletes email address from the specified Connect Customer instance. Success means AWS accepted the request. */
export const makeDeleteEmailAddress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteEmailAddressOperation()),
  );

/** Deletes an evaluation form in the specified Connect Customer instance. Success means AWS accepted the request. */
export const makeDeleteEvaluationForm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteEvaluationFormOperation()),
  );

/** Deletes an extraction definition from the specified Connect Customer instance. Success means AWS accepted the request. */
export const makeDeleteExtractionDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteExtractionDefinitionOperation()),
  );

/** Deletes an hours of operation. Success means AWS accepted the request. */
export const makeDeleteHoursOfOperation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteHoursOfOperationOperation()),
  );

/** Deletes an hours of operation override in a Connect Customer hours of operation resource. Success means AWS accepted the request. */
export const makeDeleteHoursOfOperationOverride = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      deleteHoursOfOperationOverrideOperation(),
    ),
  );

/** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
export const makeDeleteInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteInstanceOperation()),
  );

/** Deletes an Amazon Web Services resource association from a Connect Customer instance. The association must not have any use cases associated with it. Success means AWS accepted the request. */
export const makeDeleteIntegrationAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteIntegrationAssociationOperation()),
  );

/** Deletes an existing metric from the specified Connect Customer instance. This operation fails with ResourceConflictException if the metric is currently in use in a dashboard. Success means AWS accepted the request. */
export const makeDeleteMetric = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteMetricOperation()),
  );

/** Deletes a notification. Once deleted, the notification is no longer visible to all users and cannot be managed through the Admin Website or APIs. Success means AWS accepted the request. */
export const makeDeleteNotification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteNotificationOperation()),
  );

/** Deletes a predefined attribute from the specified Connect Customer instance. Success means AWS accepted the request. */
export const makeDeletePredefinedAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deletePredefinedAttributeOperation()),
  );

/** Deletes a prompt. Success means AWS accepted the request. */
export const makeDeletePrompt = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deletePromptOperation()),
  );

/** Deletes registration for a device token and a chat contact. Success means AWS accepted the request. */
export const makeDeletePushNotificationRegistration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      deletePushNotificationRegistrationOperation(),
    ),
  );

/** Deletes a queue. Success means AWS accepted the request. */
export const makeDeleteQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteQueueOperation()),
  );

/** Deletes a quick connect. Success means AWS accepted the request. */
export const makeDeleteQuickConnect = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteQuickConnectOperation()),
  );

/** Deletes a routing profile. Success means AWS accepted the request. */
export const makeDeleteRoutingProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteRoutingProfileOperation()),
  );

/** Deletes a rule for the specified Connect Customer instance. Success means AWS accepted the request. */
export const makeDeleteRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteRuleOperation()),
  );

/** Deletes a security profile. Success means AWS accepted the request. */
export const makeDeleteSecurityProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteSecurityProfileOperation()),
  );

/** Deletes a session for the specified Connect Customer instance. Success means AWS accepted the request. */
export const makeDeleteSession = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteSessionOperation()),
  );

/** Deletes the task template. Success means AWS accepted the request. */
export const makeDeleteTaskTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteTaskTemplateOperation()),
  );

/** Deletes the test case that has already been created for the specified Amazon Connect instance. Success means AWS accepted the request. */
export const makeDeleteTestCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteTestCaseOperation()),
  );

/** Deletes a traffic distribution group. This API can be called only in the Region where the traffic distribution group is created. Success means AWS accepted the request. */
export const makeDeleteTrafficDistributionGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      deleteTrafficDistributionGroupOperation(),
    ),
  );

/** Deletes a use case from an integration association. Success means AWS accepted the request. */
export const makeDeleteUseCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteUseCaseOperation()),
  );

/** Deletes a user account from the specified Connect Customer instance. Success means AWS accepted the request. */
export const makeDeleteUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteUserOperation()),
  );

/** Deletes an existing user hierarchy group. It must not be associated with any agents or have any active child groups. Success means AWS accepted the request. */
export const makeDeleteUserHierarchyGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteUserHierarchyGroupOperation()),
  );

/** Deletes the view entirely. It deletes the view and all associated qualifiers (versions and aliases). Success means AWS accepted the request. */
export const makeDeleteView = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteViewOperation()),
  );

/** Deletes the particular version specified in ViewVersion identifier. Success means AWS accepted the request. */
export const makeDeleteViewVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteViewVersionOperation()),
  );

/** Deletes the vocabulary that has the given identifier. */
export const makeDeleteVocabulary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteVocabularyOperation()),
  );

/** Deletes a workspace and removes all associated view and resource assignments. Success means AWS accepted the request. */
export const makeDeleteWorkspace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteWorkspaceOperation()),
  );

/** Deletes a media asset (such as a logo) from a workspace. Success means AWS accepted the request. */
export const makeDeleteWorkspaceMedia = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteWorkspaceMediaOperation()),
  );

/** Removes the association between a view and a page in a workspace. The page will display the default view after deletion. Success means AWS accepted the request. */
export const makeDeleteWorkspacePage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(deleteWorkspacePageOperation()),
  );

/** Describes an agent status. */
export const makeDescribeAgentStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeAgentStatusOperation()),
  );

/** Retrieves the full definition of an analytics dashboard in the specified Connect Customer instance. */
export const makeDescribeAnalyticsDashboard = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeAnalyticsDashboardOperation()),
  );

/** Retrieves the full definition of an analytics widget in the specified Connect Customer instance. */
export const makeDescribeAnalyticsWidget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeAnalyticsWidgetOperation()),
  );

/** Describes the attached files configuration for the specified Connect Customer instance and attachment scope. */
export const makeDescribeAttachedFilesConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      describeAttachedFilesConfigurationOperation(),
    ),
  );

/** This API is in preview release for Connect Customer and is subject to change. To request access to this API, contact Amazon Web Services Support. */
export const makeDescribeAuthenticationProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeAuthenticationProfileOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. */
export const makeDescribeContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeContactOperation()),
  );

/** Describes a contact evaluation in the specified Connect Customer instance. */
export const makeDescribeContactEvaluation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeContactEvaluationOperation()),
  );

/** Describes the specified flow. */
export const makeDescribeContactFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeContactFlowOperation()),
  );

/** Returns information about a specific flow alias, including the version that it points to. */
export const makeDescribeContactFlowAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeContactFlowAliasOperation()),
  );

/** Describes the specified flow module. */
export const makeDescribeContactFlowModule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeContactFlowModuleOperation()),
  );

/** Retrieves detailed information about a specific alias, including which version it currently points to and its metadata. */
export const makeDescribeContactFlowModuleAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      describeContactFlowModuleAliasOperation(),
    ),
  );

/** Returns all properties for a data table except for attributes and values. All properties from CreateDataTable are returned as well as properties for region replication, versioning, and system tables. "Describe" is a deprecated term but is allowed to maintain consistency with existing operations. */
export const makeDescribeDataTable = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeDataTableOperation()),
  );

/** Returns detailed information for a specific data table attribute including its configuration, validation rules, and metadata. "Describe" is a deprecated term but is allowed to maintain consistency with existing operations. */
export const makeDescribeDataTableAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeDataTableAttributeOperation()),
  );

/** Describe email address form the specified Connect Customer instance. */
export const makeDescribeEmailAddress = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeEmailAddressOperation()),
  );

/** Describes an evaluation form in the specified Connect Customer instance. If the version property is not provided, the latest version of the evaluation form is described. */
export const makeDescribeEvaluationForm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeEvaluationFormOperation()),
  );

/** Describes an extraction definition in the specified Connect Customer instance. */
export const makeDescribeExtractionDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeExtractionDefinitionOperation()),
  );

/** Describes the hours of operation. */
export const makeDescribeHoursOfOperation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeHoursOfOperationOperation()),
  );

/** Describes the hours of operation override. */
export const makeDescribeHoursOfOperationOverride = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      describeHoursOfOperationOverrideOperation(),
    ),
  );

/** This API is in preview release for Connect Customer and is subject to change. */
export const makeDescribeInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeInstanceOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. */
export const makeDescribeInstanceAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeInstanceAttributeOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. */
export const makeDescribeInstanceStorageConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeInstanceStorageConfigOperation()),
  );

/** Retrieves the full definition of an existing metric from the specified Connect Customer instance. */
export const makeDescribeMetric = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeMetricOperation()),
  );

/** Retrieves detailed information about a specific notification, including its content, priority, recipients, and metadata. */
export const makeDescribeNotification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeNotificationOperation()),
  );

/** Gets details and status of a phone number that’s claimed to your Connect Customer instance or traffic distribution group. */
export const makeDescribePhoneNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describePhoneNumberOperation()),
  );

/** Describes a predefined attribute for the specified Connect Customer instance. A predefined attribute is made up of a name and a value. You can use predefined attributes for: */
export const makeDescribePredefinedAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describePredefinedAttributeOperation()),
  );

/** Describes the prompt. */
export const makeDescribePrompt = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describePromptOperation()),
  );

/** Describes the specified queue. */
export const makeDescribeQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeQueueOperation()),
  );

/** Describes the quick connect. */
export const makeDescribeQuickConnect = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeQuickConnectOperation()),
  );

/** Describes the specified routing profile. */
export const makeDescribeRoutingProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeRoutingProfileOperation()),
  );

/** Describes a rule for the specified Connect Customer instance. */
export const makeDescribeRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeRuleOperation()),
  );

/** Gets basic information about the security profile. */
export const makeDescribeSecurityProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeSecurityProfileOperation()),
  );

/** Describes the specified test case and allows you to get the content and metadata of the test case for the specified Amazon Connect instance. */
export const makeDescribeTestCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeTestCaseOperation()),
  );

/** Gets details and status of a traffic distribution group. */
export const makeDescribeTrafficDistributionGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      describeTrafficDistributionGroupOperation(),
    ),
  );

/** Describes the specified user. You can find the instance ID in the Connect Customer console (it’s the final part of the ARN). The console does not display the user IDs. Instead, list the users and note the IDs provided in the output. */
export const makeDescribeUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeUserOperation()),
  );

/** Describes the specified hierarchy group. */
export const makeDescribeUserHierarchyGroup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeUserHierarchyGroupOperation()),
  );

/** Describes the hierarchy structure of the specified Connect Customer instance. */
export const makeDescribeUserHierarchyStructure = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      describeUserHierarchyStructureOperation(),
    ),
  );

/** Retrieves the view for the specified Connect Customer instance and view identifier. */
export const makeDescribeView = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeViewOperation()),
  );

/** Describes the specified vocabulary. */
export const makeDescribeVocabulary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeVocabularyOperation()),
  );

/** Retrieves details about a workspace, including its configuration and metadata. */
export const makeDescribeWorkspace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(describeWorkspaceOperation()),
  );

/** Removes the dataset ID associated with a given Connect Customer instance. Success means AWS accepted the request. */
export const makeDisassociateAnalyticsDataSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(disassociateAnalyticsDataSetOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
export const makeDisassociateApprovedOrigin = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(disassociateApprovedOriginOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
export const makeDisassociateBot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(disassociateBotOperation()),
  );

/** Removes the alias association between two email addresses in a Connect Customer instance. After disassociation, emails sent to the former alias email address are no longer forwarded to the primary email address. Both email addresses continue to exist independently and can receive emails directly. Success means AWS accepted the request. */
export const makeDisassociateEmailAddressAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(disassociateEmailAddressAliasOperation()),
  );

/** Disassociates a connect resource from a flow. Success means AWS accepted the request. */
export const makeDisassociateFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(disassociateFlowOperation()),
  );

/** Disassociates a set of hours of operations with another hours of operation. For more information about inheriting overrides from parent hours of operation, see Hours of operation overrides in the Administrator Guide. Success means AWS accepted the request. */
export const makeDisassociateHoursOfOperations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(disassociateHoursOfOperationsOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
export const makeDisassociateInstanceStorageConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      disassociateInstanceStorageConfigOperation(),
    ),
  );

/** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
export const makeDisassociateLambdaFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(disassociateLambdaFunctionOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
export const makeDisassociateLexBot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(disassociateLexBotOperation()),
  );

/** Removes the flow association from a phone number claimed to your Connect Customer instance. Success means AWS accepted the request. */
export const makeDisassociatePhoneNumberContactFlow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      disassociatePhoneNumberContactFlowOperation(),
    ),
  );

/** Removes the association between a set of email addresses and a queue. After disassociation, agents will no longer be able to select these email addresses as "From" addresses when replying to inbound email contacts or initiating outbound email contacts in this queue. Success means AWS accepted the request. */
export const makeDisassociateQueueEmailAddresses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      disassociateQueueEmailAddressesOperation(),
    ),
  );

/** Disassociates a set of quick connects from a queue. Success means AWS accepted the request. */
export const makeDisassociateQueueQuickConnects = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      disassociateQueueQuickConnectsOperation(),
    ),
  );

/** Disassociates a set of queues from a routing profile. Success means AWS accepted the request. */
export const makeDisassociateRoutingProfileQueues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      disassociateRoutingProfileQueuesOperation(),
    ),
  );

/** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
export const makeDisassociateSecurityKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(disassociateSecurityKeyOperation()),
  );

/** Disassociates a security profile attached to a Q in Connect AI Agent Entity in an Amazon Connect instance. Success means AWS accepted the request. */
export const makeDisassociateSecurityProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(disassociateSecurityProfilesOperation()),
  );

/** Disassociates an agent from a traffic distribution group. This API can be called only in the Region where the traffic distribution group is created. Success means AWS accepted the request. */
export const makeDisassociateTrafficDistributionGroupUser = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      disassociateTrafficDistributionGroupUserOperation(),
    ),
  );

/** Disassociates a set of proficiencies from a user. Success means AWS accepted the request. */
export const makeDisassociateUserProficiencies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(disassociateUserProficienciesOperation()),
  );

/** Removes the association between a workspace and one or more users or routing profiles. */
export const makeDisassociateWorkspace = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(disassociateWorkspaceOperation()),
  );

/** Dismisses contacts from an agent’s CCP and returns the agent to an available state, which allows the agent to receive a new routed contact. Contacts can only be dismissed if they are in a MISSED, ERROR, ENDED, or REJECTED state in the Agent Event Stream. Success means AWS accepted the request. */
export const makeDismissUserContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(dismissUserContactOperation()),
  );

/** Evaluates values at the time of the request and returns them. It considers the request's timezone or the table's timezone, in that order, when accessing time based tables. When a value is accessed, the accessor's identity and the time of access are saved alongside the value to help identify values that are actively in use. The term "Batch" is not included in the operation name since it does not meet all the criteria for a batch operation as specified in Batch Operations: Amazon Web Services API Standards. This call returns one page. Use evaluateDataTableValuesPages to read subsequent pages. */
export const makeEvaluateDataTableValues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(evaluateDataTableValuesOperation()),
  );

/** Provides a pre-signed URL for download of an approved attached file. This API also returns metadata about the attached file. It will only return a downloadURL if the status of the attached file is APPROVED. */
export const makeGetAttachedFile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(getAttachedFileOperation()),
  );

/** Retrieves the contact attributes for the specified contact. */
export const makeGetContactAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(getContactAttributesOperation()),
  );

/** Retrieves contact metric data for a specified contact. */
export const makeGetContactMetrics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(getContactMetricsOperation()),
  );

/** Retrieves the current cross-region routing configuration for an Amazon Connect Global Resiliency instance enabled for global routing. This operation returns whether cross-region routing is currently enabled or disabled (isolated) for the instance. */
export const makeGetCrossRegionRouting = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(getCrossRegionRoutingOperation()),
  );

/** Gets the real-time metric data from the specified Connect Customer instance. This call returns one page. Use getCurrentMetricDataPages to read subsequent pages. */
export const makeGetCurrentMetricData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(getCurrentMetricDataOperation()),
  );

/** Gets the real-time active user data from the specified Connect Customer instance. This call returns one page. Use getCurrentUserDataPages to read subsequent pages. */
export const makeGetCurrentUserData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(getCurrentUserDataOperation()),
  );

/** Get the hours of operations with the effective override applied. */
export const makeGetEffectiveHoursOfOperations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(getEffectiveHoursOfOperationsOperation()),
  );

/** Retrieves the status and results of a validation process started by StartEvaluationFormValidation. Returns the current execution status (IN_PROGRESS, COMPLETED, or FAILED), the validated form version, and when completed, a list of findings that identify structural issues and quality improvements for the evaluation form, and may include suggested fixes. If the validation failed, a reason is provided indicating the cause of the failure. */
export const makeGetEvaluationFormValidation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(getEvaluationFormValidationOperation()),
  );

/** Supports SAML sign-in for Connect Customer. Retrieves a token for federation. The token is for the Connect Customer user which corresponds to the IAM credentials that were used to invoke this action. */
export const makeGetFederationToken = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(getFederationTokenOperation()),
  );

/** Retrieves the flow associated for a given resource. */
export const makeGetFlowAssociation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(getFlowAssociationOperation()),
  );

/** Gets historical metric data from the specified Connect Customer instance. This call returns one page. Use getMetricDataPages to read subsequent pages. */
export const makeGetMetricData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(getMetricDataOperation()),
  );

/** Gets metric data from the specified Connect Customer instance. This call returns one page. Use getMetricDataV2Pages to read subsequent pages. */
export const makeGetMetricDataV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(getMetricDataV2Operation()),
  );

/** Gets the prompt file. */
export const makeGetPromptFile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(getPromptFileOperation()),
  );

/** Gets details about a specific task template in the specified Connect Customer instance. */
export const makeGetTaskTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(getTaskTemplateOperation()),
  );

/** Retrieves an overview of a test execution that includes the status of the execution, start and end time, and observation summary. */
export const makeGetTestCaseExecutionSummary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(getTestCaseExecutionSummaryOperation()),
  );

/** Retrieves the current traffic distribution for a given traffic distribution group. */
export const makeGetTrafficDistribution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(getTrafficDistributionOperation()),
  );

/** Imports a claimed phone number from an external service, such as Amazon Web Services End User Messaging, into a Connect Customer instance. You can call this API only in the same Amazon Web Services Region where the Connect Customer instance was created. */
export const makeImportPhoneNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(importPhoneNumberOperation()),
  );

/** Imports a media asset (such as a logo) for use in a workspace. Success means AWS accepted the request. */
export const makeImportWorkspaceMedia = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(importWorkspaceMediaOperation()),
  );

/** Lists agent statuses. This call returns one page. Use listAgentStatusesPages to read subsequent pages. */
export const makeListAgentStatuses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listAgentStatusesOperation()),
  );

/** Retrieves a paginated list of analytics dashboard summaries for the specified Connect Customer instance. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listAnalyticsDashboardsPages to read subsequent pages. */
export const makeListAnalyticsDashboards = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listAnalyticsDashboardsOperation()),
  );

/** Lists the association status of requested dataset ID for a given Connect Customer instance. */
export const makeListAnalyticsDataAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listAnalyticsDataAssociationsOperation()),
  );

/** Lists the data lake datasets available to associate with for a given Connect Customer instance. */
export const makeListAnalyticsDataLakeDataSets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listAnalyticsDataLakeDataSetsOperation()),
  );

/** Retrieves a paginated list of analytics widget summaries for the specified Connect Customer instance. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listAnalyticsWidgetsPages to read subsequent pages. */
export const makeListAnalyticsWidgets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listAnalyticsWidgetsOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. This call returns one page. Use listApprovedOriginsPages to read subsequent pages. */
export const makeListApprovedOrigins = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listApprovedOriginsOperation()),
  );

/** Provides information about contact tree, a list of associated contacts with a unique identifier. */
export const makeListAssociatedContacts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listAssociatedContactsOperation()),
  );

/** Provides summary information about the attached files configurations for the specified Connect Customer instance. This call returns one page. Use listAttachedFilesConfigurationsPages to read subsequent pages. */
export const makeListAttachedFilesConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      listAttachedFilesConfigurationsOperation(),
    ),
  );

/** This API is in preview release for Connect Customer and is subject to change. To request access to this API, contact Amazon Web Services Support. This call returns one page. Use listAuthenticationProfilesPages to read subsequent pages. */
export const makeListAuthenticationProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listAuthenticationProfilesOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. This call returns one page. Use listBotsPages to read subsequent pages. */
export const makeListBots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listBotsOperation()),
  );

/** Provides information about the child hours of operations for the specified parent hours of operation. This call returns one page. Use listChildHoursOfOperationsPages to read subsequent pages. */
export const makeListChildHoursOfOperations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listChildHoursOfOperationsOperation()),
  );

/** Lists contact evaluations in the specified Connect Customer instance. This call returns one page. Use listContactEvaluationsPages to read subsequent pages. */
export const makeListContactEvaluations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listContactEvaluationsOperation()),
  );

/** Lists the aliases associated with a flow, including the version that each alias points to. This call returns one page. Use listContactFlowAliasesPages to read subsequent pages. */
export const makeListContactFlowAliases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listContactFlowAliasesOperation()),
  );

/** Lists all aliases associated with a contact flow module, showing their current version mappings and metadata. This call returns one page. Use listContactFlowModuleAliasesPages to read subsequent pages. */
export const makeListContactFlowModuleAliases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listContactFlowModuleAliasesOperation()),
  );

/** Retrieves a paginated list of all versions for a specific contact flow module. This call returns one page. Use listContactFlowModuleVersionsPages to read subsequent pages. */
export const makeListContactFlowModuleVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listContactFlowModuleVersionsOperation()),
  );

/** Provides information about the flow modules for the specified Connect Customer instance. This call returns one page. Use listContactFlowModulesPages to read subsequent pages. */
export const makeListContactFlowModules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listContactFlowModulesOperation()),
  );

/** Returns all the available versions for the specified Connect Customer instance and flow identifier. This call returns one page. Use listContactFlowVersionsPages to read subsequent pages. */
export const makeListContactFlowVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listContactFlowVersionsOperation()),
  );

/** Provides information about the flows for the specified Connect Customer instance. This call returns one page. Use listContactFlowsPages to read subsequent pages. */
export const makeListContactFlows = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listContactFlowsOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. This call returns one page. Use listContactReferencesPages to read subsequent pages. */
export const makeListContactReferences = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listContactReferencesOperation()),
  );

/** Returns all attributes for a specified data table. A maximum of 100 attributes per data table is allowed. Customers can request an increase by using Amazon Web Services Service Quotas. The response can be filtered by specific attribute IDs for CloudFormation integration. This call returns one page. Use listDataTableAttributesPages to read subsequent pages. */
export const makeListDataTableAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listDataTableAttributesOperation()),
  );

/** Lists all primary value combinations for a given data table. Returns the unique combinations of primary attribute values that identify records in the table. Up to 100 records are returned per request. This call returns one page. Use listDataTablePrimaryValuesPages to read subsequent pages. */
export const makeListDataTablePrimaryValues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listDataTablePrimaryValuesOperation()),
  );

/** Lists values stored in a data table with optional filtering by record IDs or primary attribute values. Returns the raw stored values along with metadata such as lock versions and modification timestamps. This call returns one page. Use listDataTableValuesPages to read subsequent pages. */
export const makeListDataTableValues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listDataTableValuesOperation()),
  );

/** Lists all data tables for the specified Amazon Connect instance. Returns summary information for each table including basic metadata and modification details. This call returns one page. Use listDataTablesPages to read subsequent pages. */
export const makeListDataTables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listDataTablesOperation()),
  );

/** Lists the default vocabularies for the specified Connect Customer instance. This call returns one page. Use listDefaultVocabulariesPages to read subsequent pages. */
export const makeListDefaultVocabularies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listDefaultVocabulariesOperation()),
  );

/** Lists all security profiles attached to a Q in Connect AIAgent Entity in an Amazon Connect instance. This call returns one page. Use listEntitySecurityProfilesPages to read subsequent pages. */
export const makeListEntitySecurityProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listEntitySecurityProfilesOperation()),
  );

/** Lists the available AI versions for evaluation forms in the specified Connect Customer instance. This call returns one page. Use listEvaluationFormAIVersionsPages to read subsequent pages. */
export const makeListEvaluationFormAIVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listEvaluationFormAIVersionsOperation()),
  );

/** Lists versions of an evaluation form in the specified Connect Customer instance. This call returns one page. Use listEvaluationFormVersionsPages to read subsequent pages. */
export const makeListEvaluationFormVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listEvaluationFormVersionsOperation()),
  );

/** Lists evaluation forms in the specified Connect Customer instance. This call returns one page. Use listEvaluationFormsPages to read subsequent pages. */
export const makeListEvaluationForms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listEvaluationFormsOperation()),
  );

/** Lists extraction definitions in the specified Connect Customer instance. This call returns one page. Use listExtractionDefinitionsPages to read subsequent pages. */
export const makeListExtractionDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listExtractionDefinitionsOperation()),
  );

/** List the flow association based on the filters. This call returns one page. Use listFlowAssociationsPages to read subsequent pages. */
export const makeListFlowAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listFlowAssociationsOperation()),
  );

/** List the hours of operation overrides. This call returns one page. Use listHoursOfOperationOverridesPages to read subsequent pages. */
export const makeListHoursOfOperationOverrides = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listHoursOfOperationOverridesOperation()),
  );

/** Provides information about the hours of operation for the specified Connect Customer instance. This call returns one page. Use listHoursOfOperationsPages to read subsequent pages. */
export const makeListHoursOfOperations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listHoursOfOperationsOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. This call returns one page. Use listInstanceAttributesPages to read subsequent pages. */
export const makeListInstanceAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listInstanceAttributesOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. This call returns one page. Use listInstanceStorageConfigsPages to read subsequent pages. */
export const makeListInstanceStorageConfigs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listInstanceStorageConfigsOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. This call returns one page. Use listInstancesPages to read subsequent pages. */
export const makeListInstances = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listInstancesOperation()),
  );

/** Provides summary information about the Amazon Web Services resource associations for the specified Connect Customer instance. This call returns one page. Use listIntegrationAssociationsPages to read subsequent pages. */
export const makeListIntegrationAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listIntegrationAssociationsOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. This call returns one page. Use listLambdaFunctionsPages to read subsequent pages. */
export const makeListLambdaFunctions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listLambdaFunctionsOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. This call returns one page. Use listLexBotsPages to read subsequent pages. */
export const makeListLexBots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listLexBotsOperation()),
  );

/** Retrieves a paginated list of metric summaries for the specified Connect Customer instance. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listMetricsPages to read subsequent pages. */
export const makeListMetrics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listMetricsOperation()),
  );

/** Retrieves a paginated list of all notifications in the Amazon Connect instance. */
export const makeListNotifications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listNotificationsOperation()),
  );

/** Provides information about the phone numbers for the specified Connect Customer instance. This call returns one page. Use listPhoneNumbersPages to read subsequent pages. */
export const makeListPhoneNumbers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listPhoneNumbersOperation()),
  );

/** Lists phone numbers claimed to your Connect Customer instance or traffic distribution group. If the provided TargetArn is a traffic distribution group, you can call this API in both Amazon Web Services Regions associated with traffic distribution group. This call returns one page. Use listPhoneNumbersV2Pages to read subsequent pages. */
export const makeListPhoneNumbersV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listPhoneNumbersV2Operation()),
  );

/** Lists predefined attributes for the specified Connect Customer instance. A predefined attribute is made up of a name and a value. You can use predefined attributes for: This call returns one page. Use listPredefinedAttributesPages to read subsequent pages. */
export const makeListPredefinedAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listPredefinedAttributesOperation()),
  );

/** Provides information about the prompts for the specified Connect Customer instance. This call returns one page. Use listPromptsPages to read subsequent pages. */
export const makeListPrompts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listPromptsOperation()),
  );

/** Lists all email addresses that are currently associated with a specific queue, providing details about which "From" email addresses agents can select when handling email contacts. This helps administrators manage agent email address options and understand the available choices for different brands and business units. */
export const makeListQueueEmailAddresses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listQueueEmailAddressesOperation()),
  );

/** Lists the quick connects associated with a queue. This call returns one page. Use listQueueQuickConnectsPages to read subsequent pages. */
export const makeListQueueQuickConnects = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listQueueQuickConnectsOperation()),
  );

/** Provides information about the queues for the specified Connect Customer instance. This call returns one page. Use listQueuesPages to read subsequent pages. */
export const makeListQueues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listQueuesOperation()),
  );

/** Provides information about the quick connects for the specified Connect Customer instance. This call returns one page. Use listQuickConnectsPages to read subsequent pages. */
export const makeListQuickConnects = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listQuickConnectsOperation()),
  );

/** Provides a list of analysis segments for a real-time chat analysis session. This API supports CHAT channels only. This call returns one page. Use listRealtimeContactAnalysisSegmentsV2Pages to read subsequent pages. */
export const makeListRealtimeContactAnalysisSegmentsV2 = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      listRealtimeContactAnalysisSegmentsV2Operation(),
    ),
  );

/** Lists replication findings for resources of a specified resource type in a specified Connect Customer instance. A replication finding describes a single resource whose replication to one or more Regions is incomplete or has encountered an error. Results are returned in pages. This operation is available only for instances that are set up for Global Resiliency. This call returns one page. Use listReplicationFindingsPages to read subsequent pages. */
export const makeListReplicationFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listReplicationFindingsOperation()),
  );

/** Lists the manual assignment queues associated with a routing profile. This call returns one page. Use listRoutingProfileManualAssignmentQueuesPages to read subsequent pages. */
export const makeListRoutingProfileManualAssignmentQueues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      listRoutingProfileManualAssignmentQueuesOperation(),
    ),
  );

/** Lists the queues associated with a routing profile. This call returns one page. Use listRoutingProfileQueuesPages to read subsequent pages. */
export const makeListRoutingProfileQueues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listRoutingProfileQueuesOperation()),
  );

/** Provides summary information about the routing profiles for the specified Connect Customer instance. This call returns one page. Use listRoutingProfilesPages to read subsequent pages. */
export const makeListRoutingProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listRoutingProfilesOperation()),
  );

/** List all rules for the specified Connect Customer instance. This call returns one page. Use listRulesPages to read subsequent pages. */
export const makeListRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listRulesOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. This call returns one page. Use listSecurityKeysPages to read subsequent pages. */
export const makeListSecurityKeys = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listSecurityKeysOperation()),
  );

/** Returns a list of the allowed AI agents in a specific security profile. This call returns one page. Use listSecurityProfileAIAgentsPages to read subsequent pages. */
export const makeListSecurityProfileAIAgents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listSecurityProfileAIAgentsOperation()),
  );

/** Returns a list of third-party applications or MCP Servers in a specific security profile. This call returns one page. Use listSecurityProfileApplicationsPages to read subsequent pages. */
export const makeListSecurityProfileApplications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      listSecurityProfileApplicationsOperation(),
    ),
  );

/** A list of Flow Modules an AI Agent can invoke as a tool This call returns one page. Use listSecurityProfileFlowModulesPages to read subsequent pages. */
export const makeListSecurityProfileFlowModules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      listSecurityProfileFlowModulesOperation(),
    ),
  );

/** Lists the permissions granted to a security profile. This call returns one page. Use listSecurityProfilePermissionsPages to read subsequent pages. */
export const makeListSecurityProfilePermissions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      listSecurityProfilePermissionsOperation(),
    ),
  );

/** Provides summary information about the security profiles for the specified Connect Customer instance. This call returns one page. Use listSecurityProfilesPages to read subsequent pages. */
export const makeListSecurityProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listSecurityProfilesOperation()),
  );

/** Lists the tags for the specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listTagsForResourceOperation()),
  );

/** Lists task templates for the specified Connect Customer instance. This call returns one page. Use listTaskTemplatesPages to read subsequent pages. */
export const makeListTaskTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listTaskTemplatesOperation()),
  );

/** Lists detailed steps of test case execution that includes all observations along with actions taken and data associated in the specified Amazon Connect instance. */
export const makeListTestCaseExecutionRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listTestCaseExecutionRecordsOperation()),
  );

/** Lists all test case executions and allows filtering by test case id, test case name, start time, end time or status of the execution for the specified Amazon Connect instance. */
export const makeListTestCaseExecutions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listTestCaseExecutionsOperation()),
  );

/** Lists the test cases present in the specific Amazon Connect instance. This call returns one page. Use listTestCasesPages to read subsequent pages. */
export const makeListTestCases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listTestCasesOperation()),
  );

/** Lists traffic distribution group users. This call returns one page. Use listTrafficDistributionGroupUsersPages to read subsequent pages. */
export const makeListTrafficDistributionGroupUsers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      listTrafficDistributionGroupUsersOperation(),
    ),
  );

/** Lists traffic distribution groups. This call returns one page. Use listTrafficDistributionGroupsPages to read subsequent pages. */
export const makeListTrafficDistributionGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listTrafficDistributionGroupsOperation()),
  );

/** Lists the use cases for the integration association. This call returns one page. Use listUseCasesPages to read subsequent pages. */
export const makeListUseCases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listUseCasesOperation()),
  );

/** Provides summary information about the hierarchy groups for the specified Connect Customer instance. This call returns one page. Use listUserHierarchyGroupsPages to read subsequent pages. */
export const makeListUserHierarchyGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listUserHierarchyGroupsOperation()),
  );

/** Retrieves a paginated list of notifications for a specific user, including the notification status for that user. */
export const makeListUserNotifications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listUserNotificationsOperation()),
  );

/** Lists proficiencies associated with a user. This call returns one page. Use listUserProficienciesPages to read subsequent pages. */
export const makeListUserProficiencies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listUserProficienciesOperation()),
  );

/** Provides summary information about the users for the specified Connect Customer instance. This call returns one page. Use listUsersPages to read subsequent pages. */
export const makeListUsers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listUsersOperation()),
  );

/** Returns all the available versions for the specified Connect Customer instance and view identifier. This call returns one page. Use listViewVersionsPages to read subsequent pages. */
export const makeListViewVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listViewVersionsOperation()),
  );

/** Returns views in the given instance. This call returns one page. Use listViewsPages to read subsequent pages. */
export const makeListViews = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listViewsOperation()),
  );

/** Lists media assets (such as logos) associated with a workspace. */
export const makeListWorkspaceMedia = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listWorkspaceMediaOperation()),
  );

/** Lists the page configurations in a workspace, including the views assigned to each page. This call returns one page. Use listWorkspacePagesPages to read subsequent pages. */
export const makeListWorkspacePages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listWorkspacePagesOperation()),
  );

/** Lists the workspaces in an Amazon Connect instance. This call returns one page. Use listWorkspacesPages to read subsequent pages. */
export const makeListWorkspaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(listWorkspacesOperation()),
  );

/** Initiates silent monitoring of a contact. The Contact Control Panel (CCP) of the user specified by userId will be set to silent monitoring mode on the contact. */
export const makeMonitorContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(monitorContactOperation()),
  );

/** Pauses an ongoing task or email contact. Success means AWS accepted the request. */
export const makePauseContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(pauseContactOperation()),
  );

/** Changes the current status of a user or agent in Connect Customer. If the agent is currently handling a contact, this sets the agent's next status. Success means AWS accepted the request. */
export const makePutUserStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(putUserStatusOperation()),
  );

/** Releases a phone number previously claimed to a Connect Customer instance or traffic distribution group. You can call this API only in the Amazon Web Services Region where the number was claimed. Success means AWS accepted the request. */
export const makeReleasePhoneNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(releasePhoneNumberOperation()),
  );

/** Replicates a Connect Customer instance in the specified Amazon Web Services Region and copies configuration information for Connect Customer resources across Amazon Web Services Regions. */
export const makeReplicateInstance = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(replicateInstanceOperation()),
  );

/** Resumes a task or email contact in a paused state. Success means AWS accepted the request. */
export const makeResumeContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(resumeContactOperation()),
  );

/** When a contact is being recorded, and the recording has been suspended using SuspendContactRecording, this API resumes recording whatever recording is selected in the flow configuration: call, screen, or both. If only call recording or only screen recording is enabled, then it would resume. Success means AWS accepted the request. */
export const makeResumeContactRecording = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(resumeContactRecordingOperation()),
  );

/** Searches AgentStatuses in a Connect Customer instance, with optional filtering. This call returns one page. Use searchAgentStatusesPages to read subsequent pages. */
export const makeSearchAgentStatuses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchAgentStatusesOperation()),
  );

/** Searches for analytics dashboards in the specified Connect Customer instance using search criteria and optional tag-based filters. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use searchAnalyticsDashboardsPages to read subsequent pages. */
export const makeSearchAnalyticsDashboards = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchAnalyticsDashboardsOperation()),
  );

/** Searches for analytics widgets in the specified Connect Customer instance using search criteria and optional tag-based filters. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use searchAnalyticsWidgetsPages to read subsequent pages. */
export const makeSearchAnalyticsWidgets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchAnalyticsWidgetsOperation()),
  );

/** Searches for available phone numbers that you can claim to your Connect Customer instance or traffic distribution group. If the provided TargetArn is a traffic distribution group, you can call this API in both Amazon Web Services Regions associated with the traffic distribution group. This call returns one page. Use searchAvailablePhoneNumbersPages to read subsequent pages. */
export const makeSearchAvailablePhoneNumbers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchAvailablePhoneNumbersOperation()),
  );

/** Searches contact evaluations in a Connect Customer instance, with optional filtering. */
export const makeSearchContactEvaluations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchContactEvaluationsOperation()),
  );

/** Searches the flow modules in a Connect Customer instance, with optional filtering. This call returns one page. Use searchContactFlowModulesPages to read subsequent pages. */
export const makeSearchContactFlowModules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchContactFlowModulesOperation()),
  );

/** Searches the flows in a Connect Customer instance, with optional filtering. This call returns one page. Use searchContactFlowsPages to read subsequent pages. */
export const makeSearchContactFlows = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchContactFlowsOperation()),
  );

/** Searches contacts in a Connect Customer instance. This call returns one page. Use searchContactsPages to read subsequent pages. */
export const makeSearchContacts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchContactsOperation()),
  );

/** Searches for data tables based on the table's ID, name, and description. In the future, this operation can support searching on attribute names and possibly primary values. Follows other search operations closely and supports both search criteria and filters. This call returns one page. Use searchDataTablesPages to read subsequent pages. */
export const makeSearchDataTables = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchDataTablesOperation()),
  );

/** Searches email address in an instance, with optional filtering. */
export const makeSearchEmailAddresses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchEmailAddressesOperation()),
  );

/** Searches evaluation forms in a Connect Customer instance, with optional filtering. */
export const makeSearchEvaluationForms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchEvaluationFormsOperation()),
  );

/** Searches the hours of operation overrides. This call returns one page. Use searchHoursOfOperationOverridesPages to read subsequent pages. */
export const makeSearchHoursOfOperationOverrides = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      searchHoursOfOperationOverridesOperation(),
    ),
  );

/** Searches the hours of operation in a Connect Customer instance, with optional filtering. This call returns one page. Use searchHoursOfOperationsPages to read subsequent pages. */
export const makeSearchHoursOfOperations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchHoursOfOperationsOperation()),
  );

/** Searches for metrics in the specified Connect Customer instance using search criteria and optional tag-based filters. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use searchMetricsPages to read subsequent pages. */
export const makeSearchMetrics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchMetricsOperation()),
  );

/** Searches for notifications based on specified criteria and filters. Returns a paginated list of notifications matching the search parameters, ordered by descending creation time. Supports filtering by content and tags. */
export const makeSearchNotifications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchNotificationsOperation()),
  );

/** Searches predefined attributes that meet certain criteria. A predefined attribute is made up of a name and a value. You can use predefined attributes for: This call returns one page. Use searchPredefinedAttributesPages to read subsequent pages. */
export const makeSearchPredefinedAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchPredefinedAttributesOperation()),
  );

/** Searches prompts in a Connect Customer instance, with optional filtering. This call returns one page. Use searchPromptsPages to read subsequent pages. */
export const makeSearchPrompts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchPromptsOperation()),
  );

/** Searches queues in a Connect Customer instance, with optional filtering. This call returns one page. Use searchQueuesPages to read subsequent pages. */
export const makeSearchQueues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchQueuesOperation()),
  );

/** Searches quick connects in a Connect Customer instance, with optional filtering. This call returns one page. Use searchQuickConnectsPages to read subsequent pages. */
export const makeSearchQuickConnects = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchQuickConnectsOperation()),
  );

/** Searches tags used in a Connect Customer instance using optional search criteria. This call returns one page. Use searchResourceTagsPages to read subsequent pages. */
export const makeSearchResourceTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchResourceTagsOperation()),
  );

/** Searches routing profiles in a Connect Customer instance, with optional filtering. This call returns one page. Use searchRoutingProfilesPages to read subsequent pages. */
export const makeSearchRoutingProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchRoutingProfilesOperation()),
  );

/** Searches rules in a Connect Customer instance, with optional filtering. This call returns one page. Use searchRulesPages to read subsequent pages. */
export const makeSearchRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchRulesOperation()),
  );

/** Searches security profiles in a Connect Customer instance, with optional filtering. This call returns one page. Use searchSecurityProfilesPages to read subsequent pages. */
export const makeSearchSecurityProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchSecurityProfilesOperation()),
  );

/** Searches for test cases in the specified Amazon Connect instance, with optional filtering. This call returns one page. Use searchTestCasesPages to read subsequent pages. */
export const makeSearchTestCases = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchTestCasesOperation()),
  );

/** Searches UserHierarchyGroups in a Connect Customer instance, with optional filtering. This call returns one page. Use searchUserHierarchyGroupsPages to read subsequent pages. */
export const makeSearchUserHierarchyGroups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchUserHierarchyGroupsOperation()),
  );

/** Searches users in a Connect Customer instance, with optional filtering. This call returns one page. Use searchUsersPages to read subsequent pages. */
export const makeSearchUsers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchUsersOperation()),
  );

/** Searches views based on name, description, or tags. This call returns one page. Use searchViewsPages to read subsequent pages. */
export const makeSearchViews = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchViewsOperation()),
  );

/** Searches for vocabularies within a specific Connect Customer instance using State, NameStartsWith, and LanguageCode. This call returns one page. Use searchVocabulariesPages to read subsequent pages. */
export const makeSearchVocabularies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchVocabulariesOperation()),
  );

/** Searches for workspace associations with users or routing profiles based on various criteria. This call returns one page. Use searchWorkspaceAssociationsPages to read subsequent pages. */
export const makeSearchWorkspaceAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchWorkspaceAssociationsOperation()),
  );

/** Searches workspaces based on name, description, visibility, or tags. This call returns one page. Use searchWorkspacesPages to read subsequent pages. */
export const makeSearchWorkspaces = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(searchWorkspacesOperation()),
  );

/** Processes chat integration events from Amazon Web Services or external integrations to Connect Customer. A chat integration event includes: */
export const makeSendChatIntegrationEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(sendChatIntegrationEventOperation()),
  );

/** Send outbound email for outbound campaigns. For more information about outbound campaigns, see Set up Connect Customer outbound campaigns. Success means AWS accepted the request. */
export const makeSendOutboundEmail = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(sendOutboundEmailOperation()),
  );

/** Sends an outbound web notification to a customer's web browser for outbound campaigns. For more information about outbound campaigns, see Set up Connect Customer outbound campaigns. Success means AWS accepted the request. */
export const makeSendOutboundWebNotification = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(sendOutboundWebNotificationOperation()),
  );

/** Starts a chat contact with an AI agent. */
export const makeStartAssistantContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(startAssistantContactOperation()),
  );

/** Provides a pre-signed Amazon S3 URL in response for uploading your content. */
export const makeStartAttachedFileUpload = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(startAttachedFileUploadOperation()),
  );

/** Initiates a flow to start a new chat for the customer. Response of this API provides a token required to obtain credentials from the CreateParticipantConnection API in the Connect Customer Participant Service. */
export const makeStartChatContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(startChatContactOperation()),
  );

/** Starts a Contact Lens post-call analytics job for the specified contact. This API runs Conversational Analytics post-contact analysis on a voice recording that is already attached to the contact, generating transcription, sentiment analysis, redaction, and summarization results based on the provided configuration. */
export const makeStartContactConversationalAnalyticsJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      startContactConversationalAnalyticsJobOperation(),
    ),
  );

/** Starts an empty evaluation in the specified Connect Customer instance, using the given evaluation form for the particular contact. The evaluation form version used for the contact evaluation corresponds to the currently activated version. If no version is activated for the evaluation form, the contact evaluation cannot be started. */
export const makeStartContactEvaluation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(startContactEvaluationOperation()),
  );

/** Enables in-flight message processing for an ongoing chat session. Message processing will stay active for the rest of the chat, even if an individual contact segment ends. Success means AWS accepted the request. */
export const makeStartContactMediaProcessing = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(startContactMediaProcessingOperation()),
  );

/** Starts recording the contact: Success means AWS accepted the request. */
export const makeStartContactRecording = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(startContactRecordingOperation()),
  );

/** Initiates real-time message streaming for a new chat contact. */
export const makeStartContactStreaming = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(startContactStreamingOperation()),
  );

/** Creates an inbound email contact and initiates a flow to start the email contact for the customer. Response of this API provides the ContactId of the email contact created. */
export const makeStartEmailContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(startEmailContactOperation()),
  );

/** Starts an asynchronous validation process for an evaluation form version in the specified Connect Customer instance. The validation first performs structural checks on the form content (such as verifying required fields, valid scoring configuration, and correct conditional logic), then asynchronously analyzes questions configured for generative AI evaluation against a set of best practices. Use GetEvaluationFormValidation to retrieve the status and results once the validation completes. */
export const makeStartEvaluationFormValidation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(startEvaluationFormValidationOperation()),
  );

/** Initiates a new outbound SMS or WhatsApp contact to a customer. Response of this API provides the ContactId of the outbound SMS or WhatsApp contact created. */
export const makeStartOutboundChatContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(startOutboundChatContactOperation()),
  );

/** Initiates a flow to send an agent reply or outbound email contact (created from the CreateContact API) to a customer. */
export const makeStartOutboundEmailContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(startOutboundEmailContactOperation()),
  );

/** Places an outbound call to a contact, and then initiates the flow. It performs the actions in the flow that's specified (in ContactFlowId). */
export const makeStartOutboundVoiceContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(startOutboundVoiceContactOperation()),
  );

/** Starts screen sharing for a contact. For more information about screen sharing, see Set up in-app, web, video calling, and screen sharing capabilities in the Connect Customer Administrator Guide. Success means AWS accepted the request. */
export const makeStartScreenSharing = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(startScreenSharingOperation()),
  );

/** Initiates a flow to start a new task contact. For more information about task contacts, see Concepts: Tasks in Connect Customer in the Connect Customer Administrator Guide. */
export const makeStartTaskContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(startTaskContactOperation()),
  );

/** Starts executing a published test case. */
export const makeStartTestCaseExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(startTestCaseExecutionOperation()),
  );

/** Places an inbound in-app, web, or video call to a contact, and then initiates the flow. It performs the actions in the flow that are specified (in ContactFlowId) and present in the Connect Customer instance (specified as InstanceId). */
export const makeStartWebRTCContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(startWebRTCContactOperation()),
  );

/** Ends the specified contact. Use this API to stop queued callbacks. It does not work for voice contacts that use the following initiation methods: Success means AWS accepted the request. */
export const makeStopContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(stopContactOperation()),
  );

/** Stops in-flight message processing for an ongoing chat session. Success means AWS accepted the request. */
export const makeStopContactMediaProcessing = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(stopContactMediaProcessingOperation()),
  );

/** Stops recording a call when a contact is being recorded. StopContactRecording is a one-time action. If you use StopContactRecording to stop recording an ongoing call, you can't use StartContactRecording to restart it. For scenarios where the recording has started and you want to suspend it for sensitive information (for example, to collect a credit card number), and then restart it, use SuspendContactRecording and ResumeContactRecording. Success means AWS accepted the request. */
export const makeStopContactRecording = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(stopContactRecordingOperation()),
  );

/** Ends message streaming on a specified contact. To restart message streaming on that contact, call the StartContactStreaming API. Success means AWS accepted the request. */
export const makeStopContactStreaming = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(stopContactStreamingOperation()),
  );

/** Stops a running test execution. Success means AWS accepted the request. */
export const makeStopTestCaseExecution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(stopTestCaseExecutionOperation()),
  );

/** Submits a contact evaluation in the specified Connect Customer instance. Answers included in the request are merged with existing answers for the given evaluation. If no answers or notes are passed, the evaluation is submitted with the existing answers and notes. You can delete an answer or note by passing an empty object ({}) to the question identifier. */
export const makeSubmitContactEvaluation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(submitContactEvaluationOperation()),
  );

/** When a contact is being recorded, this API suspends recording whatever is selected in the flow configuration: call (IVR or agent), screen, or both. If only call recording or only screen recording is enabled, then it would be suspended. For example, you might suspend the screen recording while collecting sensitive information, such as a credit card number. Then use ResumeContactRecording to restart recording the screen. Success means AWS accepted the request. */
export const makeSuspendContactRecording = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(suspendContactRecordingOperation()),
  );

/** Adds the specified tags to the contact resource. For more information about this API is used, see Set up granular billing for a detailed view of your Connect Customer usage. Success means AWS accepted the request. */
export const makeTagContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(tagContactOperation()),
  );

/** Adds the specified tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(tagResourceOperation()),
  );

/** Transfers TASK or EMAIL contacts from one agent or queue to another agent or queue at any point after a contact is created. You can transfer a contact to another queue by providing the flow which orchestrates the contact to the destination queue. This gives you more control over contact handling and helps you adhere to the service level agreement (SLA) guaranteed to your customers. */
export const makeTransferContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(transferContactOperation()),
  );

/** Removes the specified tags from the contact resource. For more information about this API is used, see Set up granular billing for a detailed view of your Connect Customer usage. Success means AWS accepted the request. */
export const makeUntagContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(untagContactOperation()),
  );

/** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(untagResourceOperation()),
  );

/** Updates agent status. Success means AWS accepted the request. */
export const makeUpdateAgentStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateAgentStatusOperation()),
  );

/** Updates the content of an analytics dashboard in the specified Connect Customer instance: its data segments, filters, filter options, template, and widgets. To update the name, description, status, or owner, use UpdateAnalyticsDashboardMetadata. Success means AWS accepted the request. */
export const makeUpdateAnalyticsDashboardContent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      updateAnalyticsDashboardContentOperation(),
    ),
  );

/** Updates the name, description, status, and owner of an analytics dashboard in the specified Connect Customer instance. To update the widgets, filters, or data segments, use UpdateAnalyticsDashboardContent. Success means AWS accepted the request. */
export const makeUpdateAnalyticsDashboardMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      updateAnalyticsDashboardMetadataOperation(),
    ),
  );

/** Updates the presentation and metric configuration of an analytics widget in the specified Connect Customer instance. To update the name, description, or status, use UpdateAnalyticsWidgetMetadata. Success means AWS accepted the request. */
export const makeUpdateAnalyticsWidgetContent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateAnalyticsWidgetContentOperation()),
  );

/** Updates the name, description, and status of an analytics widget in the specified Connect Customer instance. To update the presentation or the metrics, use UpdateAnalyticsWidgetContent. Success means AWS accepted the request. */
export const makeUpdateAnalyticsWidgetMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateAnalyticsWidgetMetadataOperation()),
  );

/** Updates the attached files configuration for the specified Connect Customer instance and attachment scope. */
export const makeUpdateAttachedFilesConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      updateAttachedFilesConfigurationOperation(),
    ),
  );

/** This API is in preview release for Connect Customer and is subject to change. To request access to this API, contact Amazon Web Services Support. Success means AWS accepted the request. */
export const makeUpdateAuthenticationProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateAuthenticationProfileOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
export const makeUpdateContact = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateContactOperation()),
  );

/** Creates or updates user-defined contact attributes associated with the specified contact. Success means AWS accepted the request. */
export const makeUpdateContactAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateContactAttributesOperation()),
  );

/** Updates details about a contact evaluation in the specified Connect Customer instance. A contact evaluation must be in draft state. Answers included in the request are merged with existing answers for the given evaluation. An answer or note can be deleted by passing an empty object ({}) to the question identifier. */
export const makeUpdateContactEvaluation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateContactEvaluationOperation()),
  );

/** Updates the name, description, or flow version associated with an alias. Success means AWS accepted the request. */
export const makeUpdateContactFlowAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateContactFlowAliasOperation()),
  );

/** Updates the specified flow. Success means AWS accepted the request. */
export const makeUpdateContactFlowContent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateContactFlowContentOperation()),
  );

/** Updates metadata about specified flow. Success means AWS accepted the request. */
export const makeUpdateContactFlowMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateContactFlowMetadataOperation()),
  );

/** Updates a specific Aliases metadata, including the version it’s tied to, it’s name, and description. Success means AWS accepted the request. */
export const makeUpdateContactFlowModuleAlias = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateContactFlowModuleAliasOperation()),
  );

/** Updates specified flow module for the specified Connect Customer instance. Success means AWS accepted the request. */
export const makeUpdateContactFlowModuleContent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      updateContactFlowModuleContentOperation(),
    ),
  );

/** Updates metadata about specified flow module. Success means AWS accepted the request. */
export const makeUpdateContactFlowModuleMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      updateContactFlowModuleMetadataOperation(),
    ),
  );

/** The name of the flow. Success means AWS accepted the request. */
export const makeUpdateContactFlowName = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateContactFlowNameOperation()),
  );

/** Updates routing priority and age on the contact (QueuePriority and QueueTimeAdjustmentInSeconds). These properties can be used to change a customer's position in the queue. For example, you can move a contact to the back of the queue by setting a lower routing priority relative to other contacts in queue; or you can move a contact to the front of the queue by increasing the routing age which will make the contact look artificially older and therefore higher up in the first-in-first-out routing order. Note that adjusting the routing age of a contact affects only its position in queue, and not its actual queue wait time as reported through metrics. These properties can also be updated by using the Set routing priority / age flow block. Success means AWS accepted the request. */
export const makeUpdateContactRoutingData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateContactRoutingDataOperation()),
  );

/** Updates the scheduled time of a task contact that is already scheduled. Success means AWS accepted the request. */
export const makeUpdateContactSchedule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateContactScheduleOperation()),
  );

/** Updates the task template association on an existing task contact. You can update the task template on a contact before assignment to support tasks that are created without a template (for example Rules or disconnect flows) or change the agent interaction form to represent the latest task data (for example an initial request that was submitted as a refund gets updated to an account cancellation and requires a new template). Success means AWS accepted the request. */
export const makeUpdateContactTaskTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateContactTaskTemplateOperation()),
  );

/** Updates the cross-region routing configuration for an Amazon Connect Global Resiliency instance enabled for global routing. When invoked with IsolatedAll set to true, this operation disables cross-region routing, meaning contacts originating in one Region will no longer be routed to agents in another Region. Success means AWS accepted the request. */
export const makeUpdateCrossRegionRouting = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateCrossRegionRoutingOperation()),
  );

/** Updates all properties for an attribute using all properties from CreateDataTableAttribute. There are no other granular update endpoints. It does not act as a patch operation - all properties must be provided. System managed attributes are not mutable by customers. Changing an attribute's validation does not invalidate existing values since validation only runs when values are created or updated. */
export const makeUpdateDataTableAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateDataTableAttributeOperation()),
  );

/** Updates the metadata properties of a data table. Accepts all fields similar to CreateDataTable, except for fields and tags. There are no other granular update endpoints. It does not act as a patch operation - all properties must be provided or defaults will be used. Fields follow the same requirements as CreateDataTable. */
export const makeUpdateDataTableMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateDataTableMetadataOperation()),
  );

/** Updates the primary values for a record. This operation affects all existing values that are currently associated to the record and its primary values. Users that have restrictions on attributes and/or primary values are not authorized to use this endpoint. The combination of new primary values must be unique within the table. */
export const makeUpdateDataTablePrimaryValues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateDataTablePrimaryValuesOperation()),
  );

/** Updates an email address metadata. For more information about email addresses, see Create email addresses in the Connect Customer Administrator Guide. */
export const makeUpdateEmailAddressMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateEmailAddressMetadataOperation()),
  );

/** Updates details about a specific evaluation form version in the specified Connect Customer instance. Question and section identifiers cannot be duplicated within the same evaluation form. */
export const makeUpdateEvaluationForm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateEvaluationFormOperation()),
  );

/** Updates an extraction definition in the specified Connect Customer instance. Success means AWS accepted the request. */
export const makeUpdateExtractionDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateExtractionDefinitionOperation()),
  );

/** Updates the hours of operation. Success means AWS accepted the request. */
export const makeUpdateHoursOfOperation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateHoursOfOperationOperation()),
  );

/** Update the hours of operation override. Success means AWS accepted the request. */
export const makeUpdateHoursOfOperationOverride = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      updateHoursOfOperationOverrideOperation(),
    ),
  );

/** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
export const makeUpdateInstanceAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateInstanceAttributeOperation()),
  );

/** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
export const makeUpdateInstanceStorageConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateInstanceStorageConfigOperation()),
  );

/** Updates the calculation, unit, and/or trend indicator of an existing metric in the specified Connect Customer instance. Success means AWS accepted the request. */
export const makeUpdateMetricContent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateMetricContentOperation()),
  );

/** Updates the name and/or description of an existing metric in the specified Connect Customer instance. Success means AWS accepted the request. */
export const makeUpdateMetricMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateMetricMetadataOperation()),
  );

/** Updates the localized content of an existing notification. This operation applies to all users for whom the notification was sent. Success means AWS accepted the request. */
export const makeUpdateNotificationContent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateNotificationContentOperation()),
  );

/** Updates the draft outbound email message for a contact. Use this operation to save changes to an in-progress outbound email reply before you send it. This operation applies only to contacts with an OUTBOUND or AGENT_REPLY initiation method; it isn't supported for flow-initiated emails. */
export const makeUpdateOutboundEmailContactMessage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      updateOutboundEmailContactMessageOperation(),
    ),
  );

/** Instructs Connect Customer to resume the authentication process. The subsequent actions depend on the request body contents: Success means AWS accepted the request. */
export const makeUpdateParticipantAuthentication = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      updateParticipantAuthenticationOperation(),
    ),
  );

/** Updates timeouts for when human chat participants are to be considered idle, and when agents are automatically disconnected from a chat due to idleness. You can set four timers: Success means AWS accepted the request. */
export const makeUpdateParticipantRoleConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateParticipantRoleConfigOperation()),
  );

/** Updates your claimed phone number from its current Connect Customer instance or traffic distribution group to another Connect Customer instance or traffic distribution group in the same Amazon Web Services Region. */
export const makeUpdatePhoneNumber = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updatePhoneNumberOperation()),
  );

/** Updates a phone number’s metadata. Success means AWS accepted the request. */
export const makeUpdatePhoneNumberMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updatePhoneNumberMetadataOperation()),
  );

/** Updates a predefined attribute for the specified Connect Customer instance. A predefined attribute is made up of a name and a value. Success means AWS accepted the request. */
export const makeUpdatePredefinedAttribute = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updatePredefinedAttributeOperation()),
  );

/** Updates a prompt. */
export const makeUpdatePrompt = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updatePromptOperation()),
  );

/** Updates the hours of operation for the specified queue. Success means AWS accepted the request. */
export const makeUpdateQueueHoursOfOperation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateQueueHoursOfOperationOperation()),
  );

/** Updates the maximum number of contacts allowed in a queue before it is considered full. Success means AWS accepted the request. */
export const makeUpdateQueueMaxContacts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateQueueMaxContactsOperation()),
  );

/** Updates the name and description of a queue. At least Name or Description must be provided. Success means AWS accepted the request. */
export const makeUpdateQueueName = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateQueueNameOperation()),
  );

/** Updates the outbound caller ID name, number, and outbound whisper flow for a specified queue. Success means AWS accepted the request. */
export const makeUpdateQueueOutboundCallerConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      updateQueueOutboundCallerConfigOperation(),
    ),
  );

/** Updates the outbound email address Id for a specified queue. Success means AWS accepted the request. */
export const makeUpdateQueueOutboundEmailConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      updateQueueOutboundEmailConfigOperation(),
    ),
  );

/** Updates the status of the queue. Success means AWS accepted the request. */
export const makeUpdateQueueStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateQueueStatusOperation()),
  );

/** Updates the configuration settings for the specified quick connect. Success means AWS accepted the request. */
export const makeUpdateQuickConnectConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateQuickConnectConfigOperation()),
  );

/** Updates the name and description of a quick connect. The request accepts the following data in JSON format. At least Name or Description must be provided. Success means AWS accepted the request. */
export const makeUpdateQuickConnectName = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateQuickConnectNameOperation()),
  );

/** Whether agents with this routing profile will have their routing order calculated based on time since their last inbound contact or longest idle time. Success means AWS accepted the request. */
export const makeUpdateRoutingProfileAgentAvailabilityTimer = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      updateRoutingProfileAgentAvailabilityTimerOperation(),
    ),
  );

/** Updates the channels that agents can handle in the Contact Control Panel (CCP) for a routing profile. Success means AWS accepted the request. */
export const makeUpdateRoutingProfileConcurrency = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      updateRoutingProfileConcurrencyOperation(),
    ),
  );

/** Updates the default outbound queue of a routing profile. Success means AWS accepted the request. */
export const makeUpdateRoutingProfileDefaultOutboundQueue = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(
      updateRoutingProfileDefaultOutboundQueueOperation(),
    ),
  );

/** Updates the name and description of a routing profile. The request accepts the following data in JSON format. At least Name or Description must be provided. Success means AWS accepted the request. */
export const makeUpdateRoutingProfileName = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateRoutingProfileNameOperation()),
  );

/** Updates the properties associated with a set of queues for a routing profile. Success means AWS accepted the request. */
export const makeUpdateRoutingProfileQueues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateRoutingProfileQueuesOperation()),
  );

/** Updates a rule for the specified Connect Customer instance. Success means AWS accepted the request. */
export const makeUpdateRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateRuleOperation()),
  );

/** Updates a security profile. Success means AWS accepted the request. */
export const makeUpdateSecurityProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateSecurityProfileOperation()),
  );

/** Updates details about a specific task template in the specified Connect Customer instance. This operation does not support partial updates. Instead it does a full update of template content. */
export const makeUpdateTaskTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateTaskTemplateOperation()),
  );

/** Updates any of the metadata for a test case, such as the name, description, and status or content of an existing test case. This API doesn't allow customers to update the tags of the test case resource for the specified Amazon Connect instance. Success means AWS accepted the request. */
export const makeUpdateTestCase = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateTestCaseOperation()),
  );

/** Updates the traffic distribution for a given traffic distribution group. Success means AWS accepted the request. */
export const makeUpdateTrafficDistribution = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateTrafficDistributionOperation()),
  );

/** Updates the configuration settings for the specified user, including per-channel auto-accept and after contact work (ACW) timeout settings. Success means AWS accepted the request. */
export const makeUpdateUserConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateUserConfigOperation()),
  );

/** Assigns the specified hierarchy group to the specified user. Success means AWS accepted the request. */
export const makeUpdateUserHierarchy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateUserHierarchyOperation()),
  );

/** Updates the name of the user hierarchy group. Success means AWS accepted the request. */
export const makeUpdateUserHierarchyGroupName = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateUserHierarchyGroupNameOperation()),
  );

/** Updates the user hierarchy structure: add, remove, and rename user hierarchy levels. Success means AWS accepted the request. */
export const makeUpdateUserHierarchyStructure = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateUserHierarchyStructureOperation()),
  );

/** Updates the identity information for the specified user. Success means AWS accepted the request. */
export const makeUpdateUserIdentityInfo = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateUserIdentityInfoOperation()),
  );

/** Updates the status of a notification for a specific user, such as marking it as read or hidden. Users can only update notification status for notifications that have been sent to them. READ status deprioritizes the notification and greys it out, while HIDDEN status removes it from the notification widget. Success means AWS accepted the request. */
export const makeUpdateUserNotificationStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateUserNotificationStatusOperation()),
  );

/** Updates the phone configuration settings for the specified user. Success means AWS accepted the request. */
export const makeUpdateUserPhoneConfig = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateUserPhoneConfigOperation()),
  );

/** Updates the properties associated with the proficiencies of a user. Success means AWS accepted the request. */
export const makeUpdateUserProficiencies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateUserProficienciesOperation()),
  );

/** Assigns the specified routing profile to the specified user. Success means AWS accepted the request. */
export const makeUpdateUserRoutingProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateUserRoutingProfileOperation()),
  );

/** Assigns the specified security profiles to the specified user. Success means AWS accepted the request. */
export const makeUpdateUserSecurityProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateUserSecurityProfilesOperation()),
  );

/** Updates the view content of the given view identifier in the specified Connect Customer instance. */
export const makeUpdateViewContent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateViewContentOperation()),
  );

/** Updates the view metadata. Note that either Name or Description must be provided. Success means AWS accepted the request. */
export const makeUpdateViewMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateViewMetadataOperation()),
  );

/** Updates the metadata of a workspace, such as its name and description. Success means AWS accepted the request. */
export const makeUpdateWorkspaceMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateWorkspaceMetadataOperation()),
  );

/** Updates the configuration of a page in a workspace, including the associated view and input data. Success means AWS accepted the request. */
export const makeUpdateWorkspacePage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateWorkspacePageOperation()),
  );

/** Updates the theme configuration for a workspace, including colors and styling. Success means AWS accepted the request. */
export const makeUpdateWorkspaceTheme = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateWorkspaceThemeOperation()),
  );

/** Updates the visibility setting of a workspace. The setting controls whether the workspace is available to all users, only to assigned users and routing profiles, to end customers who sign in with a customer profile, or to no one. Success means AWS accepted the request. */
export const makeUpdateWorkspaceVisibility = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(connectService)(updateWorkspaceVisibilityOperation()),
  );

/** The makeConnectClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeConnectClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(connectService);
  const bindOperationPages = aws.bindOperationPages(connectService);
  const evaluateDataTableValuesOperationDefinition =
    evaluateDataTableValuesOperation();
  const getCurrentMetricDataOperationDefinition =
    getCurrentMetricDataOperation();
  const getCurrentUserDataOperationDefinition = getCurrentUserDataOperation();
  const getMetricDataOperationDefinition = getMetricDataOperation();
  const getMetricDataV2OperationDefinition = getMetricDataV2Operation();
  const listAgentStatusesOperationDefinition = listAgentStatusesOperation();
  const listAnalyticsDashboardsOperationDefinition =
    listAnalyticsDashboardsOperation();
  const listAnalyticsWidgetsOperationDefinition =
    listAnalyticsWidgetsOperation();
  const listApprovedOriginsOperationDefinition = listApprovedOriginsOperation();
  const listAttachedFilesConfigurationsOperationDefinition =
    listAttachedFilesConfigurationsOperation();
  const listAuthenticationProfilesOperationDefinition =
    listAuthenticationProfilesOperation();
  const listBotsOperationDefinition = listBotsOperation();
  const listChildHoursOfOperationsOperationDefinition =
    listChildHoursOfOperationsOperation();
  const listContactEvaluationsOperationDefinition =
    listContactEvaluationsOperation();
  const listContactFlowAliasesOperationDefinition =
    listContactFlowAliasesOperation();
  const listContactFlowModuleAliasesOperationDefinition =
    listContactFlowModuleAliasesOperation();
  const listContactFlowModuleVersionsOperationDefinition =
    listContactFlowModuleVersionsOperation();
  const listContactFlowModulesOperationDefinition =
    listContactFlowModulesOperation();
  const listContactFlowVersionsOperationDefinition =
    listContactFlowVersionsOperation();
  const listContactFlowsOperationDefinition = listContactFlowsOperation();
  const listContactReferencesOperationDefinition =
    listContactReferencesOperation();
  const listDataTableAttributesOperationDefinition =
    listDataTableAttributesOperation();
  const listDataTablePrimaryValuesOperationDefinition =
    listDataTablePrimaryValuesOperation();
  const listDataTableValuesOperationDefinition = listDataTableValuesOperation();
  const listDataTablesOperationDefinition = listDataTablesOperation();
  const listDefaultVocabulariesOperationDefinition =
    listDefaultVocabulariesOperation();
  const listEntitySecurityProfilesOperationDefinition =
    listEntitySecurityProfilesOperation();
  const listEvaluationFormAIVersionsOperationDefinition =
    listEvaluationFormAIVersionsOperation();
  const listEvaluationFormVersionsOperationDefinition =
    listEvaluationFormVersionsOperation();
  const listEvaluationFormsOperationDefinition = listEvaluationFormsOperation();
  const listExtractionDefinitionsOperationDefinition =
    listExtractionDefinitionsOperation();
  const listFlowAssociationsOperationDefinition =
    listFlowAssociationsOperation();
  const listHoursOfOperationOverridesOperationDefinition =
    listHoursOfOperationOverridesOperation();
  const listHoursOfOperationsOperationDefinition =
    listHoursOfOperationsOperation();
  const listInstanceAttributesOperationDefinition =
    listInstanceAttributesOperation();
  const listInstanceStorageConfigsOperationDefinition =
    listInstanceStorageConfigsOperation();
  const listInstancesOperationDefinition = listInstancesOperation();
  const listIntegrationAssociationsOperationDefinition =
    listIntegrationAssociationsOperation();
  const listLambdaFunctionsOperationDefinition = listLambdaFunctionsOperation();
  const listLexBotsOperationDefinition = listLexBotsOperation();
  const listMetricsOperationDefinition = listMetricsOperation();
  const listPhoneNumbersOperationDefinition = listPhoneNumbersOperation();
  const listPhoneNumbersV2OperationDefinition = listPhoneNumbersV2Operation();
  const listPredefinedAttributesOperationDefinition =
    listPredefinedAttributesOperation();
  const listPromptsOperationDefinition = listPromptsOperation();
  const listQueueQuickConnectsOperationDefinition =
    listQueueQuickConnectsOperation();
  const listQueuesOperationDefinition = listQueuesOperation();
  const listQuickConnectsOperationDefinition = listQuickConnectsOperation();
  const listRealtimeContactAnalysisSegmentsV2OperationDefinition =
    listRealtimeContactAnalysisSegmentsV2Operation();
  const listReplicationFindingsOperationDefinition =
    listReplicationFindingsOperation();
  const listRoutingProfileManualAssignmentQueuesOperationDefinition =
    listRoutingProfileManualAssignmentQueuesOperation();
  const listRoutingProfileQueuesOperationDefinition =
    listRoutingProfileQueuesOperation();
  const listRoutingProfilesOperationDefinition = listRoutingProfilesOperation();
  const listRulesOperationDefinition = listRulesOperation();
  const listSecurityKeysOperationDefinition = listSecurityKeysOperation();
  const listSecurityProfileAIAgentsOperationDefinition =
    listSecurityProfileAIAgentsOperation();
  const listSecurityProfileApplicationsOperationDefinition =
    listSecurityProfileApplicationsOperation();
  const listSecurityProfileFlowModulesOperationDefinition =
    listSecurityProfileFlowModulesOperation();
  const listSecurityProfilePermissionsOperationDefinition =
    listSecurityProfilePermissionsOperation();
  const listSecurityProfilesOperationDefinition =
    listSecurityProfilesOperation();
  const listTaskTemplatesOperationDefinition = listTaskTemplatesOperation();
  const listTestCasesOperationDefinition = listTestCasesOperation();
  const listTrafficDistributionGroupUsersOperationDefinition =
    listTrafficDistributionGroupUsersOperation();
  const listTrafficDistributionGroupsOperationDefinition =
    listTrafficDistributionGroupsOperation();
  const listUseCasesOperationDefinition = listUseCasesOperation();
  const listUserHierarchyGroupsOperationDefinition =
    listUserHierarchyGroupsOperation();
  const listUserProficienciesOperationDefinition =
    listUserProficienciesOperation();
  const listUsersOperationDefinition = listUsersOperation();
  const listViewVersionsOperationDefinition = listViewVersionsOperation();
  const listViewsOperationDefinition = listViewsOperation();
  const listWorkspacePagesOperationDefinition = listWorkspacePagesOperation();
  const listWorkspacesOperationDefinition = listWorkspacesOperation();
  const searchAgentStatusesOperationDefinition = searchAgentStatusesOperation();
  const searchAnalyticsDashboardsOperationDefinition =
    searchAnalyticsDashboardsOperation();
  const searchAnalyticsWidgetsOperationDefinition =
    searchAnalyticsWidgetsOperation();
  const searchAvailablePhoneNumbersOperationDefinition =
    searchAvailablePhoneNumbersOperation();
  const searchContactFlowModulesOperationDefinition =
    searchContactFlowModulesOperation();
  const searchContactFlowsOperationDefinition = searchContactFlowsOperation();
  const searchContactsOperationDefinition = searchContactsOperation();
  const searchDataTablesOperationDefinition = searchDataTablesOperation();
  const searchHoursOfOperationOverridesOperationDefinition =
    searchHoursOfOperationOverridesOperation();
  const searchHoursOfOperationsOperationDefinition =
    searchHoursOfOperationsOperation();
  const searchMetricsOperationDefinition = searchMetricsOperation();
  const searchPredefinedAttributesOperationDefinition =
    searchPredefinedAttributesOperation();
  const searchPromptsOperationDefinition = searchPromptsOperation();
  const searchQueuesOperationDefinition = searchQueuesOperation();
  const searchQuickConnectsOperationDefinition = searchQuickConnectsOperation();
  const searchResourceTagsOperationDefinition = searchResourceTagsOperation();
  const searchRoutingProfilesOperationDefinition =
    searchRoutingProfilesOperation();
  const searchRulesOperationDefinition = searchRulesOperation();
  const searchSecurityProfilesOperationDefinition =
    searchSecurityProfilesOperation();
  const searchTestCasesOperationDefinition = searchTestCasesOperation();
  const searchUserHierarchyGroupsOperationDefinition =
    searchUserHierarchyGroupsOperation();
  const searchUsersOperationDefinition = searchUsersOperation();
  const searchViewsOperationDefinition = searchViewsOperation();
  const searchVocabulariesOperationDefinition = searchVocabulariesOperation();
  const searchWorkspaceAssociationsOperationDefinition =
    searchWorkspaceAssociationsOperation();
  const searchWorkspacesOperationDefinition = searchWorkspacesOperation();
  return {
    /** Activates an evaluation form in the specified Connect Customer instance. After the evaluation form is activated, it is available to start new evaluations based on the form. */
    activateEvaluationForm: bindOperation(activateEvaluationFormOperation()),
    /** Associates the specified dataset for a Connect Customer instance with the target account. You can associate only one dataset in a single call. */
    associateAnalyticsDataSet: bindOperation(
      associateAnalyticsDataSetOperation(),
    ),
    /** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
    associateApprovedOrigin: bindOperation(associateApprovedOriginOperation()),
    /** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
    associateBot: bindOperation(associateBotOperation()),
    /** Associates a queued contact with an agent. Success means AWS accepted the request. */
    associateContactWithUser: bindOperation(
      associateContactWithUserOperation(),
    ),
    /** Associates an existing vocabulary as the default. Contact Lens for Connect Customer uses the vocabulary in post-call and real-time analysis sessions for the given language. Success means AWS accepted the request. */
    associateDefaultVocabulary: bindOperation(
      associateDefaultVocabularyOperation(),
    ),
    /** Associates an email address alias with an existing email address in a Connect Customer instance. This creates a forwarding relationship where emails sent to the alias email address are automatically forwarded to the primary email address. Success means AWS accepted the request. */
    associateEmailAddressAlias: bindOperation(
      associateEmailAddressAliasOperation(),
    ),
    /** Associates a connect resource to a flow. Success means AWS accepted the request. */
    associateFlow: bindOperation(associateFlowOperation()),
    /** Associates a set of hours of operations with another hours of operation. For more information about inheriting overrides from parent hours of operation, see Hours of operation overrides in the Administrator Guide. Success means AWS accepted the request. */
    associateHoursOfOperations: bindOperation(
      associateHoursOfOperationsOperation(),
    ),
    /** This API is in preview release for Connect Customer and is subject to change. */
    associateInstanceStorageConfig: bindOperation(
      associateInstanceStorageConfigOperation(),
    ),
    /** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
    associateLambdaFunction: bindOperation(associateLambdaFunctionOperation()),
    /** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
    associateLexBot: bindOperation(associateLexBotOperation()),
    /** Associates a flow with a phone number claimed to your Connect Customer instance. Success means AWS accepted the request. */
    associatePhoneNumberContactFlow: bindOperation(
      associatePhoneNumberContactFlowOperation(),
    ),
    /** Associates a set of email addresses with a queue to enable agents to select different "From" (system) email addresses when replying to inbound email contacts or initiating outbound email contacts. This allows agents to handle email contacts across different brands and business units within the same queue. Success means AWS accepted the request. */
    associateQueueEmailAddresses: bindOperation(
      associateQueueEmailAddressesOperation(),
    ),
    /** Associates a set of quick connects with a queue. Success means AWS accepted the request. */
    associateQueueQuickConnects: bindOperation(
      associateQueueQuickConnectsOperation(),
    ),
    /** Associates a set of queues with a routing profile. Success means AWS accepted the request. */
    associateRoutingProfileQueues: bindOperation(
      associateRoutingProfileQueuesOperation(),
    ),
    /** This API is in preview release for Connect Customer and is subject to change. */
    associateSecurityKey: bindOperation(associateSecurityKeyOperation()),
    /** Associate security profiles with an Entity in an Amazon Connect instance. Success means AWS accepted the request. */
    associateSecurityProfiles: bindOperation(
      associateSecurityProfilesOperation(),
    ),
    /** Associates an agent with a traffic distribution group. This API can be called only in the Region where the traffic distribution group is created. Success means AWS accepted the request. */
    associateTrafficDistributionGroupUser: bindOperation(
      associateTrafficDistributionGroupUserOperation(),
    ),
    /** Associates a set of proficiencies with a user. Success means AWS accepted the request. */
    associateUserProficiencies: bindOperation(
      associateUserProficienciesOperation(),
    ),
    /** Associates a workspace with one or more users or routing profiles, allowing them to access the workspace's configured views and pages. */
    associateWorkspace: bindOperation(associateWorkspaceOperation()),
    /** Associates a list of analytics datasets for a given Connect Customer instance to a target account. You can associate multiple datasets in a single call. */
    batchAssociateAnalyticsDataSet: bindOperation(
      batchAssociateAnalyticsDataSetOperation(),
    ),
    /** Creates values for attributes in a data table. The value may be a default or it may be associated with a primary value. The value must pass all customer defined validation as well as the default validation for the value type. The operation must conform to Batch Operation API Standards. Although the standard specifies that successful and failed entities are listed separately in the response, authorization fails if any primary values or attributes are unauthorized. The combination of primary values and the attribute name serve as the identifier for the individual item request. */
    batchCreateDataTableValue: bindOperation(
      batchCreateDataTableValueOperation(),
    ),
    /** Deletes multiple values from a data table. API users may delete values at any time. When deletion is requested from the admin website, a warning is shown alerting the user of the most recent time the attribute and its values were accessed. System managed values are not deletable by customers. */
    batchDeleteDataTableValue: bindOperation(
      batchDeleteDataTableValueOperation(),
    ),
    /** Retrieves multiple values from a data table without evaluating expressions. Returns the raw stored values along with metadata such as lock versions and modification timestamps. "Describe" is a deprecated term but is allowed to maintain consistency with existing operations. */
    batchDescribeDataTableValue: bindOperation(
      batchDescribeDataTableValueOperation(),
    ),
    /** Removes a list of analytics datasets associated with a given Connect Customer instance. You can disassociate multiple datasets in a single call. */
    batchDisassociateAnalyticsDataSet: bindOperation(
      batchDisassociateAnalyticsDataSetOperation(),
    ),
    /** Allows you to retrieve metadata about multiple attached files on an associated resource. Each attached file provided in the input list must be associated with the input AssociatedResourceArn. */
    batchGetAttachedFileMetadata: bindOperation(
      batchGetAttachedFileMetadataOperation(),
    ),
    /** Retrieve the flow associations for the given resources. */
    batchGetFlowAssociation: bindOperation(batchGetFlowAssociationOperation()),
    /** Only the Connect Customer outbound campaigns service principal is allowed to assume a role in your account and call this API. */
    batchPutContact: bindOperation(batchPutContactOperation()),
    /** Updates multiple data table values using all properties from BatchCreateDataTableValue. System managed values are not modifiable by customers. The operation requires proper lock versions to prevent concurrent modification conflicts. */
    batchUpdateDataTableValue: bindOperation(
      batchUpdateDataTableValueOperation(),
    ),
    /** Claims an available phone number to your Connect Customer instance or traffic distribution group. You can call this API only in the same Amazon Web Services Region where the Connect Customer instance or traffic distribution group was created. */
    claimPhoneNumber: bindOperation(claimPhoneNumberOperation()),
    /** Allows you to confirm that the attached file has been uploaded using the pre-signed URL provided in the StartAttachedFileUpload API. Success means AWS accepted the request. */
    completeAttachedFileUpload: bindOperation(
      completeAttachedFileUploadOperation(),
    ),
    /** Creates an agent status for the specified Connect Customer instance. */
    createAgentStatus: bindOperation(createAgentStatusOperation()),
    /** Creates an analytics dashboard for the specified Connect Customer instance. A dashboard contains data segments, optional filters and filter options, and a list of widgets. Each widget is either a link to a saved analytics widget or an inline widget that is defined in the dashboard itself. */
    createAnalyticsDashboard: bindOperation(
      createAnalyticsDashboardOperation(),
    ),
    /** Creates an analytics widget for the specified Connect Customer instance. A widget defines the metrics, groupings, data segments, filters, and presentation of a visualization. You can link a saved widget from one or more dashboards. */
    createAnalyticsWidget: bindOperation(createAnalyticsWidgetOperation()),
    /** Creates an attached file for a completed voice contact by copying a recording from a source S3 URI into Connect Customer managed storage. Use this API to attach voice recordings to contacts for downstream processing such as conversational analytics. */
    createAttachedFile: bindOperation(createAttachedFileOperation()),
    /** Creates an authorization code for the specified Connect Customer instance. The authorization code can be used to establish a session with scoped permissions defined by the specified scope parameters. */
    createAuthCode: bindOperation(createAuthCodeOperation()),
    /** Only the VOICE, EMAIL, and TASK channels are supported. */
    createContact: bindOperation(createContactOperation()),
    /** Creates a flow for the specified Connect Customer instance. */
    createContactFlow: bindOperation(createContactFlowOperation()),
    /** Creates a named alias that points to a specific version of a flow. */
    createContactFlowAlias: bindOperation(createContactFlowAliasOperation()),
    /** Creates a flow module for the specified Connect Customer instance. */
    createContactFlowModule: bindOperation(createContactFlowModuleOperation()),
    /** Creates a named alias that points to a specific version of a contact flow module. */
    createContactFlowModuleAlias: bindOperation(
      createContactFlowModuleAliasOperation(),
    ),
    /** Creates an immutable snapshot of a contact flow module, preserving its content and settings at a specific point in time for version control and rollback capabilities. */
    createContactFlowModuleVersion: bindOperation(
      createContactFlowModuleVersionOperation(),
    ),
    /** Publishes a new version of the flow provided. Versions are immutable and monotonically increasing. If the FlowContentSha256 provided is different from the FlowContentSha256 of the $LATEST published flow content, then an error is returned. */
    createContactFlowVersion: bindOperation(
      createContactFlowVersionOperation(),
    ),
    /** Creates a new data table with the specified properties. Supports the creation of all table properties except for attributes and values. A table with no attributes and values is a valid state for a table. The number of tables per instance is limited to 100 per instance. Customers can request an increase by using Amazon Web Services Service Quotas. */
    createDataTable: bindOperation(createDataTableOperation()),
    /** Adds an attribute to an existing data table. Creating a new primary attribute uses the empty value for the specified value type for all existing records. This should not affect uniqueness of published data tables since the existing primary values will already be unique. Creating attributes does not create any values. System managed tables may not allow customers to create new attributes. */
    createDataTableAttribute: bindOperation(
      createDataTableAttributeOperation(),
    ),
    /** Create new email address in the specified Connect Customer instance. For more information about email addresses, see Create email addresses in the Connect Customer Administrator Guide. */
    createEmailAddress: bindOperation(createEmailAddressOperation()),
    /** Creates an evaluation form in the specified Connect Customer instance. The form can be used to define questions related to agent performance, and create sections to organize such questions. Question and section identifiers cannot be duplicated within the same evaluation form. */
    createEvaluationForm: bindOperation(createEvaluationFormOperation()),
    /** Creates an extraction definition in the specified Connect Customer instance. An extraction definition specifies how structured data is extracted from customer interactions using generative AI, including the prompt hint that guides extraction and the behavior when a value cannot be found. */
    createExtractionDefinition: bindOperation(
      createExtractionDefinitionOperation(),
    ),
    /** Creates hours of operation. */
    createHoursOfOperation: bindOperation(createHoursOfOperationOperation()),
    /** Creates an hours of operation override in a Connect Customer hours of operation resource. */
    createHoursOfOperationOverride: bindOperation(
      createHoursOfOperationOverrideOperation(),
    ),
    /** This API is in preview release for Connect Customer and is subject to change. */
    createInstance: bindOperation(createInstanceOperation()),
    /** Creates an Amazon Web Services resource association with a Connect Customer instance. */
    createIntegrationAssociation: bindOperation(
      createIntegrationAssociationOperation(),
    ),
    /** Creates a new metric definition for the specified Connect Customer instance. You can create custom metrics that use formulas referencing existing Amazon Web Services-managed metrics, optionally with filters applied. */
    createMetric: bindOperation(createMetricOperation()),
    /** Creates a new notification to be delivered to specified recipients. Notifications can include localized content with links, and an optional expiration time. Recipients can be specified as individual user ARNs or instance ARNs to target all users in an instance. */
    createNotification: bindOperation(createNotificationOperation()),
    /** Adds a new participant into an on-going chat contact or webRTC call. For more information, see Customize chat flow experiences by integrating custom participants or Enable multi-user web, in-app, and video calling. */
    createParticipant: bindOperation(createParticipantOperation()),
    /** Enables rehydration of chats for the lifespan of a contact. For more information about chat rehydration, see Enable persistent chat in the Connect Customer Administrator Guide. */
    createPersistentContactAssociation: bindOperation(
      createPersistentContactAssociationOperation(),
    ),
    /** Creates a new predefined attribute for the specified Connect Customer instance. A predefined attribute is made up of a name and a value. Success means AWS accepted the request. */
    createPredefinedAttribute: bindOperation(
      createPredefinedAttributeOperation(),
    ),
    /** Creates a prompt. For more information about prompts, such as supported file types and maximum length, see Create prompts in the Connect Customer Administrator Guide. */
    createPrompt: bindOperation(createPromptOperation()),
    /** Creates registration for a device token and a chat contact to receive real-time push notifications. For more information about push notifications, see Set up push notifications in Connect Customer for mobile chat in the Connect Customer Administrator Guide. */
    createPushNotificationRegistration: bindOperation(
      createPushNotificationRegistrationOperation(),
    ),
    /** Creates a new queue for the specified Connect Customer instance. */
    createQueue: bindOperation(createQueueOperation()),
    /** Creates a quick connect for the specified Connect Customer instance. */
    createQuickConnect: bindOperation(createQuickConnectOperation()),
    /** Creates a new routing profile. */
    createRoutingProfile: bindOperation(createRoutingProfileOperation()),
    /** Creates a rule for the specified Connect Customer instance. */
    createRule: bindOperation(createRuleOperation()),
    /** Creates a security profile. */
    createSecurityProfile: bindOperation(createSecurityProfileOperation()),
    /** Creates a new task template in the specified Connect Customer instance. */
    createTaskTemplate: bindOperation(createTaskTemplateOperation()),
    /** Creates a test case with its content and metadata for the specified Amazon Connect instance. */
    createTestCase: bindOperation(createTestCaseOperation()),
    /** Creates a traffic distribution group given a Connect Customer instance that has been replicated. */
    createTrafficDistributionGroup: bindOperation(
      createTrafficDistributionGroupOperation(),
    ),
    /** Creates a use case for an integration association. */
    createUseCase: bindOperation(createUseCaseOperation()),
    /** Creates a user account for the specified Connect Customer instance. */
    createUser: bindOperation(createUserOperation()),
    /** Creates a new user hierarchy group. */
    createUserHierarchyGroup: bindOperation(
      createUserHierarchyGroupOperation(),
    ),
    /** Creates a new view with the possible status of SAVED or PUBLISHED. */
    createView: bindOperation(createViewOperation()),
    /** Publishes a new version of the view identifier. */
    createViewVersion: bindOperation(createViewVersionOperation()),
    /** Creates a custom vocabulary associated with your Connect Customer instance. You can set a custom vocabulary to be your default vocabulary for a given language. Contact Lens for Connect Customer uses the default vocabulary in post-call and real-time contact analysis sessions for that language. */
    createVocabulary: bindOperation(createVocabularyOperation()),
    /** Creates a workspace that defines the user experience by mapping views to pages. Workspaces can be assigned to users or routing profiles. */
    createWorkspace: bindOperation(createWorkspaceOperation()),
    /** Associates a view with a page in a workspace, defining what users see when they navigate to that page. Success means AWS accepted the request. */
    createWorkspacePage: bindOperation(createWorkspacePageOperation()),
    /** Deactivates an evaluation form in the specified Connect Customer instance. After a form is deactivated, it is no longer available for users to start new evaluations based on the form. */
    deactivateEvaluationForm: bindOperation(
      deactivateEvaluationFormOperation(),
    ),
    /** Deletes all active sessions for the specified entity in the specified Connect Customer instance. The operation supports only the USER entity type, so you can use it to sign out all of a user's active sessions. Use it when you need to end a user's access right away, for example when they leave your organization or you suspect that their credentials are compromised. Success means AWS accepted the request. */
    deleteAllEntitySessions: bindOperation(deleteAllEntitySessionsOperation()),
    /** Deletes an analytics dashboard from the specified Connect Customer instance. Success means AWS accepted the request. */
    deleteAnalyticsDashboard: bindOperation(
      deleteAnalyticsDashboardOperation(),
    ),
    /** Deletes an analytics widget from the specified Connect Customer instance. This operation fails with ResourceInUseException if the widget is linked from a dashboard. Success means AWS accepted the request. */
    deleteAnalyticsWidget: bindOperation(deleteAnalyticsWidgetOperation()),
    /** Deletes an attached file along with the underlying S3 Object. Success means AWS accepted the request. */
    deleteAttachedFile: bindOperation(deleteAttachedFileOperation()),
    /** Deletes the specified fields containing personally identifiable information (PII) from a contact in the specified Connect Customer instance. We redact PII (such as customer endpoints, additional email recipients, and the email subject) from the contact and its associated contact trace record (CTR). The contact must be in a terminated state. Success means AWS accepted the request. */
    deleteContactData: bindOperation(deleteContactDataOperation()),
    /** Deletes a contact evaluation in the specified Connect Customer instance. Success means AWS accepted the request. */
    deleteContactEvaluation: bindOperation(deleteContactEvaluationOperation()),
    /** Deletes a flow for the specified Connect Customer instance. Success means AWS accepted the request. */
    deleteContactFlow: bindOperation(deleteContactFlowOperation()),
    /** Deletes an alias from a flow without deleting the version that the alias points to. Success means AWS accepted the request. */
    deleteContactFlowAlias: bindOperation(deleteContactFlowAliasOperation()),
    /** Deletes the specified flow module. Success means AWS accepted the request. */
    deleteContactFlowModule: bindOperation(deleteContactFlowModuleOperation()),
    /** Removes an alias reference, breaking the named connection to the underlying module version without affecting the version itself. Success means AWS accepted the request. */
    deleteContactFlowModuleAlias: bindOperation(
      deleteContactFlowModuleAliasOperation(),
    ),
    /** Removes a specific version of a contact flow module. Success means AWS accepted the request. */
    deleteContactFlowModuleVersion: bindOperation(
      deleteContactFlowModuleVersionOperation(),
    ),
    /** Deletes the particular version specified in flow version identifier. Success means AWS accepted the request. */
    deleteContactFlowVersion: bindOperation(
      deleteContactFlowVersionOperation(),
    ),
    /** Deletes a data table and all associated attributes, versions, audits, and values. Does not update any references to the data table, even from other data tables. This includes dynamic values and conditional validations. System managed data tables are not deletable by customers. API users may delete the table at any time. When deletion is requested from the admin website, a warning is shown alerting the user of the most recent time the table and its values were accessed. Success means AWS accepted the request. */
    deleteDataTable: bindOperation(deleteDataTableOperation()),
    /** Deletes an attribute and all its values from a data table. */
    deleteDataTableAttribute: bindOperation(
      deleteDataTableAttributeOperation(),
    ),
    /** Deletes email address from the specified Connect Customer instance. Success means AWS accepted the request. */
    deleteEmailAddress: bindOperation(deleteEmailAddressOperation()),
    /** Deletes an evaluation form in the specified Connect Customer instance. Success means AWS accepted the request. */
    deleteEvaluationForm: bindOperation(deleteEvaluationFormOperation()),
    /** Deletes an extraction definition from the specified Connect Customer instance. Success means AWS accepted the request. */
    deleteExtractionDefinition: bindOperation(
      deleteExtractionDefinitionOperation(),
    ),
    /** Deletes an hours of operation. Success means AWS accepted the request. */
    deleteHoursOfOperation: bindOperation(deleteHoursOfOperationOperation()),
    /** Deletes an hours of operation override in a Connect Customer hours of operation resource. Success means AWS accepted the request. */
    deleteHoursOfOperationOverride: bindOperation(
      deleteHoursOfOperationOverrideOperation(),
    ),
    /** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
    deleteInstance: bindOperation(deleteInstanceOperation()),
    /** Deletes an Amazon Web Services resource association from a Connect Customer instance. The association must not have any use cases associated with it. Success means AWS accepted the request. */
    deleteIntegrationAssociation: bindOperation(
      deleteIntegrationAssociationOperation(),
    ),
    /** Deletes an existing metric from the specified Connect Customer instance. This operation fails with ResourceConflictException if the metric is currently in use in a dashboard. Success means AWS accepted the request. */
    deleteMetric: bindOperation(deleteMetricOperation()),
    /** Deletes a notification. Once deleted, the notification is no longer visible to all users and cannot be managed through the Admin Website or APIs. Success means AWS accepted the request. */
    deleteNotification: bindOperation(deleteNotificationOperation()),
    /** Deletes a predefined attribute from the specified Connect Customer instance. Success means AWS accepted the request. */
    deletePredefinedAttribute: bindOperation(
      deletePredefinedAttributeOperation(),
    ),
    /** Deletes a prompt. Success means AWS accepted the request. */
    deletePrompt: bindOperation(deletePromptOperation()),
    /** Deletes registration for a device token and a chat contact. Success means AWS accepted the request. */
    deletePushNotificationRegistration: bindOperation(
      deletePushNotificationRegistrationOperation(),
    ),
    /** Deletes a queue. Success means AWS accepted the request. */
    deleteQueue: bindOperation(deleteQueueOperation()),
    /** Deletes a quick connect. Success means AWS accepted the request. */
    deleteQuickConnect: bindOperation(deleteQuickConnectOperation()),
    /** Deletes a routing profile. Success means AWS accepted the request. */
    deleteRoutingProfile: bindOperation(deleteRoutingProfileOperation()),
    /** Deletes a rule for the specified Connect Customer instance. Success means AWS accepted the request. */
    deleteRule: bindOperation(deleteRuleOperation()),
    /** Deletes a security profile. Success means AWS accepted the request. */
    deleteSecurityProfile: bindOperation(deleteSecurityProfileOperation()),
    /** Deletes a session for the specified Connect Customer instance. Success means AWS accepted the request. */
    deleteSession: bindOperation(deleteSessionOperation()),
    /** Deletes the task template. Success means AWS accepted the request. */
    deleteTaskTemplate: bindOperation(deleteTaskTemplateOperation()),
    /** Deletes the test case that has already been created for the specified Amazon Connect instance. Success means AWS accepted the request. */
    deleteTestCase: bindOperation(deleteTestCaseOperation()),
    /** Deletes a traffic distribution group. This API can be called only in the Region where the traffic distribution group is created. Success means AWS accepted the request. */
    deleteTrafficDistributionGroup: bindOperation(
      deleteTrafficDistributionGroupOperation(),
    ),
    /** Deletes a use case from an integration association. Success means AWS accepted the request. */
    deleteUseCase: bindOperation(deleteUseCaseOperation()),
    /** Deletes a user account from the specified Connect Customer instance. Success means AWS accepted the request. */
    deleteUser: bindOperation(deleteUserOperation()),
    /** Deletes an existing user hierarchy group. It must not be associated with any agents or have any active child groups. Success means AWS accepted the request. */
    deleteUserHierarchyGroup: bindOperation(
      deleteUserHierarchyGroupOperation(),
    ),
    /** Deletes the view entirely. It deletes the view and all associated qualifiers (versions and aliases). Success means AWS accepted the request. */
    deleteView: bindOperation(deleteViewOperation()),
    /** Deletes the particular version specified in ViewVersion identifier. Success means AWS accepted the request. */
    deleteViewVersion: bindOperation(deleteViewVersionOperation()),
    /** Deletes the vocabulary that has the given identifier. */
    deleteVocabulary: bindOperation(deleteVocabularyOperation()),
    /** Deletes a workspace and removes all associated view and resource assignments. Success means AWS accepted the request. */
    deleteWorkspace: bindOperation(deleteWorkspaceOperation()),
    /** Deletes a media asset (such as a logo) from a workspace. Success means AWS accepted the request. */
    deleteWorkspaceMedia: bindOperation(deleteWorkspaceMediaOperation()),
    /** Removes the association between a view and a page in a workspace. The page will display the default view after deletion. Success means AWS accepted the request. */
    deleteWorkspacePage: bindOperation(deleteWorkspacePageOperation()),
    /** Describes an agent status. */
    describeAgentStatus: bindOperation(describeAgentStatusOperation()),
    /** Retrieves the full definition of an analytics dashboard in the specified Connect Customer instance. */
    describeAnalyticsDashboard: bindOperation(
      describeAnalyticsDashboardOperation(),
    ),
    /** Retrieves the full definition of an analytics widget in the specified Connect Customer instance. */
    describeAnalyticsWidget: bindOperation(describeAnalyticsWidgetOperation()),
    /** Describes the attached files configuration for the specified Connect Customer instance and attachment scope. */
    describeAttachedFilesConfiguration: bindOperation(
      describeAttachedFilesConfigurationOperation(),
    ),
    /** This API is in preview release for Connect Customer and is subject to change. To request access to this API, contact Amazon Web Services Support. */
    describeAuthenticationProfile: bindOperation(
      describeAuthenticationProfileOperation(),
    ),
    /** This API is in preview release for Connect Customer and is subject to change. */
    describeContact: bindOperation(describeContactOperation()),
    /** Describes a contact evaluation in the specified Connect Customer instance. */
    describeContactEvaluation: bindOperation(
      describeContactEvaluationOperation(),
    ),
    /** Describes the specified flow. */
    describeContactFlow: bindOperation(describeContactFlowOperation()),
    /** Returns information about a specific flow alias, including the version that it points to. */
    describeContactFlowAlias: bindOperation(
      describeContactFlowAliasOperation(),
    ),
    /** Describes the specified flow module. */
    describeContactFlowModule: bindOperation(
      describeContactFlowModuleOperation(),
    ),
    /** Retrieves detailed information about a specific alias, including which version it currently points to and its metadata. */
    describeContactFlowModuleAlias: bindOperation(
      describeContactFlowModuleAliasOperation(),
    ),
    /** Returns all properties for a data table except for attributes and values. All properties from CreateDataTable are returned as well as properties for region replication, versioning, and system tables. "Describe" is a deprecated term but is allowed to maintain consistency with existing operations. */
    describeDataTable: bindOperation(describeDataTableOperation()),
    /** Returns detailed information for a specific data table attribute including its configuration, validation rules, and metadata. "Describe" is a deprecated term but is allowed to maintain consistency with existing operations. */
    describeDataTableAttribute: bindOperation(
      describeDataTableAttributeOperation(),
    ),
    /** Describe email address form the specified Connect Customer instance. */
    describeEmailAddress: bindOperation(describeEmailAddressOperation()),
    /** Describes an evaluation form in the specified Connect Customer instance. If the version property is not provided, the latest version of the evaluation form is described. */
    describeEvaluationForm: bindOperation(describeEvaluationFormOperation()),
    /** Describes an extraction definition in the specified Connect Customer instance. */
    describeExtractionDefinition: bindOperation(
      describeExtractionDefinitionOperation(),
    ),
    /** Describes the hours of operation. */
    describeHoursOfOperation: bindOperation(
      describeHoursOfOperationOperation(),
    ),
    /** Describes the hours of operation override. */
    describeHoursOfOperationOverride: bindOperation(
      describeHoursOfOperationOverrideOperation(),
    ),
    /** This API is in preview release for Connect Customer and is subject to change. */
    describeInstance: bindOperation(describeInstanceOperation()),
    /** This API is in preview release for Connect Customer and is subject to change. */
    describeInstanceAttribute: bindOperation(
      describeInstanceAttributeOperation(),
    ),
    /** This API is in preview release for Connect Customer and is subject to change. */
    describeInstanceStorageConfig: bindOperation(
      describeInstanceStorageConfigOperation(),
    ),
    /** Retrieves the full definition of an existing metric from the specified Connect Customer instance. */
    describeMetric: bindOperation(describeMetricOperation()),
    /** Retrieves detailed information about a specific notification, including its content, priority, recipients, and metadata. */
    describeNotification: bindOperation(describeNotificationOperation()),
    /** Gets details and status of a phone number that’s claimed to your Connect Customer instance or traffic distribution group. */
    describePhoneNumber: bindOperation(describePhoneNumberOperation()),
    /** Describes a predefined attribute for the specified Connect Customer instance. A predefined attribute is made up of a name and a value. You can use predefined attributes for: */
    describePredefinedAttribute: bindOperation(
      describePredefinedAttributeOperation(),
    ),
    /** Describes the prompt. */
    describePrompt: bindOperation(describePromptOperation()),
    /** Describes the specified queue. */
    describeQueue: bindOperation(describeQueueOperation()),
    /** Describes the quick connect. */
    describeQuickConnect: bindOperation(describeQuickConnectOperation()),
    /** Describes the specified routing profile. */
    describeRoutingProfile: bindOperation(describeRoutingProfileOperation()),
    /** Describes a rule for the specified Connect Customer instance. */
    describeRule: bindOperation(describeRuleOperation()),
    /** Gets basic information about the security profile. */
    describeSecurityProfile: bindOperation(describeSecurityProfileOperation()),
    /** Describes the specified test case and allows you to get the content and metadata of the test case for the specified Amazon Connect instance. */
    describeTestCase: bindOperation(describeTestCaseOperation()),
    /** Gets details and status of a traffic distribution group. */
    describeTrafficDistributionGroup: bindOperation(
      describeTrafficDistributionGroupOperation(),
    ),
    /** Describes the specified user. You can find the instance ID in the Connect Customer console (it’s the final part of the ARN). The console does not display the user IDs. Instead, list the users and note the IDs provided in the output. */
    describeUser: bindOperation(describeUserOperation()),
    /** Describes the specified hierarchy group. */
    describeUserHierarchyGroup: bindOperation(
      describeUserHierarchyGroupOperation(),
    ),
    /** Describes the hierarchy structure of the specified Connect Customer instance. */
    describeUserHierarchyStructure: bindOperation(
      describeUserHierarchyStructureOperation(),
    ),
    /** Retrieves the view for the specified Connect Customer instance and view identifier. */
    describeView: bindOperation(describeViewOperation()),
    /** Describes the specified vocabulary. */
    describeVocabulary: bindOperation(describeVocabularyOperation()),
    /** Retrieves details about a workspace, including its configuration and metadata. */
    describeWorkspace: bindOperation(describeWorkspaceOperation()),
    /** Removes the dataset ID associated with a given Connect Customer instance. Success means AWS accepted the request. */
    disassociateAnalyticsDataSet: bindOperation(
      disassociateAnalyticsDataSetOperation(),
    ),
    /** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
    disassociateApprovedOrigin: bindOperation(
      disassociateApprovedOriginOperation(),
    ),
    /** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
    disassociateBot: bindOperation(disassociateBotOperation()),
    /** Removes the alias association between two email addresses in a Connect Customer instance. After disassociation, emails sent to the former alias email address are no longer forwarded to the primary email address. Both email addresses continue to exist independently and can receive emails directly. Success means AWS accepted the request. */
    disassociateEmailAddressAlias: bindOperation(
      disassociateEmailAddressAliasOperation(),
    ),
    /** Disassociates a connect resource from a flow. Success means AWS accepted the request. */
    disassociateFlow: bindOperation(disassociateFlowOperation()),
    /** Disassociates a set of hours of operations with another hours of operation. For more information about inheriting overrides from parent hours of operation, see Hours of operation overrides in the Administrator Guide. Success means AWS accepted the request. */
    disassociateHoursOfOperations: bindOperation(
      disassociateHoursOfOperationsOperation(),
    ),
    /** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
    disassociateInstanceStorageConfig: bindOperation(
      disassociateInstanceStorageConfigOperation(),
    ),
    /** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
    disassociateLambdaFunction: bindOperation(
      disassociateLambdaFunctionOperation(),
    ),
    /** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
    disassociateLexBot: bindOperation(disassociateLexBotOperation()),
    /** Removes the flow association from a phone number claimed to your Connect Customer instance. Success means AWS accepted the request. */
    disassociatePhoneNumberContactFlow: bindOperation(
      disassociatePhoneNumberContactFlowOperation(),
    ),
    /** Removes the association between a set of email addresses and a queue. After disassociation, agents will no longer be able to select these email addresses as "From" addresses when replying to inbound email contacts or initiating outbound email contacts in this queue. Success means AWS accepted the request. */
    disassociateQueueEmailAddresses: bindOperation(
      disassociateQueueEmailAddressesOperation(),
    ),
    /** Disassociates a set of quick connects from a queue. Success means AWS accepted the request. */
    disassociateQueueQuickConnects: bindOperation(
      disassociateQueueQuickConnectsOperation(),
    ),
    /** Disassociates a set of queues from a routing profile. Success means AWS accepted the request. */
    disassociateRoutingProfileQueues: bindOperation(
      disassociateRoutingProfileQueuesOperation(),
    ),
    /** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
    disassociateSecurityKey: bindOperation(disassociateSecurityKeyOperation()),
    /** Disassociates a security profile attached to a Q in Connect AI Agent Entity in an Amazon Connect instance. Success means AWS accepted the request. */
    disassociateSecurityProfiles: bindOperation(
      disassociateSecurityProfilesOperation(),
    ),
    /** Disassociates an agent from a traffic distribution group. This API can be called only in the Region where the traffic distribution group is created. Success means AWS accepted the request. */
    disassociateTrafficDistributionGroupUser: bindOperation(
      disassociateTrafficDistributionGroupUserOperation(),
    ),
    /** Disassociates a set of proficiencies from a user. Success means AWS accepted the request. */
    disassociateUserProficiencies: bindOperation(
      disassociateUserProficienciesOperation(),
    ),
    /** Removes the association between a workspace and one or more users or routing profiles. */
    disassociateWorkspace: bindOperation(disassociateWorkspaceOperation()),
    /** Dismisses contacts from an agent’s CCP and returns the agent to an available state, which allows the agent to receive a new routed contact. Contacts can only be dismissed if they are in a MISSED, ERROR, ENDED, or REJECTED state in the Agent Event Stream. Success means AWS accepted the request. */
    dismissUserContact: bindOperation(dismissUserContactOperation()),
    /** Evaluates values at the time of the request and returns them. It considers the request's timezone or the table's timezone, in that order, when accessing time based tables. When a value is accessed, the accessor's identity and the time of access are saved alongside the value to help identify values that are actively in use. The term "Batch" is not included in the operation name since it does not meet all the criteria for a batch operation as specified in Batch Operations: Amazon Web Services API Standards. This call returns one page. Use evaluateDataTableValuesPages to read subsequent pages. */
    evaluateDataTableValues: bindOperation(
      evaluateDataTableValuesOperationDefinition,
    ),
    /** Provides a pre-signed URL for download of an approved attached file. This API also returns metadata about the attached file. It will only return a downloadURL if the status of the attached file is APPROVED. */
    getAttachedFile: bindOperation(getAttachedFileOperation()),
    /** Retrieves the contact attributes for the specified contact. */
    getContactAttributes: bindOperation(getContactAttributesOperation()),
    /** Retrieves contact metric data for a specified contact. */
    getContactMetrics: bindOperation(getContactMetricsOperation()),
    /** Retrieves the current cross-region routing configuration for an Amazon Connect Global Resiliency instance enabled for global routing. This operation returns whether cross-region routing is currently enabled or disabled (isolated) for the instance. */
    getCrossRegionRouting: bindOperation(getCrossRegionRoutingOperation()),
    /** Gets the real-time metric data from the specified Connect Customer instance. This call returns one page. Use getCurrentMetricDataPages to read subsequent pages. */
    getCurrentMetricData: bindOperation(
      getCurrentMetricDataOperationDefinition,
    ),
    /** Gets the real-time active user data from the specified Connect Customer instance. This call returns one page. Use getCurrentUserDataPages to read subsequent pages. */
    getCurrentUserData: bindOperation(getCurrentUserDataOperationDefinition),
    /** Get the hours of operations with the effective override applied. */
    getEffectiveHoursOfOperations: bindOperation(
      getEffectiveHoursOfOperationsOperation(),
    ),
    /** Retrieves the status and results of a validation process started by StartEvaluationFormValidation. Returns the current execution status (IN_PROGRESS, COMPLETED, or FAILED), the validated form version, and when completed, a list of findings that identify structural issues and quality improvements for the evaluation form, and may include suggested fixes. If the validation failed, a reason is provided indicating the cause of the failure. */
    getEvaluationFormValidation: bindOperation(
      getEvaluationFormValidationOperation(),
    ),
    /** Supports SAML sign-in for Connect Customer. Retrieves a token for federation. The token is for the Connect Customer user which corresponds to the IAM credentials that were used to invoke this action. */
    getFederationToken: bindOperation(getFederationTokenOperation()),
    /** Retrieves the flow associated for a given resource. */
    getFlowAssociation: bindOperation(getFlowAssociationOperation()),
    /** Gets historical metric data from the specified Connect Customer instance. This call returns one page. Use getMetricDataPages to read subsequent pages. */
    getMetricData: bindOperation(getMetricDataOperationDefinition),
    /** Gets metric data from the specified Connect Customer instance. This call returns one page. Use getMetricDataV2Pages to read subsequent pages. */
    getMetricDataV2: bindOperation(getMetricDataV2OperationDefinition),
    /** Gets the prompt file. */
    getPromptFile: bindOperation(getPromptFileOperation()),
    /** Gets details about a specific task template in the specified Connect Customer instance. */
    getTaskTemplate: bindOperation(getTaskTemplateOperation()),
    /** Retrieves an overview of a test execution that includes the status of the execution, start and end time, and observation summary. */
    getTestCaseExecutionSummary: bindOperation(
      getTestCaseExecutionSummaryOperation(),
    ),
    /** Retrieves the current traffic distribution for a given traffic distribution group. */
    getTrafficDistribution: bindOperation(getTrafficDistributionOperation()),
    /** Imports a claimed phone number from an external service, such as Amazon Web Services End User Messaging, into a Connect Customer instance. You can call this API only in the same Amazon Web Services Region where the Connect Customer instance was created. */
    importPhoneNumber: bindOperation(importPhoneNumberOperation()),
    /** Imports a media asset (such as a logo) for use in a workspace. Success means AWS accepted the request. */
    importWorkspaceMedia: bindOperation(importWorkspaceMediaOperation()),
    /** Lists agent statuses. This call returns one page. Use listAgentStatusesPages to read subsequent pages. */
    listAgentStatuses: bindOperation(listAgentStatusesOperationDefinition),
    /** Retrieves a paginated list of analytics dashboard summaries for the specified Connect Customer instance. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listAnalyticsDashboardsPages to read subsequent pages. */
    listAnalyticsDashboards: bindOperation(
      listAnalyticsDashboardsOperationDefinition,
    ),
    /** Lists the association status of requested dataset ID for a given Connect Customer instance. */
    listAnalyticsDataAssociations: bindOperation(
      listAnalyticsDataAssociationsOperation(),
    ),
    /** Lists the data lake datasets available to associate with for a given Connect Customer instance. */
    listAnalyticsDataLakeDataSets: bindOperation(
      listAnalyticsDataLakeDataSetsOperation(),
    ),
    /** Retrieves a paginated list of analytics widget summaries for the specified Connect Customer instance. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listAnalyticsWidgetsPages to read subsequent pages. */
    listAnalyticsWidgets: bindOperation(
      listAnalyticsWidgetsOperationDefinition,
    ),
    /** This API is in preview release for Connect Customer and is subject to change. This call returns one page. Use listApprovedOriginsPages to read subsequent pages. */
    listApprovedOrigins: bindOperation(listApprovedOriginsOperationDefinition),
    /** Provides information about contact tree, a list of associated contacts with a unique identifier. */
    listAssociatedContacts: bindOperation(listAssociatedContactsOperation()),
    /** Provides summary information about the attached files configurations for the specified Connect Customer instance. This call returns one page. Use listAttachedFilesConfigurationsPages to read subsequent pages. */
    listAttachedFilesConfigurations: bindOperation(
      listAttachedFilesConfigurationsOperationDefinition,
    ),
    /** This API is in preview release for Connect Customer and is subject to change. To request access to this API, contact Amazon Web Services Support. This call returns one page. Use listAuthenticationProfilesPages to read subsequent pages. */
    listAuthenticationProfiles: bindOperation(
      listAuthenticationProfilesOperationDefinition,
    ),
    /** This API is in preview release for Connect Customer and is subject to change. This call returns one page. Use listBotsPages to read subsequent pages. */
    listBots: bindOperation(listBotsOperationDefinition),
    /** Provides information about the child hours of operations for the specified parent hours of operation. This call returns one page. Use listChildHoursOfOperationsPages to read subsequent pages. */
    listChildHoursOfOperations: bindOperation(
      listChildHoursOfOperationsOperationDefinition,
    ),
    /** Lists contact evaluations in the specified Connect Customer instance. This call returns one page. Use listContactEvaluationsPages to read subsequent pages. */
    listContactEvaluations: bindOperation(
      listContactEvaluationsOperationDefinition,
    ),
    /** Lists the aliases associated with a flow, including the version that each alias points to. This call returns one page. Use listContactFlowAliasesPages to read subsequent pages. */
    listContactFlowAliases: bindOperation(
      listContactFlowAliasesOperationDefinition,
    ),
    /** Lists all aliases associated with a contact flow module, showing their current version mappings and metadata. This call returns one page. Use listContactFlowModuleAliasesPages to read subsequent pages. */
    listContactFlowModuleAliases: bindOperation(
      listContactFlowModuleAliasesOperationDefinition,
    ),
    /** Retrieves a paginated list of all versions for a specific contact flow module. This call returns one page. Use listContactFlowModuleVersionsPages to read subsequent pages. */
    listContactFlowModuleVersions: bindOperation(
      listContactFlowModuleVersionsOperationDefinition,
    ),
    /** Provides information about the flow modules for the specified Connect Customer instance. This call returns one page. Use listContactFlowModulesPages to read subsequent pages. */
    listContactFlowModules: bindOperation(
      listContactFlowModulesOperationDefinition,
    ),
    /** Returns all the available versions for the specified Connect Customer instance and flow identifier. This call returns one page. Use listContactFlowVersionsPages to read subsequent pages. */
    listContactFlowVersions: bindOperation(
      listContactFlowVersionsOperationDefinition,
    ),
    /** Provides information about the flows for the specified Connect Customer instance. This call returns one page. Use listContactFlowsPages to read subsequent pages. */
    listContactFlows: bindOperation(listContactFlowsOperationDefinition),
    /** This API is in preview release for Connect Customer and is subject to change. This call returns one page. Use listContactReferencesPages to read subsequent pages. */
    listContactReferences: bindOperation(
      listContactReferencesOperationDefinition,
    ),
    /** Returns all attributes for a specified data table. A maximum of 100 attributes per data table is allowed. Customers can request an increase by using Amazon Web Services Service Quotas. The response can be filtered by specific attribute IDs for CloudFormation integration. This call returns one page. Use listDataTableAttributesPages to read subsequent pages. */
    listDataTableAttributes: bindOperation(
      listDataTableAttributesOperationDefinition,
    ),
    /** Lists all primary value combinations for a given data table. Returns the unique combinations of primary attribute values that identify records in the table. Up to 100 records are returned per request. This call returns one page. Use listDataTablePrimaryValuesPages to read subsequent pages. */
    listDataTablePrimaryValues: bindOperation(
      listDataTablePrimaryValuesOperationDefinition,
    ),
    /** Lists values stored in a data table with optional filtering by record IDs or primary attribute values. Returns the raw stored values along with metadata such as lock versions and modification timestamps. This call returns one page. Use listDataTableValuesPages to read subsequent pages. */
    listDataTableValues: bindOperation(listDataTableValuesOperationDefinition),
    /** Lists all data tables for the specified Amazon Connect instance. Returns summary information for each table including basic metadata and modification details. This call returns one page. Use listDataTablesPages to read subsequent pages. */
    listDataTables: bindOperation(listDataTablesOperationDefinition),
    /** Lists the default vocabularies for the specified Connect Customer instance. This call returns one page. Use listDefaultVocabulariesPages to read subsequent pages. */
    listDefaultVocabularies: bindOperation(
      listDefaultVocabulariesOperationDefinition,
    ),
    /** Lists all security profiles attached to a Q in Connect AIAgent Entity in an Amazon Connect instance. This call returns one page. Use listEntitySecurityProfilesPages to read subsequent pages. */
    listEntitySecurityProfiles: bindOperation(
      listEntitySecurityProfilesOperationDefinition,
    ),
    /** Lists the available AI versions for evaluation forms in the specified Connect Customer instance. This call returns one page. Use listEvaluationFormAIVersionsPages to read subsequent pages. */
    listEvaluationFormAIVersions: bindOperation(
      listEvaluationFormAIVersionsOperationDefinition,
    ),
    /** Lists versions of an evaluation form in the specified Connect Customer instance. This call returns one page. Use listEvaluationFormVersionsPages to read subsequent pages. */
    listEvaluationFormVersions: bindOperation(
      listEvaluationFormVersionsOperationDefinition,
    ),
    /** Lists evaluation forms in the specified Connect Customer instance. This call returns one page. Use listEvaluationFormsPages to read subsequent pages. */
    listEvaluationForms: bindOperation(listEvaluationFormsOperationDefinition),
    /** Lists extraction definitions in the specified Connect Customer instance. This call returns one page. Use listExtractionDefinitionsPages to read subsequent pages. */
    listExtractionDefinitions: bindOperation(
      listExtractionDefinitionsOperationDefinition,
    ),
    /** List the flow association based on the filters. This call returns one page. Use listFlowAssociationsPages to read subsequent pages. */
    listFlowAssociations: bindOperation(
      listFlowAssociationsOperationDefinition,
    ),
    /** List the hours of operation overrides. This call returns one page. Use listHoursOfOperationOverridesPages to read subsequent pages. */
    listHoursOfOperationOverrides: bindOperation(
      listHoursOfOperationOverridesOperationDefinition,
    ),
    /** Provides information about the hours of operation for the specified Connect Customer instance. This call returns one page. Use listHoursOfOperationsPages to read subsequent pages. */
    listHoursOfOperations: bindOperation(
      listHoursOfOperationsOperationDefinition,
    ),
    /** This API is in preview release for Connect Customer and is subject to change. This call returns one page. Use listInstanceAttributesPages to read subsequent pages. */
    listInstanceAttributes: bindOperation(
      listInstanceAttributesOperationDefinition,
    ),
    /** This API is in preview release for Connect Customer and is subject to change. This call returns one page. Use listInstanceStorageConfigsPages to read subsequent pages. */
    listInstanceStorageConfigs: bindOperation(
      listInstanceStorageConfigsOperationDefinition,
    ),
    /** This API is in preview release for Connect Customer and is subject to change. This call returns one page. Use listInstancesPages to read subsequent pages. */
    listInstances: bindOperation(listInstancesOperationDefinition),
    /** Provides summary information about the Amazon Web Services resource associations for the specified Connect Customer instance. This call returns one page. Use listIntegrationAssociationsPages to read subsequent pages. */
    listIntegrationAssociations: bindOperation(
      listIntegrationAssociationsOperationDefinition,
    ),
    /** This API is in preview release for Connect Customer and is subject to change. This call returns one page. Use listLambdaFunctionsPages to read subsequent pages. */
    listLambdaFunctions: bindOperation(listLambdaFunctionsOperationDefinition),
    /** This API is in preview release for Connect Customer and is subject to change. This call returns one page. Use listLexBotsPages to read subsequent pages. */
    listLexBots: bindOperation(listLexBotsOperationDefinition),
    /** Retrieves a paginated list of metric summaries for the specified Connect Customer instance. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listMetricsPages to read subsequent pages. */
    listMetrics: bindOperation(listMetricsOperationDefinition),
    /** Retrieves a paginated list of all notifications in the Amazon Connect instance. */
    listNotifications: bindOperation(listNotificationsOperation()),
    /** Provides information about the phone numbers for the specified Connect Customer instance. This call returns one page. Use listPhoneNumbersPages to read subsequent pages. */
    listPhoneNumbers: bindOperation(listPhoneNumbersOperationDefinition),
    /** Lists phone numbers claimed to your Connect Customer instance or traffic distribution group. If the provided TargetArn is a traffic distribution group, you can call this API in both Amazon Web Services Regions associated with traffic distribution group. This call returns one page. Use listPhoneNumbersV2Pages to read subsequent pages. */
    listPhoneNumbersV2: bindOperation(listPhoneNumbersV2OperationDefinition),
    /** Lists predefined attributes for the specified Connect Customer instance. A predefined attribute is made up of a name and a value. You can use predefined attributes for: This call returns one page. Use listPredefinedAttributesPages to read subsequent pages. */
    listPredefinedAttributes: bindOperation(
      listPredefinedAttributesOperationDefinition,
    ),
    /** Provides information about the prompts for the specified Connect Customer instance. This call returns one page. Use listPromptsPages to read subsequent pages. */
    listPrompts: bindOperation(listPromptsOperationDefinition),
    /** Lists all email addresses that are currently associated with a specific queue, providing details about which "From" email addresses agents can select when handling email contacts. This helps administrators manage agent email address options and understand the available choices for different brands and business units. */
    listQueueEmailAddresses: bindOperation(listQueueEmailAddressesOperation()),
    /** Lists the quick connects associated with a queue. This call returns one page. Use listQueueQuickConnectsPages to read subsequent pages. */
    listQueueQuickConnects: bindOperation(
      listQueueQuickConnectsOperationDefinition,
    ),
    /** Provides information about the queues for the specified Connect Customer instance. This call returns one page. Use listQueuesPages to read subsequent pages. */
    listQueues: bindOperation(listQueuesOperationDefinition),
    /** Provides information about the quick connects for the specified Connect Customer instance. This call returns one page. Use listQuickConnectsPages to read subsequent pages. */
    listQuickConnects: bindOperation(listQuickConnectsOperationDefinition),
    /** Provides a list of analysis segments for a real-time chat analysis session. This API supports CHAT channels only. This call returns one page. Use listRealtimeContactAnalysisSegmentsV2Pages to read subsequent pages. */
    listRealtimeContactAnalysisSegmentsV2: bindOperation(
      listRealtimeContactAnalysisSegmentsV2OperationDefinition,
    ),
    /** Lists replication findings for resources of a specified resource type in a specified Connect Customer instance. A replication finding describes a single resource whose replication to one or more Regions is incomplete or has encountered an error. Results are returned in pages. This operation is available only for instances that are set up for Global Resiliency. This call returns one page. Use listReplicationFindingsPages to read subsequent pages. */
    listReplicationFindings: bindOperation(
      listReplicationFindingsOperationDefinition,
    ),
    /** Lists the manual assignment queues associated with a routing profile. This call returns one page. Use listRoutingProfileManualAssignmentQueuesPages to read subsequent pages. */
    listRoutingProfileManualAssignmentQueues: bindOperation(
      listRoutingProfileManualAssignmentQueuesOperationDefinition,
    ),
    /** Lists the queues associated with a routing profile. This call returns one page. Use listRoutingProfileQueuesPages to read subsequent pages. */
    listRoutingProfileQueues: bindOperation(
      listRoutingProfileQueuesOperationDefinition,
    ),
    /** Provides summary information about the routing profiles for the specified Connect Customer instance. This call returns one page. Use listRoutingProfilesPages to read subsequent pages. */
    listRoutingProfiles: bindOperation(listRoutingProfilesOperationDefinition),
    /** List all rules for the specified Connect Customer instance. This call returns one page. Use listRulesPages to read subsequent pages. */
    listRules: bindOperation(listRulesOperationDefinition),
    /** This API is in preview release for Connect Customer and is subject to change. This call returns one page. Use listSecurityKeysPages to read subsequent pages. */
    listSecurityKeys: bindOperation(listSecurityKeysOperationDefinition),
    /** Returns a list of the allowed AI agents in a specific security profile. This call returns one page. Use listSecurityProfileAIAgentsPages to read subsequent pages. */
    listSecurityProfileAIAgents: bindOperation(
      listSecurityProfileAIAgentsOperationDefinition,
    ),
    /** Returns a list of third-party applications or MCP Servers in a specific security profile. This call returns one page. Use listSecurityProfileApplicationsPages to read subsequent pages. */
    listSecurityProfileApplications: bindOperation(
      listSecurityProfileApplicationsOperationDefinition,
    ),
    /** A list of Flow Modules an AI Agent can invoke as a tool This call returns one page. Use listSecurityProfileFlowModulesPages to read subsequent pages. */
    listSecurityProfileFlowModules: bindOperation(
      listSecurityProfileFlowModulesOperationDefinition,
    ),
    /** Lists the permissions granted to a security profile. This call returns one page. Use listSecurityProfilePermissionsPages to read subsequent pages. */
    listSecurityProfilePermissions: bindOperation(
      listSecurityProfilePermissionsOperationDefinition,
    ),
    /** Provides summary information about the security profiles for the specified Connect Customer instance. This call returns one page. Use listSecurityProfilesPages to read subsequent pages. */
    listSecurityProfiles: bindOperation(
      listSecurityProfilesOperationDefinition,
    ),
    /** Lists the tags for the specified resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Lists task templates for the specified Connect Customer instance. This call returns one page. Use listTaskTemplatesPages to read subsequent pages. */
    listTaskTemplates: bindOperation(listTaskTemplatesOperationDefinition),
    /** Lists detailed steps of test case execution that includes all observations along with actions taken and data associated in the specified Amazon Connect instance. */
    listTestCaseExecutionRecords: bindOperation(
      listTestCaseExecutionRecordsOperation(),
    ),
    /** Lists all test case executions and allows filtering by test case id, test case name, start time, end time or status of the execution for the specified Amazon Connect instance. */
    listTestCaseExecutions: bindOperation(listTestCaseExecutionsOperation()),
    /** Lists the test cases present in the specific Amazon Connect instance. This call returns one page. Use listTestCasesPages to read subsequent pages. */
    listTestCases: bindOperation(listTestCasesOperationDefinition),
    /** Lists traffic distribution group users. This call returns one page. Use listTrafficDistributionGroupUsersPages to read subsequent pages. */
    listTrafficDistributionGroupUsers: bindOperation(
      listTrafficDistributionGroupUsersOperationDefinition,
    ),
    /** Lists traffic distribution groups. This call returns one page. Use listTrafficDistributionGroupsPages to read subsequent pages. */
    listTrafficDistributionGroups: bindOperation(
      listTrafficDistributionGroupsOperationDefinition,
    ),
    /** Lists the use cases for the integration association. This call returns one page. Use listUseCasesPages to read subsequent pages. */
    listUseCases: bindOperation(listUseCasesOperationDefinition),
    /** Provides summary information about the hierarchy groups for the specified Connect Customer instance. This call returns one page. Use listUserHierarchyGroupsPages to read subsequent pages. */
    listUserHierarchyGroups: bindOperation(
      listUserHierarchyGroupsOperationDefinition,
    ),
    /** Retrieves a paginated list of notifications for a specific user, including the notification status for that user. */
    listUserNotifications: bindOperation(listUserNotificationsOperation()),
    /** Lists proficiencies associated with a user. This call returns one page. Use listUserProficienciesPages to read subsequent pages. */
    listUserProficiencies: bindOperation(
      listUserProficienciesOperationDefinition,
    ),
    /** Provides summary information about the users for the specified Connect Customer instance. This call returns one page. Use listUsersPages to read subsequent pages. */
    listUsers: bindOperation(listUsersOperationDefinition),
    /** Returns all the available versions for the specified Connect Customer instance and view identifier. This call returns one page. Use listViewVersionsPages to read subsequent pages. */
    listViewVersions: bindOperation(listViewVersionsOperationDefinition),
    /** Returns views in the given instance. This call returns one page. Use listViewsPages to read subsequent pages. */
    listViews: bindOperation(listViewsOperationDefinition),
    /** Lists media assets (such as logos) associated with a workspace. */
    listWorkspaceMedia: bindOperation(listWorkspaceMediaOperation()),
    /** Lists the page configurations in a workspace, including the views assigned to each page. This call returns one page. Use listWorkspacePagesPages to read subsequent pages. */
    listWorkspacePages: bindOperation(listWorkspacePagesOperationDefinition),
    /** Lists the workspaces in an Amazon Connect instance. This call returns one page. Use listWorkspacesPages to read subsequent pages. */
    listWorkspaces: bindOperation(listWorkspacesOperationDefinition),
    /** Initiates silent monitoring of a contact. The Contact Control Panel (CCP) of the user specified by userId will be set to silent monitoring mode on the contact. */
    monitorContact: bindOperation(monitorContactOperation()),
    /** Pauses an ongoing task or email contact. Success means AWS accepted the request. */
    pauseContact: bindOperation(pauseContactOperation()),
    /** Changes the current status of a user or agent in Connect Customer. If the agent is currently handling a contact, this sets the agent's next status. Success means AWS accepted the request. */
    putUserStatus: bindOperation(putUserStatusOperation()),
    /** Releases a phone number previously claimed to a Connect Customer instance or traffic distribution group. You can call this API only in the Amazon Web Services Region where the number was claimed. Success means AWS accepted the request. */
    releasePhoneNumber: bindOperation(releasePhoneNumberOperation()),
    /** Replicates a Connect Customer instance in the specified Amazon Web Services Region and copies configuration information for Connect Customer resources across Amazon Web Services Regions. */
    replicateInstance: bindOperation(replicateInstanceOperation()),
    /** Resumes a task or email contact in a paused state. Success means AWS accepted the request. */
    resumeContact: bindOperation(resumeContactOperation()),
    /** When a contact is being recorded, and the recording has been suspended using SuspendContactRecording, this API resumes recording whatever recording is selected in the flow configuration: call, screen, or both. If only call recording or only screen recording is enabled, then it would resume. Success means AWS accepted the request. */
    resumeContactRecording: bindOperation(resumeContactRecordingOperation()),
    /** Searches AgentStatuses in a Connect Customer instance, with optional filtering. This call returns one page. Use searchAgentStatusesPages to read subsequent pages. */
    searchAgentStatuses: bindOperation(searchAgentStatusesOperationDefinition),
    /** Searches for analytics dashboards in the specified Connect Customer instance using search criteria and optional tag-based filters. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use searchAnalyticsDashboardsPages to read subsequent pages. */
    searchAnalyticsDashboards: bindOperation(
      searchAnalyticsDashboardsOperationDefinition,
    ),
    /** Searches for analytics widgets in the specified Connect Customer instance using search criteria and optional tag-based filters. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use searchAnalyticsWidgetsPages to read subsequent pages. */
    searchAnalyticsWidgets: bindOperation(
      searchAnalyticsWidgetsOperationDefinition,
    ),
    /** Searches for available phone numbers that you can claim to your Connect Customer instance or traffic distribution group. If the provided TargetArn is a traffic distribution group, you can call this API in both Amazon Web Services Regions associated with the traffic distribution group. This call returns one page. Use searchAvailablePhoneNumbersPages to read subsequent pages. */
    searchAvailablePhoneNumbers: bindOperation(
      searchAvailablePhoneNumbersOperationDefinition,
    ),
    /** Searches contact evaluations in a Connect Customer instance, with optional filtering. */
    searchContactEvaluations: bindOperation(
      searchContactEvaluationsOperation(),
    ),
    /** Searches the flow modules in a Connect Customer instance, with optional filtering. This call returns one page. Use searchContactFlowModulesPages to read subsequent pages. */
    searchContactFlowModules: bindOperation(
      searchContactFlowModulesOperationDefinition,
    ),
    /** Searches the flows in a Connect Customer instance, with optional filtering. This call returns one page. Use searchContactFlowsPages to read subsequent pages. */
    searchContactFlows: bindOperation(searchContactFlowsOperationDefinition),
    /** Searches contacts in a Connect Customer instance. This call returns one page. Use searchContactsPages to read subsequent pages. */
    searchContacts: bindOperation(searchContactsOperationDefinition),
    /** Searches for data tables based on the table's ID, name, and description. In the future, this operation can support searching on attribute names and possibly primary values. Follows other search operations closely and supports both search criteria and filters. This call returns one page. Use searchDataTablesPages to read subsequent pages. */
    searchDataTables: bindOperation(searchDataTablesOperationDefinition),
    /** Searches email address in an instance, with optional filtering. */
    searchEmailAddresses: bindOperation(searchEmailAddressesOperation()),
    /** Searches evaluation forms in a Connect Customer instance, with optional filtering. */
    searchEvaluationForms: bindOperation(searchEvaluationFormsOperation()),
    /** Searches the hours of operation overrides. This call returns one page. Use searchHoursOfOperationOverridesPages to read subsequent pages. */
    searchHoursOfOperationOverrides: bindOperation(
      searchHoursOfOperationOverridesOperationDefinition,
    ),
    /** Searches the hours of operation in a Connect Customer instance, with optional filtering. This call returns one page. Use searchHoursOfOperationsPages to read subsequent pages. */
    searchHoursOfOperations: bindOperation(
      searchHoursOfOperationsOperationDefinition,
    ),
    /** Searches for metrics in the specified Connect Customer instance using search criteria and optional tag-based filters. Use pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use searchMetricsPages to read subsequent pages. */
    searchMetrics: bindOperation(searchMetricsOperationDefinition),
    /** Searches for notifications based on specified criteria and filters. Returns a paginated list of notifications matching the search parameters, ordered by descending creation time. Supports filtering by content and tags. */
    searchNotifications: bindOperation(searchNotificationsOperation()),
    /** Searches predefined attributes that meet certain criteria. A predefined attribute is made up of a name and a value. You can use predefined attributes for: This call returns one page. Use searchPredefinedAttributesPages to read subsequent pages. */
    searchPredefinedAttributes: bindOperation(
      searchPredefinedAttributesOperationDefinition,
    ),
    /** Searches prompts in a Connect Customer instance, with optional filtering. This call returns one page. Use searchPromptsPages to read subsequent pages. */
    searchPrompts: bindOperation(searchPromptsOperationDefinition),
    /** Searches queues in a Connect Customer instance, with optional filtering. This call returns one page. Use searchQueuesPages to read subsequent pages. */
    searchQueues: bindOperation(searchQueuesOperationDefinition),
    /** Searches quick connects in a Connect Customer instance, with optional filtering. This call returns one page. Use searchQuickConnectsPages to read subsequent pages. */
    searchQuickConnects: bindOperation(searchQuickConnectsOperationDefinition),
    /** Searches tags used in a Connect Customer instance using optional search criteria. This call returns one page. Use searchResourceTagsPages to read subsequent pages. */
    searchResourceTags: bindOperation(searchResourceTagsOperationDefinition),
    /** Searches routing profiles in a Connect Customer instance, with optional filtering. This call returns one page. Use searchRoutingProfilesPages to read subsequent pages. */
    searchRoutingProfiles: bindOperation(
      searchRoutingProfilesOperationDefinition,
    ),
    /** Searches rules in a Connect Customer instance, with optional filtering. This call returns one page. Use searchRulesPages to read subsequent pages. */
    searchRules: bindOperation(searchRulesOperationDefinition),
    /** Searches security profiles in a Connect Customer instance, with optional filtering. This call returns one page. Use searchSecurityProfilesPages to read subsequent pages. */
    searchSecurityProfiles: bindOperation(
      searchSecurityProfilesOperationDefinition,
    ),
    /** Searches for test cases in the specified Amazon Connect instance, with optional filtering. This call returns one page. Use searchTestCasesPages to read subsequent pages. */
    searchTestCases: bindOperation(searchTestCasesOperationDefinition),
    /** Searches UserHierarchyGroups in a Connect Customer instance, with optional filtering. This call returns one page. Use searchUserHierarchyGroupsPages to read subsequent pages. */
    searchUserHierarchyGroups: bindOperation(
      searchUserHierarchyGroupsOperationDefinition,
    ),
    /** Searches users in a Connect Customer instance, with optional filtering. This call returns one page. Use searchUsersPages to read subsequent pages. */
    searchUsers: bindOperation(searchUsersOperationDefinition),
    /** Searches views based on name, description, or tags. This call returns one page. Use searchViewsPages to read subsequent pages. */
    searchViews: bindOperation(searchViewsOperationDefinition),
    /** Searches for vocabularies within a specific Connect Customer instance using State, NameStartsWith, and LanguageCode. This call returns one page. Use searchVocabulariesPages to read subsequent pages. */
    searchVocabularies: bindOperation(searchVocabulariesOperationDefinition),
    /** Searches for workspace associations with users or routing profiles based on various criteria. This call returns one page. Use searchWorkspaceAssociationsPages to read subsequent pages. */
    searchWorkspaceAssociations: bindOperation(
      searchWorkspaceAssociationsOperationDefinition,
    ),
    /** Searches workspaces based on name, description, visibility, or tags. This call returns one page. Use searchWorkspacesPages to read subsequent pages. */
    searchWorkspaces: bindOperation(searchWorkspacesOperationDefinition),
    /** Processes chat integration events from Amazon Web Services or external integrations to Connect Customer. A chat integration event includes: */
    sendChatIntegrationEvent: bindOperation(
      sendChatIntegrationEventOperation(),
    ),
    /** Send outbound email for outbound campaigns. For more information about outbound campaigns, see Set up Connect Customer outbound campaigns. Success means AWS accepted the request. */
    sendOutboundEmail: bindOperation(sendOutboundEmailOperation()),
    /** Sends an outbound web notification to a customer's web browser for outbound campaigns. For more information about outbound campaigns, see Set up Connect Customer outbound campaigns. Success means AWS accepted the request. */
    sendOutboundWebNotification: bindOperation(
      sendOutboundWebNotificationOperation(),
    ),
    /** Starts a chat contact with an AI agent. */
    startAssistantContact: bindOperation(startAssistantContactOperation()),
    /** Provides a pre-signed Amazon S3 URL in response for uploading your content. */
    startAttachedFileUpload: bindOperation(startAttachedFileUploadOperation()),
    /** Initiates a flow to start a new chat for the customer. Response of this API provides a token required to obtain credentials from the CreateParticipantConnection API in the Connect Customer Participant Service. */
    startChatContact: bindOperation(startChatContactOperation()),
    /** Starts a Contact Lens post-call analytics job for the specified contact. This API runs Conversational Analytics post-contact analysis on a voice recording that is already attached to the contact, generating transcription, sentiment analysis, redaction, and summarization results based on the provided configuration. */
    startContactConversationalAnalyticsJob: bindOperation(
      startContactConversationalAnalyticsJobOperation(),
    ),
    /** Starts an empty evaluation in the specified Connect Customer instance, using the given evaluation form for the particular contact. The evaluation form version used for the contact evaluation corresponds to the currently activated version. If no version is activated for the evaluation form, the contact evaluation cannot be started. */
    startContactEvaluation: bindOperation(startContactEvaluationOperation()),
    /** Enables in-flight message processing for an ongoing chat session. Message processing will stay active for the rest of the chat, even if an individual contact segment ends. Success means AWS accepted the request. */
    startContactMediaProcessing: bindOperation(
      startContactMediaProcessingOperation(),
    ),
    /** Starts recording the contact: Success means AWS accepted the request. */
    startContactRecording: bindOperation(startContactRecordingOperation()),
    /** Initiates real-time message streaming for a new chat contact. */
    startContactStreaming: bindOperation(startContactStreamingOperation()),
    /** Creates an inbound email contact and initiates a flow to start the email contact for the customer. Response of this API provides the ContactId of the email contact created. */
    startEmailContact: bindOperation(startEmailContactOperation()),
    /** Starts an asynchronous validation process for an evaluation form version in the specified Connect Customer instance. The validation first performs structural checks on the form content (such as verifying required fields, valid scoring configuration, and correct conditional logic), then asynchronously analyzes questions configured for generative AI evaluation against a set of best practices. Use GetEvaluationFormValidation to retrieve the status and results once the validation completes. */
    startEvaluationFormValidation: bindOperation(
      startEvaluationFormValidationOperation(),
    ),
    /** Initiates a new outbound SMS or WhatsApp contact to a customer. Response of this API provides the ContactId of the outbound SMS or WhatsApp contact created. */
    startOutboundChatContact: bindOperation(
      startOutboundChatContactOperation(),
    ),
    /** Initiates a flow to send an agent reply or outbound email contact (created from the CreateContact API) to a customer. */
    startOutboundEmailContact: bindOperation(
      startOutboundEmailContactOperation(),
    ),
    /** Places an outbound call to a contact, and then initiates the flow. It performs the actions in the flow that's specified (in ContactFlowId). */
    startOutboundVoiceContact: bindOperation(
      startOutboundVoiceContactOperation(),
    ),
    /** Starts screen sharing for a contact. For more information about screen sharing, see Set up in-app, web, video calling, and screen sharing capabilities in the Connect Customer Administrator Guide. Success means AWS accepted the request. */
    startScreenSharing: bindOperation(startScreenSharingOperation()),
    /** Initiates a flow to start a new task contact. For more information about task contacts, see Concepts: Tasks in Connect Customer in the Connect Customer Administrator Guide. */
    startTaskContact: bindOperation(startTaskContactOperation()),
    /** Starts executing a published test case. */
    startTestCaseExecution: bindOperation(startTestCaseExecutionOperation()),
    /** Places an inbound in-app, web, or video call to a contact, and then initiates the flow. It performs the actions in the flow that are specified (in ContactFlowId) and present in the Connect Customer instance (specified as InstanceId). */
    startWebRTCContact: bindOperation(startWebRTCContactOperation()),
    /** Ends the specified contact. Use this API to stop queued callbacks. It does not work for voice contacts that use the following initiation methods: Success means AWS accepted the request. */
    stopContact: bindOperation(stopContactOperation()),
    /** Stops in-flight message processing for an ongoing chat session. Success means AWS accepted the request. */
    stopContactMediaProcessing: bindOperation(
      stopContactMediaProcessingOperation(),
    ),
    /** Stops recording a call when a contact is being recorded. StopContactRecording is a one-time action. If you use StopContactRecording to stop recording an ongoing call, you can't use StartContactRecording to restart it. For scenarios where the recording has started and you want to suspend it for sensitive information (for example, to collect a credit card number), and then restart it, use SuspendContactRecording and ResumeContactRecording. Success means AWS accepted the request. */
    stopContactRecording: bindOperation(stopContactRecordingOperation()),
    /** Ends message streaming on a specified contact. To restart message streaming on that contact, call the StartContactStreaming API. Success means AWS accepted the request. */
    stopContactStreaming: bindOperation(stopContactStreamingOperation()),
    /** Stops a running test execution. Success means AWS accepted the request. */
    stopTestCaseExecution: bindOperation(stopTestCaseExecutionOperation()),
    /** Submits a contact evaluation in the specified Connect Customer instance. Answers included in the request are merged with existing answers for the given evaluation. If no answers or notes are passed, the evaluation is submitted with the existing answers and notes. You can delete an answer or note by passing an empty object ({}) to the question identifier. */
    submitContactEvaluation: bindOperation(submitContactEvaluationOperation()),
    /** When a contact is being recorded, this API suspends recording whatever is selected in the flow configuration: call (IVR or agent), screen, or both. If only call recording or only screen recording is enabled, then it would be suspended. For example, you might suspend the screen recording while collecting sensitive information, such as a credit card number. Then use ResumeContactRecording to restart recording the screen. Success means AWS accepted the request. */
    suspendContactRecording: bindOperation(suspendContactRecordingOperation()),
    /** Adds the specified tags to the contact resource. For more information about this API is used, see Set up granular billing for a detailed view of your Connect Customer usage. Success means AWS accepted the request. */
    tagContact: bindOperation(tagContactOperation()),
    /** Adds the specified tags to the specified resource. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Transfers TASK or EMAIL contacts from one agent or queue to another agent or queue at any point after a contact is created. You can transfer a contact to another queue by providing the flow which orchestrates the contact to the destination queue. This gives you more control over contact handling and helps you adhere to the service level agreement (SLA) guaranteed to your customers. */
    transferContact: bindOperation(transferContactOperation()),
    /** Removes the specified tags from the contact resource. For more information about this API is used, see Set up granular billing for a detailed view of your Connect Customer usage. Success means AWS accepted the request. */
    untagContact: bindOperation(untagContactOperation()),
    /** Removes the specified tags from the specified resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates agent status. Success means AWS accepted the request. */
    updateAgentStatus: bindOperation(updateAgentStatusOperation()),
    /** Updates the content of an analytics dashboard in the specified Connect Customer instance: its data segments, filters, filter options, template, and widgets. To update the name, description, status, or owner, use UpdateAnalyticsDashboardMetadata. Success means AWS accepted the request. */
    updateAnalyticsDashboardContent: bindOperation(
      updateAnalyticsDashboardContentOperation(),
    ),
    /** Updates the name, description, status, and owner of an analytics dashboard in the specified Connect Customer instance. To update the widgets, filters, or data segments, use UpdateAnalyticsDashboardContent. Success means AWS accepted the request. */
    updateAnalyticsDashboardMetadata: bindOperation(
      updateAnalyticsDashboardMetadataOperation(),
    ),
    /** Updates the presentation and metric configuration of an analytics widget in the specified Connect Customer instance. To update the name, description, or status, use UpdateAnalyticsWidgetMetadata. Success means AWS accepted the request. */
    updateAnalyticsWidgetContent: bindOperation(
      updateAnalyticsWidgetContentOperation(),
    ),
    /** Updates the name, description, and status of an analytics widget in the specified Connect Customer instance. To update the presentation or the metrics, use UpdateAnalyticsWidgetContent. Success means AWS accepted the request. */
    updateAnalyticsWidgetMetadata: bindOperation(
      updateAnalyticsWidgetMetadataOperation(),
    ),
    /** Updates the attached files configuration for the specified Connect Customer instance and attachment scope. */
    updateAttachedFilesConfiguration: bindOperation(
      updateAttachedFilesConfigurationOperation(),
    ),
    /** This API is in preview release for Connect Customer and is subject to change. To request access to this API, contact Amazon Web Services Support. Success means AWS accepted the request. */
    updateAuthenticationProfile: bindOperation(
      updateAuthenticationProfileOperation(),
    ),
    /** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
    updateContact: bindOperation(updateContactOperation()),
    /** Creates or updates user-defined contact attributes associated with the specified contact. Success means AWS accepted the request. */
    updateContactAttributes: bindOperation(updateContactAttributesOperation()),
    /** Updates details about a contact evaluation in the specified Connect Customer instance. A contact evaluation must be in draft state. Answers included in the request are merged with existing answers for the given evaluation. An answer or note can be deleted by passing an empty object ({}) to the question identifier. */
    updateContactEvaluation: bindOperation(updateContactEvaluationOperation()),
    /** Updates the name, description, or flow version associated with an alias. Success means AWS accepted the request. */
    updateContactFlowAlias: bindOperation(updateContactFlowAliasOperation()),
    /** Updates the specified flow. Success means AWS accepted the request. */
    updateContactFlowContent: bindOperation(
      updateContactFlowContentOperation(),
    ),
    /** Updates metadata about specified flow. Success means AWS accepted the request. */
    updateContactFlowMetadata: bindOperation(
      updateContactFlowMetadataOperation(),
    ),
    /** Updates a specific Aliases metadata, including the version it’s tied to, it’s name, and description. Success means AWS accepted the request. */
    updateContactFlowModuleAlias: bindOperation(
      updateContactFlowModuleAliasOperation(),
    ),
    /** Updates specified flow module for the specified Connect Customer instance. Success means AWS accepted the request. */
    updateContactFlowModuleContent: bindOperation(
      updateContactFlowModuleContentOperation(),
    ),
    /** Updates metadata about specified flow module. Success means AWS accepted the request. */
    updateContactFlowModuleMetadata: bindOperation(
      updateContactFlowModuleMetadataOperation(),
    ),
    /** The name of the flow. Success means AWS accepted the request. */
    updateContactFlowName: bindOperation(updateContactFlowNameOperation()),
    /** Updates routing priority and age on the contact (QueuePriority and QueueTimeAdjustmentInSeconds). These properties can be used to change a customer's position in the queue. For example, you can move a contact to the back of the queue by setting a lower routing priority relative to other contacts in queue; or you can move a contact to the front of the queue by increasing the routing age which will make the contact look artificially older and therefore higher up in the first-in-first-out routing order. Note that adjusting the routing age of a contact affects only its position in queue, and not its actual queue wait time as reported through metrics. These properties can also be updated by using the Set routing priority / age flow block. Success means AWS accepted the request. */
    updateContactRoutingData: bindOperation(
      updateContactRoutingDataOperation(),
    ),
    /** Updates the scheduled time of a task contact that is already scheduled. Success means AWS accepted the request. */
    updateContactSchedule: bindOperation(updateContactScheduleOperation()),
    /** Updates the task template association on an existing task contact. You can update the task template on a contact before assignment to support tasks that are created without a template (for example Rules or disconnect flows) or change the agent interaction form to represent the latest task data (for example an initial request that was submitted as a refund gets updated to an account cancellation and requires a new template). Success means AWS accepted the request. */
    updateContactTaskTemplate: bindOperation(
      updateContactTaskTemplateOperation(),
    ),
    /** Updates the cross-region routing configuration for an Amazon Connect Global Resiliency instance enabled for global routing. When invoked with IsolatedAll set to true, this operation disables cross-region routing, meaning contacts originating in one Region will no longer be routed to agents in another Region. Success means AWS accepted the request. */
    updateCrossRegionRouting: bindOperation(
      updateCrossRegionRoutingOperation(),
    ),
    /** Updates all properties for an attribute using all properties from CreateDataTableAttribute. There are no other granular update endpoints. It does not act as a patch operation - all properties must be provided. System managed attributes are not mutable by customers. Changing an attribute's validation does not invalidate existing values since validation only runs when values are created or updated. */
    updateDataTableAttribute: bindOperation(
      updateDataTableAttributeOperation(),
    ),
    /** Updates the metadata properties of a data table. Accepts all fields similar to CreateDataTable, except for fields and tags. There are no other granular update endpoints. It does not act as a patch operation - all properties must be provided or defaults will be used. Fields follow the same requirements as CreateDataTable. */
    updateDataTableMetadata: bindOperation(updateDataTableMetadataOperation()),
    /** Updates the primary values for a record. This operation affects all existing values that are currently associated to the record and its primary values. Users that have restrictions on attributes and/or primary values are not authorized to use this endpoint. The combination of new primary values must be unique within the table. */
    updateDataTablePrimaryValues: bindOperation(
      updateDataTablePrimaryValuesOperation(),
    ),
    /** Updates an email address metadata. For more information about email addresses, see Create email addresses in the Connect Customer Administrator Guide. */
    updateEmailAddressMetadata: bindOperation(
      updateEmailAddressMetadataOperation(),
    ),
    /** Updates details about a specific evaluation form version in the specified Connect Customer instance. Question and section identifiers cannot be duplicated within the same evaluation form. */
    updateEvaluationForm: bindOperation(updateEvaluationFormOperation()),
    /** Updates an extraction definition in the specified Connect Customer instance. Success means AWS accepted the request. */
    updateExtractionDefinition: bindOperation(
      updateExtractionDefinitionOperation(),
    ),
    /** Updates the hours of operation. Success means AWS accepted the request. */
    updateHoursOfOperation: bindOperation(updateHoursOfOperationOperation()),
    /** Update the hours of operation override. Success means AWS accepted the request. */
    updateHoursOfOperationOverride: bindOperation(
      updateHoursOfOperationOverrideOperation(),
    ),
    /** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
    updateInstanceAttribute: bindOperation(updateInstanceAttributeOperation()),
    /** This API is in preview release for Connect Customer and is subject to change. Success means AWS accepted the request. */
    updateInstanceStorageConfig: bindOperation(
      updateInstanceStorageConfigOperation(),
    ),
    /** Updates the calculation, unit, and/or trend indicator of an existing metric in the specified Connect Customer instance. Success means AWS accepted the request. */
    updateMetricContent: bindOperation(updateMetricContentOperation()),
    /** Updates the name and/or description of an existing metric in the specified Connect Customer instance. Success means AWS accepted the request. */
    updateMetricMetadata: bindOperation(updateMetricMetadataOperation()),
    /** Updates the localized content of an existing notification. This operation applies to all users for whom the notification was sent. Success means AWS accepted the request. */
    updateNotificationContent: bindOperation(
      updateNotificationContentOperation(),
    ),
    /** Updates the draft outbound email message for a contact. Use this operation to save changes to an in-progress outbound email reply before you send it. This operation applies only to contacts with an OUTBOUND or AGENT_REPLY initiation method; it isn't supported for flow-initiated emails. */
    updateOutboundEmailContactMessage: bindOperation(
      updateOutboundEmailContactMessageOperation(),
    ),
    /** Instructs Connect Customer to resume the authentication process. The subsequent actions depend on the request body contents: Success means AWS accepted the request. */
    updateParticipantAuthentication: bindOperation(
      updateParticipantAuthenticationOperation(),
    ),
    /** Updates timeouts for when human chat participants are to be considered idle, and when agents are automatically disconnected from a chat due to idleness. You can set four timers: Success means AWS accepted the request. */
    updateParticipantRoleConfig: bindOperation(
      updateParticipantRoleConfigOperation(),
    ),
    /** Updates your claimed phone number from its current Connect Customer instance or traffic distribution group to another Connect Customer instance or traffic distribution group in the same Amazon Web Services Region. */
    updatePhoneNumber: bindOperation(updatePhoneNumberOperation()),
    /** Updates a phone number’s metadata. Success means AWS accepted the request. */
    updatePhoneNumberMetadata: bindOperation(
      updatePhoneNumberMetadataOperation(),
    ),
    /** Updates a predefined attribute for the specified Connect Customer instance. A predefined attribute is made up of a name and a value. Success means AWS accepted the request. */
    updatePredefinedAttribute: bindOperation(
      updatePredefinedAttributeOperation(),
    ),
    /** Updates a prompt. */
    updatePrompt: bindOperation(updatePromptOperation()),
    /** Updates the hours of operation for the specified queue. Success means AWS accepted the request. */
    updateQueueHoursOfOperation: bindOperation(
      updateQueueHoursOfOperationOperation(),
    ),
    /** Updates the maximum number of contacts allowed in a queue before it is considered full. Success means AWS accepted the request. */
    updateQueueMaxContacts: bindOperation(updateQueueMaxContactsOperation()),
    /** Updates the name and description of a queue. At least Name or Description must be provided. Success means AWS accepted the request. */
    updateQueueName: bindOperation(updateQueueNameOperation()),
    /** Updates the outbound caller ID name, number, and outbound whisper flow for a specified queue. Success means AWS accepted the request. */
    updateQueueOutboundCallerConfig: bindOperation(
      updateQueueOutboundCallerConfigOperation(),
    ),
    /** Updates the outbound email address Id for a specified queue. Success means AWS accepted the request. */
    updateQueueOutboundEmailConfig: bindOperation(
      updateQueueOutboundEmailConfigOperation(),
    ),
    /** Updates the status of the queue. Success means AWS accepted the request. */
    updateQueueStatus: bindOperation(updateQueueStatusOperation()),
    /** Updates the configuration settings for the specified quick connect. Success means AWS accepted the request. */
    updateQuickConnectConfig: bindOperation(
      updateQuickConnectConfigOperation(),
    ),
    /** Updates the name and description of a quick connect. The request accepts the following data in JSON format. At least Name or Description must be provided. Success means AWS accepted the request. */
    updateQuickConnectName: bindOperation(updateQuickConnectNameOperation()),
    /** Whether agents with this routing profile will have their routing order calculated based on time since their last inbound contact or longest idle time. Success means AWS accepted the request. */
    updateRoutingProfileAgentAvailabilityTimer: bindOperation(
      updateRoutingProfileAgentAvailabilityTimerOperation(),
    ),
    /** Updates the channels that agents can handle in the Contact Control Panel (CCP) for a routing profile. Success means AWS accepted the request. */
    updateRoutingProfileConcurrency: bindOperation(
      updateRoutingProfileConcurrencyOperation(),
    ),
    /** Updates the default outbound queue of a routing profile. Success means AWS accepted the request. */
    updateRoutingProfileDefaultOutboundQueue: bindOperation(
      updateRoutingProfileDefaultOutboundQueueOperation(),
    ),
    /** Updates the name and description of a routing profile. The request accepts the following data in JSON format. At least Name or Description must be provided. Success means AWS accepted the request. */
    updateRoutingProfileName: bindOperation(
      updateRoutingProfileNameOperation(),
    ),
    /** Updates the properties associated with a set of queues for a routing profile. Success means AWS accepted the request. */
    updateRoutingProfileQueues: bindOperation(
      updateRoutingProfileQueuesOperation(),
    ),
    /** Updates a rule for the specified Connect Customer instance. Success means AWS accepted the request. */
    updateRule: bindOperation(updateRuleOperation()),
    /** Updates a security profile. Success means AWS accepted the request. */
    updateSecurityProfile: bindOperation(updateSecurityProfileOperation()),
    /** Updates details about a specific task template in the specified Connect Customer instance. This operation does not support partial updates. Instead it does a full update of template content. */
    updateTaskTemplate: bindOperation(updateTaskTemplateOperation()),
    /** Updates any of the metadata for a test case, such as the name, description, and status or content of an existing test case. This API doesn't allow customers to update the tags of the test case resource for the specified Amazon Connect instance. Success means AWS accepted the request. */
    updateTestCase: bindOperation(updateTestCaseOperation()),
    /** Updates the traffic distribution for a given traffic distribution group. Success means AWS accepted the request. */
    updateTrafficDistribution: bindOperation(
      updateTrafficDistributionOperation(),
    ),
    /** Updates the configuration settings for the specified user, including per-channel auto-accept and after contact work (ACW) timeout settings. Success means AWS accepted the request. */
    updateUserConfig: bindOperation(updateUserConfigOperation()),
    /** Assigns the specified hierarchy group to the specified user. Success means AWS accepted the request. */
    updateUserHierarchy: bindOperation(updateUserHierarchyOperation()),
    /** Updates the name of the user hierarchy group. Success means AWS accepted the request. */
    updateUserHierarchyGroupName: bindOperation(
      updateUserHierarchyGroupNameOperation(),
    ),
    /** Updates the user hierarchy structure: add, remove, and rename user hierarchy levels. Success means AWS accepted the request. */
    updateUserHierarchyStructure: bindOperation(
      updateUserHierarchyStructureOperation(),
    ),
    /** Updates the identity information for the specified user. Success means AWS accepted the request. */
    updateUserIdentityInfo: bindOperation(updateUserIdentityInfoOperation()),
    /** Updates the status of a notification for a specific user, such as marking it as read or hidden. Users can only update notification status for notifications that have been sent to them. READ status deprioritizes the notification and greys it out, while HIDDEN status removes it from the notification widget. Success means AWS accepted the request. */
    updateUserNotificationStatus: bindOperation(
      updateUserNotificationStatusOperation(),
    ),
    /** Updates the phone configuration settings for the specified user. Success means AWS accepted the request. */
    updateUserPhoneConfig: bindOperation(updateUserPhoneConfigOperation()),
    /** Updates the properties associated with the proficiencies of a user. Success means AWS accepted the request. */
    updateUserProficiencies: bindOperation(updateUserProficienciesOperation()),
    /** Assigns the specified routing profile to the specified user. Success means AWS accepted the request. */
    updateUserRoutingProfile: bindOperation(
      updateUserRoutingProfileOperation(),
    ),
    /** Assigns the specified security profiles to the specified user. Success means AWS accepted the request. */
    updateUserSecurityProfiles: bindOperation(
      updateUserSecurityProfilesOperation(),
    ),
    /** Updates the view content of the given view identifier in the specified Connect Customer instance. */
    updateViewContent: bindOperation(updateViewContentOperation()),
    /** Updates the view metadata. Note that either Name or Description must be provided. Success means AWS accepted the request. */
    updateViewMetadata: bindOperation(updateViewMetadataOperation()),
    /** Updates the metadata of a workspace, such as its name and description. Success means AWS accepted the request. */
    updateWorkspaceMetadata: bindOperation(updateWorkspaceMetadataOperation()),
    /** Updates the configuration of a page in a workspace, including the associated view and input data. Success means AWS accepted the request. */
    updateWorkspacePage: bindOperation(updateWorkspacePageOperation()),
    /** Updates the theme configuration for a workspace, including colors and styling. Success means AWS accepted the request. */
    updateWorkspaceTheme: bindOperation(updateWorkspaceThemeOperation()),
    /** Updates the visibility setting of a workspace. The setting controls whether the workspace is available to all users, only to assigned users and routing profiles, to end customers who sign in with a customer profile, or to no one. Success means AWS accepted the request. */
    updateWorkspaceVisibility: bindOperation(
      updateWorkspaceVisibilityOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    evaluateDataTableValuesPages: bindOperationPages(
      evaluateDataTableValuesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getCurrentMetricDataPages: bindOperationPages(
      getCurrentMetricDataOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getCurrentUserDataPages: bindOperationPages(
      getCurrentUserDataOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getMetricDataPages: bindOperationPages(getMetricDataOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getMetricDataV2Pages: bindOperationPages(
      getMetricDataV2OperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAgentStatusesPages: bindOperationPages(
      listAgentStatusesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAnalyticsDashboardsPages: bindOperationPages(
      listAnalyticsDashboardsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAnalyticsWidgetsPages: bindOperationPages(
      listAnalyticsWidgetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listApprovedOriginsPages: bindOperationPages(
      listApprovedOriginsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAttachedFilesConfigurationsPages: bindOperationPages(
      listAttachedFilesConfigurationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAuthenticationProfilesPages: bindOperationPages(
      listAuthenticationProfilesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listBotsPages: bindOperationPages(listBotsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listChildHoursOfOperationsPages: bindOperationPages(
      listChildHoursOfOperationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listContactEvaluationsPages: bindOperationPages(
      listContactEvaluationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listContactFlowAliasesPages: bindOperationPages(
      listContactFlowAliasesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listContactFlowModuleAliasesPages: bindOperationPages(
      listContactFlowModuleAliasesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listContactFlowModuleVersionsPages: bindOperationPages(
      listContactFlowModuleVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listContactFlowModulesPages: bindOperationPages(
      listContactFlowModulesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listContactFlowVersionsPages: bindOperationPages(
      listContactFlowVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listContactFlowsPages: bindOperationPages(
      listContactFlowsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listContactReferencesPages: bindOperationPages(
      listContactReferencesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDataTableAttributesPages: bindOperationPages(
      listDataTableAttributesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDataTablePrimaryValuesPages: bindOperationPages(
      listDataTablePrimaryValuesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDataTableValuesPages: bindOperationPages(
      listDataTableValuesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDataTablesPages: bindOperationPages(listDataTablesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listDefaultVocabulariesPages: bindOperationPages(
      listDefaultVocabulariesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEntitySecurityProfilesPages: bindOperationPages(
      listEntitySecurityProfilesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEvaluationFormAIVersionsPages: bindOperationPages(
      listEvaluationFormAIVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEvaluationFormVersionsPages: bindOperationPages(
      listEvaluationFormVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listEvaluationFormsPages: bindOperationPages(
      listEvaluationFormsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listExtractionDefinitionsPages: bindOperationPages(
      listExtractionDefinitionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listFlowAssociationsPages: bindOperationPages(
      listFlowAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listHoursOfOperationOverridesPages: bindOperationPages(
      listHoursOfOperationOverridesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listHoursOfOperationsPages: bindOperationPages(
      listHoursOfOperationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInstanceAttributesPages: bindOperationPages(
      listInstanceAttributesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInstanceStorageConfigsPages: bindOperationPages(
      listInstanceStorageConfigsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listInstancesPages: bindOperationPages(listInstancesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listIntegrationAssociationsPages: bindOperationPages(
      listIntegrationAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLambdaFunctionsPages: bindOperationPages(
      listLambdaFunctionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listLexBotsPages: bindOperationPages(listLexBotsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listMetricsPages: bindOperationPages(listMetricsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPhoneNumbersPages: bindOperationPages(
      listPhoneNumbersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPhoneNumbersV2Pages: bindOperationPages(
      listPhoneNumbersV2OperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPredefinedAttributesPages: bindOperationPages(
      listPredefinedAttributesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPromptsPages: bindOperationPages(listPromptsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listQueueQuickConnectsPages: bindOperationPages(
      listQueueQuickConnectsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listQueuesPages: bindOperationPages(listQueuesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listQuickConnectsPages: bindOperationPages(
      listQuickConnectsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRealtimeContactAnalysisSegmentsV2Pages: bindOperationPages(
      listRealtimeContactAnalysisSegmentsV2OperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listReplicationFindingsPages: bindOperationPages(
      listReplicationFindingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRoutingProfileManualAssignmentQueuesPages: bindOperationPages(
      listRoutingProfileManualAssignmentQueuesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRoutingProfileQueuesPages: bindOperationPages(
      listRoutingProfileQueuesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRoutingProfilesPages: bindOperationPages(
      listRoutingProfilesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRulesPages: bindOperationPages(listRulesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSecurityKeysPages: bindOperationPages(
      listSecurityKeysOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSecurityProfileAIAgentsPages: bindOperationPages(
      listSecurityProfileAIAgentsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSecurityProfileApplicationsPages: bindOperationPages(
      listSecurityProfileApplicationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSecurityProfileFlowModulesPages: bindOperationPages(
      listSecurityProfileFlowModulesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSecurityProfilePermissionsPages: bindOperationPages(
      listSecurityProfilePermissionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listSecurityProfilesPages: bindOperationPages(
      listSecurityProfilesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTaskTemplatesPages: bindOperationPages(
      listTaskTemplatesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTestCasesPages: bindOperationPages(listTestCasesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTrafficDistributionGroupUsersPages: bindOperationPages(
      listTrafficDistributionGroupUsersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTrafficDistributionGroupsPages: bindOperationPages(
      listTrafficDistributionGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUseCasesPages: bindOperationPages(listUseCasesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUserHierarchyGroupsPages: bindOperationPages(
      listUserHierarchyGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUserProficienciesPages: bindOperationPages(
      listUserProficienciesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listUsersPages: bindOperationPages(listUsersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listViewVersionsPages: bindOperationPages(
      listViewVersionsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listViewsPages: bindOperationPages(listViewsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWorkspacePagesPages: bindOperationPages(
      listWorkspacePagesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWorkspacesPages: bindOperationPages(listWorkspacesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchAgentStatusesPages: bindOperationPages(
      searchAgentStatusesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchAnalyticsDashboardsPages: bindOperationPages(
      searchAnalyticsDashboardsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchAnalyticsWidgetsPages: bindOperationPages(
      searchAnalyticsWidgetsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchAvailablePhoneNumbersPages: bindOperationPages(
      searchAvailablePhoneNumbersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchContactFlowModulesPages: bindOperationPages(
      searchContactFlowModulesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchContactFlowsPages: bindOperationPages(
      searchContactFlowsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchContactsPages: bindOperationPages(searchContactsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchDataTablesPages: bindOperationPages(
      searchDataTablesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchHoursOfOperationOverridesPages: bindOperationPages(
      searchHoursOfOperationOverridesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchHoursOfOperationsPages: bindOperationPages(
      searchHoursOfOperationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchMetricsPages: bindOperationPages(searchMetricsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchPredefinedAttributesPages: bindOperationPages(
      searchPredefinedAttributesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchPromptsPages: bindOperationPages(searchPromptsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchQueuesPages: bindOperationPages(searchQueuesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchQuickConnectsPages: bindOperationPages(
      searchQuickConnectsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchResourceTagsPages: bindOperationPages(
      searchResourceTagsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchRoutingProfilesPages: bindOperationPages(
      searchRoutingProfilesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchRulesPages: bindOperationPages(searchRulesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchSecurityProfilesPages: bindOperationPages(
      searchSecurityProfilesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchTestCasesPages: bindOperationPages(
      searchTestCasesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchUserHierarchyGroupsPages: bindOperationPages(
      searchUserHierarchyGroupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchUsersPages: bindOperationPages(searchUsersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchViewsPages: bindOperationPages(searchViewsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchVocabulariesPages: bindOperationPages(
      searchVocabulariesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchWorkspaceAssociationsPages: bindOperationPages(
      searchWorkspaceAssociationsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchWorkspacesPages: bindOperationPages(
      searchWorkspacesOperationDefinition,
    ),
  };
});
