import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsHttpBlobBody, awsHttpBlobRequest } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import {
  Empty as HttpApiSchema_Empty,
  encodeToWithHeaders as HttpApiSchema_encodeToWithHeaders,
} from "effect/http-api/HttpApiSchema";
import {
  encodeKeys as FxSchema_encodeKeys,
  toCodecStringTree as FxSchema_toCodecStringTree,
} from "effect/Schema";
import {
  assign as FxStruct_assign,
  pick as FxStruct_pick,
  renameKeys as FxStruct_renameKeys,
} from "effect/Struct";
import {
  AcceptPredictionsInput as Schemas_AcceptPredictionsInput,
  AcceptPredictionsResponseContent as Schemas_AcceptPredictionsResponseContent,
  AcceptSubscriptionRequestInput as Schemas_AcceptSubscriptionRequestInput,
  AcceptSubscriptionRequestResponseContent as Schemas_AcceptSubscriptionRequestResponseContent,
  AccessDeniedException as Schemas_AccessDeniedException,
  AddEntityOwnerInput as Schemas_AddEntityOwnerInput,
  AddPolicyGrantInput as Schemas_AddPolicyGrantInput,
  AddPolicyGrantResponseContent as Schemas_AddPolicyGrantResponseContent,
  AssociateEnvironmentRoleInput as Schemas_AssociateEnvironmentRoleInput,
  AssociateGovernedTermsInput as Schemas_AssociateGovernedTermsInput,
  BatchGetAttributesMetadataInput as Schemas_BatchGetAttributesMetadataInput,
  BatchGetAttributesMetadataResponseContent as Schemas_BatchGetAttributesMetadataResponseContent,
  BatchPutAttributesMetadataInput as Schemas_BatchPutAttributesMetadataInput,
  BatchPutAttributesMetadataResponseContent as Schemas_BatchPutAttributesMetadataResponseContent,
  CancelMetadataGenerationRunInput as Schemas_CancelMetadataGenerationRunInput,
  CancelSubscriptionInput as Schemas_CancelSubscriptionInput,
  CancelSubscriptionResponseContent as Schemas_CancelSubscriptionResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateAccountPoolInput as Schemas_CreateAccountPoolInput,
  CreateAccountPoolResponseContent as Schemas_CreateAccountPoolResponseContent,
  CreateAssetFilterInput as Schemas_CreateAssetFilterInput,
  CreateAssetFilterResponseContent as Schemas_CreateAssetFilterResponseContent,
  CreateAssetInput as Schemas_CreateAssetInput,
  CreateAssetResponseContent as Schemas_CreateAssetResponseContent,
  CreateAssetRevisionInput as Schemas_CreateAssetRevisionInput,
  CreateAssetRevisionResponseContent as Schemas_CreateAssetRevisionResponseContent,
  CreateAssetTypeInput as Schemas_CreateAssetTypeInput,
  CreateAssetTypeResponseContent as Schemas_CreateAssetTypeResponseContent,
  CreateConnectionInput as Schemas_CreateConnectionInput,
  CreateConnectionResponseContent as Schemas_CreateConnectionResponseContent,
  CreateDataProductInput as Schemas_CreateDataProductInput,
  CreateDataProductResponseContent as Schemas_CreateDataProductResponseContent,
  CreateDataProductRevisionInput as Schemas_CreateDataProductRevisionInput,
  CreateDataProductRevisionResponseContent as Schemas_CreateDataProductRevisionResponseContent,
  CreateDataSourceInput as Schemas_CreateDataSourceInput,
  CreateDataSourceResponseContent as Schemas_CreateDataSourceResponseContent,
  CreateDesignationInput as Schemas_CreateDesignationInput,
  CreateDesignationResponseContent as Schemas_CreateDesignationResponseContent,
  CreateDomainInput as Schemas_CreateDomainInput,
  CreateDomainResponseContent as Schemas_CreateDomainResponseContent,
  CreateDomainUnitInput as Schemas_CreateDomainUnitInput,
  CreateDomainUnitResponseContent as Schemas_CreateDomainUnitResponseContent,
  CreateEnvironmentActionInput as Schemas_CreateEnvironmentActionInput,
  CreateEnvironmentActionResponseContent as Schemas_CreateEnvironmentActionResponseContent,
  CreateEnvironmentBlueprintInput as Schemas_CreateEnvironmentBlueprintInput,
  CreateEnvironmentBlueprintResponseContent as Schemas_CreateEnvironmentBlueprintResponseContent,
  CreateEnvironmentInput as Schemas_CreateEnvironmentInput,
  CreateEnvironmentProfileInput as Schemas_CreateEnvironmentProfileInput,
  CreateEnvironmentProfileResponseContent as Schemas_CreateEnvironmentProfileResponseContent,
  CreateEnvironmentResponseContent as Schemas_CreateEnvironmentResponseContent,
  CreateFormTypeInput as Schemas_CreateFormTypeInput,
  CreateFormTypeResponseContent as Schemas_CreateFormTypeResponseContent,
  CreateGlossaryInput as Schemas_CreateGlossaryInput,
  CreateGlossaryResponseContent as Schemas_CreateGlossaryResponseContent,
  CreateGlossaryTermInput as Schemas_CreateGlossaryTermInput,
  CreateGlossaryTermResponseContent as Schemas_CreateGlossaryTermResponseContent,
  CreateGroupProfileInput as Schemas_CreateGroupProfileInput,
  CreateGroupProfileResponseContent as Schemas_CreateGroupProfileResponseContent,
  CreateListingChangeSetInput as Schemas_CreateListingChangeSetInput,
  CreateListingChangeSetResponseContent as Schemas_CreateListingChangeSetResponseContent,
  CreateNotebookInput as Schemas_CreateNotebookInput,
  CreateNotebookResponseContent as Schemas_CreateNotebookResponseContent,
  CreateProjectInput as Schemas_CreateProjectInput,
  CreateProjectMembershipInput as Schemas_CreateProjectMembershipInput,
  CreateProjectProfileInput as Schemas_CreateProjectProfileInput,
  CreateProjectProfileResponseContent as Schemas_CreateProjectProfileResponseContent,
  CreateProjectResponseContent as Schemas_CreateProjectResponseContent,
  CreateRuleInput as Schemas_CreateRuleInput,
  CreateRuleResponseContent as Schemas_CreateRuleResponseContent,
  CreateSubscriptionGrantInput as Schemas_CreateSubscriptionGrantInput,
  CreateSubscriptionGrantResponseContent as Schemas_CreateSubscriptionGrantResponseContent,
  CreateSubscriptionRequestInput as Schemas_CreateSubscriptionRequestInput,
  CreateSubscriptionRequestResponseContent as Schemas_CreateSubscriptionRequestResponseContent,
  CreateSubscriptionTargetInput as Schemas_CreateSubscriptionTargetInput,
  CreateSubscriptionTargetResponseContent as Schemas_CreateSubscriptionTargetResponseContent,
  CreateUserProfileInput as Schemas_CreateUserProfileInput,
  CreateUserProfileResponseContent as Schemas_CreateUserProfileResponseContent,
  DeleteAccountPoolInput as Schemas_DeleteAccountPoolInput,
  DeleteAssetFilterInput as Schemas_DeleteAssetFilterInput,
  DeleteAssetInput as Schemas_DeleteAssetInput,
  DeleteAssetTypeInput as Schemas_DeleteAssetTypeInput,
  DeleteConnectionInput as Schemas_DeleteConnectionInput,
  DeleteConnectionResponseContent as Schemas_DeleteConnectionResponseContent,
  DeleteDataExportConfigurationInput as Schemas_DeleteDataExportConfigurationInput,
  DeleteDataProductInput as Schemas_DeleteDataProductInput,
  DeleteDataSourceInput as Schemas_DeleteDataSourceInput,
  DeleteDataSourceResponseContent as Schemas_DeleteDataSourceResponseContent,
  DeleteDesignationInput as Schemas_DeleteDesignationInput,
  DeleteDomainInput as Schemas_DeleteDomainInput,
  DeleteDomainResponseContent as Schemas_DeleteDomainResponseContent,
  DeleteDomainUnitInput as Schemas_DeleteDomainUnitInput,
  DeleteEnvironmentActionInput as Schemas_DeleteEnvironmentActionInput,
  DeleteEnvironmentBlueprintConfigurationInput as Schemas_DeleteEnvironmentBlueprintConfigurationInput,
  DeleteEnvironmentBlueprintInput as Schemas_DeleteEnvironmentBlueprintInput,
  DeleteEnvironmentInput as Schemas_DeleteEnvironmentInput,
  DeleteEnvironmentProfileInput as Schemas_DeleteEnvironmentProfileInput,
  DeleteFormTypeInput as Schemas_DeleteFormTypeInput,
  DeleteGlossaryInput as Schemas_DeleteGlossaryInput,
  DeleteGlossaryTermInput as Schemas_DeleteGlossaryTermInput,
  DeleteLineageEventInput as Schemas_DeleteLineageEventInput,
  DeleteLineageEventResponseContent as Schemas_DeleteLineageEventResponseContent,
  DeleteListingInput as Schemas_DeleteListingInput,
  DeleteNotebookInput as Schemas_DeleteNotebookInput,
  DeleteProjectInput as Schemas_DeleteProjectInput,
  DeleteProjectMembershipInput as Schemas_DeleteProjectMembershipInput,
  DeleteProjectProfileInput as Schemas_DeleteProjectProfileInput,
  DeleteRuleInput as Schemas_DeleteRuleInput,
  DeleteSubscriptionGrantInput as Schemas_DeleteSubscriptionGrantInput,
  DeleteSubscriptionGrantResponseContent as Schemas_DeleteSubscriptionGrantResponseContent,
  DeleteSubscriptionRequestInput as Schemas_DeleteSubscriptionRequestInput,
  DeleteSubscriptionTargetInput as Schemas_DeleteSubscriptionTargetInput,
  DeleteTimeSeriesDataPointsInput as Schemas_DeleteTimeSeriesDataPointsInput,
  DisassociateEnvironmentRoleInput as Schemas_DisassociateEnvironmentRoleInput,
  DisassociateGovernedTermsInput as Schemas_DisassociateGovernedTermsInput,
  GetAccountPoolInput as Schemas_GetAccountPoolInput,
  GetAccountPoolResponseContent as Schemas_GetAccountPoolResponseContent,
  GetAssetFilterInput as Schemas_GetAssetFilterInput,
  GetAssetFilterResponseContent as Schemas_GetAssetFilterResponseContent,
  GetAssetInput as Schemas_GetAssetInput,
  GetAssetResponseContent as Schemas_GetAssetResponseContent,
  GetAssetTypeInput as Schemas_GetAssetTypeInput,
  GetAssetTypeResponseContent as Schemas_GetAssetTypeResponseContent,
  GetConnectionInput as Schemas_GetConnectionInput,
  GetConnectionResponseContent as Schemas_GetConnectionResponseContent,
  GetDataExportConfigurationInput as Schemas_GetDataExportConfigurationInput,
  GetDataExportConfigurationResponseContent as Schemas_GetDataExportConfigurationResponseContent,
  GetDataProductInput as Schemas_GetDataProductInput,
  GetDataProductResponseContent as Schemas_GetDataProductResponseContent,
  GetDataSourceInput as Schemas_GetDataSourceInput,
  GetDataSourceResponseContent as Schemas_GetDataSourceResponseContent,
  GetDataSourceRunInput as Schemas_GetDataSourceRunInput,
  GetDataSourceRunResponseContent as Schemas_GetDataSourceRunResponseContent,
  GetDesignationInput as Schemas_GetDesignationInput,
  GetDesignationResponseContent as Schemas_GetDesignationResponseContent,
  GetDomainInput as Schemas_GetDomainInput,
  GetDomainResponseContent as Schemas_GetDomainResponseContent,
  GetDomainUnitInput as Schemas_GetDomainUnitInput,
  GetDomainUnitResponseContent as Schemas_GetDomainUnitResponseContent,
  GetEnvironmentActionInput as Schemas_GetEnvironmentActionInput,
  GetEnvironmentActionResponseContent as Schemas_GetEnvironmentActionResponseContent,
  GetEnvironmentBlueprintConfigurationInput as Schemas_GetEnvironmentBlueprintConfigurationInput,
  GetEnvironmentBlueprintConfigurationResponseContent as Schemas_GetEnvironmentBlueprintConfigurationResponseContent,
  GetEnvironmentBlueprintInput as Schemas_GetEnvironmentBlueprintInput,
  GetEnvironmentBlueprintResponseContent as Schemas_GetEnvironmentBlueprintResponseContent,
  GetEnvironmentCredentialsInput as Schemas_GetEnvironmentCredentialsInput,
  GetEnvironmentCredentialsResponseContent as Schemas_GetEnvironmentCredentialsResponseContent,
  GetEnvironmentInput as Schemas_GetEnvironmentInput,
  GetEnvironmentProfileInput as Schemas_GetEnvironmentProfileInput,
  GetEnvironmentProfileResponseContent as Schemas_GetEnvironmentProfileResponseContent,
  GetEnvironmentResponseContent as Schemas_GetEnvironmentResponseContent,
  GetFormTypeInput as Schemas_GetFormTypeInput,
  GetFormTypeResponseContent as Schemas_GetFormTypeResponseContent,
  GetGlossaryInput as Schemas_GetGlossaryInput,
  GetGlossaryResponseContent as Schemas_GetGlossaryResponseContent,
  GetGlossaryTermInput as Schemas_GetGlossaryTermInput,
  GetGlossaryTermResponseContent as Schemas_GetGlossaryTermResponseContent,
  GetGroupProfileInput as Schemas_GetGroupProfileInput,
  GetGroupProfileResponseContent as Schemas_GetGroupProfileResponseContent,
  GetIamPortalLoginUrlInput as Schemas_GetIamPortalLoginUrlInput,
  GetIamPortalLoginUrlResponseContent as Schemas_GetIamPortalLoginUrlResponseContent,
  GetJobRunInput as Schemas_GetJobRunInput,
  GetJobRunResponseContent as Schemas_GetJobRunResponseContent,
  GetLineageEventInput as Schemas_GetLineageEventInput,
  GetLineageEventOutput as Schemas_GetLineageEventOutput,
  GetLineageNodeInput as Schemas_GetLineageNodeInput,
  GetLineageNodeResponseContent as Schemas_GetLineageNodeResponseContent,
  GetListingInput as Schemas_GetListingInput,
  GetListingResponseContent as Schemas_GetListingResponseContent,
  GetMetadataGenerationRunInput as Schemas_GetMetadataGenerationRunInput,
  GetMetadataGenerationRunResponseContent as Schemas_GetMetadataGenerationRunResponseContent,
  GetNotebookExportInput as Schemas_GetNotebookExportInput,
  GetNotebookExportResponseContent as Schemas_GetNotebookExportResponseContent,
  GetNotebookInput as Schemas_GetNotebookInput,
  GetNotebookResponseContent as Schemas_GetNotebookResponseContent,
  GetNotebookRunInput as Schemas_GetNotebookRunInput,
  GetNotebookRunResponseContent as Schemas_GetNotebookRunResponseContent,
  GetProjectInput as Schemas_GetProjectInput,
  GetProjectProfileInput as Schemas_GetProjectProfileInput,
  GetProjectProfileResponseContent as Schemas_GetProjectProfileResponseContent,
  GetProjectResponseContent as Schemas_GetProjectResponseContent,
  GetRuleInput as Schemas_GetRuleInput,
  GetRuleResponseContent as Schemas_GetRuleResponseContent,
  GetSubscriptionGrantInput as Schemas_GetSubscriptionGrantInput,
  GetSubscriptionGrantResponseContent as Schemas_GetSubscriptionGrantResponseContent,
  GetSubscriptionInput as Schemas_GetSubscriptionInput,
  GetSubscriptionRequestDetailsInput as Schemas_GetSubscriptionRequestDetailsInput,
  GetSubscriptionRequestDetailsResponseContent as Schemas_GetSubscriptionRequestDetailsResponseContent,
  GetSubscriptionResponseContent as Schemas_GetSubscriptionResponseContent,
  GetSubscriptionTargetInput as Schemas_GetSubscriptionTargetInput,
  GetSubscriptionTargetResponseContent as Schemas_GetSubscriptionTargetResponseContent,
  GetTimeSeriesDataPointInput as Schemas_GetTimeSeriesDataPointInput,
  GetTimeSeriesDataPointResponseContent as Schemas_GetTimeSeriesDataPointResponseContent,
  GetUserProfileInput as Schemas_GetUserProfileInput,
  GetUserProfileResponseContent as Schemas_GetUserProfileResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAccountPoolsInput as Schemas_ListAccountPoolsInput,
  ListAccountPoolsResponseContent as Schemas_ListAccountPoolsResponseContent,
  ListAccountsInAccountPoolInput as Schemas_ListAccountsInAccountPoolInput,
  ListAccountsInAccountPoolResponseContent as Schemas_ListAccountsInAccountPoolResponseContent,
  ListAssetFiltersInput as Schemas_ListAssetFiltersInput,
  ListAssetFiltersResponseContent as Schemas_ListAssetFiltersResponseContent,
  ListAssetRevisionsInput as Schemas_ListAssetRevisionsInput,
  ListAssetRevisionsResponseContent as Schemas_ListAssetRevisionsResponseContent,
  ListConnectionsInput as Schemas_ListConnectionsInput,
  ListConnectionsResponseContent as Schemas_ListConnectionsResponseContent,
  ListDataProductRevisionsInput as Schemas_ListDataProductRevisionsInput,
  ListDataProductRevisionsResponseContent as Schemas_ListDataProductRevisionsResponseContent,
  ListDataSourceRunActivitiesInput as Schemas_ListDataSourceRunActivitiesInput,
  ListDataSourceRunActivitiesResponseContent as Schemas_ListDataSourceRunActivitiesResponseContent,
  ListDataSourceRunsInput as Schemas_ListDataSourceRunsInput,
  ListDataSourceRunsResponseContent as Schemas_ListDataSourceRunsResponseContent,
  ListDataSourcesInput as Schemas_ListDataSourcesInput,
  ListDataSourcesResponseContent as Schemas_ListDataSourcesResponseContent,
  ListDesignationsInput as Schemas_ListDesignationsInput,
  ListDesignationsResponseContent as Schemas_ListDesignationsResponseContent,
  ListDomainsInput as Schemas_ListDomainsInput,
  ListDomainsResponseContent as Schemas_ListDomainsResponseContent,
  ListDomainUnitsForParentInput as Schemas_ListDomainUnitsForParentInput,
  ListDomainUnitsForParentResponseContent as Schemas_ListDomainUnitsForParentResponseContent,
  ListEntityOwnersInput as Schemas_ListEntityOwnersInput,
  ListEntityOwnersResponseContent as Schemas_ListEntityOwnersResponseContent,
  ListEnvironmentActionsInput as Schemas_ListEnvironmentActionsInput,
  ListEnvironmentActionsResponseContent as Schemas_ListEnvironmentActionsResponseContent,
  ListEnvironmentBlueprintConfigurationsInput as Schemas_ListEnvironmentBlueprintConfigurationsInput,
  ListEnvironmentBlueprintConfigurationsResponseContent as Schemas_ListEnvironmentBlueprintConfigurationsResponseContent,
  ListEnvironmentBlueprintsInput as Schemas_ListEnvironmentBlueprintsInput,
  ListEnvironmentBlueprintsResponseContent as Schemas_ListEnvironmentBlueprintsResponseContent,
  ListEnvironmentProfilesInput as Schemas_ListEnvironmentProfilesInput,
  ListEnvironmentProfilesResponseContent as Schemas_ListEnvironmentProfilesResponseContent,
  ListEnvironmentsInput as Schemas_ListEnvironmentsInput,
  ListEnvironmentsResponseContent as Schemas_ListEnvironmentsResponseContent,
  ListJobRunsInput as Schemas_ListJobRunsInput,
  ListJobRunsResponseContent as Schemas_ListJobRunsResponseContent,
  ListLineageEventsInput as Schemas_ListLineageEventsInput,
  ListLineageEventsResponseContent as Schemas_ListLineageEventsResponseContent,
  ListLineageNodeHistoryInput as Schemas_ListLineageNodeHistoryInput,
  ListLineageNodeHistoryResponseContent as Schemas_ListLineageNodeHistoryResponseContent,
  ListMetadataGenerationRunsInput as Schemas_ListMetadataGenerationRunsInput,
  ListMetadataGenerationRunsResponseContent as Schemas_ListMetadataGenerationRunsResponseContent,
  ListNotebookRunsInput as Schemas_ListNotebookRunsInput,
  ListNotebookRunsResponseContent as Schemas_ListNotebookRunsResponseContent,
  ListNotebooksInput as Schemas_ListNotebooksInput,
  ListNotebooksResponseContent as Schemas_ListNotebooksResponseContent,
  ListNotificationsInput as Schemas_ListNotificationsInput,
  ListNotificationsResponseContent as Schemas_ListNotificationsResponseContent,
  ListPolicyGrantsInput as Schemas_ListPolicyGrantsInput,
  ListPolicyGrantsResponseContent as Schemas_ListPolicyGrantsResponseContent,
  ListProjectMembershipsInput as Schemas_ListProjectMembershipsInput,
  ListProjectMembershipsResponseContent as Schemas_ListProjectMembershipsResponseContent,
  ListProjectProfilesInput as Schemas_ListProjectProfilesInput,
  ListProjectProfilesResponseContent as Schemas_ListProjectProfilesResponseContent,
  ListProjectsInput as Schemas_ListProjectsInput,
  ListProjectsResponseContent as Schemas_ListProjectsResponseContent,
  ListRulesInput as Schemas_ListRulesInput,
  ListRulesResponseContent as Schemas_ListRulesResponseContent,
  ListSubscriptionGrantsInput as Schemas_ListSubscriptionGrantsInput,
  ListSubscriptionGrantsResponseContent as Schemas_ListSubscriptionGrantsResponseContent,
  ListSubscriptionRequestsInput as Schemas_ListSubscriptionRequestsInput,
  ListSubscriptionRequestsResponseContent as Schemas_ListSubscriptionRequestsResponseContent,
  ListSubscriptionsInput as Schemas_ListSubscriptionsInput,
  ListSubscriptionsResponseContent as Schemas_ListSubscriptionsResponseContent,
  ListSubscriptionTargetsInput as Schemas_ListSubscriptionTargetsInput,
  ListSubscriptionTargetsResponseContent as Schemas_ListSubscriptionTargetsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTimeSeriesDataPointsInput as Schemas_ListTimeSeriesDataPointsInput,
  ListTimeSeriesDataPointsResponseContent as Schemas_ListTimeSeriesDataPointsResponseContent,
  PostLineageEventInput as Schemas_PostLineageEventInput,
  PostLineageEventResponseContent as Schemas_PostLineageEventResponseContent,
  PostTimeSeriesDataPointsInput as Schemas_PostTimeSeriesDataPointsInput,
  PostTimeSeriesDataPointsResponseContent as Schemas_PostTimeSeriesDataPointsResponseContent,
  PutDataExportConfigurationInput as Schemas_PutDataExportConfigurationInput,
  PutEnvironmentBlueprintConfigurationInput as Schemas_PutEnvironmentBlueprintConfigurationInput,
  PutEnvironmentBlueprintConfigurationResponseContent as Schemas_PutEnvironmentBlueprintConfigurationResponseContent,
  QueryGraphInput as Schemas_QueryGraphInput,
  QueryGraphResponseContent as Schemas_QueryGraphResponseContent,
  RejectPredictionsInput as Schemas_RejectPredictionsInput,
  RejectPredictionsResponseContent as Schemas_RejectPredictionsResponseContent,
  RejectSubscriptionRequestInput as Schemas_RejectSubscriptionRequestInput,
  RejectSubscriptionRequestResponseContent as Schemas_RejectSubscriptionRequestResponseContent,
  RemoveEntityOwnerInput as Schemas_RemoveEntityOwnerInput,
  RemovePolicyGrantInput as Schemas_RemovePolicyGrantInput,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RevokeSubscriptionInput as Schemas_RevokeSubscriptionInput,
  RevokeSubscriptionResponseContent as Schemas_RevokeSubscriptionResponseContent,
  SearchGroupProfilesInput as Schemas_SearchGroupProfilesInput,
  SearchGroupProfilesResponseContent as Schemas_SearchGroupProfilesResponseContent,
  SearchInput as Schemas_SearchInput,
  SearchListingsInput as Schemas_SearchListingsInput,
  SearchListingsResponseContent as Schemas_SearchListingsResponseContent,
  SearchResponseContent as Schemas_SearchResponseContent,
  SearchTypesInput as Schemas_SearchTypesInput,
  SearchTypesResponseContent as Schemas_SearchTypesResponseContent,
  SearchUserProfilesInput as Schemas_SearchUserProfilesInput,
  SearchUserProfilesResponseContent as Schemas_SearchUserProfilesResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartDataSourceRunInput as Schemas_StartDataSourceRunInput,
  StartDataSourceRunResponseContent as Schemas_StartDataSourceRunResponseContent,
  StartMetadataGenerationRunInput as Schemas_StartMetadataGenerationRunInput,
  StartMetadataGenerationRunResponseContent as Schemas_StartMetadataGenerationRunResponseContent,
  StartNotebookExportInput as Schemas_StartNotebookExportInput,
  StartNotebookExportResponseContent as Schemas_StartNotebookExportResponseContent,
  StartNotebookImportInput as Schemas_StartNotebookImportInput,
  StartNotebookImportResponseContent as Schemas_StartNotebookImportResponseContent,
  StartNotebookRunInput as Schemas_StartNotebookRunInput,
  StartNotebookRunResponseContent as Schemas_StartNotebookRunResponseContent,
  StartNotebookSyncInput as Schemas_StartNotebookSyncInput,
  StartNotebookSyncResponseContent as Schemas_StartNotebookSyncResponseContent,
  StopNotebookRunInput as Schemas_StopNotebookRunInput,
  StopNotebookRunResponseContent as Schemas_StopNotebookRunResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UnauthorizedException as Schemas_UnauthorizedException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAccountPoolInput as Schemas_UpdateAccountPoolInput,
  UpdateAccountPoolResponseContent as Schemas_UpdateAccountPoolResponseContent,
  UpdateAssetFilterInput as Schemas_UpdateAssetFilterInput,
  UpdateAssetFilterResponseContent as Schemas_UpdateAssetFilterResponseContent,
  UpdateConnectionInput as Schemas_UpdateConnectionInput,
  UpdateConnectionResponseContent as Schemas_UpdateConnectionResponseContent,
  UpdateDataSourceInput as Schemas_UpdateDataSourceInput,
  UpdateDataSourceResponseContent as Schemas_UpdateDataSourceResponseContent,
  UpdateDesignationInput as Schemas_UpdateDesignationInput,
  UpdateDesignationResponseContent as Schemas_UpdateDesignationResponseContent,
  UpdateDomainInput as Schemas_UpdateDomainInput,
  UpdateDomainResponseContent as Schemas_UpdateDomainResponseContent,
  UpdateDomainUnitInput as Schemas_UpdateDomainUnitInput,
  UpdateDomainUnitResponseContent as Schemas_UpdateDomainUnitResponseContent,
  UpdateEnvironmentActionInput as Schemas_UpdateEnvironmentActionInput,
  UpdateEnvironmentActionResponseContent as Schemas_UpdateEnvironmentActionResponseContent,
  UpdateEnvironmentBlueprintInput as Schemas_UpdateEnvironmentBlueprintInput,
  UpdateEnvironmentBlueprintResponseContent as Schemas_UpdateEnvironmentBlueprintResponseContent,
  UpdateEnvironmentInput as Schemas_UpdateEnvironmentInput,
  UpdateEnvironmentProfileInput as Schemas_UpdateEnvironmentProfileInput,
  UpdateEnvironmentProfileResponseContent as Schemas_UpdateEnvironmentProfileResponseContent,
  UpdateEnvironmentResponseContent as Schemas_UpdateEnvironmentResponseContent,
  UpdateGlossaryInput as Schemas_UpdateGlossaryInput,
  UpdateGlossaryResponseContent as Schemas_UpdateGlossaryResponseContent,
  UpdateGlossaryTermInput as Schemas_UpdateGlossaryTermInput,
  UpdateGlossaryTermResponseContent as Schemas_UpdateGlossaryTermResponseContent,
  UpdateGroupProfileInput as Schemas_UpdateGroupProfileInput,
  UpdateGroupProfileResponseContent as Schemas_UpdateGroupProfileResponseContent,
  UpdateNotebookInput as Schemas_UpdateNotebookInput,
  UpdateNotebookResponseContent as Schemas_UpdateNotebookResponseContent,
  UpdateProjectInput as Schemas_UpdateProjectInput,
  UpdateProjectProfileInput as Schemas_UpdateProjectProfileInput,
  UpdateProjectProfileResponseContent as Schemas_UpdateProjectProfileResponseContent,
  UpdateProjectResponseContent as Schemas_UpdateProjectResponseContent,
  UpdateRootDomainUnitOwnerInput as Schemas_UpdateRootDomainUnitOwnerInput,
  UpdateRuleInput as Schemas_UpdateRuleInput,
  UpdateRuleResponseContent as Schemas_UpdateRuleResponseContent,
  UpdateSubscriptionGrantStatusInput as Schemas_UpdateSubscriptionGrantStatusInput,
  UpdateSubscriptionGrantStatusResponseContent as Schemas_UpdateSubscriptionGrantStatusResponseContent,
  UpdateSubscriptionRequestInput as Schemas_UpdateSubscriptionRequestInput,
  UpdateSubscriptionRequestResponseContent as Schemas_UpdateSubscriptionRequestResponseContent,
  UpdateSubscriptionTargetInput as Schemas_UpdateSubscriptionTargetInput,
  UpdateSubscriptionTargetResponseContent as Schemas_UpdateSubscriptionTargetResponseContent,
  UpdateUserProfileInput as Schemas_UpdateUserProfileInput,
  UpdateUserProfileResponseContent as Schemas_UpdateUserProfileResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const dataZoneService: AwsServiceDefinition = {
  service: "com.amazonaws.datazone#DataZone",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "datazone",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://datazone.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://datazone.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://datazone.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://datazone.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://datazone.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://datazone.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://datazone-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://datazone-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://datazone-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://datazone-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://datazone-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://datazone-fips.{region}.api.amazonwebservices.eu",
      },
    ],
    dualStack: [],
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
      },
    ],
  },
};

const dataZoneErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const dataZoneErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const dataZoneErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const dataZoneErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const dataZoneErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const dataZoneErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const dataZoneErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: Schemas_UnauthorizedException,
};

const dataZoneErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const acceptPredictionsOperation = () =>
  ({
    name: "AcceptPredictions",
    method: "PUT",
    path: "/v2/domains/:domainIdentifier/assets/:identifier/accept-predictions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AcceptPredictionsInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      query: Schemas_AcceptPredictionsInput.mapFields(
        FxStruct_pick(["revision"]),
      ),
      payload: Schemas_AcceptPredictionsInput.mapFields(
        FxStruct_pick(["clientToken", "acceptRule", "acceptChoices"]),
      ),
    },
    input: Schemas_AcceptPredictionsInput,
    output: Schemas_AcceptPredictionsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const acceptSubscriptionRequestOperation = () =>
  ({
    name: "AcceptSubscriptionRequest",
    method: "PUT",
    path: "/v2/domains/:domainIdentifier/subscription-requests/:identifier/accept",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AcceptSubscriptionRequestInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_AcceptSubscriptionRequestInput.mapFields(
        FxStruct_pick(["assetPermissions", "decisionComment", "assetScopes"]),
      ),
    },
    input: Schemas_AcceptSubscriptionRequestInput,
    output: Schemas_AcceptSubscriptionRequestResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const addEntityOwnerOperation = () =>
  ({
    name: "AddEntityOwner",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/entities/:entityType/:entityIdentifier/addOwner",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_AddEntityOwnerInput.mapFields(
        FxStruct_pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      payload: Schemas_AddEntityOwnerInput.mapFields(
        FxStruct_pick(["owner", "clientToken"]),
      ),
    },
    input: Schemas_AddEntityOwnerInput,
    output: HttpApiSchema_Empty(201),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const addPolicyGrantOperation = () =>
  ({
    name: "AddPolicyGrant",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/policies/managed/:entityType/:entityIdentifier/addGrant",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_AddPolicyGrantInput.mapFields(
        FxStruct_pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      payload: Schemas_AddPolicyGrantInput.mapFields(
        FxStruct_pick(["principal", "clientToken", "policyType", "detail"]),
      ),
    },
    input: Schemas_AddPolicyGrantInput,
    output: Schemas_AddPolicyGrantResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const associateEnvironmentRoleOperation = () =>
  ({
    name: "AssociateEnvironmentRole",
    method: "PUT",
    path: "/v2/domains/:domainIdentifier/environments/:environmentIdentifier/roles/:environmentRoleArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateEnvironmentRoleInput.mapFields(
        FxStruct_pick([
          "environmentIdentifier",
          "domainIdentifier",
          "environmentRoleArn",
        ]),
      ),
    },
    input: Schemas_AssociateEnvironmentRoleInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const associateGovernedTermsOperation = () =>
  ({
    name: "AssociateGovernedTerms",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/entities/:entityType/:entityIdentifier/associate-governed-terms",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateGovernedTermsInput.mapFields(
        FxStruct_pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      payload: Schemas_AssociateGovernedTermsInput.mapFields(
        FxStruct_pick(["governedGlossaryTerms"]),
      ),
    },
    input: Schemas_AssociateGovernedTermsInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const batchGetAttributesMetadataOperation = () =>
  ({
    name: "BatchGetAttributesMetadata",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/entities/:entityType/:entityIdentifier/attributes-metadata",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchGetAttributesMetadataInput.mapFields(
        FxStruct_pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      query: Schemas_BatchGetAttributesMetadataInput.mapFields(
        FxStruct_pick(["entityRevision", "attributeIdentifiers"]),
      ).pipe(
        FxSchema_encodeKeys({
          attributeIdentifiers: "attributeIdentifier",
        }),
      ),
    },
    input: Schemas_BatchGetAttributesMetadataInput,
    output: Schemas_BatchGetAttributesMetadataResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const batchPutAttributesMetadataOperation = () =>
  ({
    name: "BatchPutAttributesMetadata",
    method: "PUT",
    path: "/v2/domains/:domainIdentifier/entities/:entityType/:entityIdentifier/attributes-metadata",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchPutAttributesMetadataInput.mapFields(
        FxStruct_pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      payload: Schemas_BatchPutAttributesMetadataInput.mapFields(
        FxStruct_pick(["clientToken", "attributes"]),
      ),
    },
    input: Schemas_BatchPutAttributesMetadataInput,
    output: Schemas_BatchPutAttributesMetadataResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const cancelMetadataGenerationRunOperation = () =>
  ({
    name: "CancelMetadataGenerationRun",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/metadata-generation-runs/:identifier/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelMetadataGenerationRunInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_CancelMetadataGenerationRunInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const cancelSubscriptionOperation = () =>
  ({
    name: "CancelSubscription",
    method: "PUT",
    path: "/v2/domains/:domainIdentifier/subscriptions/:identifier/cancel",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CancelSubscriptionInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_CancelSubscriptionInput,
    output: Schemas_CancelSubscriptionResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createAccountPoolOperation = () =>
  ({
    name: "CreateAccountPool",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/account-pools",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateAccountPoolInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateAccountPoolInput.mapFields(
        FxStruct_pick([
          "resolutionStrategy",
          "name",
          "description",
          "accountSource",
        ]),
      ),
    },
    input: Schemas_CreateAccountPoolInput,
    output: Schemas_CreateAccountPoolResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createAssetOperation = () =>
  ({
    name: "CreateAsset",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/assets",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateAssetInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateAssetInput.mapFields(
        FxStruct_pick([
          "typeRevision",
          "owningProjectIdentifier",
          "clientToken",
          "name",
          "externalIdentifier",
          "typeIdentifier",
          "description",
          "glossaryTerms",
          "formsInput",
          "predictionConfiguration",
        ]),
      ),
    },
    input: Schemas_CreateAssetInput,
    output: Schemas_CreateAssetResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createAssetFilterOperation = () =>
  ({
    name: "CreateAssetFilter",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/assets/:assetIdentifier/filters",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateAssetFilterInput.mapFields(
        FxStruct_pick(["domainIdentifier", "assetIdentifier"]),
      ),
      payload: Schemas_CreateAssetFilterInput.mapFields(
        FxStruct_pick(["configuration", "clientToken", "name", "description"]),
      ),
    },
    input: Schemas_CreateAssetFilterInput,
    output: Schemas_CreateAssetFilterResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createAssetRevisionOperation = () =>
  ({
    name: "CreateAssetRevision",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/assets/:identifier/revisions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateAssetRevisionInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_CreateAssetRevisionInput.mapFields(
        FxStruct_pick([
          "typeRevision",
          "clientToken",
          "name",
          "description",
          "glossaryTerms",
          "formsInput",
          "predictionConfiguration",
        ]),
      ),
    },
    input: Schemas_CreateAssetRevisionInput,
    output: Schemas_CreateAssetRevisionResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createAssetTypeOperation = () =>
  ({
    name: "CreateAssetType",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/asset-types",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateAssetTypeInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateAssetTypeInput.mapFields(
        FxStruct_pick([
          "owningProjectIdentifier",
          "name",
          "description",
          "formsInput",
        ]),
      ),
    },
    input: Schemas_CreateAssetTypeInput,
    output: Schemas_CreateAssetTypeResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createConnectionOperation = () =>
  ({
    name: "CreateConnection",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/connections",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateConnectionInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateConnectionInput.mapFields(
        FxStruct_pick([
          "awsLocation",
          "environmentIdentifier",
          "clientToken",
          "configurations",
          "enableTrustedIdentityPropagation",
          "scope",
          "name",
          "description",
          "props",
        ]),
      ),
    },
    input: Schemas_CreateConnectionInput,
    output: Schemas_CreateConnectionResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createDataProductOperation = () =>
  ({
    name: "CreateDataProduct",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/data-products",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateDataProductInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateDataProductInput.mapFields(
        FxStruct_pick([
          "owningProjectIdentifier",
          "clientToken",
          "name",
          "description",
          "glossaryTerms",
          "formsInput",
          "items",
        ]),
      ),
    },
    input: Schemas_CreateDataProductInput,
    output: Schemas_CreateDataProductResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createDataProductRevisionOperation = () =>
  ({
    name: "CreateDataProductRevision",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/data-products/:identifier/revisions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateDataProductRevisionInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_CreateDataProductRevisionInput.mapFields(
        FxStruct_pick([
          "clientToken",
          "name",
          "description",
          "glossaryTerms",
          "formsInput",
          "items",
        ]),
      ),
    },
    input: Schemas_CreateDataProductRevisionInput,
    output: Schemas_CreateDataProductRevisionResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createDataSourceOperation = () =>
  ({
    name: "CreateDataSource",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/data-sources",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateDataSourceInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateDataSourceInput.mapFields(
        FxStruct_pick([
          "environmentIdentifier",
          "configuration",
          "clientToken",
          "description",
          "recommendation",
          "connectionIdentifier",
          "type",
          "publishOnImport",
          "assetFormsInput",
          "schedule",
          "enableSetting",
          "name",
          "projectIdentifier",
        ]),
      ),
    },
    input: Schemas_CreateDataSourceInput,
    output: Schemas_CreateDataSourceResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createDesignationOperation = () =>
  ({
    name: "CreateDesignation",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/designations",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateDesignationInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateDesignationInput.mapFields(
        FxStruct_pick(["name", "description", "policy", "deletionProtection"]),
      ),
    },
    input: Schemas_CreateDesignationInput,
    output: Schemas_CreateDesignationResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createDomainOperation = () =>
  ({
    name: "CreateDomain",
    method: "POST",
    path: "/v2/domains",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateDomainInput.mapFields(
        FxStruct_pick([
          "singleSignOn",
          "serviceRole",
          "kmsKeyIdentifier",
          "clientToken",
          "name",
          "description",
          "domainExecutionRole",
          "domainVersion",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateDomainInput,
    output: Schemas_CreateDomainResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createDomainUnitOperation = () =>
  ({
    name: "CreateDomainUnit",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/domain-units",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateDomainUnitInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateDomainUnitInput.mapFields(
        FxStruct_pick([
          "clientToken",
          "name",
          "description",
          "parentDomainUnitIdentifier",
        ]),
      ),
    },
    input: Schemas_CreateDomainUnitInput,
    output: Schemas_CreateDomainUnitResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createEnvironmentOperation = () =>
  ({
    name: "CreateEnvironment",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/environments",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateEnvironmentInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateEnvironmentInput.mapFields(
        FxStruct_pick([
          "environmentConfigurationName",
          "userParameters",
          "description",
          "deploymentOrder",
          "environmentAccountRegion",
          "environmentBlueprintIdentifier",
          "environmentProfileIdentifier",
          "name",
          "glossaryTerms",
          "environmentConfigurationId",
          "projectIdentifier",
          "environmentAccountIdentifier",
        ]),
      ),
    },
    input: Schemas_CreateEnvironmentInput,
    output: Schemas_CreateEnvironmentResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createEnvironmentActionOperation = () =>
  ({
    name: "CreateEnvironmentAction",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/environments/:environmentIdentifier/actions",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateEnvironmentActionInput.mapFields(
        FxStruct_pick(["environmentIdentifier", "domainIdentifier"]),
      ),
      payload: Schemas_CreateEnvironmentActionInput.mapFields(
        FxStruct_pick(["name", "description", "parameters"]),
      ),
    },
    input: Schemas_CreateEnvironmentActionInput,
    output: Schemas_CreateEnvironmentActionResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createEnvironmentBlueprintOperation = () =>
  ({
    name: "CreateEnvironmentBlueprint",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/environment-blueprints",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateEnvironmentBlueprintInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateEnvironmentBlueprintInput.mapFields(
        FxStruct_pick([
          "provisioningProperties",
          "blueprintCategory",
          "userParameters",
          "name",
          "description",
        ]),
      ),
    },
    input: Schemas_CreateEnvironmentBlueprintInput,
    output: Schemas_CreateEnvironmentBlueprintResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createEnvironmentProfileOperation = () =>
  ({
    name: "CreateEnvironmentProfile",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/environment-profiles",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateEnvironmentProfileInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateEnvironmentProfileInput.mapFields(
        FxStruct_pick([
          "environmentBlueprintIdentifier",
          "awsAccountId",
          "userParameters",
          "name",
          "description",
          "awsAccountRegion",
          "projectIdentifier",
        ]),
      ),
    },
    input: Schemas_CreateEnvironmentProfileInput,
    output: Schemas_CreateEnvironmentProfileResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createFormTypeOperation = () =>
  ({
    name: "CreateFormType",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/form-types",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateFormTypeInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateFormTypeInput.mapFields(
        FxStruct_pick([
          "owningProjectIdentifier",
          "name",
          "description",
          "model",
          "status",
        ]),
      ),
    },
    input: Schemas_CreateFormTypeInput,
    output: Schemas_CreateFormTypeResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createGlossaryOperation = () =>
  ({
    name: "CreateGlossary",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/glossaries",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateGlossaryInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateGlossaryInput.mapFields(
        FxStruct_pick([
          "owningProjectIdentifier",
          "clientToken",
          "name",
          "description",
          "usageRestrictions",
          "status",
        ]),
      ),
    },
    input: Schemas_CreateGlossaryInput,
    output: Schemas_CreateGlossaryResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createGlossaryTermOperation = () =>
  ({
    name: "CreateGlossaryTerm",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/glossary-terms",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateGlossaryTermInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateGlossaryTermInput.mapFields(
        FxStruct_pick([
          "longDescription",
          "termRelations",
          "glossaryIdentifier",
          "clientToken",
          "name",
          "shortDescription",
          "status",
        ]),
      ),
    },
    input: Schemas_CreateGlossaryTermInput,
    output: Schemas_CreateGlossaryTermResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createGroupProfileOperation = () =>
  ({
    name: "CreateGroupProfile",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/group-profiles",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateGroupProfileInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateGroupProfileInput.mapFields(
        FxStruct_pick(["rolePrincipalArn", "clientToken", "groupIdentifier"]),
      ),
    },
    input: Schemas_CreateGroupProfileInput,
    output: Schemas_CreateGroupProfileResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorValidationException,
      dataZoneErrorThrottlingException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createListingChangeSetOperation = () =>
  ({
    name: "CreateListingChangeSet",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/listings/change-set",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateListingChangeSetInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateListingChangeSetInput.mapFields(
        FxStruct_pick([
          "entityType",
          "entityRevision",
          "clientToken",
          "action",
          "entityIdentifier",
        ]),
      ),
    },
    input: Schemas_CreateListingChangeSetInput,
    output: Schemas_CreateListingChangeSetResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createNotebookOperation = () =>
  ({
    name: "CreateNotebook",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/notebooks",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateNotebookInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateNotebookInput.mapFields(
        FxStruct_pick([
          "metadata",
          "owningProjectIdentifier",
          "clientToken",
          "name",
          "description",
          "type",
          "parameters",
        ]),
      ),
    },
    input: Schemas_CreateNotebookInput,
    output: Schemas_CreateNotebookResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createProjectOperation = () =>
  ({
    name: "CreateProject",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/projects",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateProjectInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateProjectInput.mapFields(
        FxStruct_pick([
          "resourceTags",
          "userParameters",
          "domainUnitId",
          "projectCategory",
          "membershipAssignments",
          "name",
          "description",
          "glossaryTerms",
          "projectExecutionRole",
          "projectProfileId",
        ]),
      ),
    },
    input: Schemas_CreateProjectInput,
    output: Schemas_CreateProjectResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createProjectMembershipOperation = () =>
  ({
    name: "CreateProjectMembership",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/projects/:projectIdentifier/createMembership",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateProjectMembershipInput.mapFields(
        FxStruct_pick(["domainIdentifier", "projectIdentifier"]),
      ),
      payload: Schemas_CreateProjectMembershipInput.mapFields(
        FxStruct_pick(["userCreatedDesignationId", "member", "designation"]),
      ),
    },
    input: Schemas_CreateProjectMembershipInput,
    output: HttpApiSchema_Empty(201),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorValidationException,
      dataZoneErrorThrottlingException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createProjectProfileOperation = () =>
  ({
    name: "CreateProjectProfile",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/project-profiles",
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateProjectProfileInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateProjectProfileInput.mapFields(
        FxStruct_pick([
          "projectResourceTags",
          "projectResourceTagsDescription",
          "domainUnitIdentifier",
          "name",
          "description",
          "environmentConfigurations",
          "allowCustomProjectResourceTags",
          "status",
        ]),
      ),
    },
    input: Schemas_CreateProjectProfileInput,
    output: Schemas_CreateProjectProfileResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createRuleOperation = () =>
  ({
    name: "CreateRule",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/rules",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateRuleInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateRuleInput.mapFields(
        FxStruct_pick([
          "clientToken",
          "scope",
          "name",
          "action",
          "description",
          "detail",
          "target",
        ]),
      ),
    },
    input: Schemas_CreateRuleInput,
    output: Schemas_CreateRuleResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createSubscriptionGrantOperation = () =>
  ({
    name: "CreateSubscriptionGrant",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/subscription-grants",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateSubscriptionGrantInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateSubscriptionGrantInput.mapFields(
        FxStruct_pick([
          "environmentIdentifier",
          "clientToken",
          "subscriptionTargetIdentifier",
          "grantedEntity",
          "assetTargetNames",
        ]),
      ),
    },
    input: Schemas_CreateSubscriptionGrantInput,
    output: Schemas_CreateSubscriptionGrantResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createSubscriptionRequestOperation = () =>
  ({
    name: "CreateSubscriptionRequest",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/subscription-requests",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateSubscriptionRequestInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateSubscriptionRequestInput.mapFields(
        FxStruct_pick([
          "assetPermissions",
          "requestReason",
          "clientToken",
          "metadataForms",
          "assetScopes",
          "subscribedPrincipals",
          "subscribedListings",
        ]),
      ),
    },
    input: Schemas_CreateSubscriptionRequestInput,
    output: Schemas_CreateSubscriptionRequestResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createSubscriptionTargetOperation = () =>
  ({
    name: "CreateSubscriptionTarget",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/environments/:environmentIdentifier/subscription-targets",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateSubscriptionTargetInput.mapFields(
        FxStruct_pick(["environmentIdentifier", "domainIdentifier"]),
      ),
      payload: Schemas_CreateSubscriptionTargetInput.mapFields(
        FxStruct_pick([
          "provider",
          "clientToken",
          "name",
          "authorizedPrincipals",
          "applicableAssetTypes",
          "manageAccessRole",
          "type",
          "subscriptionTargetConfig",
          "subscriptionGrantCreationMode",
        ]),
      ),
    },
    input: Schemas_CreateSubscriptionTargetInput,
    output: Schemas_CreateSubscriptionTargetResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const createUserProfileOperation = () =>
  ({
    name: "CreateUserProfile",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/user-profiles",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateUserProfileInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_CreateUserProfileInput.mapFields(
        FxStruct_pick([
          "userIdentifier",
          "clientToken",
          "sessionName",
          "userType",
        ]),
      ),
    },
    input: Schemas_CreateUserProfileInput,
    output: Schemas_CreateUserProfileResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorValidationException,
      dataZoneErrorThrottlingException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteAccountPoolOperation = () =>
  ({
    name: "DeleteAccountPool",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/account-pools/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAccountPoolInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteAccountPoolInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteAssetOperation = () =>
  ({
    name: "DeleteAsset",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/assets/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAssetInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteAssetInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteAssetFilterOperation = () =>
  ({
    name: "DeleteAssetFilter",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/assets/:assetIdentifier/filters/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAssetFilterInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier", "assetIdentifier"]),
      ),
    },
    input: Schemas_DeleteAssetFilterInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteAssetTypeOperation = () =>
  ({
    name: "DeleteAssetType",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/asset-types/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAssetTypeInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteAssetTypeInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteConnectionOperation = () =>
  ({
    name: "DeleteConnection",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/connections/:identifier",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteConnectionInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteConnectionInput,
    output: Schemas_DeleteConnectionResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteDataExportConfigurationOperation = () =>
  ({
    name: "DeleteDataExportConfiguration",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/data-export-configuration",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteDataExportConfigurationInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteDataExportConfigurationInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteDataProductOperation = () =>
  ({
    name: "DeleteDataProduct",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/data-products/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteDataProductInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteDataProductInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteDataSourceOperation = () =>
  ({
    name: "DeleteDataSource",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/data-sources/:identifier",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDataSourceInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      query: Schemas_DeleteDataSourceInput.mapFields(
        FxStruct_pick(["retainPermissionsOnRevokeFailure", "clientToken"]),
      ),
    },
    input: Schemas_DeleteDataSourceInput,
    output: Schemas_DeleteDataSourceResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteDesignationOperation = () =>
  ({
    name: "DeleteDesignation",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/designations/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteDesignationInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteDesignationInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteDomainOperation = () =>
  ({
    name: "DeleteDomain",
    method: "DELETE",
    path: "/v2/domains/:identifier",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteDomainInput.mapFields(
        FxStruct_pick(["identifier"]),
      ),
      query: Schemas_DeleteDomainInput.mapFields(
        FxStruct_pick(["clientToken", "skipDeletionCheck", "cascadeDelete"]),
      ),
    },
    input: Schemas_DeleteDomainInput,
    output: Schemas_DeleteDomainResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteDomainUnitOperation = () =>
  ({
    name: "DeleteDomainUnit",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/domain-units/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteDomainUnitInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteDomainUnitInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteEnvironmentOperation = () =>
  ({
    name: "DeleteEnvironment",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/environments/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteEnvironmentInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteEnvironmentInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteEnvironmentActionOperation = () =>
  ({
    name: "DeleteEnvironmentAction",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/environments/:environmentIdentifier/actions/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteEnvironmentActionInput.mapFields(
        FxStruct_pick([
          "identifier",
          "environmentIdentifier",
          "domainIdentifier",
        ]),
      ),
    },
    input: Schemas_DeleteEnvironmentActionInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteEnvironmentBlueprintOperation = () =>
  ({
    name: "DeleteEnvironmentBlueprint",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/environment-blueprints/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteEnvironmentBlueprintInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteEnvironmentBlueprintInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteEnvironmentBlueprintConfigurationOperation = () =>
  ({
    name: "DeleteEnvironmentBlueprintConfiguration",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/environment-blueprint-configurations/:environmentBlueprintIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteEnvironmentBlueprintConfigurationInput.mapFields(
        FxStruct_pick(["environmentBlueprintIdentifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteEnvironmentBlueprintConfigurationInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorValidationException,
      dataZoneErrorThrottlingException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteEnvironmentProfileOperation = () =>
  ({
    name: "DeleteEnvironmentProfile",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/environment-profiles/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteEnvironmentProfileInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteEnvironmentProfileInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteFormTypeOperation = () =>
  ({
    name: "DeleteFormType",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/form-types/:formTypeIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteFormTypeInput.mapFields(
        FxStruct_pick(["domainIdentifier", "formTypeIdentifier"]),
      ),
    },
    input: Schemas_DeleteFormTypeInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteGlossaryOperation = () =>
  ({
    name: "DeleteGlossary",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/glossaries/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteGlossaryInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteGlossaryInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteGlossaryTermOperation = () =>
  ({
    name: "DeleteGlossaryTerm",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/glossary-terms/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteGlossaryTermInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteGlossaryTermInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteLineageEventOperation = () =>
  ({
    name: "DeleteLineageEvent",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/lineage/events/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteLineageEventInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteLineageEventInput,
    output: Schemas_DeleteLineageEventResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteListingOperation = () =>
  ({
    name: "DeleteListing",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/listings/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteListingInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteListingInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteNotebookOperation = () =>
  ({
    name: "DeleteNotebook",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/notebooks/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteNotebookInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteNotebookInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteProjectOperation = () =>
  ({
    name: "DeleteProject",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/projects/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteProjectInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      query: Schemas_DeleteProjectInput.mapFields(
        FxStruct_pick(["skipDeletionCheck"]),
      ),
    },
    input: Schemas_DeleteProjectInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteProjectMembershipOperation = () =>
  ({
    name: "DeleteProjectMembership",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/projects/:projectIdentifier/deleteMembership",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteProjectMembershipInput.mapFields(
        FxStruct_pick(["domainIdentifier", "projectIdentifier"]),
      ),
      payload: Schemas_DeleteProjectMembershipInput.mapFields(
        FxStruct_pick(["member"]),
      ),
    },
    input: Schemas_DeleteProjectMembershipInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteProjectProfileOperation = () =>
  ({
    name: "DeleteProjectProfile",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/project-profiles/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteProjectProfileInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteProjectProfileInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteRuleOperation = () =>
  ({
    name: "DeleteRule",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/rules/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteRuleInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteRuleInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteSubscriptionGrantOperation = () =>
  ({
    name: "DeleteSubscriptionGrant",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/subscription-grants/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSubscriptionGrantInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteSubscriptionGrantInput,
    output: Schemas_DeleteSubscriptionGrantResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteSubscriptionRequestOperation = () =>
  ({
    name: "DeleteSubscriptionRequest",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/subscription-requests/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteSubscriptionRequestInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_DeleteSubscriptionRequestInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteSubscriptionTargetOperation = () =>
  ({
    name: "DeleteSubscriptionTarget",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/environments/:environmentIdentifier/subscription-targets/:identifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteSubscriptionTargetInput.mapFields(
        FxStruct_pick([
          "identifier",
          "environmentIdentifier",
          "domainIdentifier",
        ]),
      ),
    },
    input: Schemas_DeleteSubscriptionTargetInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const deleteTimeSeriesDataPointsOperation = () =>
  ({
    name: "DeleteTimeSeriesDataPoints",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/entities/:entityType/:entityIdentifier/time-series-data-points",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteTimeSeriesDataPointsInput.mapFields(
        FxStruct_pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      query: Schemas_DeleteTimeSeriesDataPointsInput.mapFields(
        FxStruct_pick(["clientToken", "formName"]),
      ),
    },
    input: Schemas_DeleteTimeSeriesDataPointsInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const disassociateEnvironmentRoleOperation = () =>
  ({
    name: "DisassociateEnvironmentRole",
    method: "DELETE",
    path: "/v2/domains/:domainIdentifier/environments/:environmentIdentifier/roles/:environmentRoleArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateEnvironmentRoleInput.mapFields(
        FxStruct_pick([
          "environmentIdentifier",
          "domainIdentifier",
          "environmentRoleArn",
        ]),
      ),
    },
    input: Schemas_DisassociateEnvironmentRoleInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const disassociateGovernedTermsOperation = () =>
  ({
    name: "DisassociateGovernedTerms",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/entities/:entityType/:entityIdentifier/disassociate-governed-terms",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateGovernedTermsInput.mapFields(
        FxStruct_pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      payload: Schemas_DisassociateGovernedTermsInput.mapFields(
        FxStruct_pick(["governedGlossaryTerms"]),
      ),
    },
    input: Schemas_DisassociateGovernedTermsInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getAccountPoolOperation = () =>
  ({
    name: "GetAccountPool",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/account-pools/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAccountPoolInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetAccountPoolInput,
    output: Schemas_GetAccountPoolResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getAssetOperation = () =>
  ({
    name: "GetAsset",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/assets/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAssetInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      query: Schemas_GetAssetInput.mapFields(FxStruct_pick(["revision"])),
    },
    input: Schemas_GetAssetInput,
    output: Schemas_GetAssetResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getAssetFilterOperation = () =>
  ({
    name: "GetAssetFilter",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/assets/:assetIdentifier/filters/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAssetFilterInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier", "assetIdentifier"]),
      ),
    },
    input: Schemas_GetAssetFilterInput,
    output: Schemas_GetAssetFilterResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getAssetTypeOperation = () =>
  ({
    name: "GetAssetType",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/asset-types/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAssetTypeInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      query: Schemas_GetAssetTypeInput.mapFields(FxStruct_pick(["revision"])),
    },
    input: Schemas_GetAssetTypeInput,
    output: Schemas_GetAssetTypeResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getConnectionOperation = () =>
  ({
    name: "GetConnection",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/connections/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetConnectionInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      query: Schemas_GetConnectionInput.mapFields(
        FxStruct_pick(["withSecret"]),
      ),
    },
    input: Schemas_GetConnectionInput,
    output: Schemas_GetConnectionResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getDataExportConfigurationOperation = () =>
  ({
    name: "GetDataExportConfiguration",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/data-export-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataExportConfigurationInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
    },
    input: Schemas_GetDataExportConfigurationInput,
    output: Schemas_GetDataExportConfigurationResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getDataProductOperation = () =>
  ({
    name: "GetDataProduct",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/data-products/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataProductInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      query: Schemas_GetDataProductInput.mapFields(FxStruct_pick(["revision"])),
    },
    input: Schemas_GetDataProductInput,
    output: Schemas_GetDataProductResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getDataSourceOperation = () =>
  ({
    name: "GetDataSource",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/data-sources/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataSourceInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetDataSourceInput,
    output: Schemas_GetDataSourceResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getDataSourceRunOperation = () =>
  ({
    name: "GetDataSourceRun",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/data-source-runs/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDataSourceRunInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetDataSourceRunInput,
    output: Schemas_GetDataSourceRunResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getDesignationOperation = () =>
  ({
    name: "GetDesignation",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/designations/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDesignationInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetDesignationInput,
    output: Schemas_GetDesignationResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getDomainOperation = () =>
  ({
    name: "GetDomain",
    method: "GET",
    path: "/v2/domains/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDomainInput.mapFields(FxStruct_pick(["identifier"])),
    },
    input: Schemas_GetDomainInput,
    output: Schemas_GetDomainResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getDomainUnitOperation = () =>
  ({
    name: "GetDomainUnit",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/domain-units/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDomainUnitInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetDomainUnitInput,
    output: Schemas_GetDomainUnitResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getEnvironmentOperation = () =>
  ({
    name: "GetEnvironment",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/environments/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEnvironmentInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetEnvironmentInput,
    output: Schemas_GetEnvironmentResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getEnvironmentActionOperation = () =>
  ({
    name: "GetEnvironmentAction",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/environments/:environmentIdentifier/actions/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEnvironmentActionInput.mapFields(
        FxStruct_pick([
          "identifier",
          "environmentIdentifier",
          "domainIdentifier",
        ]),
      ),
    },
    input: Schemas_GetEnvironmentActionInput,
    output: Schemas_GetEnvironmentActionResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getEnvironmentBlueprintOperation = () =>
  ({
    name: "GetEnvironmentBlueprint",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/environment-blueprints/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEnvironmentBlueprintInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetEnvironmentBlueprintInput,
    output: Schemas_GetEnvironmentBlueprintResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getEnvironmentBlueprintConfigurationOperation = () =>
  ({
    name: "GetEnvironmentBlueprintConfiguration",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/environment-blueprint-configurations/:environmentBlueprintIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEnvironmentBlueprintConfigurationInput.mapFields(
        FxStruct_pick(["environmentBlueprintIdentifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetEnvironmentBlueprintConfigurationInput,
    output: Schemas_GetEnvironmentBlueprintConfigurationResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorValidationException,
      dataZoneErrorThrottlingException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getEnvironmentCredentialsOperation = () =>
  ({
    name: "GetEnvironmentCredentials",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/environments/:environmentIdentifier/credentials",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEnvironmentCredentialsInput.mapFields(
        FxStruct_pick(["environmentIdentifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetEnvironmentCredentialsInput,
    output: Schemas_GetEnvironmentCredentialsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getEnvironmentProfileOperation = () =>
  ({
    name: "GetEnvironmentProfile",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/environment-profiles/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEnvironmentProfileInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetEnvironmentProfileInput,
    output: Schemas_GetEnvironmentProfileResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getFormTypeOperation = () =>
  ({
    name: "GetFormType",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/form-types/:formTypeIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetFormTypeInput.mapFields(
        FxStruct_pick(["domainIdentifier", "formTypeIdentifier"]),
      ),
      query: Schemas_GetFormTypeInput.mapFields(FxStruct_pick(["revision"])),
    },
    input: Schemas_GetFormTypeInput,
    output: Schemas_GetFormTypeResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getGlossaryOperation = () =>
  ({
    name: "GetGlossary",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/glossaries/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetGlossaryInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetGlossaryInput,
    output: Schemas_GetGlossaryResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getGlossaryTermOperation = () =>
  ({
    name: "GetGlossaryTerm",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/glossary-terms/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetGlossaryTermInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetGlossaryTermInput,
    output: Schemas_GetGlossaryTermResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getGroupProfileOperation = () =>
  ({
    name: "GetGroupProfile",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/group-profiles/:groupIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetGroupProfileInput.mapFields(
        FxStruct_pick(["domainIdentifier", "groupIdentifier"]),
      ),
    },
    input: Schemas_GetGroupProfileInput,
    output: Schemas_GetGroupProfileResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorValidationException,
      dataZoneErrorThrottlingException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getIamPortalLoginUrlOperation = () =>
  ({
    name: "GetIamPortalLoginUrl",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/get-portal-login-url",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetIamPortalLoginUrlInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
    },
    input: Schemas_GetIamPortalLoginUrlInput,
    output: Schemas_GetIamPortalLoginUrlResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getJobRunOperation = () =>
  ({
    name: "GetJobRun",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/jobRuns/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetJobRunInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetJobRunInput,
    output: Schemas_GetJobRunResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getLineageEventOperation = () =>
  ({
    name: "GetLineageEvent",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/lineage/events/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetLineageEventInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetLineageEventInput,
    output: Schemas_GetLineageEventOutput.pipe(
      HttpApiSchema_encodeToWithHeaders(
        {
          body: awsHttpBlobBody("event", "application/octet-stream"),
          headers: {
            "domain-id": FxSchema_toCodecStringTree(
              Schemas_GetLineageEventOutput.fields.domainId,
            ),
            id: FxSchema_toCodecStringTree(
              Schemas_GetLineageEventOutput.fields.id,
            ),
            "created-by": FxSchema_toCodecStringTree(
              Schemas_GetLineageEventOutput.fields.createdBy,
            ),
            "processing-status": FxSchema_toCodecStringTree(
              Schemas_GetLineageEventOutput.fields.processingStatus,
            ),
            "event-time": FxSchema_toCodecStringTree(
              Schemas_GetLineageEventOutput.fields.eventTime,
            ),
            "created-at": FxSchema_toCodecStringTree(
              Schemas_GetLineageEventOutput.fields.createdAt,
            ),
          },
        },
        {
          decode: (response) =>
            FxStruct_assign(
              response.body,
              FxStruct_renameKeys(response.headers, {
                "domain-id": "domainId",
                id: "id",
                "created-by": "createdBy",
                "processing-status": "processingStatus",
                "event-time": "eventTime",
                "created-at": "createdAt",
              }),
            ),
          encode: (value) => ({
            body: FxStruct_pick(value, ["event"]),
            headers: FxStruct_renameKeys(value, {
              domainId: "domain-id",
              id: "id",
              createdBy: "created-by",
              processingStatus: "processing-status",
              eventTime: "event-time",
              createdAt: "created-at",
            }),
          }),
        },
      ),
    ),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getLineageNodeOperation = () =>
  ({
    name: "GetLineageNode",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/lineage/nodes/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetLineageNodeInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      query: Schemas_GetLineageNodeInput.mapFields(
        FxStruct_pick(["eventTimestamp"]),
      ).pipe(
        FxSchema_encodeKeys({
          eventTimestamp: "timestamp",
        }),
      ),
    },
    input: Schemas_GetLineageNodeInput,
    output: Schemas_GetLineageNodeResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getListingOperation = () =>
  ({
    name: "GetListing",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/listings/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetListingInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      query: Schemas_GetListingInput.mapFields(
        FxStruct_pick(["listingRevision"]),
      ),
    },
    input: Schemas_GetListingInput,
    output: Schemas_GetListingResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getMetadataGenerationRunOperation = () =>
  ({
    name: "GetMetadataGenerationRun",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/metadata-generation-runs/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMetadataGenerationRunInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      query: Schemas_GetMetadataGenerationRunInput.mapFields(
        FxStruct_pick(["type"]),
      ),
    },
    input: Schemas_GetMetadataGenerationRunInput,
    output: Schemas_GetMetadataGenerationRunResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getNotebookOperation = () =>
  ({
    name: "GetNotebook",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/notebooks/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetNotebookInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetNotebookInput,
    output: Schemas_GetNotebookResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getNotebookExportOperation = () =>
  ({
    name: "GetNotebookExport",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/notebook-exports/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetNotebookExportInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetNotebookExportInput,
    output: Schemas_GetNotebookExportResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getNotebookRunOperation = () =>
  ({
    name: "GetNotebookRun",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/notebook-runs/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetNotebookRunInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetNotebookRunInput,
    output: Schemas_GetNotebookRunResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getProjectOperation = () =>
  ({
    name: "GetProject",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/projects/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetProjectInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetProjectInput,
    output: Schemas_GetProjectResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getProjectProfileOperation = () =>
  ({
    name: "GetProjectProfile",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/project-profiles/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetProjectProfileInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetProjectProfileInput,
    output: Schemas_GetProjectProfileResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getRuleOperation = () =>
  ({
    name: "GetRule",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/rules/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRuleInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      query: Schemas_GetRuleInput.mapFields(FxStruct_pick(["revision"])),
    },
    input: Schemas_GetRuleInput,
    output: Schemas_GetRuleResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getSubscriptionOperation = () =>
  ({
    name: "GetSubscription",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/subscriptions/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSubscriptionInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetSubscriptionInput,
    output: Schemas_GetSubscriptionResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getSubscriptionGrantOperation = () =>
  ({
    name: "GetSubscriptionGrant",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/subscription-grants/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSubscriptionGrantInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetSubscriptionGrantInput,
    output: Schemas_GetSubscriptionGrantResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getSubscriptionRequestDetailsOperation = () =>
  ({
    name: "GetSubscriptionRequestDetails",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/subscription-requests/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSubscriptionRequestDetailsInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: Schemas_GetSubscriptionRequestDetailsInput,
    output: Schemas_GetSubscriptionRequestDetailsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getSubscriptionTargetOperation = () =>
  ({
    name: "GetSubscriptionTarget",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/environments/:environmentIdentifier/subscription-targets/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSubscriptionTargetInput.mapFields(
        FxStruct_pick([
          "identifier",
          "environmentIdentifier",
          "domainIdentifier",
        ]),
      ),
    },
    input: Schemas_GetSubscriptionTargetInput,
    output: Schemas_GetSubscriptionTargetResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getTimeSeriesDataPointOperation = () =>
  ({
    name: "GetTimeSeriesDataPoint",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/entities/:entityType/:entityIdentifier/time-series-data-points/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTimeSeriesDataPointInput.mapFields(
        FxStruct_pick([
          "identifier",
          "domainIdentifier",
          "entityType",
          "entityIdentifier",
        ]),
      ),
      query: Schemas_GetTimeSeriesDataPointInput.mapFields(
        FxStruct_pick(["formName"]),
      ),
    },
    input: Schemas_GetTimeSeriesDataPointInput,
    output: Schemas_GetTimeSeriesDataPointResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const getUserProfileOperation = () =>
  ({
    name: "GetUserProfile",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/user-profiles/:userIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetUserProfileInput.mapFields(
        FxStruct_pick(["domainIdentifier", "userIdentifier"]),
      ),
      query: Schemas_GetUserProfileInput.mapFields(
        FxStruct_pick(["sessionName", "type"]),
      ),
    },
    input: Schemas_GetUserProfileInput,
    output: Schemas_GetUserProfileResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorValidationException,
      dataZoneErrorThrottlingException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listAccountPoolsOperation = () =>
  ({
    name: "ListAccountPools",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/account-pools",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAccountPoolsInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      query: Schemas_ListAccountPoolsInput.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "sortOrder",
          "name",
          "sortBy",
        ]),
      ),
    },
    input: Schemas_ListAccountPoolsInput,
    output: Schemas_ListAccountPoolsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listAccountsInAccountPoolOperation = () =>
  ({
    name: "ListAccountsInAccountPool",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/account-pools/:identifier/accounts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAccountsInAccountPoolInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      query: Schemas_ListAccountsInAccountPoolInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAccountsInAccountPoolInput,
    output: Schemas_ListAccountsInAccountPoolResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listAssetFiltersOperation = () =>
  ({
    name: "ListAssetFilters",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/assets/:assetIdentifier/filters",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAssetFiltersInput.mapFields(
        FxStruct_pick(["domainIdentifier", "assetIdentifier"]),
      ),
      query: Schemas_ListAssetFiltersInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: Schemas_ListAssetFiltersInput,
    output: Schemas_ListAssetFiltersResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listAssetRevisionsOperation = () =>
  ({
    name: "ListAssetRevisions",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/assets/:identifier/revisions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAssetRevisionsInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      query: Schemas_ListAssetRevisionsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListAssetRevisionsInput,
    output: Schemas_ListAssetRevisionsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listConnectionsOperation = () =>
  ({
    name: "ListConnections",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/connections",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListConnectionsInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      query: Schemas_ListConnectionsInput.mapFields(
        FxStruct_pick([
          "environmentIdentifier",
          "maxResults",
          "nextToken",
          "sortOrder",
          "scope",
          "name",
          "sortBy",
          "projectIdentifier",
          "type",
        ]),
      ),
    },
    input: Schemas_ListConnectionsInput,
    output: Schemas_ListConnectionsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listDataProductRevisionsOperation = () =>
  ({
    name: "ListDataProductRevisions",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/data-products/:identifier/revisions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataProductRevisionsInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      query: Schemas_ListDataProductRevisionsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListDataProductRevisionsInput,
    output: Schemas_ListDataProductRevisionsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listDataSourceRunActivitiesOperation = () =>
  ({
    name: "ListDataSourceRunActivities",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/data-source-runs/:identifier/activities",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataSourceRunActivitiesInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      query: Schemas_ListDataSourceRunActivitiesInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: Schemas_ListDataSourceRunActivitiesInput,
    output: Schemas_ListDataSourceRunActivitiesResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listDataSourceRunsOperation = () =>
  ({
    name: "ListDataSourceRuns",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/data-sources/:dataSourceIdentifier/runs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataSourceRunsInput.mapFields(
        FxStruct_pick(["domainIdentifier", "dataSourceIdentifier"]),
      ),
      query: Schemas_ListDataSourceRunsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: Schemas_ListDataSourceRunsInput,
    output: Schemas_ListDataSourceRunsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listDataSourcesOperation = () =>
  ({
    name: "ListDataSources",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/data-sources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDataSourcesInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      query: Schemas_ListDataSourcesInput.mapFields(
        FxStruct_pick([
          "environmentIdentifier",
          "nextToken",
          "maxResults",
          "name",
          "connectionIdentifier",
          "projectIdentifier",
          "type",
          "status",
        ]),
      ),
    },
    input: Schemas_ListDataSourcesInput,
    output: Schemas_ListDataSourcesResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listDesignationsOperation = () =>
  ({
    name: "ListDesignations",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/designations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDesignationsInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      query: Schemas_ListDesignationsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListDesignationsInput,
    output: Schemas_ListDesignationsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listDomainUnitsForParentOperation = () =>
  ({
    name: "ListDomainUnitsForParent",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/domain-units",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDomainUnitsForParentInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      query: Schemas_ListDomainUnitsForParentInput.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "parentDomainUnitIdentifier",
        ]),
      ),
    },
    input: Schemas_ListDomainUnitsForParentInput,
    output: Schemas_ListDomainUnitsForParentResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listDomainsOperation = () =>
  ({
    name: "ListDomains",
    method: "GET",
    path: "/v2/domains",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDomainsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: Schemas_ListDomainsInput,
    output: Schemas_ListDomainsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listEntityOwnersOperation = () =>
  ({
    name: "ListEntityOwners",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/entities/:entityType/:entityIdentifier/owners",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListEntityOwnersInput.mapFields(
        FxStruct_pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      query: Schemas_ListEntityOwnersInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListEntityOwnersInput,
    output: Schemas_ListEntityOwnersResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listEnvironmentActionsOperation = () =>
  ({
    name: "ListEnvironmentActions",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/environments/:environmentIdentifier/actions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListEnvironmentActionsInput.mapFields(
        FxStruct_pick(["environmentIdentifier", "domainIdentifier"]),
      ),
      query: Schemas_ListEnvironmentActionsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListEnvironmentActionsInput,
    output: Schemas_ListEnvironmentActionsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listEnvironmentBlueprintConfigurationsOperation = () =>
  ({
    name: "ListEnvironmentBlueprintConfigurations",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/environment-blueprint-configurations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListEnvironmentBlueprintConfigurationsInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      query: Schemas_ListEnvironmentBlueprintConfigurationsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListEnvironmentBlueprintConfigurationsInput,
    output: Schemas_ListEnvironmentBlueprintConfigurationsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorValidationException,
      dataZoneErrorThrottlingException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listEnvironmentBlueprintsOperation = () =>
  ({
    name: "ListEnvironmentBlueprints",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/environment-blueprints",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListEnvironmentBlueprintsInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      query: Schemas_ListEnvironmentBlueprintsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "managed", "name"]),
      ),
    },
    input: Schemas_ListEnvironmentBlueprintsInput,
    output: Schemas_ListEnvironmentBlueprintsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listEnvironmentProfilesOperation = () =>
  ({
    name: "ListEnvironmentProfiles",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/environment-profiles",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListEnvironmentProfilesInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      query: Schemas_ListEnvironmentProfilesInput.mapFields(
        FxStruct_pick([
          "environmentBlueprintIdentifier",
          "awsAccountId",
          "nextToken",
          "maxResults",
          "name",
          "awsAccountRegion",
          "projectIdentifier",
        ]),
      ),
    },
    input: Schemas_ListEnvironmentProfilesInput,
    output: Schemas_ListEnvironmentProfilesResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listEnvironmentsOperation = () =>
  ({
    name: "ListEnvironments",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/environments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListEnvironmentsInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      query: Schemas_ListEnvironmentsInput.mapFields(
        FxStruct_pick([
          "environmentBlueprintIdentifier",
          "awsAccountId",
          "environmentProfileIdentifier",
          "provider",
          "maxResults",
          "nextToken",
          "name",
          "awsAccountRegion",
          "projectIdentifier",
          "status",
        ]),
      ),
    },
    input: Schemas_ListEnvironmentsInput,
    output: Schemas_ListEnvironmentsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listJobRunsOperation = () =>
  ({
    name: "ListJobRuns",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/jobs/:jobIdentifier/runs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListJobRunsInput.mapFields(
        FxStruct_pick(["domainIdentifier", "jobIdentifier"]),
      ),
      query: Schemas_ListJobRunsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "sortOrder", "status"]),
      ),
    },
    input: Schemas_ListJobRunsInput,
    output: Schemas_ListJobRunsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listLineageEventsOperation = () =>
  ({
    name: "ListLineageEvents",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/lineage/events",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListLineageEventsInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      query: Schemas_ListLineageEventsInput.mapFields(
        FxStruct_pick([
          "timestampAfter",
          "processingStatus",
          "maxResults",
          "nextToken",
          "sortOrder",
          "timestampBefore",
        ]),
      ),
    },
    input: Schemas_ListLineageEventsInput,
    output: Schemas_ListLineageEventsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listLineageNodeHistoryOperation = () =>
  ({
    name: "ListLineageNodeHistory",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/lineage/nodes/:identifier/history",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListLineageNodeHistoryInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      query: Schemas_ListLineageNodeHistoryInput.mapFields(
        FxStruct_pick([
          "eventTimestampGTE",
          "maxResults",
          "nextToken",
          "sortOrder",
          "direction",
          "eventTimestampLTE",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          eventTimestampGTE: "timestampGTE",
          eventTimestampLTE: "timestampLTE",
        }),
      ),
    },
    input: Schemas_ListLineageNodeHistoryInput,
    output: Schemas_ListLineageNodeHistoryResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listMetadataGenerationRunsOperation = () =>
  ({
    name: "ListMetadataGenerationRuns",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/metadata-generation-runs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListMetadataGenerationRunsInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      query: Schemas_ListMetadataGenerationRunsInput.mapFields(
        FxStruct_pick([
          "targetIdentifier",
          "nextToken",
          "maxResults",
          "type",
          "status",
        ]),
      ),
    },
    input: Schemas_ListMetadataGenerationRunsInput,
    output: Schemas_ListMetadataGenerationRunsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listNotebookRunsOperation = () =>
  ({
    name: "ListNotebookRuns",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/notebook-runs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListNotebookRunsInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      query: Schemas_ListNotebookRunsInput.mapFields(
        FxStruct_pick([
          "owningProjectIdentifier",
          "maxResults",
          "nextToken",
          "sortOrder",
          "scheduleIdentifier",
          "notebookIdentifier",
          "status",
        ]),
      ),
    },
    input: Schemas_ListNotebookRunsInput,
    output: Schemas_ListNotebookRunsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listNotebooksOperation = () =>
  ({
    name: "ListNotebooks",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/notebooks",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListNotebooksInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      query: Schemas_ListNotebooksInput.mapFields(
        FxStruct_pick([
          "owningProjectIdentifier",
          "maxResults",
          "nextToken",
          "sortOrder",
          "sortBy",
          "type",
          "status",
        ]),
      ),
    },
    input: Schemas_ListNotebooksInput,
    output: Schemas_ListNotebooksResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listNotificationsOperation = () =>
  ({
    name: "ListNotifications",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/notifications",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListNotificationsInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      query: Schemas_ListNotificationsInput.mapFields(
        FxStruct_pick([
          "beforeTimestamp",
          "maxResults",
          "nextToken",
          "subjects",
          "type",
          "afterTimestamp",
          "taskStatus",
        ]),
      ),
    },
    input: Schemas_ListNotificationsInput,
    output: Schemas_ListNotificationsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorValidationException,
      dataZoneErrorThrottlingException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listPolicyGrantsOperation = () =>
  ({
    name: "ListPolicyGrants",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/policies/managed/:entityType/:entityIdentifier/grants",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListPolicyGrantsInput.mapFields(
        FxStruct_pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      query: Schemas_ListPolicyGrantsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "policyType"]),
      ),
    },
    input: Schemas_ListPolicyGrantsInput,
    output: Schemas_ListPolicyGrantsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listProjectMembershipsOperation = () =>
  ({
    name: "ListProjectMemberships",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/projects/:projectIdentifier/memberships",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListProjectMembershipsInput.mapFields(
        FxStruct_pick(["domainIdentifier", "projectIdentifier"]),
      ),
      query: Schemas_ListProjectMembershipsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "sortOrder", "sortBy"]),
      ),
    },
    input: Schemas_ListProjectMembershipsInput,
    output: Schemas_ListProjectMembershipsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listProjectProfilesOperation = () =>
  ({
    name: "ListProjectProfiles",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/project-profiles",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListProjectProfilesInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      query: Schemas_ListProjectProfilesInput.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "sortOrder",
          "name",
          "sortBy",
        ]),
      ),
    },
    input: Schemas_ListProjectProfilesInput,
    output: Schemas_ListProjectProfilesResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listProjectsOperation = () =>
  ({
    name: "ListProjects",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/projects",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListProjectsInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      query: Schemas_ListProjectsInput.mapFields(
        FxStruct_pick([
          "userIdentifier",
          "projectCategory",
          "nextToken",
          "maxResults",
          "name",
          "groupIdentifier",
        ]),
      ),
    },
    input: Schemas_ListProjectsInput,
    output: Schemas_ListProjectsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listRulesOperation = () =>
  ({
    name: "ListRules",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/list-rules/:targetType/:targetIdentifier",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRulesInput.mapFields(
        FxStruct_pick(["targetIdentifier", "domainIdentifier", "targetType"]),
      ),
      query: Schemas_ListRulesInput.mapFields(
        FxStruct_pick([
          "assetTypes",
          "dataProduct",
          "maxResults",
          "nextToken",
          "ruleType",
          "action",
          "projectIds",
          "includeCascaded",
        ]),
      ).pipe(
        FxSchema_encodeKeys({
          action: "ruleAction",
        }),
      ),
    },
    input: Schemas_ListRulesInput,
    output: Schemas_ListRulesResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listSubscriptionGrantsOperation = () =>
  ({
    name: "ListSubscriptionGrants",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/subscription-grants",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSubscriptionGrantsInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      query: Schemas_ListSubscriptionGrantsInput.mapFields(
        FxStruct_pick([
          "owningGroupId",
          "owningProjectId",
          "owningUserId",
          "environmentId",
          "subscribedListingId",
          "maxResults",
          "nextToken",
          "sortOrder",
          "subscriptionTargetId",
          "sortBy",
          "subscriptionId",
          "owningIamPrincipalArn",
        ]),
      ),
    },
    input: Schemas_ListSubscriptionGrantsInput,
    output: Schemas_ListSubscriptionGrantsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listSubscriptionRequestsOperation = () =>
  ({
    name: "ListSubscriptionRequests",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/subscription-requests",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSubscriptionRequestsInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      query: Schemas_ListSubscriptionRequestsInput.mapFields(
        FxStruct_pick([
          "owningGroupId",
          "approverProjectId",
          "subscribedListingId",
          "maxResults",
          "nextToken",
          "sortOrder",
          "owningProjectId",
          "sortBy",
          "owningUserId",
          "status",
          "owningIamPrincipalArn",
        ]),
      ),
    },
    input: Schemas_ListSubscriptionRequestsInput,
    output: Schemas_ListSubscriptionRequestsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listSubscriptionTargetsOperation = () =>
  ({
    name: "ListSubscriptionTargets",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/environments/:environmentIdentifier/subscription-targets",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSubscriptionTargetsInput.mapFields(
        FxStruct_pick(["environmentIdentifier", "domainIdentifier"]),
      ),
      query: Schemas_ListSubscriptionTargetsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "sortOrder", "sortBy"]),
      ),
    },
    input: Schemas_ListSubscriptionTargetsInput,
    output: Schemas_ListSubscriptionTargetsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listSubscriptionsOperation = () =>
  ({
    name: "ListSubscriptions",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/subscriptions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSubscriptionsInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      query: Schemas_ListSubscriptionsInput.mapFields(
        FxStruct_pick([
          "owningGroupId",
          "approverProjectId",
          "owningProjectId",
          "owningUserId",
          "subscriptionRequestIdentifier",
          "subscribedListingId",
          "maxResults",
          "nextToken",
          "sortOrder",
          "sortBy",
          "status",
          "owningIamPrincipalArn",
        ]),
      ),
    },
    input: Schemas_ListSubscriptionsInput,
    output: Schemas_ListSubscriptionsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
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
      params: Schemas_ListTagsForResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorValidationException,
      dataZoneErrorAccessDeniedException,
      dataZoneErrorThrottlingException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const listTimeSeriesDataPointsOperation = () =>
  ({
    name: "ListTimeSeriesDataPoints",
    method: "GET",
    path: "/v2/domains/:domainIdentifier/entities/:entityType/:entityIdentifier/time-series-data-points",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTimeSeriesDataPointsInput.mapFields(
        FxStruct_pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      query: Schemas_ListTimeSeriesDataPointsInput.mapFields(
        FxStruct_pick([
          "endedAt",
          "nextToken",
          "maxResults",
          "formName",
          "startedAt",
        ]),
      ),
    },
    input: Schemas_ListTimeSeriesDataPointsInput,
    output: Schemas_ListTimeSeriesDataPointsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const postLineageEventOperation = () =>
  ({
    name: "PostLineageEvent",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/lineage/events",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PostLineageEventInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      headers: Schemas_PostLineageEventInput.mapFields(
        FxStruct_pick(["clientToken"]),
      ).pipe(
        FxSchema_encodeKeys({
          clientToken: "Client-Token",
        }),
      ),
      payload: awsHttpBlobRequest(
        Schemas_PostLineageEventInput,
        (value) => value.event,
        "application/octet-stream",
      ),
    },
    input: Schemas_PostLineageEventInput,
    output: Schemas_PostLineageEventResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const postTimeSeriesDataPointsOperation = () =>
  ({
    name: "PostTimeSeriesDataPoints",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/entities/:entityType/:entityIdentifier/time-series-data-points",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_PostTimeSeriesDataPointsInput.mapFields(
        FxStruct_pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      payload: Schemas_PostTimeSeriesDataPointsInput.mapFields(
        FxStruct_pick(["clientToken", "forms"]),
      ),
    },
    input: Schemas_PostTimeSeriesDataPointsInput,
    output: Schemas_PostTimeSeriesDataPointsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const putDataExportConfigurationOperation = () =>
  ({
    name: "PutDataExportConfiguration",
    method: "PUT",
    path: "/v2/domains/:domainIdentifier/data-export-configuration",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutDataExportConfigurationInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_PutDataExportConfigurationInput.mapFields(
        FxStruct_pick([
          "enableExport",
          "clientToken",
          "encryptionConfiguration",
        ]),
      ),
    },
    input: Schemas_PutDataExportConfigurationInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const putEnvironmentBlueprintConfigurationOperation = () =>
  ({
    name: "PutEnvironmentBlueprintConfiguration",
    method: "PUT",
    path: "/v2/domains/:domainIdentifier/environment-blueprint-configurations/:environmentBlueprintIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutEnvironmentBlueprintConfigurationInput.mapFields(
        FxStruct_pick(["environmentBlueprintIdentifier", "domainIdentifier"]),
      ),
      payload: Schemas_PutEnvironmentBlueprintConfigurationInput.mapFields(
        FxStruct_pick([
          "manageAccessRoleArn",
          "enabledRegions",
          "provisioningRoleArn",
          "allowUserProvidedConfigurations",
          "globalParameters",
          "environmentRolePermissionBoundary",
          "provisioningConfigurations",
          "resourceConfigurations",
          "regionalParameters",
        ]),
      ),
    },
    input: Schemas_PutEnvironmentBlueprintConfigurationInput,
    output: Schemas_PutEnvironmentBlueprintConfigurationResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorValidationException,
      dataZoneErrorThrottlingException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const queryGraphOperation = () =>
  ({
    name: "QueryGraph",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/graph/query",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_QueryGraphInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      query: Schemas_QueryGraphInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
      payload: Schemas_QueryGraphInput.mapFields(
        FxStruct_pick(["match", "additionalAttributes"]),
      ),
    },
    input: Schemas_QueryGraphInput,
    output: Schemas_QueryGraphResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const rejectPredictionsOperation = () =>
  ({
    name: "RejectPredictions",
    method: "PUT",
    path: "/v2/domains/:domainIdentifier/assets/:identifier/reject-predictions",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RejectPredictionsInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      query: Schemas_RejectPredictionsInput.mapFields(
        FxStruct_pick(["revision"]),
      ),
      payload: Schemas_RejectPredictionsInput.mapFields(
        FxStruct_pick(["rejectChoices", "rejectRule", "clientToken"]),
      ),
    },
    input: Schemas_RejectPredictionsInput,
    output: Schemas_RejectPredictionsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const rejectSubscriptionRequestOperation = () =>
  ({
    name: "RejectSubscriptionRequest",
    method: "PUT",
    path: "/v2/domains/:domainIdentifier/subscription-requests/:identifier/reject",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RejectSubscriptionRequestInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_RejectSubscriptionRequestInput.mapFields(
        FxStruct_pick(["decisionComment"]),
      ),
    },
    input: Schemas_RejectSubscriptionRequestInput,
    output: Schemas_RejectSubscriptionRequestResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const removeEntityOwnerOperation = () =>
  ({
    name: "RemoveEntityOwner",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/entities/:entityType/:entityIdentifier/removeOwner",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_RemoveEntityOwnerInput.mapFields(
        FxStruct_pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      payload: Schemas_RemoveEntityOwnerInput.mapFields(
        FxStruct_pick(["owner", "clientToken"]),
      ),
    },
    input: Schemas_RemoveEntityOwnerInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const removePolicyGrantOperation = () =>
  ({
    name: "RemovePolicyGrant",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/policies/managed/:entityType/:entityIdentifier/removeGrant",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_RemovePolicyGrantInput.mapFields(
        FxStruct_pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      payload: Schemas_RemovePolicyGrantInput.mapFields(
        FxStruct_pick([
          "principal",
          "grantIdentifier",
          "clientToken",
          "policyType",
        ]),
      ),
    },
    input: Schemas_RemovePolicyGrantInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const revokeSubscriptionOperation = () =>
  ({
    name: "RevokeSubscription",
    method: "PUT",
    path: "/v2/domains/:domainIdentifier/subscriptions/:identifier/revoke",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RevokeSubscriptionInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_RevokeSubscriptionInput.mapFields(
        FxStruct_pick(["retainPermissions"]),
      ),
    },
    input: Schemas_RevokeSubscriptionInput,
    output: Schemas_RevokeSubscriptionResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const searchOperation = () =>
  ({
    name: "Search",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/search",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SearchInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_SearchInput.mapFields(
        FxStruct_pick([
          "searchText",
          "owningProjectIdentifier",
          "maxResults",
          "nextToken",
          "searchScope",
          "searchIn",
          "filters",
          "sort",
          "additionalAttributes",
        ]),
      ),
    },
    input: Schemas_SearchInput,
    output: Schemas_SearchResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const searchGroupProfilesOperation = () =>
  ({
    name: "SearchGroupProfiles",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/search-group-profiles",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SearchGroupProfilesInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_SearchGroupProfilesInput.mapFields(
        FxStruct_pick(["groupType", "searchText", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_SearchGroupProfilesInput,
    output: Schemas_SearchGroupProfilesResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorValidationException,
      dataZoneErrorThrottlingException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const searchListingsOperation = () =>
  ({
    name: "SearchListings",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/listings/search",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SearchListingsInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_SearchListingsInput.mapFields(
        FxStruct_pick([
          "searchText",
          "maxResults",
          "nextToken",
          "searchIn",
          "filters",
          "sort",
          "aggregations",
          "additionalAttributes",
        ]),
      ),
    },
    input: Schemas_SearchListingsInput,
    output: Schemas_SearchListingsResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const searchTypesOperation = () =>
  ({
    name: "SearchTypes",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/types-search",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SearchTypesInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_SearchTypesInput.mapFields(
        FxStruct_pick([
          "searchText",
          "maxResults",
          "nextToken",
          "managed",
          "searchScope",
          "searchIn",
          "filters",
          "sort",
        ]),
      ),
    },
    input: Schemas_SearchTypesInput,
    output: Schemas_SearchTypesResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const searchUserProfilesOperation = () =>
  ({
    name: "SearchUserProfiles",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/search-user-profiles",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SearchUserProfilesInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_SearchUserProfilesInput.mapFields(
        FxStruct_pick(["searchText", "maxResults", "nextToken", "userType"]),
      ),
    },
    input: Schemas_SearchUserProfilesInput,
    output: Schemas_SearchUserProfilesResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorValidationException,
      dataZoneErrorThrottlingException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const startDataSourceRunOperation = () =>
  ({
    name: "StartDataSourceRun",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/data-sources/:dataSourceIdentifier/runs",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartDataSourceRunInput.mapFields(
        FxStruct_pick(["domainIdentifier", "dataSourceIdentifier"]),
      ),
      payload: Schemas_StartDataSourceRunInput.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_StartDataSourceRunInput,
    output: Schemas_StartDataSourceRunResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const startMetadataGenerationRunOperation = () =>
  ({
    name: "StartMetadataGenerationRun",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/metadata-generation-runs",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartMetadataGenerationRunInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_StartMetadataGenerationRunInput.mapFields(
        FxStruct_pick([
          "types",
          "clientToken",
          "owningProjectIdentifier",
          "type",
          "target",
        ]),
      ),
    },
    input: Schemas_StartMetadataGenerationRunInput,
    output: Schemas_StartMetadataGenerationRunResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const startNotebookExportOperation = () =>
  ({
    name: "StartNotebookExport",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/notebook-exports",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_StartNotebookExportInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_StartNotebookExportInput.mapFields(
        FxStruct_pick([
          "owningProjectIdentifier",
          "clientToken",
          "notebookIdentifier",
          "fileFormat",
        ]),
      ),
    },
    input: Schemas_StartNotebookExportInput,
    output: Schemas_StartNotebookExportResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const startNotebookImportOperation = () =>
  ({
    name: "StartNotebookImport",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/notebook-imports",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_StartNotebookImportInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_StartNotebookImportInput.mapFields(
        FxStruct_pick([
          "owningProjectIdentifier",
          "clientToken",
          "name",
          "description",
          "sourceLocation",
          "type",
        ]),
      ),
    },
    input: Schemas_StartNotebookImportInput,
    output: Schemas_StartNotebookImportResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const startNotebookRunOperation = () =>
  ({
    name: "StartNotebookRun",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/notebook-runs",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_StartNotebookRunInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_StartNotebookRunInput.mapFields(
        FxStruct_pick([
          "computeConfiguration",
          "metadata",
          "timeoutConfiguration",
          "networkConfiguration",
          "owningProjectIdentifier",
          "notificationConfiguration",
          "clientToken",
          "scheduleIdentifier",
          "notebookIdentifier",
          "triggerSource",
          "parameters",
        ]),
      ),
    },
    input: Schemas_StartNotebookRunInput,
    output: Schemas_StartNotebookRunResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const startNotebookSyncOperation = () =>
  ({
    name: "StartNotebookSync",
    method: "POST",
    path: "/v2/domains/:domainIdentifier/notebook-syncs",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_StartNotebookSyncInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_StartNotebookSyncInput.mapFields(
        FxStruct_pick([
          "notebookId",
          "owningProjectIdentifier",
          "clientToken",
          "name",
          "description",
          "sourceLocation",
          "gitMetadata",
        ]),
      ),
    },
    input: Schemas_StartNotebookSyncInput,
    output: Schemas_StartNotebookSyncResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const stopNotebookRunOperation = () =>
  ({
    name: "StopNotebookRun",
    method: "PUT",
    path: "/v2/domains/:domainIdentifier/notebook-runs/:identifier/stop",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopNotebookRunInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_StopNotebookRunInput.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_StopNotebookRunInput,
    output: Schemas_StopNotebookRunResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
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
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorValidationException,
      dataZoneErrorAccessDeniedException,
      dataZoneErrorThrottlingException,
      dataZoneErrorUnauthorizedException,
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
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorAccessDeniedException,
      dataZoneErrorThrottlingException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateAccountPoolOperation = () =>
  ({
    name: "UpdateAccountPool",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/account-pools/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAccountPoolInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_UpdateAccountPoolInput.mapFields(
        FxStruct_pick([
          "resolutionStrategy",
          "name",
          "description",
          "accountSource",
        ]),
      ),
    },
    input: Schemas_UpdateAccountPoolInput,
    output: Schemas_UpdateAccountPoolResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateAssetFilterOperation = () =>
  ({
    name: "UpdateAssetFilter",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/assets/:assetIdentifier/filters/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateAssetFilterInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier", "assetIdentifier"]),
      ),
      payload: Schemas_UpdateAssetFilterInput.mapFields(
        FxStruct_pick(["configuration", "name", "description"]),
      ),
    },
    input: Schemas_UpdateAssetFilterInput,
    output: Schemas_UpdateAssetFilterResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateConnectionOperation = () =>
  ({
    name: "UpdateConnection",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/connections/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateConnectionInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_UpdateConnectionInput.mapFields(
        FxStruct_pick([
          "awsLocation",
          "configurations",
          "description",
          "props",
        ]),
      ),
    },
    input: Schemas_UpdateConnectionInput,
    output: Schemas_UpdateConnectionResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateDataSourceOperation = () =>
  ({
    name: "UpdateDataSource",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/data-sources/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDataSourceInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_UpdateDataSourceInput.mapFields(
        FxStruct_pick([
          "assetFormsInput",
          "schedule",
          "enableSetting",
          "configuration",
          "retainPermissionsOnRevokeFailure",
          "name",
          "description",
          "recommendation",
          "publishOnImport",
        ]),
      ),
    },
    input: Schemas_UpdateDataSourceInput,
    output: Schemas_UpdateDataSourceResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateDesignationOperation = () =>
  ({
    name: "UpdateDesignation",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/designations/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDesignationInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_UpdateDesignationInput.mapFields(
        FxStruct_pick(["name", "description", "policy", "deletionProtection"]),
      ),
    },
    input: Schemas_UpdateDesignationInput,
    output: Schemas_UpdateDesignationResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateDomainOperation = () =>
  ({
    name: "UpdateDomain",
    method: "PUT",
    path: "/v2/domains/:identifier",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDomainInput.mapFields(
        FxStruct_pick(["identifier"]),
      ),
      query: Schemas_UpdateDomainInput.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
      payload: Schemas_UpdateDomainInput.mapFields(
        FxStruct_pick([
          "singleSignOn",
          "serviceRole",
          "name",
          "description",
          "domainExecutionRole",
        ]),
      ),
    },
    input: Schemas_UpdateDomainInput,
    output: Schemas_UpdateDomainResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateDomainUnitOperation = () =>
  ({
    name: "UpdateDomainUnit",
    method: "PUT",
    path: "/v2/domains/:domainIdentifier/domain-units/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDomainUnitInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_UpdateDomainUnitInput.mapFields(
        FxStruct_pick(["name", "description"]),
      ),
    },
    input: Schemas_UpdateDomainUnitInput,
    output: Schemas_UpdateDomainUnitResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateEnvironmentOperation = () =>
  ({
    name: "UpdateEnvironment",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/environments/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateEnvironmentInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_UpdateEnvironmentInput.mapFields(
        FxStruct_pick([
          "environmentConfigurationName",
          "userParameters",
          "blueprintVersion",
          "name",
          "description",
          "glossaryTerms",
        ]),
      ),
    },
    input: Schemas_UpdateEnvironmentInput,
    output: Schemas_UpdateEnvironmentResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateEnvironmentActionOperation = () =>
  ({
    name: "UpdateEnvironmentAction",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/environments/:environmentIdentifier/actions/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateEnvironmentActionInput.mapFields(
        FxStruct_pick([
          "identifier",
          "environmentIdentifier",
          "domainIdentifier",
        ]),
      ),
      payload: Schemas_UpdateEnvironmentActionInput.mapFields(
        FxStruct_pick(["name", "description", "parameters"]),
      ),
    },
    input: Schemas_UpdateEnvironmentActionInput,
    output: Schemas_UpdateEnvironmentActionResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateEnvironmentBlueprintOperation = () =>
  ({
    name: "UpdateEnvironmentBlueprint",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/environment-blueprints/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateEnvironmentBlueprintInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_UpdateEnvironmentBlueprintInput.mapFields(
        FxStruct_pick([
          "provisioningProperties",
          "blueprintCategory",
          "userParameters",
          "description",
        ]),
      ),
    },
    input: Schemas_UpdateEnvironmentBlueprintInput,
    output: Schemas_UpdateEnvironmentBlueprintResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateEnvironmentProfileOperation = () =>
  ({
    name: "UpdateEnvironmentProfile",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/environment-profiles/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateEnvironmentProfileInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_UpdateEnvironmentProfileInput.mapFields(
        FxStruct_pick([
          "awsAccountId",
          "userParameters",
          "name",
          "description",
          "awsAccountRegion",
        ]),
      ),
    },
    input: Schemas_UpdateEnvironmentProfileInput,
    output: Schemas_UpdateEnvironmentProfileResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateGlossaryOperation = () =>
  ({
    name: "UpdateGlossary",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/glossaries/:identifier",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateGlossaryInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_UpdateGlossaryInput.mapFields(
        FxStruct_pick(["clientToken", "name", "description", "status"]),
      ),
    },
    input: Schemas_UpdateGlossaryInput,
    output: Schemas_UpdateGlossaryResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateGlossaryTermOperation = () =>
  ({
    name: "UpdateGlossaryTerm",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/glossary-terms/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateGlossaryTermInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_UpdateGlossaryTermInput.mapFields(
        FxStruct_pick([
          "longDescription",
          "termRelations",
          "glossaryIdentifier",
          "name",
          "shortDescription",
          "status",
        ]),
      ),
    },
    input: Schemas_UpdateGlossaryTermInput,
    output: Schemas_UpdateGlossaryTermResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateGroupProfileOperation = () =>
  ({
    name: "UpdateGroupProfile",
    method: "PUT",
    path: "/v2/domains/:domainIdentifier/group-profiles/:groupIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateGroupProfileInput.mapFields(
        FxStruct_pick(["domainIdentifier", "groupIdentifier"]),
      ),
      payload: Schemas_UpdateGroupProfileInput.mapFields(
        FxStruct_pick(["status"]),
      ),
    },
    input: Schemas_UpdateGroupProfileInput,
    output: Schemas_UpdateGroupProfileResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorValidationException,
      dataZoneErrorThrottlingException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateNotebookOperation = () =>
  ({
    name: "UpdateNotebook",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/notebooks/:identifier",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateNotebookInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_UpdateNotebookInput.mapFields(
        FxStruct_pick([
          "metadata",
          "cellOrder",
          "clientToken",
          "name",
          "description",
          "environmentConfiguration",
          "type",
          "parameters",
          "status",
        ]),
      ),
    },
    input: Schemas_UpdateNotebookInput,
    output: Schemas_UpdateNotebookResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateProjectOperation = () =>
  ({
    name: "UpdateProject",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/projects/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateProjectInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_UpdateProjectInput.mapFields(
        FxStruct_pick([
          "environmentDeploymentDetails",
          "resourceTags",
          "userParameters",
          "domainUnitId",
          "projectProfileVersion",
          "name",
          "description",
          "glossaryTerms",
        ]),
      ),
    },
    input: Schemas_UpdateProjectInput,
    output: Schemas_UpdateProjectResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateProjectProfileOperation = () =>
  ({
    name: "UpdateProjectProfile",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/project-profiles/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateProjectProfileInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_UpdateProjectProfileInput.mapFields(
        FxStruct_pick([
          "projectResourceTags",
          "projectResourceTagsDescription",
          "domainUnitIdentifier",
          "name",
          "description",
          "environmentConfigurations",
          "allowCustomProjectResourceTags",
          "status",
        ]),
      ),
    },
    input: Schemas_UpdateProjectProfileInput,
    output: Schemas_UpdateProjectProfileResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateRootDomainUnitOwnerOperation = () =>
  ({
    name: "UpdateRootDomainUnitOwner",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/root-domain-unit-owner",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UpdateRootDomainUnitOwnerInput.mapFields(
        FxStruct_pick(["domainIdentifier"]),
      ),
      payload: Schemas_UpdateRootDomainUnitOwnerInput.mapFields(
        FxStruct_pick(["clientToken", "currentOwner", "newOwner"]),
      ),
    },
    input: Schemas_UpdateRootDomainUnitOwnerInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateRuleOperation = () =>
  ({
    name: "UpdateRule",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/rules/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRuleInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_UpdateRuleInput.mapFields(
        FxStruct_pick([
          "scope",
          "name",
          "includeChildDomainUnits",
          "description",
          "detail",
        ]),
      ),
    },
    input: Schemas_UpdateRuleInput,
    output: Schemas_UpdateRuleResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorServiceQuotaExceededException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateSubscriptionGrantStatusOperation = () =>
  ({
    name: "UpdateSubscriptionGrantStatus",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/subscription-grants/:identifier/status/:assetIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSubscriptionGrantStatusInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier", "assetIdentifier"]),
      ),
      payload: Schemas_UpdateSubscriptionGrantStatusInput.mapFields(
        FxStruct_pick(["targetName", "failureCause", "status"]),
      ),
    },
    input: Schemas_UpdateSubscriptionGrantStatusInput,
    output: Schemas_UpdateSubscriptionGrantStatusResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateSubscriptionRequestOperation = () =>
  ({
    name: "UpdateSubscriptionRequest",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/subscription-requests/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSubscriptionRequestInput.mapFields(
        FxStruct_pick(["identifier", "domainIdentifier"]),
      ),
      payload: Schemas_UpdateSubscriptionRequestInput.mapFields(
        FxStruct_pick(["requestReason"]),
      ),
    },
    input: Schemas_UpdateSubscriptionRequestInput,
    output: Schemas_UpdateSubscriptionRequestResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateSubscriptionTargetOperation = () =>
  ({
    name: "UpdateSubscriptionTarget",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/environments/:environmentIdentifier/subscription-targets/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSubscriptionTargetInput.mapFields(
        FxStruct_pick([
          "identifier",
          "environmentIdentifier",
          "domainIdentifier",
        ]),
      ),
      payload: Schemas_UpdateSubscriptionTargetInput.mapFields(
        FxStruct_pick([
          "provider",
          "name",
          "authorizedPrincipals",
          "applicableAssetTypes",
          "manageAccessRole",
          "subscriptionTargetConfig",
          "subscriptionGrantCreationMode",
        ]),
      ),
    },
    input: Schemas_UpdateSubscriptionTargetInput,
    output: Schemas_UpdateSubscriptionTargetResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorConflictException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorThrottlingException,
      dataZoneErrorValidationException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

const updateUserProfileOperation = () =>
  ({
    name: "UpdateUserProfile",
    method: "PUT",
    path: "/v2/domains/:domainIdentifier/user-profiles/:userIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateUserProfileInput.mapFields(
        FxStruct_pick(["domainIdentifier", "userIdentifier"]),
      ),
      payload: Schemas_UpdateUserProfileInput.mapFields(
        FxStruct_pick(["sessionName", "type", "status"]),
      ),
    },
    input: Schemas_UpdateUserProfileInput,
    output: Schemas_UpdateUserProfileResponseContent,
    errors: [
      dataZoneErrorAccessDeniedException,
      dataZoneErrorInternalServerException,
      dataZoneErrorResourceNotFoundException,
      dataZoneErrorValidationException,
      dataZoneErrorThrottlingException,
      dataZoneErrorUnauthorizedException,
    ],
  }) as const;

/** Accepts automatically generated business-friendly metadata for your Amazon DataZone assets. */
export const makeAcceptPredictions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(acceptPredictionsOperation()),
  );

/** Accepts a subscription request to a specific asset. */
export const makeAcceptSubscriptionRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(acceptSubscriptionRequestOperation()),
  );

/** Adds the owner of an entity (a domain unit). Success means AWS accepted the request. */
export const makeAddEntityOwner = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(addEntityOwnerOperation()),
  );

/** Adds a policy grant (an authorization policy) to a specified entity, including domain units, environment blueprint configurations, or environment profiles. */
export const makeAddPolicyGrant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(addPolicyGrantOperation()),
  );

/** Associates the environment role in Amazon DataZone. Success means AWS accepted the request. */
export const makeAssociateEnvironmentRole = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(associateEnvironmentRoleOperation()),
  );

/** Associates governed terms with an asset. Success means AWS accepted the request. */
export const makeAssociateGovernedTerms = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(associateGovernedTermsOperation()),
  );

/** Gets the attribute metadata. */
export const makeBatchGetAttributesMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(batchGetAttributesMetadataOperation()),
  );

/** Writes the attribute metadata. */
export const makeBatchPutAttributesMetadata = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(batchPutAttributesMetadataOperation()),
  );

/** Cancels the metadata generation run. Success means AWS accepted the request. */
export const makeCancelMetadataGenerationRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(cancelMetadataGenerationRunOperation()),
  );

/** Cancels the subscription to the specified asset. */
export const makeCancelSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(cancelSubscriptionOperation()),
  );

/** Creates an account pool. */
export const makeCreateAccountPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createAccountPoolOperation()),
  );

/** Creates an asset in Amazon DataZone catalog. */
export const makeCreateAsset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createAssetOperation()),
  );

/** Creates a data asset filter. */
export const makeCreateAssetFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createAssetFilterOperation()),
  );

/** Creates a revision of the asset. */
export const makeCreateAssetRevision = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createAssetRevisionOperation()),
  );

/** Creates a custom asset type. */
export const makeCreateAssetType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createAssetTypeOperation()),
  );

/** Creates a new connection. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services. */
export const makeCreateConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createConnectionOperation()),
  );

/** Creates a data product. */
export const makeCreateDataProduct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createDataProductOperation()),
  );

/** Creates a data product revision. */
export const makeCreateDataProductRevision = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createDataProductRevisionOperation()),
  );

/** Creates an Amazon DataZone data source. */
export const makeCreateDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createDataSourceOperation()),
  );

/** Creates a new user-defined designation with a Cedar permit policy. The designation defines a named role that can be assigned to project members. */
export const makeCreateDesignation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createDesignationOperation()),
  );

/** Creates an Amazon DataZone domain. */
export const makeCreateDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createDomainOperation()),
  );

/** Creates a domain unit in Amazon DataZone. */
export const makeCreateDomainUnit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createDomainUnitOperation()),
  );

/** Create an Amazon DataZone environment. */
export const makeCreateEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createEnvironmentOperation()),
  );

/** Creates an action for the environment, for example, creates a console link for an analytics tool that is available in this environment. */
export const makeCreateEnvironmentAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createEnvironmentActionOperation()),
  );

/** Creates a Amazon DataZone blueprint. */
export const makeCreateEnvironmentBlueprint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createEnvironmentBlueprintOperation()),
  );

/** Creates an Amazon DataZone environment profile. */
export const makeCreateEnvironmentProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createEnvironmentProfileOperation()),
  );

/** Creates a metadata form type. */
export const makeCreateFormType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createFormTypeOperation()),
  );

/** Creates an Amazon DataZone business glossary. */
export const makeCreateGlossary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createGlossaryOperation()),
  );

/** Creates a business glossary term. */
export const makeCreateGlossaryTerm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createGlossaryTermOperation()),
  );

/** Creates a group profile in Amazon DataZone. */
export const makeCreateGroupProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createGroupProfileOperation()),
  );

/** Publishes a listing (a record of an asset at a given time) or removes a listing from the catalog. */
export const makeCreateListingChangeSet = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createListingChangeSetOperation()),
  );

/** Creates a notebook in Amazon SageMaker Unified Studio. A notebook is a collaborative document within a project that contains code cells for interactive computing. */
export const makeCreateNotebook = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createNotebookOperation()),
  );

/** Creates an Amazon DataZone project. */
export const makeCreateProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createProjectOperation()),
  );

/** Creates a project membership in Amazon DataZone. Success means AWS accepted the request. */
export const makeCreateProjectMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createProjectMembershipOperation()),
  );

/** Creates a project profile. */
export const makeCreateProjectProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createProjectProfileOperation()),
  );

/** Creates a rule in Amazon DataZone. A rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards. */
export const makeCreateRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createRuleOperation()),
  );

/** Creates a subsscription grant in Amazon DataZone. */
export const makeCreateSubscriptionGrant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createSubscriptionGrantOperation()),
  );

/** Creates a subscription request in Amazon DataZone. */
export const makeCreateSubscriptionRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createSubscriptionRequestOperation()),
  );

/** Creates a subscription target in Amazon DataZone. */
export const makeCreateSubscriptionTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createSubscriptionTargetOperation()),
  );

/** Creates a user profile in Amazon DataZone. */
export const makeCreateUserProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createUserProfileOperation()),
  );

/** Deletes an account pool. Success means AWS accepted the request. */
export const makeDeleteAccountPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteAccountPoolOperation()),
  );

/** Deletes an asset in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteAsset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteAssetOperation()),
  );

/** Deletes an asset filter. Success means AWS accepted the request. */
export const makeDeleteAssetFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteAssetFilterOperation()),
  );

/** Deletes an asset type in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteAssetType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteAssetTypeOperation()),
  );

/** Deletes and connection. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services. */
export const makeDeleteConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteConnectionOperation()),
  );

/** Deletes data export configuration for a domain. Success means AWS accepted the request. */
export const makeDeleteDataExportConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(
      deleteDataExportConfigurationOperation(),
    ),
  );

/** Deletes a data product in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteDataProduct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteDataProductOperation()),
  );

/** Deletes a data source in Amazon DataZone. */
export const makeDeleteDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteDataSourceOperation()),
  );

/** Deletes a designation. Managed designations cannot be deleted. This operation is idempotent. Success means AWS accepted the request. */
export const makeDeleteDesignation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteDesignationOperation()),
  );

/** Deletes a Amazon DataZone domain. */
export const makeDeleteDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteDomainOperation()),
  );

/** Deletes a domain unit. Success means AWS accepted the request. */
export const makeDeleteDomainUnit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteDomainUnitOperation()),
  );

/** Deletes an environment in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteEnvironmentOperation()),
  );

/** Deletes an action for the environment, for example, deletes a console link for an analytics tool that is available in this environment. Success means AWS accepted the request. */
export const makeDeleteEnvironmentAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteEnvironmentActionOperation()),
  );

/** Deletes a blueprint in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteEnvironmentBlueprint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteEnvironmentBlueprintOperation()),
  );

/** Deletes the blueprint configuration in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteEnvironmentBlueprintConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(
      deleteEnvironmentBlueprintConfigurationOperation(),
    ),
  );

/** Deletes an environment profile in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteEnvironmentProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteEnvironmentProfileOperation()),
  );

/** Deletes and metadata form type in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteFormType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteFormTypeOperation()),
  );

/** Deletes a business glossary in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteGlossary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteGlossaryOperation()),
  );

/** Deletes a business glossary term in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteGlossaryTerm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteGlossaryTermOperation()),
  );

/** Deletes the specified lineage event. */
export const makeDeleteLineageEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteLineageEventOperation()),
  );

/** Deletes a listing (a record of an asset at a given time). Success means AWS accepted the request. */
export const makeDeleteListing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteListingOperation()),
  );

/** Deletes a notebook in Amazon SageMaker Unified Studio. Success means AWS accepted the request. */
export const makeDeleteNotebook = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteNotebookOperation()),
  );

/** Deletes a project in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteProjectOperation()),
  );

/** Deletes project membership in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteProjectMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteProjectMembershipOperation()),
  );

/** Deletes a project profile. Success means AWS accepted the request. */
export const makeDeleteProjectProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteProjectProfileOperation()),
  );

/** Deletes a rule in Amazon DataZone. A rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards. Success means AWS accepted the request. */
export const makeDeleteRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteRuleOperation()),
  );

/** Deletes and subscription grant in Amazon DataZone. */
export const makeDeleteSubscriptionGrant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteSubscriptionGrantOperation()),
  );

/** Deletes a subscription request in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteSubscriptionRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteSubscriptionRequestOperation()),
  );

/** Deletes a subscription target in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteSubscriptionTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteSubscriptionTargetOperation()),
  );

/** Deletes the specified time series form for the specified asset. Success means AWS accepted the request. */
export const makeDeleteTimeSeriesDataPoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteTimeSeriesDataPointsOperation()),
  );

/** Disassociates the environment role in Amazon DataZone. Success means AWS accepted the request. */
export const makeDisassociateEnvironmentRole = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(disassociateEnvironmentRoleOperation()),
  );

/** Disassociates restricted terms from an asset. Success means AWS accepted the request. */
export const makeDisassociateGovernedTerms = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(disassociateGovernedTermsOperation()),
  );

/** Gets the details of the account pool. */
export const makeGetAccountPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getAccountPoolOperation()),
  );

/** Gets an Amazon DataZone asset. */
export const makeGetAsset = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getAssetOperation()),
  );

/** Gets an asset filter. */
export const makeGetAssetFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getAssetFilterOperation()),
  );

/** Gets an Amazon DataZone asset type. */
export const makeGetAssetType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getAssetTypeOperation()),
  );

/** Gets a connection. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services. */
export const makeGetConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getConnectionOperation()),
  );

/** Gets data export configuration details. */
export const makeGetDataExportConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getDataExportConfigurationOperation()),
  );

/** Gets the data product. */
export const makeGetDataProduct = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getDataProductOperation()),
  );

/** Gets an Amazon DataZone data source. */
export const makeGetDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getDataSourceOperation()),
  );

/** Gets an Amazon DataZone data source run. */
export const makeGetDataSourceRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getDataSourceRunOperation()),
  );

/** Gets the details of a designation, including its Cedar policy. */
export const makeGetDesignation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getDesignationOperation()),
  );

/** Gets an Amazon DataZone domain. */
export const makeGetDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getDomainOperation()),
  );

/** Gets the details of the specified domain unit. */
export const makeGetDomainUnit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getDomainUnitOperation()),
  );

/** Gets an Amazon DataZone environment. */
export const makeGetEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getEnvironmentOperation()),
  );

/** Gets the specified environment action. */
export const makeGetEnvironmentAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getEnvironmentActionOperation()),
  );

/** Gets an Amazon DataZone blueprint. */
export const makeGetEnvironmentBlueprint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getEnvironmentBlueprintOperation()),
  );

/** Gets the blueprint configuration in Amazon DataZone. */
export const makeGetEnvironmentBlueprintConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(
      getEnvironmentBlueprintConfigurationOperation(),
    ),
  );

/** Gets the credentials of an environment in Amazon DataZone. */
export const makeGetEnvironmentCredentials = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getEnvironmentCredentialsOperation()),
  );

/** Gets an evinronment profile in Amazon DataZone. */
export const makeGetEnvironmentProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getEnvironmentProfileOperation()),
  );

/** Gets a metadata form type in Amazon DataZone. */
export const makeGetFormType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getFormTypeOperation()),
  );

/** Gets a business glossary in Amazon DataZone. */
export const makeGetGlossary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getGlossaryOperation()),
  );

/** Gets a business glossary term in Amazon DataZone. */
export const makeGetGlossaryTerm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getGlossaryTermOperation()),
  );

/** Gets a group profile in Amazon DataZone. */
export const makeGetGroupProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getGroupProfileOperation()),
  );

/** Gets the data portal URL for the specified Amazon DataZone domain. */
export const makeGetIamPortalLoginUrl = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getIamPortalLoginUrlOperation()),
  );

/** The details of the job run. */
export const makeGetJobRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getJobRunOperation()),
  );

/** Describes the lineage event. */
export const makeGetLineageEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getLineageEventOperation()),
  );

/** Gets the data lineage node. */
export const makeGetLineageNode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getLineageNodeOperation()),
  );

/** Gets a listing (a record of an asset at a given time). If you specify a listing version, only details that are specific to that version are returned. */
export const makeGetListing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getListingOperation()),
  );

/** Gets a metadata generation run in Amazon DataZone. */
export const makeGetMetadataGenerationRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getMetadataGenerationRunOperation()),
  );

/** Gets the details of a notebook in Amazon SageMaker Unified Studio. */
export const makeGetNotebook = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getNotebookOperation()),
  );

/** Gets the details of a notebook export in Amazon SageMaker Unified Studio. */
export const makeGetNotebookExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getNotebookExportOperation()),
  );

/** Gets the details of a notebook run in Amazon SageMaker Unified Studio. */
export const makeGetNotebookRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getNotebookRunOperation()),
  );

/** Gets a project in Amazon DataZone. */
export const makeGetProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getProjectOperation()),
  );

/** The details of the project profile. */
export const makeGetProjectProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getProjectProfileOperation()),
  );

/** Gets the details of a rule in Amazon DataZone. A rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards. */
export const makeGetRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getRuleOperation()),
  );

/** Gets a subscription in Amazon DataZone. */
export const makeGetSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getSubscriptionOperation()),
  );

/** Gets the subscription grant in Amazon DataZone. */
export const makeGetSubscriptionGrant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getSubscriptionGrantOperation()),
  );

/** Gets the details of the specified subscription request. */
export const makeGetSubscriptionRequestDetails = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(
      getSubscriptionRequestDetailsOperation(),
    ),
  );

/** Gets the subscription target in Amazon DataZone. */
export const makeGetSubscriptionTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getSubscriptionTargetOperation()),
  );

/** Gets the existing data point for the asset. */
export const makeGetTimeSeriesDataPoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getTimeSeriesDataPointOperation()),
  );

/** Gets a user profile in Amazon DataZone. */
export const makeGetUserProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getUserProfileOperation()),
  );

/** Lists existing account pools. This call returns one page. Use listAccountPoolsPages to read subsequent pages. */
export const makeListAccountPools = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listAccountPoolsOperation()),
  );

/** Lists the accounts in the specified account pool. This call returns one page. Use listAccountsInAccountPoolPages to read subsequent pages. */
export const makeListAccountsInAccountPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listAccountsInAccountPoolOperation()),
  );

/** Lists asset filters. This call returns one page. Use listAssetFiltersPages to read subsequent pages. */
export const makeListAssetFilters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listAssetFiltersOperation()),
  );

/** Lists the revisions for the asset. This call returns one page. Use listAssetRevisionsPages to read subsequent pages. */
export const makeListAssetRevisions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listAssetRevisionsOperation()),
  );

/** Lists connections. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services. This call returns one page. Use listConnectionsPages to read subsequent pages. */
export const makeListConnections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listConnectionsOperation()),
  );

/** Lists data product revisions. This call returns one page. Use listDataProductRevisionsPages to read subsequent pages. */
export const makeListDataProductRevisions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listDataProductRevisionsOperation()),
  );

/** Lists data source run activities. This call returns one page. Use listDataSourceRunActivitiesPages to read subsequent pages. */
export const makeListDataSourceRunActivities = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listDataSourceRunActivitiesOperation()),
  );

/** Lists data source runs in Amazon DataZone. This call returns one page. Use listDataSourceRunsPages to read subsequent pages. */
export const makeListDataSourceRuns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listDataSourceRunsOperation()),
  );

/** Lists data sources in Amazon DataZone. This call returns one page. Use listDataSourcesPages to read subsequent pages. */
export const makeListDataSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listDataSourcesOperation()),
  );

/** Lists the designations in a domain. Returns system-managed designations first, followed by user-created designations sorted alphabetically by name. This call returns one page. Use listDesignationsPages to read subsequent pages. */
export const makeListDesignations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listDesignationsOperation()),
  );

/** Lists child domain units for the specified parent domain unit. This call returns one page. Use listDomainUnitsForParentPages to read subsequent pages. */
export const makeListDomainUnitsForParent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listDomainUnitsForParentOperation()),
  );

/** Lists Amazon DataZone domains. This call returns one page. Use listDomainsPages to read subsequent pages. */
export const makeListDomains = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listDomainsOperation()),
  );

/** Lists the entity (domain units) owners. This call returns one page. Use listEntityOwnersPages to read subsequent pages. */
export const makeListEntityOwners = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listEntityOwnersOperation()),
  );

/** Lists existing environment actions. This call returns one page. Use listEnvironmentActionsPages to read subsequent pages. */
export const makeListEnvironmentActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listEnvironmentActionsOperation()),
  );

/** Lists blueprint configurations for a Amazon DataZone environment. This call returns one page. Use listEnvironmentBlueprintConfigurationsPages to read subsequent pages. */
export const makeListEnvironmentBlueprintConfigurations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(
      listEnvironmentBlueprintConfigurationsOperation(),
    ),
  );

/** Lists blueprints in an Amazon DataZone environment. This call returns one page. Use listEnvironmentBlueprintsPages to read subsequent pages. */
export const makeListEnvironmentBlueprints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listEnvironmentBlueprintsOperation()),
  );

/** Lists Amazon DataZone environment profiles. This call returns one page. Use listEnvironmentProfilesPages to read subsequent pages. */
export const makeListEnvironmentProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listEnvironmentProfilesOperation()),
  );

/** Lists Amazon DataZone environments. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
export const makeListEnvironments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listEnvironmentsOperation()),
  );

/** Lists job runs. This call returns one page. Use listJobRunsPages to read subsequent pages. */
export const makeListJobRuns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listJobRunsOperation()),
  );

/** Lists lineage events. This call returns one page. Use listLineageEventsPages to read subsequent pages. */
export const makeListLineageEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listLineageEventsOperation()),
  );

/** Lists the history of the specified data lineage node. This call returns one page. Use listLineageNodeHistoryPages to read subsequent pages. */
export const makeListLineageNodeHistory = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listLineageNodeHistoryOperation()),
  );

/** Lists all metadata generation runs. This call returns one page. Use listMetadataGenerationRunsPages to read subsequent pages. */
export const makeListMetadataGenerationRuns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listMetadataGenerationRunsOperation()),
  );

/** Lists notebook runs in Amazon SageMaker Unified Studio. This call returns one page. Use listNotebookRunsPages to read subsequent pages. */
export const makeListNotebookRuns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listNotebookRunsOperation()),
  );

/** Lists notebooks in Amazon SageMaker Unified Studio. This call returns one page. Use listNotebooksPages to read subsequent pages. */
export const makeListNotebooks = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listNotebooksOperation()),
  );

/** Lists all Amazon DataZone notifications. This call returns one page. Use listNotificationsPages to read subsequent pages. */
export const makeListNotifications = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listNotificationsOperation()),
  );

/** Lists policy grants. This call returns one page. Use listPolicyGrantsPages to read subsequent pages. */
export const makeListPolicyGrants = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listPolicyGrantsOperation()),
  );

/** Lists all members of the specified project. This call returns one page. Use listProjectMembershipsPages to read subsequent pages. */
export const makeListProjectMemberships = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listProjectMembershipsOperation()),
  );

/** Lists project profiles. This call returns one page. Use listProjectProfilesPages to read subsequent pages. */
export const makeListProjectProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listProjectProfilesOperation()),
  );

/** Lists Amazon DataZone projects. This call returns one page. Use listProjectsPages to read subsequent pages. */
export const makeListProjects = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listProjectsOperation()),
  );

/** Lists existing rules. In Amazon DataZone, a rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards. This call returns one page. Use listRulesPages to read subsequent pages. */
export const makeListRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listRulesOperation()),
  );

/** Lists subscription grants. This call returns one page. Use listSubscriptionGrantsPages to read subsequent pages. */
export const makeListSubscriptionGrants = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listSubscriptionGrantsOperation()),
  );

/** Lists Amazon DataZone subscription requests. This call returns one page. Use listSubscriptionRequestsPages to read subsequent pages. */
export const makeListSubscriptionRequests = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listSubscriptionRequestsOperation()),
  );

/** Lists subscription targets in Amazon DataZone. This call returns one page. Use listSubscriptionTargetsPages to read subsequent pages. */
export const makeListSubscriptionTargets = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listSubscriptionTargetsOperation()),
  );

/** Lists subscriptions in Amazon DataZone. This call returns one page. Use listSubscriptionsPages to read subsequent pages. */
export const makeListSubscriptions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listSubscriptionsOperation()),
  );

/** Lists tags for the specified resource in Amazon DataZone. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listTagsForResourceOperation()),
  );

/** Lists time series data points. This call returns one page. Use listTimeSeriesDataPointsPages to read subsequent pages. */
export const makeListTimeSeriesDataPoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listTimeSeriesDataPointsOperation()),
  );

/** Posts a data lineage event. */
export const makePostLineageEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(postLineageEventOperation()),
  );

/** Posts time series data points to Amazon DataZone for the specified asset. */
export const makePostTimeSeriesDataPoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(postTimeSeriesDataPointsOperation()),
  );

/** Creates data export configuration details. Success means AWS accepted the request. */
export const makePutDataExportConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(putDataExportConfigurationOperation()),
  );

/** Writes the configuration for the specified environment blueprint in Amazon DataZone. */
export const makePutEnvironmentBlueprintConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(
      putEnvironmentBlueprintConfigurationOperation(),
    ),
  );

/** Queries entities in the graph store. This call returns one page. Use queryGraphPages to read subsequent pages. */
export const makeQueryGraph = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(queryGraphOperation()),
  );

/** Rejects automatically generated business-friendly metadata for your Amazon DataZone assets. */
export const makeRejectPredictions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(rejectPredictionsOperation()),
  );

/** Rejects the specified subscription request. */
export const makeRejectSubscriptionRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(rejectSubscriptionRequestOperation()),
  );

/** Removes an owner from an entity. Success means AWS accepted the request. */
export const makeRemoveEntityOwner = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(removeEntityOwnerOperation()),
  );

/** Removes a policy grant. Success means AWS accepted the request. */
export const makeRemovePolicyGrant = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(removePolicyGrantOperation()),
  );

/** Revokes a specified subscription in Amazon DataZone. */
export const makeRevokeSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(revokeSubscriptionOperation()),
  );

/** Searches for assets in Amazon DataZone. This call returns one page. Use searchPages to read subsequent pages. */
export const makeSearch = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(searchOperation()),
  );

/** Searches group profiles in Amazon DataZone. This call returns one page. Use searchGroupProfilesPages to read subsequent pages. */
export const makeSearchGroupProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(searchGroupProfilesOperation()),
  );

/** Searches listings in Amazon DataZone. This call returns one page. Use searchListingsPages to read subsequent pages. */
export const makeSearchListings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(searchListingsOperation()),
  );

/** Searches for types in Amazon DataZone. This call returns one page. Use searchTypesPages to read subsequent pages. */
export const makeSearchTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(searchTypesOperation()),
  );

/** Searches user profiles in Amazon DataZone. This call returns one page. Use searchUserProfilesPages to read subsequent pages. */
export const makeSearchUserProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(searchUserProfilesOperation()),
  );

/** Start the run of the specified data source in Amazon DataZone. */
export const makeStartDataSourceRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(startDataSourceRunOperation()),
  );

/** Starts the metadata generation run. */
export const makeStartMetadataGenerationRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(startMetadataGenerationRunOperation()),
  );

/** Starts a notebook export in Amazon SageMaker Unified Studio. This operation exports a notebook to a specified file format and stores the output in Amazon Simple Storage Service. */
export const makeStartNotebookExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(startNotebookExportOperation()),
  );

/** Starts a notebook import in Amazon SageMaker Unified Studio. This operation imports a notebook from an Amazon Simple Storage Service location into a project. */
export const makeStartNotebookImport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(startNotebookImportOperation()),
  );

/** Starts a notebook run in Amazon SageMaker Unified Studio. A notebook run represents the execution of an Amazon SageMaker notebook within a project. You can configure compute, network, timeout, and environment settings for the run. */
export const makeStartNotebookRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(startNotebookRunOperation()),
  );

/** Starts a notebook sync in Amazon SageMaker Unified Studio. This operation syncs a notebook from a Git repository into a project. */
export const makeStartNotebookSync = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(startNotebookSyncOperation()),
  );

/** Stops a running notebook run in Amazon SageMaker Unified Studio. */
export const makeStopNotebookRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(stopNotebookRunOperation()),
  );

/** Tags a resource in Amazon DataZone. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(tagResourceOperation()),
  );

/** Untags a resource in Amazon DataZone. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(untagResourceOperation()),
  );

/** Updates the account pool. */
export const makeUpdateAccountPool = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateAccountPoolOperation()),
  );

/** Updates an asset filter. */
export const makeUpdateAssetFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateAssetFilterOperation()),
  );

/** Updates a connection. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services. */
export const makeUpdateConnection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateConnectionOperation()),
  );

/** Updates the specified data source in Amazon DataZone. */
export const makeUpdateDataSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateDataSourceOperation()),
  );

/** Updates an existing designation. Managed designations cannot be modified. */
export const makeUpdateDesignation = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateDesignationOperation()),
  );

/** Updates a Amazon DataZone domain. */
export const makeUpdateDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateDomainOperation()),
  );

/** Updates the domain unit. */
export const makeUpdateDomainUnit = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateDomainUnitOperation()),
  );

/** Updates the specified environment in Amazon DataZone. */
export const makeUpdateEnvironment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateEnvironmentOperation()),
  );

/** Updates an environment action. */
export const makeUpdateEnvironmentAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateEnvironmentActionOperation()),
  );

/** Updates an environment blueprint in Amazon DataZone. */
export const makeUpdateEnvironmentBlueprint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateEnvironmentBlueprintOperation()),
  );

/** Updates the specified environment profile in Amazon DataZone. */
export const makeUpdateEnvironmentProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateEnvironmentProfileOperation()),
  );

/** Updates the business glossary in Amazon DataZone. */
export const makeUpdateGlossary = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateGlossaryOperation()),
  );

/** Updates a business glossary term in Amazon DataZone. */
export const makeUpdateGlossaryTerm = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateGlossaryTermOperation()),
  );

/** Updates the specified group profile in Amazon DataZone. */
export const makeUpdateGroupProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateGroupProfileOperation()),
  );

/** Updates a notebook in Amazon SageMaker Unified Studio. */
export const makeUpdateNotebook = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateNotebookOperation()),
  );

/** Updates the specified project in Amazon DataZone. */
export const makeUpdateProject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateProjectOperation()),
  );

/** Updates a project profile. */
export const makeUpdateProjectProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateProjectProfileOperation()),
  );

/** Updates the owner of the root domain unit. Success means AWS accepted the request. */
export const makeUpdateRootDomainUnitOwner = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateRootDomainUnitOwnerOperation()),
  );

/** Updates a rule. In Amazon DataZone, a rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards. */
export const makeUpdateRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateRuleOperation()),
  );

/** Updates the status of the specified subscription grant status in Amazon DataZone. */
export const makeUpdateSubscriptionGrantStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(
      updateSubscriptionGrantStatusOperation(),
    ),
  );

/** Updates a specified subscription request in Amazon DataZone. */
export const makeUpdateSubscriptionRequest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateSubscriptionRequestOperation()),
  );

/** Updates the specified subscription target in Amazon DataZone. */
export const makeUpdateSubscriptionTarget = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateSubscriptionTargetOperation()),
  );

/** Updates the specified user profile in Amazon DataZone. */
export const makeUpdateUserProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateUserProfileOperation()),
  );

/** The makeDataZoneClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDataZoneClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(dataZoneService);
    const bindOperationPages = aws.bindOperationPages(dataZoneService);
    const listAccountPoolsOperationDefinition = listAccountPoolsOperation();
    const listAccountsInAccountPoolOperationDefinition =
      listAccountsInAccountPoolOperation();
    const listAssetFiltersOperationDefinition = listAssetFiltersOperation();
    const listAssetRevisionsOperationDefinition = listAssetRevisionsOperation();
    const listConnectionsOperationDefinition = listConnectionsOperation();
    const listDataProductRevisionsOperationDefinition =
      listDataProductRevisionsOperation();
    const listDataSourceRunActivitiesOperationDefinition =
      listDataSourceRunActivitiesOperation();
    const listDataSourceRunsOperationDefinition = listDataSourceRunsOperation();
    const listDataSourcesOperationDefinition = listDataSourcesOperation();
    const listDesignationsOperationDefinition = listDesignationsOperation();
    const listDomainUnitsForParentOperationDefinition =
      listDomainUnitsForParentOperation();
    const listDomainsOperationDefinition = listDomainsOperation();
    const listEntityOwnersOperationDefinition = listEntityOwnersOperation();
    const listEnvironmentActionsOperationDefinition =
      listEnvironmentActionsOperation();
    const listEnvironmentBlueprintConfigurationsOperationDefinition =
      listEnvironmentBlueprintConfigurationsOperation();
    const listEnvironmentBlueprintsOperationDefinition =
      listEnvironmentBlueprintsOperation();
    const listEnvironmentProfilesOperationDefinition =
      listEnvironmentProfilesOperation();
    const listEnvironmentsOperationDefinition = listEnvironmentsOperation();
    const listJobRunsOperationDefinition = listJobRunsOperation();
    const listLineageEventsOperationDefinition = listLineageEventsOperation();
    const listLineageNodeHistoryOperationDefinition =
      listLineageNodeHistoryOperation();
    const listMetadataGenerationRunsOperationDefinition =
      listMetadataGenerationRunsOperation();
    const listNotebookRunsOperationDefinition = listNotebookRunsOperation();
    const listNotebooksOperationDefinition = listNotebooksOperation();
    const listNotificationsOperationDefinition = listNotificationsOperation();
    const listPolicyGrantsOperationDefinition = listPolicyGrantsOperation();
    const listProjectMembershipsOperationDefinition =
      listProjectMembershipsOperation();
    const listProjectProfilesOperationDefinition =
      listProjectProfilesOperation();
    const listProjectsOperationDefinition = listProjectsOperation();
    const listRulesOperationDefinition = listRulesOperation();
    const listSubscriptionGrantsOperationDefinition =
      listSubscriptionGrantsOperation();
    const listSubscriptionRequestsOperationDefinition =
      listSubscriptionRequestsOperation();
    const listSubscriptionTargetsOperationDefinition =
      listSubscriptionTargetsOperation();
    const listSubscriptionsOperationDefinition = listSubscriptionsOperation();
    const listTimeSeriesDataPointsOperationDefinition =
      listTimeSeriesDataPointsOperation();
    const queryGraphOperationDefinition = queryGraphOperation();
    const searchOperationDefinition = searchOperation();
    const searchGroupProfilesOperationDefinition =
      searchGroupProfilesOperation();
    const searchListingsOperationDefinition = searchListingsOperation();
    const searchTypesOperationDefinition = searchTypesOperation();
    const searchUserProfilesOperationDefinition = searchUserProfilesOperation();
    return {
      /** Accepts automatically generated business-friendly metadata for your Amazon DataZone assets. */
      acceptPredictions: bindOperation(acceptPredictionsOperation()),
      /** Accepts a subscription request to a specific asset. */
      acceptSubscriptionRequest: bindOperation(
        acceptSubscriptionRequestOperation(),
      ),
      /** Adds the owner of an entity (a domain unit). Success means AWS accepted the request. */
      addEntityOwner: bindOperation(addEntityOwnerOperation()),
      /** Adds a policy grant (an authorization policy) to a specified entity, including domain units, environment blueprint configurations, or environment profiles. */
      addPolicyGrant: bindOperation(addPolicyGrantOperation()),
      /** Associates the environment role in Amazon DataZone. Success means AWS accepted the request. */
      associateEnvironmentRole: bindOperation(
        associateEnvironmentRoleOperation(),
      ),
      /** Associates governed terms with an asset. Success means AWS accepted the request. */
      associateGovernedTerms: bindOperation(associateGovernedTermsOperation()),
      /** Gets the attribute metadata. */
      batchGetAttributesMetadata: bindOperation(
        batchGetAttributesMetadataOperation(),
      ),
      /** Writes the attribute metadata. */
      batchPutAttributesMetadata: bindOperation(
        batchPutAttributesMetadataOperation(),
      ),
      /** Cancels the metadata generation run. Success means AWS accepted the request. */
      cancelMetadataGenerationRun: bindOperation(
        cancelMetadataGenerationRunOperation(),
      ),
      /** Cancels the subscription to the specified asset. */
      cancelSubscription: bindOperation(cancelSubscriptionOperation()),
      /** Creates an account pool. */
      createAccountPool: bindOperation(createAccountPoolOperation()),
      /** Creates an asset in Amazon DataZone catalog. */
      createAsset: bindOperation(createAssetOperation()),
      /** Creates a data asset filter. */
      createAssetFilter: bindOperation(createAssetFilterOperation()),
      /** Creates a revision of the asset. */
      createAssetRevision: bindOperation(createAssetRevisionOperation()),
      /** Creates a custom asset type. */
      createAssetType: bindOperation(createAssetTypeOperation()),
      /** Creates a new connection. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services. */
      createConnection: bindOperation(createConnectionOperation()),
      /** Creates a data product. */
      createDataProduct: bindOperation(createDataProductOperation()),
      /** Creates a data product revision. */
      createDataProductRevision: bindOperation(
        createDataProductRevisionOperation(),
      ),
      /** Creates an Amazon DataZone data source. */
      createDataSource: bindOperation(createDataSourceOperation()),
      /** Creates a new user-defined designation with a Cedar permit policy. The designation defines a named role that can be assigned to project members. */
      createDesignation: bindOperation(createDesignationOperation()),
      /** Creates an Amazon DataZone domain. */
      createDomain: bindOperation(createDomainOperation()),
      /** Creates a domain unit in Amazon DataZone. */
      createDomainUnit: bindOperation(createDomainUnitOperation()),
      /** Create an Amazon DataZone environment. */
      createEnvironment: bindOperation(createEnvironmentOperation()),
      /** Creates an action for the environment, for example, creates a console link for an analytics tool that is available in this environment. */
      createEnvironmentAction: bindOperation(
        createEnvironmentActionOperation(),
      ),
      /** Creates a Amazon DataZone blueprint. */
      createEnvironmentBlueprint: bindOperation(
        createEnvironmentBlueprintOperation(),
      ),
      /** Creates an Amazon DataZone environment profile. */
      createEnvironmentProfile: bindOperation(
        createEnvironmentProfileOperation(),
      ),
      /** Creates a metadata form type. */
      createFormType: bindOperation(createFormTypeOperation()),
      /** Creates an Amazon DataZone business glossary. */
      createGlossary: bindOperation(createGlossaryOperation()),
      /** Creates a business glossary term. */
      createGlossaryTerm: bindOperation(createGlossaryTermOperation()),
      /** Creates a group profile in Amazon DataZone. */
      createGroupProfile: bindOperation(createGroupProfileOperation()),
      /** Publishes a listing (a record of an asset at a given time) or removes a listing from the catalog. */
      createListingChangeSet: bindOperation(createListingChangeSetOperation()),
      /** Creates a notebook in Amazon SageMaker Unified Studio. A notebook is a collaborative document within a project that contains code cells for interactive computing. */
      createNotebook: bindOperation(createNotebookOperation()),
      /** Creates an Amazon DataZone project. */
      createProject: bindOperation(createProjectOperation()),
      /** Creates a project membership in Amazon DataZone. Success means AWS accepted the request. */
      createProjectMembership: bindOperation(
        createProjectMembershipOperation(),
      ),
      /** Creates a project profile. */
      createProjectProfile: bindOperation(createProjectProfileOperation()),
      /** Creates a rule in Amazon DataZone. A rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards. */
      createRule: bindOperation(createRuleOperation()),
      /** Creates a subsscription grant in Amazon DataZone. */
      createSubscriptionGrant: bindOperation(
        createSubscriptionGrantOperation(),
      ),
      /** Creates a subscription request in Amazon DataZone. */
      createSubscriptionRequest: bindOperation(
        createSubscriptionRequestOperation(),
      ),
      /** Creates a subscription target in Amazon DataZone. */
      createSubscriptionTarget: bindOperation(
        createSubscriptionTargetOperation(),
      ),
      /** Creates a user profile in Amazon DataZone. */
      createUserProfile: bindOperation(createUserProfileOperation()),
      /** Deletes an account pool. Success means AWS accepted the request. */
      deleteAccountPool: bindOperation(deleteAccountPoolOperation()),
      /** Deletes an asset in Amazon DataZone. Success means AWS accepted the request. */
      deleteAsset: bindOperation(deleteAssetOperation()),
      /** Deletes an asset filter. Success means AWS accepted the request. */
      deleteAssetFilter: bindOperation(deleteAssetFilterOperation()),
      /** Deletes an asset type in Amazon DataZone. Success means AWS accepted the request. */
      deleteAssetType: bindOperation(deleteAssetTypeOperation()),
      /** Deletes and connection. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services. */
      deleteConnection: bindOperation(deleteConnectionOperation()),
      /** Deletes data export configuration for a domain. Success means AWS accepted the request. */
      deleteDataExportConfiguration: bindOperation(
        deleteDataExportConfigurationOperation(),
      ),
      /** Deletes a data product in Amazon DataZone. Success means AWS accepted the request. */
      deleteDataProduct: bindOperation(deleteDataProductOperation()),
      /** Deletes a data source in Amazon DataZone. */
      deleteDataSource: bindOperation(deleteDataSourceOperation()),
      /** Deletes a designation. Managed designations cannot be deleted. This operation is idempotent. Success means AWS accepted the request. */
      deleteDesignation: bindOperation(deleteDesignationOperation()),
      /** Deletes a Amazon DataZone domain. */
      deleteDomain: bindOperation(deleteDomainOperation()),
      /** Deletes a domain unit. Success means AWS accepted the request. */
      deleteDomainUnit: bindOperation(deleteDomainUnitOperation()),
      /** Deletes an environment in Amazon DataZone. Success means AWS accepted the request. */
      deleteEnvironment: bindOperation(deleteEnvironmentOperation()),
      /** Deletes an action for the environment, for example, deletes a console link for an analytics tool that is available in this environment. Success means AWS accepted the request. */
      deleteEnvironmentAction: bindOperation(
        deleteEnvironmentActionOperation(),
      ),
      /** Deletes a blueprint in Amazon DataZone. Success means AWS accepted the request. */
      deleteEnvironmentBlueprint: bindOperation(
        deleteEnvironmentBlueprintOperation(),
      ),
      /** Deletes the blueprint configuration in Amazon DataZone. Success means AWS accepted the request. */
      deleteEnvironmentBlueprintConfiguration: bindOperation(
        deleteEnvironmentBlueprintConfigurationOperation(),
      ),
      /** Deletes an environment profile in Amazon DataZone. Success means AWS accepted the request. */
      deleteEnvironmentProfile: bindOperation(
        deleteEnvironmentProfileOperation(),
      ),
      /** Deletes and metadata form type in Amazon DataZone. Success means AWS accepted the request. */
      deleteFormType: bindOperation(deleteFormTypeOperation()),
      /** Deletes a business glossary in Amazon DataZone. Success means AWS accepted the request. */
      deleteGlossary: bindOperation(deleteGlossaryOperation()),
      /** Deletes a business glossary term in Amazon DataZone. Success means AWS accepted the request. */
      deleteGlossaryTerm: bindOperation(deleteGlossaryTermOperation()),
      /** Deletes the specified lineage event. */
      deleteLineageEvent: bindOperation(deleteLineageEventOperation()),
      /** Deletes a listing (a record of an asset at a given time). Success means AWS accepted the request. */
      deleteListing: bindOperation(deleteListingOperation()),
      /** Deletes a notebook in Amazon SageMaker Unified Studio. Success means AWS accepted the request. */
      deleteNotebook: bindOperation(deleteNotebookOperation()),
      /** Deletes a project in Amazon DataZone. Success means AWS accepted the request. */
      deleteProject: bindOperation(deleteProjectOperation()),
      /** Deletes project membership in Amazon DataZone. Success means AWS accepted the request. */
      deleteProjectMembership: bindOperation(
        deleteProjectMembershipOperation(),
      ),
      /** Deletes a project profile. Success means AWS accepted the request. */
      deleteProjectProfile: bindOperation(deleteProjectProfileOperation()),
      /** Deletes a rule in Amazon DataZone. A rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards. Success means AWS accepted the request. */
      deleteRule: bindOperation(deleteRuleOperation()),
      /** Deletes and subscription grant in Amazon DataZone. */
      deleteSubscriptionGrant: bindOperation(
        deleteSubscriptionGrantOperation(),
      ),
      /** Deletes a subscription request in Amazon DataZone. Success means AWS accepted the request. */
      deleteSubscriptionRequest: bindOperation(
        deleteSubscriptionRequestOperation(),
      ),
      /** Deletes a subscription target in Amazon DataZone. Success means AWS accepted the request. */
      deleteSubscriptionTarget: bindOperation(
        deleteSubscriptionTargetOperation(),
      ),
      /** Deletes the specified time series form for the specified asset. Success means AWS accepted the request. */
      deleteTimeSeriesDataPoints: bindOperation(
        deleteTimeSeriesDataPointsOperation(),
      ),
      /** Disassociates the environment role in Amazon DataZone. Success means AWS accepted the request. */
      disassociateEnvironmentRole: bindOperation(
        disassociateEnvironmentRoleOperation(),
      ),
      /** Disassociates restricted terms from an asset. Success means AWS accepted the request. */
      disassociateGovernedTerms: bindOperation(
        disassociateGovernedTermsOperation(),
      ),
      /** Gets the details of the account pool. */
      getAccountPool: bindOperation(getAccountPoolOperation()),
      /** Gets an Amazon DataZone asset. */
      getAsset: bindOperation(getAssetOperation()),
      /** Gets an asset filter. */
      getAssetFilter: bindOperation(getAssetFilterOperation()),
      /** Gets an Amazon DataZone asset type. */
      getAssetType: bindOperation(getAssetTypeOperation()),
      /** Gets a connection. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services. */
      getConnection: bindOperation(getConnectionOperation()),
      /** Gets data export configuration details. */
      getDataExportConfiguration: bindOperation(
        getDataExportConfigurationOperation(),
      ),
      /** Gets the data product. */
      getDataProduct: bindOperation(getDataProductOperation()),
      /** Gets an Amazon DataZone data source. */
      getDataSource: bindOperation(getDataSourceOperation()),
      /** Gets an Amazon DataZone data source run. */
      getDataSourceRun: bindOperation(getDataSourceRunOperation()),
      /** Gets the details of a designation, including its Cedar policy. */
      getDesignation: bindOperation(getDesignationOperation()),
      /** Gets an Amazon DataZone domain. */
      getDomain: bindOperation(getDomainOperation()),
      /** Gets the details of the specified domain unit. */
      getDomainUnit: bindOperation(getDomainUnitOperation()),
      /** Gets an Amazon DataZone environment. */
      getEnvironment: bindOperation(getEnvironmentOperation()),
      /** Gets the specified environment action. */
      getEnvironmentAction: bindOperation(getEnvironmentActionOperation()),
      /** Gets an Amazon DataZone blueprint. */
      getEnvironmentBlueprint: bindOperation(
        getEnvironmentBlueprintOperation(),
      ),
      /** Gets the blueprint configuration in Amazon DataZone. */
      getEnvironmentBlueprintConfiguration: bindOperation(
        getEnvironmentBlueprintConfigurationOperation(),
      ),
      /** Gets the credentials of an environment in Amazon DataZone. */
      getEnvironmentCredentials: bindOperation(
        getEnvironmentCredentialsOperation(),
      ),
      /** Gets an evinronment profile in Amazon DataZone. */
      getEnvironmentProfile: bindOperation(getEnvironmentProfileOperation()),
      /** Gets a metadata form type in Amazon DataZone. */
      getFormType: bindOperation(getFormTypeOperation()),
      /** Gets a business glossary in Amazon DataZone. */
      getGlossary: bindOperation(getGlossaryOperation()),
      /** Gets a business glossary term in Amazon DataZone. */
      getGlossaryTerm: bindOperation(getGlossaryTermOperation()),
      /** Gets a group profile in Amazon DataZone. */
      getGroupProfile: bindOperation(getGroupProfileOperation()),
      /** Gets the data portal URL for the specified Amazon DataZone domain. */
      getIamPortalLoginUrl: bindOperation(getIamPortalLoginUrlOperation()),
      /** The details of the job run. */
      getJobRun: bindOperation(getJobRunOperation()),
      /** Describes the lineage event. */
      getLineageEvent: bindOperation(getLineageEventOperation()),
      /** Gets the data lineage node. */
      getLineageNode: bindOperation(getLineageNodeOperation()),
      /** Gets a listing (a record of an asset at a given time). If you specify a listing version, only details that are specific to that version are returned. */
      getListing: bindOperation(getListingOperation()),
      /** Gets a metadata generation run in Amazon DataZone. */
      getMetadataGenerationRun: bindOperation(
        getMetadataGenerationRunOperation(),
      ),
      /** Gets the details of a notebook in Amazon SageMaker Unified Studio. */
      getNotebook: bindOperation(getNotebookOperation()),
      /** Gets the details of a notebook export in Amazon SageMaker Unified Studio. */
      getNotebookExport: bindOperation(getNotebookExportOperation()),
      /** Gets the details of a notebook run in Amazon SageMaker Unified Studio. */
      getNotebookRun: bindOperation(getNotebookRunOperation()),
      /** Gets a project in Amazon DataZone. */
      getProject: bindOperation(getProjectOperation()),
      /** The details of the project profile. */
      getProjectProfile: bindOperation(getProjectProfileOperation()),
      /** Gets the details of a rule in Amazon DataZone. A rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards. */
      getRule: bindOperation(getRuleOperation()),
      /** Gets a subscription in Amazon DataZone. */
      getSubscription: bindOperation(getSubscriptionOperation()),
      /** Gets the subscription grant in Amazon DataZone. */
      getSubscriptionGrant: bindOperation(getSubscriptionGrantOperation()),
      /** Gets the details of the specified subscription request. */
      getSubscriptionRequestDetails: bindOperation(
        getSubscriptionRequestDetailsOperation(),
      ),
      /** Gets the subscription target in Amazon DataZone. */
      getSubscriptionTarget: bindOperation(getSubscriptionTargetOperation()),
      /** Gets the existing data point for the asset. */
      getTimeSeriesDataPoint: bindOperation(getTimeSeriesDataPointOperation()),
      /** Gets a user profile in Amazon DataZone. */
      getUserProfile: bindOperation(getUserProfileOperation()),
      /** Lists existing account pools. This call returns one page. Use listAccountPoolsPages to read subsequent pages. */
      listAccountPools: bindOperation(listAccountPoolsOperationDefinition),
      /** Lists the accounts in the specified account pool. This call returns one page. Use listAccountsInAccountPoolPages to read subsequent pages. */
      listAccountsInAccountPool: bindOperation(
        listAccountsInAccountPoolOperationDefinition,
      ),
      /** Lists asset filters. This call returns one page. Use listAssetFiltersPages to read subsequent pages. */
      listAssetFilters: bindOperation(listAssetFiltersOperationDefinition),
      /** Lists the revisions for the asset. This call returns one page. Use listAssetRevisionsPages to read subsequent pages. */
      listAssetRevisions: bindOperation(listAssetRevisionsOperationDefinition),
      /** Lists connections. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services. This call returns one page. Use listConnectionsPages to read subsequent pages. */
      listConnections: bindOperation(listConnectionsOperationDefinition),
      /** Lists data product revisions. This call returns one page. Use listDataProductRevisionsPages to read subsequent pages. */
      listDataProductRevisions: bindOperation(
        listDataProductRevisionsOperationDefinition,
      ),
      /** Lists data source run activities. This call returns one page. Use listDataSourceRunActivitiesPages to read subsequent pages. */
      listDataSourceRunActivities: bindOperation(
        listDataSourceRunActivitiesOperationDefinition,
      ),
      /** Lists data source runs in Amazon DataZone. This call returns one page. Use listDataSourceRunsPages to read subsequent pages. */
      listDataSourceRuns: bindOperation(listDataSourceRunsOperationDefinition),
      /** Lists data sources in Amazon DataZone. This call returns one page. Use listDataSourcesPages to read subsequent pages. */
      listDataSources: bindOperation(listDataSourcesOperationDefinition),
      /** Lists the designations in a domain. Returns system-managed designations first, followed by user-created designations sorted alphabetically by name. This call returns one page. Use listDesignationsPages to read subsequent pages. */
      listDesignations: bindOperation(listDesignationsOperationDefinition),
      /** Lists child domain units for the specified parent domain unit. This call returns one page. Use listDomainUnitsForParentPages to read subsequent pages. */
      listDomainUnitsForParent: bindOperation(
        listDomainUnitsForParentOperationDefinition,
      ),
      /** Lists Amazon DataZone domains. This call returns one page. Use listDomainsPages to read subsequent pages. */
      listDomains: bindOperation(listDomainsOperationDefinition),
      /** Lists the entity (domain units) owners. This call returns one page. Use listEntityOwnersPages to read subsequent pages. */
      listEntityOwners: bindOperation(listEntityOwnersOperationDefinition),
      /** Lists existing environment actions. This call returns one page. Use listEnvironmentActionsPages to read subsequent pages. */
      listEnvironmentActions: bindOperation(
        listEnvironmentActionsOperationDefinition,
      ),
      /** Lists blueprint configurations for a Amazon DataZone environment. This call returns one page. Use listEnvironmentBlueprintConfigurationsPages to read subsequent pages. */
      listEnvironmentBlueprintConfigurations: bindOperation(
        listEnvironmentBlueprintConfigurationsOperationDefinition,
      ),
      /** Lists blueprints in an Amazon DataZone environment. This call returns one page. Use listEnvironmentBlueprintsPages to read subsequent pages. */
      listEnvironmentBlueprints: bindOperation(
        listEnvironmentBlueprintsOperationDefinition,
      ),
      /** Lists Amazon DataZone environment profiles. This call returns one page. Use listEnvironmentProfilesPages to read subsequent pages. */
      listEnvironmentProfiles: bindOperation(
        listEnvironmentProfilesOperationDefinition,
      ),
      /** Lists Amazon DataZone environments. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
      listEnvironments: bindOperation(listEnvironmentsOperationDefinition),
      /** Lists job runs. This call returns one page. Use listJobRunsPages to read subsequent pages. */
      listJobRuns: bindOperation(listJobRunsOperationDefinition),
      /** Lists lineage events. This call returns one page. Use listLineageEventsPages to read subsequent pages. */
      listLineageEvents: bindOperation(listLineageEventsOperationDefinition),
      /** Lists the history of the specified data lineage node. This call returns one page. Use listLineageNodeHistoryPages to read subsequent pages. */
      listLineageNodeHistory: bindOperation(
        listLineageNodeHistoryOperationDefinition,
      ),
      /** Lists all metadata generation runs. This call returns one page. Use listMetadataGenerationRunsPages to read subsequent pages. */
      listMetadataGenerationRuns: bindOperation(
        listMetadataGenerationRunsOperationDefinition,
      ),
      /** Lists notebook runs in Amazon SageMaker Unified Studio. This call returns one page. Use listNotebookRunsPages to read subsequent pages. */
      listNotebookRuns: bindOperation(listNotebookRunsOperationDefinition),
      /** Lists notebooks in Amazon SageMaker Unified Studio. This call returns one page. Use listNotebooksPages to read subsequent pages. */
      listNotebooks: bindOperation(listNotebooksOperationDefinition),
      /** Lists all Amazon DataZone notifications. This call returns one page. Use listNotificationsPages to read subsequent pages. */
      listNotifications: bindOperation(listNotificationsOperationDefinition),
      /** Lists policy grants. This call returns one page. Use listPolicyGrantsPages to read subsequent pages. */
      listPolicyGrants: bindOperation(listPolicyGrantsOperationDefinition),
      /** Lists all members of the specified project. This call returns one page. Use listProjectMembershipsPages to read subsequent pages. */
      listProjectMemberships: bindOperation(
        listProjectMembershipsOperationDefinition,
      ),
      /** Lists project profiles. This call returns one page. Use listProjectProfilesPages to read subsequent pages. */
      listProjectProfiles: bindOperation(
        listProjectProfilesOperationDefinition,
      ),
      /** Lists Amazon DataZone projects. This call returns one page. Use listProjectsPages to read subsequent pages. */
      listProjects: bindOperation(listProjectsOperationDefinition),
      /** Lists existing rules. In Amazon DataZone, a rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards. This call returns one page. Use listRulesPages to read subsequent pages. */
      listRules: bindOperation(listRulesOperationDefinition),
      /** Lists subscription grants. This call returns one page. Use listSubscriptionGrantsPages to read subsequent pages. */
      listSubscriptionGrants: bindOperation(
        listSubscriptionGrantsOperationDefinition,
      ),
      /** Lists Amazon DataZone subscription requests. This call returns one page. Use listSubscriptionRequestsPages to read subsequent pages. */
      listSubscriptionRequests: bindOperation(
        listSubscriptionRequestsOperationDefinition,
      ),
      /** Lists subscription targets in Amazon DataZone. This call returns one page. Use listSubscriptionTargetsPages to read subsequent pages. */
      listSubscriptionTargets: bindOperation(
        listSubscriptionTargetsOperationDefinition,
      ),
      /** Lists subscriptions in Amazon DataZone. This call returns one page. Use listSubscriptionsPages to read subsequent pages. */
      listSubscriptions: bindOperation(listSubscriptionsOperationDefinition),
      /** Lists tags for the specified resource in Amazon DataZone. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists time series data points. This call returns one page. Use listTimeSeriesDataPointsPages to read subsequent pages. */
      listTimeSeriesDataPoints: bindOperation(
        listTimeSeriesDataPointsOperationDefinition,
      ),
      /** Posts a data lineage event. */
      postLineageEvent: bindOperation(postLineageEventOperation()),
      /** Posts time series data points to Amazon DataZone for the specified asset. */
      postTimeSeriesDataPoints: bindOperation(
        postTimeSeriesDataPointsOperation(),
      ),
      /** Creates data export configuration details. Success means AWS accepted the request. */
      putDataExportConfiguration: bindOperation(
        putDataExportConfigurationOperation(),
      ),
      /** Writes the configuration for the specified environment blueprint in Amazon DataZone. */
      putEnvironmentBlueprintConfiguration: bindOperation(
        putEnvironmentBlueprintConfigurationOperation(),
      ),
      /** Queries entities in the graph store. This call returns one page. Use queryGraphPages to read subsequent pages. */
      queryGraph: bindOperation(queryGraphOperationDefinition),
      /** Rejects automatically generated business-friendly metadata for your Amazon DataZone assets. */
      rejectPredictions: bindOperation(rejectPredictionsOperation()),
      /** Rejects the specified subscription request. */
      rejectSubscriptionRequest: bindOperation(
        rejectSubscriptionRequestOperation(),
      ),
      /** Removes an owner from an entity. Success means AWS accepted the request. */
      removeEntityOwner: bindOperation(removeEntityOwnerOperation()),
      /** Removes a policy grant. Success means AWS accepted the request. */
      removePolicyGrant: bindOperation(removePolicyGrantOperation()),
      /** Revokes a specified subscription in Amazon DataZone. */
      revokeSubscription: bindOperation(revokeSubscriptionOperation()),
      /** Searches for assets in Amazon DataZone. This call returns one page. Use searchPages to read subsequent pages. */
      search: bindOperation(searchOperationDefinition),
      /** Searches group profiles in Amazon DataZone. This call returns one page. Use searchGroupProfilesPages to read subsequent pages. */
      searchGroupProfiles: bindOperation(
        searchGroupProfilesOperationDefinition,
      ),
      /** Searches listings in Amazon DataZone. This call returns one page. Use searchListingsPages to read subsequent pages. */
      searchListings: bindOperation(searchListingsOperationDefinition),
      /** Searches for types in Amazon DataZone. This call returns one page. Use searchTypesPages to read subsequent pages. */
      searchTypes: bindOperation(searchTypesOperationDefinition),
      /** Searches user profiles in Amazon DataZone. This call returns one page. Use searchUserProfilesPages to read subsequent pages. */
      searchUserProfiles: bindOperation(searchUserProfilesOperationDefinition),
      /** Start the run of the specified data source in Amazon DataZone. */
      startDataSourceRun: bindOperation(startDataSourceRunOperation()),
      /** Starts the metadata generation run. */
      startMetadataGenerationRun: bindOperation(
        startMetadataGenerationRunOperation(),
      ),
      /** Starts a notebook export in Amazon SageMaker Unified Studio. This operation exports a notebook to a specified file format and stores the output in Amazon Simple Storage Service. */
      startNotebookExport: bindOperation(startNotebookExportOperation()),
      /** Starts a notebook import in Amazon SageMaker Unified Studio. This operation imports a notebook from an Amazon Simple Storage Service location into a project. */
      startNotebookImport: bindOperation(startNotebookImportOperation()),
      /** Starts a notebook run in Amazon SageMaker Unified Studio. A notebook run represents the execution of an Amazon SageMaker notebook within a project. You can configure compute, network, timeout, and environment settings for the run. */
      startNotebookRun: bindOperation(startNotebookRunOperation()),
      /** Starts a notebook sync in Amazon SageMaker Unified Studio. This operation syncs a notebook from a Git repository into a project. */
      startNotebookSync: bindOperation(startNotebookSyncOperation()),
      /** Stops a running notebook run in Amazon SageMaker Unified Studio. */
      stopNotebookRun: bindOperation(stopNotebookRunOperation()),
      /** Tags a resource in Amazon DataZone. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Untags a resource in Amazon DataZone. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the account pool. */
      updateAccountPool: bindOperation(updateAccountPoolOperation()),
      /** Updates an asset filter. */
      updateAssetFilter: bindOperation(updateAssetFilterOperation()),
      /** Updates a connection. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services. */
      updateConnection: bindOperation(updateConnectionOperation()),
      /** Updates the specified data source in Amazon DataZone. */
      updateDataSource: bindOperation(updateDataSourceOperation()),
      /** Updates an existing designation. Managed designations cannot be modified. */
      updateDesignation: bindOperation(updateDesignationOperation()),
      /** Updates a Amazon DataZone domain. */
      updateDomain: bindOperation(updateDomainOperation()),
      /** Updates the domain unit. */
      updateDomainUnit: bindOperation(updateDomainUnitOperation()),
      /** Updates the specified environment in Amazon DataZone. */
      updateEnvironment: bindOperation(updateEnvironmentOperation()),
      /** Updates an environment action. */
      updateEnvironmentAction: bindOperation(
        updateEnvironmentActionOperation(),
      ),
      /** Updates an environment blueprint in Amazon DataZone. */
      updateEnvironmentBlueprint: bindOperation(
        updateEnvironmentBlueprintOperation(),
      ),
      /** Updates the specified environment profile in Amazon DataZone. */
      updateEnvironmentProfile: bindOperation(
        updateEnvironmentProfileOperation(),
      ),
      /** Updates the business glossary in Amazon DataZone. */
      updateGlossary: bindOperation(updateGlossaryOperation()),
      /** Updates a business glossary term in Amazon DataZone. */
      updateGlossaryTerm: bindOperation(updateGlossaryTermOperation()),
      /** Updates the specified group profile in Amazon DataZone. */
      updateGroupProfile: bindOperation(updateGroupProfileOperation()),
      /** Updates a notebook in Amazon SageMaker Unified Studio. */
      updateNotebook: bindOperation(updateNotebookOperation()),
      /** Updates the specified project in Amazon DataZone. */
      updateProject: bindOperation(updateProjectOperation()),
      /** Updates a project profile. */
      updateProjectProfile: bindOperation(updateProjectProfileOperation()),
      /** Updates the owner of the root domain unit. Success means AWS accepted the request. */
      updateRootDomainUnitOwner: bindOperation(
        updateRootDomainUnitOwnerOperation(),
      ),
      /** Updates a rule. In Amazon DataZone, a rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards. */
      updateRule: bindOperation(updateRuleOperation()),
      /** Updates the status of the specified subscription grant status in Amazon DataZone. */
      updateSubscriptionGrantStatus: bindOperation(
        updateSubscriptionGrantStatusOperation(),
      ),
      /** Updates a specified subscription request in Amazon DataZone. */
      updateSubscriptionRequest: bindOperation(
        updateSubscriptionRequestOperation(),
      ),
      /** Updates the specified subscription target in Amazon DataZone. */
      updateSubscriptionTarget: bindOperation(
        updateSubscriptionTargetOperation(),
      ),
      /** Updates the specified user profile in Amazon DataZone. */
      updateUserProfile: bindOperation(updateUserProfileOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccountPoolsPages: bindOperationPages(
        listAccountPoolsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccountsInAccountPoolPages: bindOperationPages(
        listAccountsInAccountPoolOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssetFiltersPages: bindOperationPages(
        listAssetFiltersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssetRevisionsPages: bindOperationPages(
        listAssetRevisionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listConnectionsPages: bindOperationPages(
        listConnectionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataProductRevisionsPages: bindOperationPages(
        listDataProductRevisionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataSourceRunActivitiesPages: bindOperationPages(
        listDataSourceRunActivitiesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataSourceRunsPages: bindOperationPages(
        listDataSourceRunsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDataSourcesPages: bindOperationPages(
        listDataSourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDesignationsPages: bindOperationPages(
        listDesignationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainUnitsForParentPages: bindOperationPages(
        listDomainUnitsForParentOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainsPages: bindOperationPages(listDomainsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEntityOwnersPages: bindOperationPages(
        listEntityOwnersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnvironmentActionsPages: bindOperationPages(
        listEnvironmentActionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnvironmentBlueprintConfigurationsPages: bindOperationPages(
        listEnvironmentBlueprintConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnvironmentBlueprintsPages: bindOperationPages(
        listEnvironmentBlueprintsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnvironmentProfilesPages: bindOperationPages(
        listEnvironmentProfilesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEnvironmentsPages: bindOperationPages(
        listEnvironmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listJobRunsPages: bindOperationPages(listJobRunsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLineageEventsPages: bindOperationPages(
        listLineageEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLineageNodeHistoryPages: bindOperationPages(
        listLineageNodeHistoryOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMetadataGenerationRunsPages: bindOperationPages(
        listMetadataGenerationRunsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNotebookRunsPages: bindOperationPages(
        listNotebookRunsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNotebooksPages: bindOperationPages(listNotebooksOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listNotificationsPages: bindOperationPages(
        listNotificationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPolicyGrantsPages: bindOperationPages(
        listPolicyGrantsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProjectMembershipsPages: bindOperationPages(
        listProjectMembershipsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProjectProfilesPages: bindOperationPages(
        listProjectProfilesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProjectsPages: bindOperationPages(listProjectsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRulesPages: bindOperationPages(listRulesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSubscriptionGrantsPages: bindOperationPages(
        listSubscriptionGrantsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSubscriptionRequestsPages: bindOperationPages(
        listSubscriptionRequestsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSubscriptionTargetsPages: bindOperationPages(
        listSubscriptionTargetsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSubscriptionsPages: bindOperationPages(
        listSubscriptionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTimeSeriesDataPointsPages: bindOperationPages(
        listTimeSeriesDataPointsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      queryGraphPages: bindOperationPages(queryGraphOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchPages: bindOperationPages(searchOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchGroupProfilesPages: bindOperationPages(
        searchGroupProfilesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchListingsPages: bindOperationPages(
        searchListingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchTypesPages: bindOperationPages(searchTypesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      searchUserProfilesPages: bindOperationPages(
        searchUserProfilesOperationDefinition,
      ),
    };
  },
);
