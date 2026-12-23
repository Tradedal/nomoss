import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import {
  awsHttpBlobBody,
  awsHttpBlobRequest,
} from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty, encodeToWithHeaders } from "effect/http-api/HttpApiSchema";
import { encodeKeys, toCodecStringTree } from "effect/Schema";
import { assign, pick, renameKeys } from "effect/Struct";
import {
  AcceptPredictionsInput,
  AcceptPredictionsResponseContent,
  AcceptSubscriptionRequestInput,
  AcceptSubscriptionRequestResponseContent,
  AccessDeniedException,
  AddEntityOwnerInput,
  AddPolicyGrantInput,
  AddPolicyGrantResponseContent,
  AssociateEnvironmentRoleInput,
  AssociateGovernedTermsInput,
  BatchGetAttributesMetadataInput,
  BatchGetAttributesMetadataResponseContent,
  BatchPutAttributesMetadataInput,
  BatchPutAttributesMetadataResponseContent,
  CancelMetadataGenerationRunInput,
  CancelSubscriptionInput,
  CancelSubscriptionResponseContent,
  ConflictException,
  CreateAccountPoolInput,
  CreateAccountPoolResponseContent,
  CreateAssetFilterInput,
  CreateAssetFilterResponseContent,
  CreateAssetInput,
  CreateAssetResponseContent,
  CreateAssetRevisionInput,
  CreateAssetRevisionResponseContent,
  CreateAssetTypeInput,
  CreateAssetTypeResponseContent,
  CreateConnectionInput,
  CreateConnectionResponseContent,
  CreateDataProductInput,
  CreateDataProductResponseContent,
  CreateDataProductRevisionInput,
  CreateDataProductRevisionResponseContent,
  CreateDataSourceInput,
  CreateDataSourceResponseContent,
  CreateDesignationInput,
  CreateDesignationResponseContent,
  CreateDomainInput,
  CreateDomainResponseContent,
  CreateDomainUnitInput,
  CreateDomainUnitResponseContent,
  CreateEnvironmentActionInput,
  CreateEnvironmentActionResponseContent,
  CreateEnvironmentBlueprintInput,
  CreateEnvironmentBlueprintResponseContent,
  CreateEnvironmentInput,
  CreateEnvironmentProfileInput,
  CreateEnvironmentProfileResponseContent,
  CreateEnvironmentResponseContent,
  CreateFormTypeInput,
  CreateFormTypeResponseContent,
  CreateGlossaryInput,
  CreateGlossaryResponseContent,
  CreateGlossaryTermInput,
  CreateGlossaryTermResponseContent,
  CreateGroupProfileInput,
  CreateGroupProfileResponseContent,
  CreateListingChangeSetInput,
  CreateListingChangeSetResponseContent,
  CreateNotebookInput,
  CreateNotebookResponseContent,
  CreateProjectInput,
  CreateProjectMembershipInput,
  CreateProjectProfileInput,
  CreateProjectProfileResponseContent,
  CreateProjectResponseContent,
  CreateRuleInput,
  CreateRuleResponseContent,
  CreateSubscriptionGrantInput,
  CreateSubscriptionGrantResponseContent,
  CreateSubscriptionRequestInput,
  CreateSubscriptionRequestResponseContent,
  CreateSubscriptionTargetInput,
  CreateSubscriptionTargetResponseContent,
  CreateUserProfileInput,
  CreateUserProfileResponseContent,
  DeleteAccountPoolInput,
  DeleteAssetFilterInput,
  DeleteAssetInput,
  DeleteAssetTypeInput,
  DeleteConnectionInput,
  DeleteConnectionResponseContent,
  DeleteDataExportConfigurationInput,
  DeleteDataProductInput,
  DeleteDataSourceInput,
  DeleteDataSourceResponseContent,
  DeleteDesignationInput,
  DeleteDomainInput,
  DeleteDomainResponseContent,
  DeleteDomainUnitInput,
  DeleteEnvironmentActionInput,
  DeleteEnvironmentBlueprintConfigurationInput,
  DeleteEnvironmentBlueprintInput,
  DeleteEnvironmentInput,
  DeleteEnvironmentProfileInput,
  DeleteFormTypeInput,
  DeleteGlossaryInput,
  DeleteGlossaryTermInput,
  DeleteLineageEventInput,
  DeleteLineageEventResponseContent,
  DeleteListingInput,
  DeleteNotebookInput,
  DeleteProjectInput,
  DeleteProjectMembershipInput,
  DeleteProjectProfileInput,
  DeleteRuleInput,
  DeleteSubscriptionGrantInput,
  DeleteSubscriptionGrantResponseContent,
  DeleteSubscriptionRequestInput,
  DeleteSubscriptionTargetInput,
  DeleteTimeSeriesDataPointsInput,
  DisassociateEnvironmentRoleInput,
  DisassociateGovernedTermsInput,
  GetAccountPoolInput,
  GetAccountPoolResponseContent,
  GetAssetFilterInput,
  GetAssetFilterResponseContent,
  GetAssetInput,
  GetAssetResponseContent,
  GetAssetTypeInput,
  GetAssetTypeResponseContent,
  GetConnectionInput,
  GetConnectionResponseContent,
  GetDataExportConfigurationInput,
  GetDataExportConfigurationResponseContent,
  GetDataProductInput,
  GetDataProductResponseContent,
  GetDataSourceInput,
  GetDataSourceResponseContent,
  GetDataSourceRunInput,
  GetDataSourceRunResponseContent,
  GetDesignationInput,
  GetDesignationResponseContent,
  GetDomainInput,
  GetDomainResponseContent,
  GetDomainUnitInput,
  GetDomainUnitResponseContent,
  GetEnvironmentActionInput,
  GetEnvironmentActionResponseContent,
  GetEnvironmentBlueprintConfigurationInput,
  GetEnvironmentBlueprintConfigurationResponseContent,
  GetEnvironmentBlueprintInput,
  GetEnvironmentBlueprintResponseContent,
  GetEnvironmentCredentialsInput,
  GetEnvironmentCredentialsResponseContent,
  GetEnvironmentInput,
  GetEnvironmentProfileInput,
  GetEnvironmentProfileResponseContent,
  GetEnvironmentResponseContent,
  GetFormTypeInput,
  GetFormTypeResponseContent,
  GetGlossaryInput,
  GetGlossaryResponseContent,
  GetGlossaryTermInput,
  GetGlossaryTermResponseContent,
  GetGroupProfileInput,
  GetGroupProfileResponseContent,
  GetIamPortalLoginUrlInput,
  GetIamPortalLoginUrlResponseContent,
  GetJobRunInput,
  GetJobRunResponseContent,
  GetLineageEventInput,
  GetLineageEventOutput,
  GetLineageNodeInput,
  GetLineageNodeResponseContent,
  GetListingInput,
  GetListingResponseContent,
  GetMetadataGenerationRunInput,
  GetMetadataGenerationRunResponseContent,
  GetNotebookExportInput,
  GetNotebookExportResponseContent,
  GetNotebookInput,
  GetNotebookResponseContent,
  GetNotebookRunInput,
  GetNotebookRunResponseContent,
  GetProjectInput,
  GetProjectProfileInput,
  GetProjectProfileResponseContent,
  GetProjectResponseContent,
  GetRuleInput,
  GetRuleResponseContent,
  GetSubscriptionGrantInput,
  GetSubscriptionGrantResponseContent,
  GetSubscriptionInput,
  GetSubscriptionRequestDetailsInput,
  GetSubscriptionRequestDetailsResponseContent,
  GetSubscriptionResponseContent,
  GetSubscriptionTargetInput,
  GetSubscriptionTargetResponseContent,
  GetTimeSeriesDataPointInput,
  GetTimeSeriesDataPointResponseContent,
  GetUserProfileInput,
  GetUserProfileResponseContent,
  InternalServerException,
  ListAccountPoolsInput,
  ListAccountPoolsResponseContent,
  ListAccountsInAccountPoolInput,
  ListAccountsInAccountPoolResponseContent,
  ListAssetFiltersInput,
  ListAssetFiltersResponseContent,
  ListAssetRevisionsInput,
  ListAssetRevisionsResponseContent,
  ListConnectionsInput,
  ListConnectionsResponseContent,
  ListDataProductRevisionsInput,
  ListDataProductRevisionsResponseContent,
  ListDataSourceRunActivitiesInput,
  ListDataSourceRunActivitiesResponseContent,
  ListDataSourceRunsInput,
  ListDataSourceRunsResponseContent,
  ListDataSourcesInput,
  ListDataSourcesResponseContent,
  ListDesignationsInput,
  ListDesignationsResponseContent,
  ListDomainsInput,
  ListDomainsResponseContent,
  ListDomainUnitsForParentInput,
  ListDomainUnitsForParentResponseContent,
  ListEntityOwnersInput,
  ListEntityOwnersResponseContent,
  ListEnvironmentActionsInput,
  ListEnvironmentActionsResponseContent,
  ListEnvironmentBlueprintConfigurationsInput,
  ListEnvironmentBlueprintConfigurationsResponseContent,
  ListEnvironmentBlueprintsInput,
  ListEnvironmentBlueprintsResponseContent,
  ListEnvironmentProfilesInput,
  ListEnvironmentProfilesResponseContent,
  ListEnvironmentsInput,
  ListEnvironmentsResponseContent,
  ListJobRunsInput,
  ListJobRunsResponseContent,
  ListLineageEventsInput,
  ListLineageEventsResponseContent,
  ListLineageNodeHistoryInput,
  ListLineageNodeHistoryResponseContent,
  ListMetadataGenerationRunsInput,
  ListMetadataGenerationRunsResponseContent,
  ListNotebookRunsInput,
  ListNotebookRunsResponseContent,
  ListNotebooksInput,
  ListNotebooksResponseContent,
  ListNotificationsInput,
  ListNotificationsResponseContent,
  ListPolicyGrantsInput,
  ListPolicyGrantsResponseContent,
  ListProjectMembershipsInput,
  ListProjectMembershipsResponseContent,
  ListProjectProfilesInput,
  ListProjectProfilesResponseContent,
  ListProjectsInput,
  ListProjectsResponseContent,
  ListRulesInput,
  ListRulesResponseContent,
  ListSubscriptionGrantsInput,
  ListSubscriptionGrantsResponseContent,
  ListSubscriptionRequestsInput,
  ListSubscriptionRequestsResponseContent,
  ListSubscriptionsInput,
  ListSubscriptionsResponseContent,
  ListSubscriptionTargetsInput,
  ListSubscriptionTargetsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListTimeSeriesDataPointsInput,
  ListTimeSeriesDataPointsResponseContent,
  PostLineageEventInput,
  PostLineageEventResponseContent,
  PostTimeSeriesDataPointsInput,
  PostTimeSeriesDataPointsResponseContent,
  PutDataExportConfigurationInput,
  PutEnvironmentBlueprintConfigurationInput,
  PutEnvironmentBlueprintConfigurationResponseContent,
  QueryGraphInput,
  QueryGraphResponseContent,
  RejectPredictionsInput,
  RejectPredictionsResponseContent,
  RejectSubscriptionRequestInput,
  RejectSubscriptionRequestResponseContent,
  RemoveEntityOwnerInput,
  RemovePolicyGrantInput,
  ResourceNotFoundException,
  RevokeSubscriptionInput,
  RevokeSubscriptionResponseContent,
  SearchGroupProfilesInput,
  SearchGroupProfilesResponseContent,
  SearchInput,
  SearchListingsInput,
  SearchListingsResponseContent,
  SearchResponseContent,
  SearchTypesInput,
  SearchTypesResponseContent,
  SearchUserProfilesInput,
  SearchUserProfilesResponseContent,
  ServiceQuotaExceededException,
  StartDataSourceRunInput,
  StartDataSourceRunResponseContent,
  StartMetadataGenerationRunInput,
  StartMetadataGenerationRunResponseContent,
  StartNotebookExportInput,
  StartNotebookExportResponseContent,
  StartNotebookImportInput,
  StartNotebookImportResponseContent,
  StartNotebookRunInput,
  StartNotebookRunResponseContent,
  StartNotebookSyncInput,
  StartNotebookSyncResponseContent,
  StopNotebookRunInput,
  StopNotebookRunResponseContent,
  TagResourceRequest,
  ThrottlingException,
  UnauthorizedException,
  UntagResourceRequest,
  UpdateAccountPoolInput,
  UpdateAccountPoolResponseContent,
  UpdateAssetFilterInput,
  UpdateAssetFilterResponseContent,
  UpdateAssetOwnerInput,
  UpdateAssetOwnerResponseContent,
  UpdateConnectionInput,
  UpdateConnectionResponseContent,
  UpdateDataSourceInput,
  UpdateDataSourceResponseContent,
  UpdateDesignationInput,
  UpdateDesignationResponseContent,
  UpdateDomainInput,
  UpdateDomainResponseContent,
  UpdateDomainUnitInput,
  UpdateDomainUnitResponseContent,
  UpdateEnvironmentActionInput,
  UpdateEnvironmentActionResponseContent,
  UpdateEnvironmentBlueprintInput,
  UpdateEnvironmentBlueprintResponseContent,
  UpdateEnvironmentInput,
  UpdateEnvironmentProfileInput,
  UpdateEnvironmentProfileResponseContent,
  UpdateEnvironmentResponseContent,
  UpdateGlossaryInput,
  UpdateGlossaryResponseContent,
  UpdateGlossaryTermInput,
  UpdateGlossaryTermResponseContent,
  UpdateGroupProfileInput,
  UpdateGroupProfileResponseContent,
  UpdateNotebookInput,
  UpdateNotebookResponseContent,
  UpdateProjectInput,
  UpdateProjectProfileInput,
  UpdateProjectProfileResponseContent,
  UpdateProjectResponseContent,
  UpdateRootDomainUnitOwnerInput,
  UpdateRuleInput,
  UpdateRuleResponseContent,
  UpdateSubscriptionGrantStatusInput,
  UpdateSubscriptionGrantStatusResponseContent,
  UpdateSubscriptionRequestInput,
  UpdateSubscriptionRequestResponseContent,
  UpdateSubscriptionTargetInput,
  UpdateSubscriptionTargetResponseContent,
  UpdateUserProfileInput,
  UpdateUserProfileResponseContent,
  ValidationException,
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
  schema: AccessDeniedException,
};

const dataZoneErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const dataZoneErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const dataZoneErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const dataZoneErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: ThrottlingException,
};

const dataZoneErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const dataZoneErrorUnauthorizedException = {
  name: "UnauthorizedException",
  retryable: null,
  schema: UnauthorizedException,
};

const dataZoneErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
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
      params: AcceptPredictionsInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      query: AcceptPredictionsInput.mapFields(pick(["revision"])),
      payload: AcceptPredictionsInput.mapFields(
        pick(["clientToken", "acceptRule", "acceptChoices"]),
      ),
    },
    input: AcceptPredictionsInput,
    output: AcceptPredictionsResponseContent,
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
      params: AcceptSubscriptionRequestInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: AcceptSubscriptionRequestInput.mapFields(
        pick(["assetPermissions", "decisionComment", "assetScopes"]),
      ),
    },
    input: AcceptSubscriptionRequestInput,
    output: AcceptSubscriptionRequestResponseContent,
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
      params: AddEntityOwnerInput.mapFields(
        pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      payload: AddEntityOwnerInput.mapFields(pick(["owner", "clientToken"])),
    },
    input: AddEntityOwnerInput,
    output: Empty(201),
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
      params: AddPolicyGrantInput.mapFields(
        pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      payload: AddPolicyGrantInput.mapFields(
        pick(["principal", "clientToken", "policyType", "detail"]),
      ),
    },
    input: AddPolicyGrantInput,
    output: AddPolicyGrantResponseContent,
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
      params: AssociateEnvironmentRoleInput.mapFields(
        pick([
          "environmentIdentifier",
          "domainIdentifier",
          "environmentRoleArn",
        ]),
      ),
    },
    input: AssociateEnvironmentRoleInput,
    output: Empty(200),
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
      params: AssociateGovernedTermsInput.mapFields(
        pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      payload: AssociateGovernedTermsInput.mapFields(
        pick(["governedGlossaryTerms"]),
      ),
    },
    input: AssociateGovernedTermsInput,
    output: Empty(200),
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
      params: BatchGetAttributesMetadataInput.mapFields(
        pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      query: BatchGetAttributesMetadataInput.mapFields(
        pick(["entityRevision", "attributeIdentifiers"]),
      ).pipe(
        encodeKeys({
          attributeIdentifiers: "attributeIdentifier",
        }),
      ),
    },
    input: BatchGetAttributesMetadataInput,
    output: BatchGetAttributesMetadataResponseContent,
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
      params: BatchPutAttributesMetadataInput.mapFields(
        pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      payload: BatchPutAttributesMetadataInput.mapFields(
        pick(["clientToken", "attributes"]),
      ),
    },
    input: BatchPutAttributesMetadataInput,
    output: BatchPutAttributesMetadataResponseContent,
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
      params: CancelMetadataGenerationRunInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: CancelMetadataGenerationRunInput,
    output: Empty(200),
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
      params: CancelSubscriptionInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: CancelSubscriptionInput,
    output: CancelSubscriptionResponseContent,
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
      params: CreateAccountPoolInput.mapFields(pick(["domainIdentifier"])),
      payload: CreateAccountPoolInput.mapFields(
        pick(["resolutionStrategy", "name", "description", "accountSource"]),
      ),
    },
    input: CreateAccountPoolInput,
    output: CreateAccountPoolResponseContent,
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
      params: CreateAssetInput.mapFields(pick(["domainIdentifier"])),
      payload: CreateAssetInput.mapFields(
        pick([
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
    input: CreateAssetInput,
    output: CreateAssetResponseContent,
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
      params: CreateAssetFilterInput.mapFields(
        pick(["domainIdentifier", "assetIdentifier"]),
      ),
      payload: CreateAssetFilterInput.mapFields(
        pick(["configuration", "clientToken", "name", "description"]),
      ),
    },
    input: CreateAssetFilterInput,
    output: CreateAssetFilterResponseContent,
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
      params: CreateAssetRevisionInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: CreateAssetRevisionInput.mapFields(
        pick([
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
    input: CreateAssetRevisionInput,
    output: CreateAssetRevisionResponseContent,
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
      params: CreateAssetTypeInput.mapFields(pick(["domainIdentifier"])),
      payload: CreateAssetTypeInput.mapFields(
        pick(["owningProjectIdentifier", "name", "description", "formsInput"]),
      ),
    },
    input: CreateAssetTypeInput,
    output: CreateAssetTypeResponseContent,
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
      params: CreateConnectionInput.mapFields(pick(["domainIdentifier"])),
      payload: CreateConnectionInput.mapFields(
        pick([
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
    input: CreateConnectionInput,
    output: CreateConnectionResponseContent,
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
      params: CreateDataProductInput.mapFields(pick(["domainIdentifier"])),
      payload: CreateDataProductInput.mapFields(
        pick([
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
    input: CreateDataProductInput,
    output: CreateDataProductResponseContent,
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
      params: CreateDataProductRevisionInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: CreateDataProductRevisionInput.mapFields(
        pick([
          "clientToken",
          "name",
          "description",
          "glossaryTerms",
          "formsInput",
          "items",
        ]),
      ),
    },
    input: CreateDataProductRevisionInput,
    output: CreateDataProductRevisionResponseContent,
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
      params: CreateDataSourceInput.mapFields(pick(["domainIdentifier"])),
      payload: CreateDataSourceInput.mapFields(
        pick([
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
    input: CreateDataSourceInput,
    output: CreateDataSourceResponseContent,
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
      params: CreateDesignationInput.mapFields(pick(["domainIdentifier"])),
      payload: CreateDesignationInput.mapFields(
        pick(["name", "description", "policy", "deletionProtection"]),
      ),
    },
    input: CreateDesignationInput,
    output: CreateDesignationResponseContent,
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
      payload: CreateDomainInput.mapFields(
        pick([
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
    input: CreateDomainInput,
    output: CreateDomainResponseContent,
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
      params: CreateDomainUnitInput.mapFields(pick(["domainIdentifier"])),
      payload: CreateDomainUnitInput.mapFields(
        pick([
          "clientToken",
          "name",
          "description",
          "parentDomainUnitIdentifier",
        ]),
      ),
    },
    input: CreateDomainUnitInput,
    output: CreateDomainUnitResponseContent,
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
      params: CreateEnvironmentInput.mapFields(pick(["domainIdentifier"])),
      payload: CreateEnvironmentInput.mapFields(
        pick([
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
    input: CreateEnvironmentInput,
    output: CreateEnvironmentResponseContent,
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
      params: CreateEnvironmentActionInput.mapFields(
        pick(["environmentIdentifier", "domainIdentifier"]),
      ),
      payload: CreateEnvironmentActionInput.mapFields(
        pick(["name", "description", "parameters"]),
      ),
    },
    input: CreateEnvironmentActionInput,
    output: CreateEnvironmentActionResponseContent,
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
      params: CreateEnvironmentBlueprintInput.mapFields(
        pick(["domainIdentifier"]),
      ),
      payload: CreateEnvironmentBlueprintInput.mapFields(
        pick([
          "provisioningProperties",
          "blueprintCategory",
          "userParameters",
          "name",
          "description",
        ]),
      ),
    },
    input: CreateEnvironmentBlueprintInput,
    output: CreateEnvironmentBlueprintResponseContent,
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
      params: CreateEnvironmentProfileInput.mapFields(
        pick(["domainIdentifier"]),
      ),
      payload: CreateEnvironmentProfileInput.mapFields(
        pick([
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
    input: CreateEnvironmentProfileInput,
    output: CreateEnvironmentProfileResponseContent,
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
      params: CreateFormTypeInput.mapFields(pick(["domainIdentifier"])),
      payload: CreateFormTypeInput.mapFields(
        pick([
          "owningProjectIdentifier",
          "name",
          "description",
          "model",
          "status",
        ]),
      ),
    },
    input: CreateFormTypeInput,
    output: CreateFormTypeResponseContent,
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
      params: CreateGlossaryInput.mapFields(pick(["domainIdentifier"])),
      payload: CreateGlossaryInput.mapFields(
        pick([
          "owningProjectIdentifier",
          "clientToken",
          "name",
          "description",
          "usageRestrictions",
          "status",
        ]),
      ),
    },
    input: CreateGlossaryInput,
    output: CreateGlossaryResponseContent,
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
      params: CreateGlossaryTermInput.mapFields(pick(["domainIdentifier"])),
      payload: CreateGlossaryTermInput.mapFields(
        pick([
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
    input: CreateGlossaryTermInput,
    output: CreateGlossaryTermResponseContent,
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
      params: CreateGroupProfileInput.mapFields(pick(["domainIdentifier"])),
      payload: CreateGroupProfileInput.mapFields(
        pick(["rolePrincipalArn", "clientToken", "groupIdentifier"]),
      ),
    },
    input: CreateGroupProfileInput,
    output: CreateGroupProfileResponseContent,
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
      params: CreateListingChangeSetInput.mapFields(pick(["domainIdentifier"])),
      payload: CreateListingChangeSetInput.mapFields(
        pick([
          "entityType",
          "entityRevision",
          "clientToken",
          "action",
          "entityIdentifier",
        ]),
      ),
    },
    input: CreateListingChangeSetInput,
    output: CreateListingChangeSetResponseContent,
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
      params: CreateNotebookInput.mapFields(pick(["domainIdentifier"])),
      payload: CreateNotebookInput.mapFields(
        pick([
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
    input: CreateNotebookInput,
    output: CreateNotebookResponseContent,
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
      params: CreateProjectInput.mapFields(pick(["domainIdentifier"])),
      payload: CreateProjectInput.mapFields(
        pick([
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
    input: CreateProjectInput,
    output: CreateProjectResponseContent,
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
      params: CreateProjectMembershipInput.mapFields(
        pick(["domainIdentifier", "projectIdentifier"]),
      ),
      payload: CreateProjectMembershipInput.mapFields(
        pick(["userCreatedDesignationId", "member", "designation"]),
      ),
    },
    input: CreateProjectMembershipInput,
    output: Empty(201),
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
      params: CreateProjectProfileInput.mapFields(pick(["domainIdentifier"])),
      payload: CreateProjectProfileInput.mapFields(
        pick([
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
    input: CreateProjectProfileInput,
    output: CreateProjectProfileResponseContent,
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
      params: CreateRuleInput.mapFields(pick(["domainIdentifier"])),
      payload: CreateRuleInput.mapFields(
        pick([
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
    input: CreateRuleInput,
    output: CreateRuleResponseContent,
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
      params: CreateSubscriptionGrantInput.mapFields(
        pick(["domainIdentifier"]),
      ),
      payload: CreateSubscriptionGrantInput.mapFields(
        pick([
          "environmentIdentifier",
          "clientToken",
          "subscribedLocation",
          "subscriptionTargetIdentifier",
          "subscribedPrincipal",
          "grantedEntity",
          "assetTargetNames",
        ]),
      ),
    },
    input: CreateSubscriptionGrantInput,
    output: CreateSubscriptionGrantResponseContent,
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
      params: CreateSubscriptionRequestInput.mapFields(
        pick(["domainIdentifier"]),
      ),
      payload: CreateSubscriptionRequestInput.mapFields(
        pick([
          "assetPermissions",
          "requestReason",
          "clientToken",
          "metadataForms",
          "assetScopes",
          "defaultSubscribedLocation",
          "subscribedPrincipals",
          "subscribedListings",
        ]),
      ),
    },
    input: CreateSubscriptionRequestInput,
    output: CreateSubscriptionRequestResponseContent,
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
      params: CreateSubscriptionTargetInput.mapFields(
        pick(["environmentIdentifier", "domainIdentifier"]),
      ),
      payload: CreateSubscriptionTargetInput.mapFields(
        pick([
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
    input: CreateSubscriptionTargetInput,
    output: CreateSubscriptionTargetResponseContent,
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
      params: CreateUserProfileInput.mapFields(pick(["domainIdentifier"])),
      payload: CreateUserProfileInput.mapFields(
        pick(["userIdentifier", "clientToken", "sessionName", "userType"]),
      ),
    },
    input: CreateUserProfileInput,
    output: CreateUserProfileResponseContent,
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
      params: DeleteAccountPoolInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: DeleteAccountPoolInput,
    output: Empty(204),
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
      params: DeleteAssetInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: DeleteAssetInput,
    output: Empty(204),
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
      params: DeleteAssetFilterInput.mapFields(
        pick(["identifier", "domainIdentifier", "assetIdentifier"]),
      ),
    },
    input: DeleteAssetFilterInput,
    output: Empty(204),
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
      params: DeleteAssetTypeInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: DeleteAssetTypeInput,
    output: Empty(204),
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
      params: DeleteConnectionInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: DeleteConnectionInput,
    output: DeleteConnectionResponseContent,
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
      params: DeleteDataExportConfigurationInput.mapFields(
        pick(["domainIdentifier"]),
      ),
    },
    input: DeleteDataExportConfigurationInput,
    output: Empty(204),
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
      params: DeleteDataProductInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: DeleteDataProductInput,
    output: Empty(204),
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
      params: DeleteDataSourceInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      query: DeleteDataSourceInput.mapFields(
        pick(["retainPermissionsOnRevokeFailure", "clientToken"]),
      ),
    },
    input: DeleteDataSourceInput,
    output: DeleteDataSourceResponseContent,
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
      params: DeleteDesignationInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: DeleteDesignationInput,
    output: Empty(204),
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
      params: DeleteDomainInput.mapFields(pick(["identifier"])),
      query: DeleteDomainInput.mapFields(
        pick(["clientToken", "skipDeletionCheck", "cascadeDelete"]),
      ),
    },
    input: DeleteDomainInput,
    output: DeleteDomainResponseContent,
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
      params: DeleteDomainUnitInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: DeleteDomainUnitInput,
    output: Empty(204),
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
      params: DeleteEnvironmentInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: DeleteEnvironmentInput,
    output: Empty(204),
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
      params: DeleteEnvironmentActionInput.mapFields(
        pick(["identifier", "environmentIdentifier", "domainIdentifier"]),
      ),
    },
    input: DeleteEnvironmentActionInput,
    output: Empty(204),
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
      params: DeleteEnvironmentBlueprintInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: DeleteEnvironmentBlueprintInput,
    output: Empty(204),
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
      params: DeleteEnvironmentBlueprintConfigurationInput.mapFields(
        pick(["environmentBlueprintIdentifier", "domainIdentifier"]),
      ),
    },
    input: DeleteEnvironmentBlueprintConfigurationInput,
    output: Empty(204),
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
      params: DeleteEnvironmentProfileInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: DeleteEnvironmentProfileInput,
    output: Empty(204),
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
      params: DeleteFormTypeInput.mapFields(
        pick(["domainIdentifier", "formTypeIdentifier"]),
      ),
    },
    input: DeleteFormTypeInput,
    output: Empty(204),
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
      params: DeleteGlossaryInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: DeleteGlossaryInput,
    output: Empty(204),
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
      params: DeleteGlossaryTermInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: DeleteGlossaryTermInput,
    output: Empty(204),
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
      params: DeleteLineageEventInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: DeleteLineageEventInput,
    output: DeleteLineageEventResponseContent,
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
      params: DeleteListingInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: DeleteListingInput,
    output: Empty(204),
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
      params: DeleteNotebookInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: DeleteNotebookInput,
    output: Empty(200),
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
      params: DeleteProjectInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      query: DeleteProjectInput.mapFields(pick(["skipDeletionCheck"])),
    },
    input: DeleteProjectInput,
    output: Empty(204),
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
      params: DeleteProjectMembershipInput.mapFields(
        pick(["domainIdentifier", "projectIdentifier"]),
      ),
      payload: DeleteProjectMembershipInput.mapFields(pick(["member"])),
    },
    input: DeleteProjectMembershipInput,
    output: Empty(204),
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
      params: DeleteProjectProfileInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: DeleteProjectProfileInput,
    output: Empty(204),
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
      params: DeleteRuleInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: DeleteRuleInput,
    output: Empty(204),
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
      params: DeleteSubscriptionGrantInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: DeleteSubscriptionGrantInput,
    output: DeleteSubscriptionGrantResponseContent,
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
      params: DeleteSubscriptionRequestInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: DeleteSubscriptionRequestInput,
    output: Empty(204),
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
      params: DeleteSubscriptionTargetInput.mapFields(
        pick(["identifier", "environmentIdentifier", "domainIdentifier"]),
      ),
    },
    input: DeleteSubscriptionTargetInput,
    output: Empty(204),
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
      params: DeleteTimeSeriesDataPointsInput.mapFields(
        pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      query: DeleteTimeSeriesDataPointsInput.mapFields(
        pick(["clientToken", "formName"]),
      ),
    },
    input: DeleteTimeSeriesDataPointsInput,
    output: Empty(204),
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
      params: DisassociateEnvironmentRoleInput.mapFields(
        pick([
          "environmentIdentifier",
          "domainIdentifier",
          "environmentRoleArn",
        ]),
      ),
    },
    input: DisassociateEnvironmentRoleInput,
    output: Empty(200),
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
      params: DisassociateGovernedTermsInput.mapFields(
        pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      payload: DisassociateGovernedTermsInput.mapFields(
        pick(["governedGlossaryTerms"]),
      ),
    },
    input: DisassociateGovernedTermsInput,
    output: Empty(200),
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
      params: GetAccountPoolInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: GetAccountPoolInput,
    output: GetAccountPoolResponseContent,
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
      params: GetAssetInput.mapFields(pick(["identifier", "domainIdentifier"])),
      query: GetAssetInput.mapFields(pick(["revision"])),
    },
    input: GetAssetInput,
    output: GetAssetResponseContent,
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
      params: GetAssetFilterInput.mapFields(
        pick(["identifier", "domainIdentifier", "assetIdentifier"]),
      ),
    },
    input: GetAssetFilterInput,
    output: GetAssetFilterResponseContent,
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
      params: GetAssetTypeInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      query: GetAssetTypeInput.mapFields(pick(["revision"])),
    },
    input: GetAssetTypeInput,
    output: GetAssetTypeResponseContent,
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
      params: GetConnectionInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      query: GetConnectionInput.mapFields(pick(["withSecret"])),
    },
    input: GetConnectionInput,
    output: GetConnectionResponseContent,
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
      params: GetDataExportConfigurationInput.mapFields(
        pick(["domainIdentifier"]),
      ),
    },
    input: GetDataExportConfigurationInput,
    output: GetDataExportConfigurationResponseContent,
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
      params: GetDataProductInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      query: GetDataProductInput.mapFields(pick(["revision"])),
    },
    input: GetDataProductInput,
    output: GetDataProductResponseContent,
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
      params: GetDataSourceInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: GetDataSourceInput,
    output: GetDataSourceResponseContent,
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
      params: GetDataSourceRunInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: GetDataSourceRunInput,
    output: GetDataSourceRunResponseContent,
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
      params: GetDesignationInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: GetDesignationInput,
    output: GetDesignationResponseContent,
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
      params: GetDomainInput.mapFields(pick(["identifier"])),
    },
    input: GetDomainInput,
    output: GetDomainResponseContent,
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
      params: GetDomainUnitInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: GetDomainUnitInput,
    output: GetDomainUnitResponseContent,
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
      params: GetEnvironmentInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: GetEnvironmentInput,
    output: GetEnvironmentResponseContent,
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
      params: GetEnvironmentActionInput.mapFields(
        pick(["identifier", "environmentIdentifier", "domainIdentifier"]),
      ),
    },
    input: GetEnvironmentActionInput,
    output: GetEnvironmentActionResponseContent,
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
      params: GetEnvironmentBlueprintInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: GetEnvironmentBlueprintInput,
    output: GetEnvironmentBlueprintResponseContent,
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
      params: GetEnvironmentBlueprintConfigurationInput.mapFields(
        pick(["environmentBlueprintIdentifier", "domainIdentifier"]),
      ),
    },
    input: GetEnvironmentBlueprintConfigurationInput,
    output: GetEnvironmentBlueprintConfigurationResponseContent,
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
      params: GetEnvironmentCredentialsInput.mapFields(
        pick(["environmentIdentifier", "domainIdentifier"]),
      ),
    },
    input: GetEnvironmentCredentialsInput,
    output: GetEnvironmentCredentialsResponseContent,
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
      params: GetEnvironmentProfileInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: GetEnvironmentProfileInput,
    output: GetEnvironmentProfileResponseContent,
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
      params: GetFormTypeInput.mapFields(
        pick(["domainIdentifier", "formTypeIdentifier"]),
      ),
      query: GetFormTypeInput.mapFields(pick(["revision"])),
    },
    input: GetFormTypeInput,
    output: GetFormTypeResponseContent,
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
      params: GetGlossaryInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: GetGlossaryInput,
    output: GetGlossaryResponseContent,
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
      params: GetGlossaryTermInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: GetGlossaryTermInput,
    output: GetGlossaryTermResponseContent,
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
      params: GetGroupProfileInput.mapFields(
        pick(["domainIdentifier", "groupIdentifier"]),
      ),
    },
    input: GetGroupProfileInput,
    output: GetGroupProfileResponseContent,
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
      params: GetIamPortalLoginUrlInput.mapFields(pick(["domainIdentifier"])),
    },
    input: GetIamPortalLoginUrlInput,
    output: GetIamPortalLoginUrlResponseContent,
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
      params: GetJobRunInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: GetJobRunInput,
    output: GetJobRunResponseContent,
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
      params: GetLineageEventInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: GetLineageEventInput,
    output: GetLineageEventOutput.pipe(
      encodeToWithHeaders(
        {
          body: awsHttpBlobBody("event", "application/octet-stream"),
          headers: {
            "domain-id": toCodecStringTree(
              GetLineageEventOutput.fields.domainId,
            ),
            id: toCodecStringTree(GetLineageEventOutput.fields.id),
            "created-by": toCodecStringTree(
              GetLineageEventOutput.fields.createdBy,
            ),
            "processing-status": toCodecStringTree(
              GetLineageEventOutput.fields.processingStatus,
            ),
            "event-time": toCodecStringTree(
              GetLineageEventOutput.fields.eventTime,
            ),
            "created-at": toCodecStringTree(
              GetLineageEventOutput.fields.createdAt,
            ),
          },
        },
        {
          decode: (response) =>
            assign(
              response.body,
              renameKeys(response.headers, {
                "domain-id": "domainId",
                id: "id",
                "created-by": "createdBy",
                "processing-status": "processingStatus",
                "event-time": "eventTime",
                "created-at": "createdAt",
              }),
            ),
          encode: (value) => ({
            body: pick(value, ["event"]),
            headers: renameKeys(value, {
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
      params: GetLineageNodeInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      query: GetLineageNodeInput.mapFields(pick(["eventTimestamp"])).pipe(
        encodeKeys({
          eventTimestamp: "timestamp",
        }),
      ),
    },
    input: GetLineageNodeInput,
    output: GetLineageNodeResponseContent,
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
      params: GetListingInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      query: GetListingInput.mapFields(pick(["listingRevision"])),
    },
    input: GetListingInput,
    output: GetListingResponseContent,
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
      params: GetMetadataGenerationRunInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      query: GetMetadataGenerationRunInput.mapFields(pick(["type"])),
    },
    input: GetMetadataGenerationRunInput,
    output: GetMetadataGenerationRunResponseContent,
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
      params: GetNotebookInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: GetNotebookInput,
    output: GetNotebookResponseContent,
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
      params: GetNotebookExportInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: GetNotebookExportInput,
    output: GetNotebookExportResponseContent,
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
      params: GetNotebookRunInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: GetNotebookRunInput,
    output: GetNotebookRunResponseContent,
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
      params: GetProjectInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: GetProjectInput,
    output: GetProjectResponseContent,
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
      params: GetProjectProfileInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: GetProjectProfileInput,
    output: GetProjectProfileResponseContent,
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
      params: GetRuleInput.mapFields(pick(["identifier", "domainIdentifier"])),
      query: GetRuleInput.mapFields(pick(["revision"])),
    },
    input: GetRuleInput,
    output: GetRuleResponseContent,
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
      params: GetSubscriptionInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: GetSubscriptionInput,
    output: GetSubscriptionResponseContent,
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
      params: GetSubscriptionGrantInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: GetSubscriptionGrantInput,
    output: GetSubscriptionGrantResponseContent,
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
      params: GetSubscriptionRequestDetailsInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
    },
    input: GetSubscriptionRequestDetailsInput,
    output: GetSubscriptionRequestDetailsResponseContent,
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
      params: GetSubscriptionTargetInput.mapFields(
        pick(["identifier", "environmentIdentifier", "domainIdentifier"]),
      ),
    },
    input: GetSubscriptionTargetInput,
    output: GetSubscriptionTargetResponseContent,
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
      params: GetTimeSeriesDataPointInput.mapFields(
        pick([
          "identifier",
          "domainIdentifier",
          "entityType",
          "entityIdentifier",
        ]),
      ),
      query: GetTimeSeriesDataPointInput.mapFields(pick(["formName"])),
    },
    input: GetTimeSeriesDataPointInput,
    output: GetTimeSeriesDataPointResponseContent,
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
      params: GetUserProfileInput.mapFields(
        pick(["domainIdentifier", "userIdentifier"]),
      ),
      query: GetUserProfileInput.mapFields(pick(["sessionName", "type"])),
    },
    input: GetUserProfileInput,
    output: GetUserProfileResponseContent,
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
      params: ListAccountPoolsInput.mapFields(pick(["domainIdentifier"])),
      query: ListAccountPoolsInput.mapFields(
        pick(["nextToken", "maxResults", "sortOrder", "name", "sortBy"]),
      ),
    },
    input: ListAccountPoolsInput,
    output: ListAccountPoolsResponseContent,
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
      params: ListAccountsInAccountPoolInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      query: ListAccountsInAccountPoolInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListAccountsInAccountPoolInput,
    output: ListAccountsInAccountPoolResponseContent,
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
      params: ListAssetFiltersInput.mapFields(
        pick(["domainIdentifier", "assetIdentifier"]),
      ),
      query: ListAssetFiltersInput.mapFields(
        pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: ListAssetFiltersInput,
    output: ListAssetFiltersResponseContent,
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
      params: ListAssetRevisionsInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      query: ListAssetRevisionsInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListAssetRevisionsInput,
    output: ListAssetRevisionsResponseContent,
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
      params: ListConnectionsInput.mapFields(pick(["domainIdentifier"])),
      query: ListConnectionsInput.mapFields(
        pick([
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
    input: ListConnectionsInput,
    output: ListConnectionsResponseContent,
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
      params: ListDataProductRevisionsInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      query: ListDataProductRevisionsInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListDataProductRevisionsInput,
    output: ListDataProductRevisionsResponseContent,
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
      params: ListDataSourceRunActivitiesInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      query: ListDataSourceRunActivitiesInput.mapFields(
        pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: ListDataSourceRunActivitiesInput,
    output: ListDataSourceRunActivitiesResponseContent,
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
      params: ListDataSourceRunsInput.mapFields(
        pick(["domainIdentifier", "dataSourceIdentifier"]),
      ),
      query: ListDataSourceRunsInput.mapFields(
        pick(["nextToken", "maxResults", "status"]),
      ),
    },
    input: ListDataSourceRunsInput,
    output: ListDataSourceRunsResponseContent,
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
      params: ListDataSourcesInput.mapFields(pick(["domainIdentifier"])),
      query: ListDataSourcesInput.mapFields(
        pick([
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
    input: ListDataSourcesInput,
    output: ListDataSourcesResponseContent,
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
      params: ListDesignationsInput.mapFields(pick(["domainIdentifier"])),
      query: ListDesignationsInput.mapFields(pick(["nextToken", "maxResults"])),
    },
    input: ListDesignationsInput,
    output: ListDesignationsResponseContent,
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
      params: ListDomainUnitsForParentInput.mapFields(
        pick(["domainIdentifier"]),
      ),
      query: ListDomainUnitsForParentInput.mapFields(
        pick(["maxResults", "nextToken", "parentDomainUnitIdentifier"]),
      ),
    },
    input: ListDomainUnitsForParentInput,
    output: ListDomainUnitsForParentResponseContent,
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
      query: ListDomainsInput.mapFields(
        pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: ListDomainsInput,
    output: ListDomainsResponseContent,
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
      params: ListEntityOwnersInput.mapFields(
        pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      query: ListEntityOwnersInput.mapFields(pick(["maxResults", "nextToken"])),
    },
    input: ListEntityOwnersInput,
    output: ListEntityOwnersResponseContent,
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
      params: ListEnvironmentActionsInput.mapFields(
        pick(["environmentIdentifier", "domainIdentifier"]),
      ),
      query: ListEnvironmentActionsInput.mapFields(
        pick(["nextToken", "maxResults"]),
      ),
    },
    input: ListEnvironmentActionsInput,
    output: ListEnvironmentActionsResponseContent,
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
      params: ListEnvironmentBlueprintConfigurationsInput.mapFields(
        pick(["domainIdentifier"]),
      ),
      query: ListEnvironmentBlueprintConfigurationsInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListEnvironmentBlueprintConfigurationsInput,
    output: ListEnvironmentBlueprintConfigurationsResponseContent,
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
      params: ListEnvironmentBlueprintsInput.mapFields(
        pick(["domainIdentifier"]),
      ),
      query: ListEnvironmentBlueprintsInput.mapFields(
        pick(["maxResults", "nextToken", "managed", "name"]),
      ),
    },
    input: ListEnvironmentBlueprintsInput,
    output: ListEnvironmentBlueprintsResponseContent,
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
      params: ListEnvironmentProfilesInput.mapFields(
        pick(["domainIdentifier"]),
      ),
      query: ListEnvironmentProfilesInput.mapFields(
        pick([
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
    input: ListEnvironmentProfilesInput,
    output: ListEnvironmentProfilesResponseContent,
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
      params: ListEnvironmentsInput.mapFields(pick(["domainIdentifier"])),
      query: ListEnvironmentsInput.mapFields(
        pick([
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
    input: ListEnvironmentsInput,
    output: ListEnvironmentsResponseContent,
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
      params: ListJobRunsInput.mapFields(
        pick(["domainIdentifier", "jobIdentifier"]),
      ),
      query: ListJobRunsInput.mapFields(
        pick(["nextToken", "maxResults", "sortOrder", "status"]),
      ),
    },
    input: ListJobRunsInput,
    output: ListJobRunsResponseContent,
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
      params: ListLineageEventsInput.mapFields(pick(["domainIdentifier"])),
      query: ListLineageEventsInput.mapFields(
        pick([
          "timestampAfter",
          "processingStatus",
          "maxResults",
          "nextToken",
          "sortOrder",
          "timestampBefore",
        ]),
      ),
    },
    input: ListLineageEventsInput,
    output: ListLineageEventsResponseContent,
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
      params: ListLineageNodeHistoryInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      query: ListLineageNodeHistoryInput.mapFields(
        pick([
          "eventTimestampGTE",
          "maxResults",
          "nextToken",
          "sortOrder",
          "direction",
          "eventTimestampLTE",
        ]),
      ).pipe(
        encodeKeys({
          eventTimestampGTE: "timestampGTE",
          eventTimestampLTE: "timestampLTE",
        }),
      ),
    },
    input: ListLineageNodeHistoryInput,
    output: ListLineageNodeHistoryResponseContent,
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
      params: ListMetadataGenerationRunsInput.mapFields(
        pick(["domainIdentifier"]),
      ),
      query: ListMetadataGenerationRunsInput.mapFields(
        pick(["targetIdentifier", "nextToken", "maxResults", "type", "status"]),
      ),
    },
    input: ListMetadataGenerationRunsInput,
    output: ListMetadataGenerationRunsResponseContent,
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
      params: ListNotebookRunsInput.mapFields(pick(["domainIdentifier"])),
      query: ListNotebookRunsInput.mapFields(
        pick([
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
    input: ListNotebookRunsInput,
    output: ListNotebookRunsResponseContent,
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
      params: ListNotebooksInput.mapFields(pick(["domainIdentifier"])),
      query: ListNotebooksInput.mapFields(
        pick([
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
    input: ListNotebooksInput,
    output: ListNotebooksResponseContent,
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
      params: ListNotificationsInput.mapFields(pick(["domainIdentifier"])),
      query: ListNotificationsInput.mapFields(
        pick([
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
    input: ListNotificationsInput,
    output: ListNotificationsResponseContent,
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
      params: ListPolicyGrantsInput.mapFields(
        pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      query: ListPolicyGrantsInput.mapFields(
        pick(["maxResults", "nextToken", "policyType"]),
      ),
    },
    input: ListPolicyGrantsInput,
    output: ListPolicyGrantsResponseContent,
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
      params: ListProjectMembershipsInput.mapFields(
        pick(["domainIdentifier", "projectIdentifier"]),
      ),
      query: ListProjectMembershipsInput.mapFields(
        pick(["nextToken", "maxResults", "sortOrder", "sortBy"]),
      ),
    },
    input: ListProjectMembershipsInput,
    output: ListProjectMembershipsResponseContent,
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
      params: ListProjectProfilesInput.mapFields(pick(["domainIdentifier"])),
      query: ListProjectProfilesInput.mapFields(
        pick(["nextToken", "maxResults", "sortOrder", "name", "sortBy"]),
      ),
    },
    input: ListProjectProfilesInput,
    output: ListProjectProfilesResponseContent,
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
      params: ListProjectsInput.mapFields(pick(["domainIdentifier"])),
      query: ListProjectsInput.mapFields(
        pick([
          "userIdentifier",
          "projectCategory",
          "nextToken",
          "maxResults",
          "name",
          "groupIdentifier",
        ]),
      ),
    },
    input: ListProjectsInput,
    output: ListProjectsResponseContent,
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
      params: ListRulesInput.mapFields(
        pick(["targetIdentifier", "domainIdentifier", "targetType"]),
      ),
      query: ListRulesInput.mapFields(
        pick([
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
        encodeKeys({
          action: "ruleAction",
        }),
      ),
    },
    input: ListRulesInput,
    output: ListRulesResponseContent,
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
      params: ListSubscriptionGrantsInput.mapFields(pick(["domainIdentifier"])),
      query: ListSubscriptionGrantsInput.mapFields(
        pick([
          "owningGroupId",
          "requesterId",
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
    input: ListSubscriptionGrantsInput,
    output: ListSubscriptionGrantsResponseContent,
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
      params: ListSubscriptionRequestsInput.mapFields(
        pick(["domainIdentifier"]),
      ),
      query: ListSubscriptionRequestsInput.mapFields(
        pick([
          "owningGroupId",
          "approverProjectId",
          "requesterId",
          "owningProjectId",
          "owningUserId",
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
    input: ListSubscriptionRequestsInput,
    output: ListSubscriptionRequestsResponseContent,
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
      params: ListSubscriptionTargetsInput.mapFields(
        pick(["environmentIdentifier", "domainIdentifier"]),
      ),
      query: ListSubscriptionTargetsInput.mapFields(
        pick(["maxResults", "nextToken", "sortOrder", "sortBy"]),
      ),
    },
    input: ListSubscriptionTargetsInput,
    output: ListSubscriptionTargetsResponseContent,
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
      params: ListSubscriptionsInput.mapFields(pick(["domainIdentifier"])),
      query: ListSubscriptionsInput.mapFields(
        pick([
          "owningGroupId",
          "approverProjectId",
          "requesterId",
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
    input: ListSubscriptionsInput,
    output: ListSubscriptionsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: ListTimeSeriesDataPointsInput.mapFields(
        pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      query: ListTimeSeriesDataPointsInput.mapFields(
        pick(["endedAt", "nextToken", "maxResults", "formName", "startedAt"]),
      ),
    },
    input: ListTimeSeriesDataPointsInput,
    output: ListTimeSeriesDataPointsResponseContent,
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
      params: PostLineageEventInput.mapFields(pick(["domainIdentifier"])),
      headers: PostLineageEventInput.mapFields(pick(["clientToken"])).pipe(
        encodeKeys({
          clientToken: "Client-Token",
        }),
      ),
      payload: awsHttpBlobRequest(
        PostLineageEventInput,
        (value) => value.event,
        "application/octet-stream",
      ),
    },
    input: PostLineageEventInput,
    output: PostLineageEventResponseContent,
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
      params: PostTimeSeriesDataPointsInput.mapFields(
        pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      payload: PostTimeSeriesDataPointsInput.mapFields(
        pick(["clientToken", "forms"]),
      ),
    },
    input: PostTimeSeriesDataPointsInput,
    output: PostTimeSeriesDataPointsResponseContent,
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
      params: PutDataExportConfigurationInput.mapFields(
        pick(["domainIdentifier"]),
      ),
      payload: PutDataExportConfigurationInput.mapFields(
        pick(["enableExport", "clientToken", "encryptionConfiguration"]),
      ),
    },
    input: PutDataExportConfigurationInput,
    output: Empty(200),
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
      params: PutEnvironmentBlueprintConfigurationInput.mapFields(
        pick(["environmentBlueprintIdentifier", "domainIdentifier"]),
      ),
      payload: PutEnvironmentBlueprintConfigurationInput.mapFields(
        pick([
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
    input: PutEnvironmentBlueprintConfigurationInput,
    output: PutEnvironmentBlueprintConfigurationResponseContent,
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
      params: QueryGraphInput.mapFields(pick(["domainIdentifier"])),
      query: QueryGraphInput.mapFields(pick(["maxResults", "nextToken"])),
      payload: QueryGraphInput.mapFields(
        pick(["match", "additionalAttributes"]),
      ),
    },
    input: QueryGraphInput,
    output: QueryGraphResponseContent,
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
      params: RejectPredictionsInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      query: RejectPredictionsInput.mapFields(pick(["revision"])),
      payload: RejectPredictionsInput.mapFields(
        pick(["rejectChoices", "rejectRule", "clientToken"]),
      ),
    },
    input: RejectPredictionsInput,
    output: RejectPredictionsResponseContent,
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
      params: RejectSubscriptionRequestInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: RejectSubscriptionRequestInput.mapFields(
        pick(["decisionComment"]),
      ),
    },
    input: RejectSubscriptionRequestInput,
    output: RejectSubscriptionRequestResponseContent,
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
      params: RemoveEntityOwnerInput.mapFields(
        pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      payload: RemoveEntityOwnerInput.mapFields(pick(["owner", "clientToken"])),
    },
    input: RemoveEntityOwnerInput,
    output: Empty(204),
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
      params: RemovePolicyGrantInput.mapFields(
        pick(["domainIdentifier", "entityType", "entityIdentifier"]),
      ),
      payload: RemovePolicyGrantInput.mapFields(
        pick(["principal", "grantIdentifier", "clientToken", "policyType"]),
      ),
    },
    input: RemovePolicyGrantInput,
    output: Empty(204),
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
      params: RevokeSubscriptionInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: RevokeSubscriptionInput.mapFields(pick(["retainPermissions"])),
    },
    input: RevokeSubscriptionInput,
    output: RevokeSubscriptionResponseContent,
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
      params: SearchInput.mapFields(pick(["domainIdentifier"])),
      payload: SearchInput.mapFields(
        pick([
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
    input: SearchInput,
    output: SearchResponseContent,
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
      params: SearchGroupProfilesInput.mapFields(pick(["domainIdentifier"])),
      payload: SearchGroupProfilesInput.mapFields(
        pick(["groupType", "searchText", "maxResults", "nextToken"]),
      ),
    },
    input: SearchGroupProfilesInput,
    output: SearchGroupProfilesResponseContent,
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
      params: SearchListingsInput.mapFields(pick(["domainIdentifier"])),
      payload: SearchListingsInput.mapFields(
        pick([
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
    input: SearchListingsInput,
    output: SearchListingsResponseContent,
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
      params: SearchTypesInput.mapFields(pick(["domainIdentifier"])),
      payload: SearchTypesInput.mapFields(
        pick([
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
    input: SearchTypesInput,
    output: SearchTypesResponseContent,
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
      params: SearchUserProfilesInput.mapFields(pick(["domainIdentifier"])),
      payload: SearchUserProfilesInput.mapFields(
        pick(["searchText", "maxResults", "nextToken", "userType"]),
      ),
    },
    input: SearchUserProfilesInput,
    output: SearchUserProfilesResponseContent,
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
      params: StartDataSourceRunInput.mapFields(
        pick(["domainIdentifier", "dataSourceIdentifier"]),
      ),
      payload: StartDataSourceRunInput.mapFields(pick(["clientToken"])),
    },
    input: StartDataSourceRunInput,
    output: StartDataSourceRunResponseContent,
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
      params: StartMetadataGenerationRunInput.mapFields(
        pick(["domainIdentifier"]),
      ),
      payload: StartMetadataGenerationRunInput.mapFields(
        pick([
          "types",
          "clientToken",
          "owningProjectIdentifier",
          "type",
          "target",
        ]),
      ),
    },
    input: StartMetadataGenerationRunInput,
    output: StartMetadataGenerationRunResponseContent,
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
      params: StartNotebookExportInput.mapFields(pick(["domainIdentifier"])),
      payload: StartNotebookExportInput.mapFields(
        pick([
          "owningProjectIdentifier",
          "clientToken",
          "notebookIdentifier",
          "fileFormat",
        ]),
      ),
    },
    input: StartNotebookExportInput,
    output: StartNotebookExportResponseContent,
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
      params: StartNotebookImportInput.mapFields(pick(["domainIdentifier"])),
      payload: StartNotebookImportInput.mapFields(
        pick([
          "owningProjectIdentifier",
          "clientToken",
          "name",
          "description",
          "sourceLocation",
          "type",
        ]),
      ),
    },
    input: StartNotebookImportInput,
    output: StartNotebookImportResponseContent,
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
      params: StartNotebookRunInput.mapFields(pick(["domainIdentifier"])),
      payload: StartNotebookRunInput.mapFields(
        pick([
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
    input: StartNotebookRunInput,
    output: StartNotebookRunResponseContent,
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
      params: StartNotebookSyncInput.mapFields(pick(["domainIdentifier"])),
      payload: StartNotebookSyncInput.mapFields(
        pick([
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
    input: StartNotebookSyncInput,
    output: StartNotebookSyncResponseContent,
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
      params: StopNotebookRunInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: StopNotebookRunInput.mapFields(pick(["clientToken"])),
    },
    input: StopNotebookRunInput,
    output: StopNotebookRunResponseContent,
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
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      params: UpdateAccountPoolInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: UpdateAccountPoolInput.mapFields(
        pick(["resolutionStrategy", "name", "description", "accountSource"]),
      ),
    },
    input: UpdateAccountPoolInput,
    output: UpdateAccountPoolResponseContent,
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
      params: UpdateAssetFilterInput.mapFields(
        pick(["identifier", "domainIdentifier", "assetIdentifier"]),
      ),
      payload: UpdateAssetFilterInput.mapFields(
        pick(["configuration", "name", "description"]),
      ),
    },
    input: UpdateAssetFilterInput,
    output: UpdateAssetFilterResponseContent,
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

const updateAssetOwnerOperation = () =>
  ({
    name: "UpdateAssetOwner",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/assets/:identifier",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: UpdateAssetOwnerInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: UpdateAssetOwnerInput.mapFields(
        pick(["targetProjectIdentifier", "clientToken"]),
      ),
    },
    input: UpdateAssetOwnerInput,
    output: UpdateAssetOwnerResponseContent,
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

const updateConnectionOperation = () =>
  ({
    name: "UpdateConnection",
    method: "PATCH",
    path: "/v2/domains/:domainIdentifier/connections/:identifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateConnectionInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: UpdateConnectionInput.mapFields(
        pick(["awsLocation", "configurations", "description", "props"]),
      ),
    },
    input: UpdateConnectionInput,
    output: UpdateConnectionResponseContent,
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
      params: UpdateDataSourceInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: UpdateDataSourceInput.mapFields(
        pick([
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
    input: UpdateDataSourceInput,
    output: UpdateDataSourceResponseContent,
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
      params: UpdateDesignationInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: UpdateDesignationInput.mapFields(
        pick(["name", "description", "policy", "deletionProtection"]),
      ),
    },
    input: UpdateDesignationInput,
    output: UpdateDesignationResponseContent,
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
      params: UpdateDomainInput.mapFields(pick(["identifier"])),
      query: UpdateDomainInput.mapFields(pick(["clientToken"])),
      payload: UpdateDomainInput.mapFields(
        pick([
          "singleSignOn",
          "serviceRole",
          "name",
          "description",
          "domainExecutionRole",
        ]),
      ),
    },
    input: UpdateDomainInput,
    output: UpdateDomainResponseContent,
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
      params: UpdateDomainUnitInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: UpdateDomainUnitInput.mapFields(pick(["name", "description"])),
    },
    input: UpdateDomainUnitInput,
    output: UpdateDomainUnitResponseContent,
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
      params: UpdateEnvironmentInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: UpdateEnvironmentInput.mapFields(
        pick([
          "environmentConfigurationName",
          "userParameters",
          "blueprintVersion",
          "name",
          "description",
          "glossaryTerms",
        ]),
      ),
    },
    input: UpdateEnvironmentInput,
    output: UpdateEnvironmentResponseContent,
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
      params: UpdateEnvironmentActionInput.mapFields(
        pick(["identifier", "environmentIdentifier", "domainIdentifier"]),
      ),
      payload: UpdateEnvironmentActionInput.mapFields(
        pick(["name", "description", "parameters"]),
      ),
    },
    input: UpdateEnvironmentActionInput,
    output: UpdateEnvironmentActionResponseContent,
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
      params: UpdateEnvironmentBlueprintInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: UpdateEnvironmentBlueprintInput.mapFields(
        pick([
          "provisioningProperties",
          "blueprintCategory",
          "userParameters",
          "description",
        ]),
      ),
    },
    input: UpdateEnvironmentBlueprintInput,
    output: UpdateEnvironmentBlueprintResponseContent,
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
      params: UpdateEnvironmentProfileInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: UpdateEnvironmentProfileInput.mapFields(
        pick([
          "awsAccountId",
          "userParameters",
          "name",
          "description",
          "awsAccountRegion",
        ]),
      ),
    },
    input: UpdateEnvironmentProfileInput,
    output: UpdateEnvironmentProfileResponseContent,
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
      params: UpdateGlossaryInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: UpdateGlossaryInput.mapFields(
        pick(["clientToken", "name", "description", "status"]),
      ),
    },
    input: UpdateGlossaryInput,
    output: UpdateGlossaryResponseContent,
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
      params: UpdateGlossaryTermInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: UpdateGlossaryTermInput.mapFields(
        pick([
          "longDescription",
          "termRelations",
          "glossaryIdentifier",
          "name",
          "shortDescription",
          "status",
        ]),
      ),
    },
    input: UpdateGlossaryTermInput,
    output: UpdateGlossaryTermResponseContent,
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
      params: UpdateGroupProfileInput.mapFields(
        pick(["domainIdentifier", "groupIdentifier"]),
      ),
      payload: UpdateGroupProfileInput.mapFields(pick(["status"])),
    },
    input: UpdateGroupProfileInput,
    output: UpdateGroupProfileResponseContent,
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
      params: UpdateNotebookInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: UpdateNotebookInput.mapFields(
        pick([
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
    input: UpdateNotebookInput,
    output: UpdateNotebookResponseContent,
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
      params: UpdateProjectInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: UpdateProjectInput.mapFields(
        pick([
          "environmentDeploymentDetails",
          "resourceTags",
          "userParameters",
          "domainUnitId",
          "projectProfileVersion",
          "name",
          "projectProfileAction",
          "description",
          "glossaryTerms",
        ]),
      ),
    },
    input: UpdateProjectInput,
    output: UpdateProjectResponseContent,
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
      params: UpdateProjectProfileInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: UpdateProjectProfileInput.mapFields(
        pick([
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
    input: UpdateProjectProfileInput,
    output: UpdateProjectProfileResponseContent,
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
      params: UpdateRootDomainUnitOwnerInput.mapFields(
        pick(["domainIdentifier"]),
      ),
      payload: UpdateRootDomainUnitOwnerInput.mapFields(
        pick(["clientToken", "currentOwner", "newOwner"]),
      ),
    },
    input: UpdateRootDomainUnitOwnerInput,
    output: Empty(204),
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
      params: UpdateRuleInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: UpdateRuleInput.mapFields(
        pick([
          "scope",
          "name",
          "includeChildDomainUnits",
          "description",
          "detail",
        ]),
      ),
    },
    input: UpdateRuleInput,
    output: UpdateRuleResponseContent,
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
      params: UpdateSubscriptionGrantStatusInput.mapFields(
        pick(["identifier", "domainIdentifier", "assetIdentifier"]),
      ),
      payload: UpdateSubscriptionGrantStatusInput.mapFields(
        pick(["targetName", "failureCause", "status"]),
      ),
    },
    input: UpdateSubscriptionGrantStatusInput,
    output: UpdateSubscriptionGrantStatusResponseContent,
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
      params: UpdateSubscriptionRequestInput.mapFields(
        pick(["identifier", "domainIdentifier"]),
      ),
      payload: UpdateSubscriptionRequestInput.mapFields(
        pick(["requestReason"]),
      ),
    },
    input: UpdateSubscriptionRequestInput,
    output: UpdateSubscriptionRequestResponseContent,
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
      params: UpdateSubscriptionTargetInput.mapFields(
        pick(["identifier", "environmentIdentifier", "domainIdentifier"]),
      ),
      payload: UpdateSubscriptionTargetInput.mapFields(
        pick([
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
    input: UpdateSubscriptionTargetInput,
    output: UpdateSubscriptionTargetResponseContent,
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
      params: UpdateUserProfileInput.mapFields(
        pick(["domainIdentifier", "userIdentifier"]),
      ),
      payload: UpdateUserProfileInput.mapFields(
        pick(["sessionName", "type", "status"]),
      ),
    },
    input: UpdateUserProfileInput,
    output: UpdateUserProfileResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(acceptPredictionsOperation()),
  );

/** Accepts a subscription request to a specific asset. */
export const makeAcceptSubscriptionRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(acceptSubscriptionRequestOperation()),
  );

/** Adds the owner of an entity (a domain unit). Success means AWS accepted the request. */
export const makeAddEntityOwner = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(addEntityOwnerOperation()),
  );

/** Adds a policy grant (an authorization policy) to a specified entity, including domain units, environment blueprint configurations, or environment profiles. */
export const makeAddPolicyGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(addPolicyGrantOperation()),
  );

/** Associates the environment role in Amazon DataZone. Success means AWS accepted the request. */
export const makeAssociateEnvironmentRole = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(associateEnvironmentRoleOperation()),
  );

/** Associates governed terms with an asset. Success means AWS accepted the request. */
export const makeAssociateGovernedTerms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(associateGovernedTermsOperation()),
  );

/** Gets the attribute metadata. */
export const makeBatchGetAttributesMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(batchGetAttributesMetadataOperation()),
  );

/** Writes the attribute metadata. */
export const makeBatchPutAttributesMetadata = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(batchPutAttributesMetadataOperation()),
  );

/** Cancels the metadata generation run. Success means AWS accepted the request. */
export const makeCancelMetadataGenerationRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(cancelMetadataGenerationRunOperation()),
  );

/** Cancels the subscription to the specified asset. */
export const makeCancelSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(cancelSubscriptionOperation()),
  );

/** Creates an account pool. */
export const makeCreateAccountPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createAccountPoolOperation()),
  );

/** Creates an asset in Amazon DataZone catalog. */
export const makeCreateAsset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createAssetOperation()),
  );

/** Creates a data asset filter. */
export const makeCreateAssetFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createAssetFilterOperation()),
  );

/** Creates a revision of the asset. */
export const makeCreateAssetRevision = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createAssetRevisionOperation()),
  );

/** Creates a custom asset type. */
export const makeCreateAssetType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createAssetTypeOperation()),
  );

/** Creates a new connection. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services. */
export const makeCreateConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createConnectionOperation()),
  );

/** Creates a data product. */
export const makeCreateDataProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createDataProductOperation()),
  );

/** Creates a data product revision. */
export const makeCreateDataProductRevision = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createDataProductRevisionOperation()),
  );

/** Creates an Amazon DataZone data source. */
export const makeCreateDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createDataSourceOperation()),
  );

/** Creates a new user-defined designation with a Cedar permit policy. The designation defines a named role that can be assigned to project members through CreateProjectMembership or granted through AddPolicyGrant. */
export const makeCreateDesignation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createDesignationOperation()),
  );

/** Creates an Amazon DataZone domain. */
export const makeCreateDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createDomainOperation()),
  );

/** Creates a domain unit in Amazon DataZone. */
export const makeCreateDomainUnit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createDomainUnitOperation()),
  );

/** Create an Amazon DataZone environment. */
export const makeCreateEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createEnvironmentOperation()),
  );

/** Creates an action for the environment, for example, creates a console link for an analytics tool that is available in this environment. */
export const makeCreateEnvironmentAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createEnvironmentActionOperation()),
  );

/** Creates a Amazon DataZone blueprint. */
export const makeCreateEnvironmentBlueprint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createEnvironmentBlueprintOperation()),
  );

/** Creates an Amazon DataZone environment profile. */
export const makeCreateEnvironmentProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createEnvironmentProfileOperation()),
  );

/** Creates a metadata form type. */
export const makeCreateFormType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createFormTypeOperation()),
  );

/** Creates an Amazon DataZone business glossary. */
export const makeCreateGlossary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createGlossaryOperation()),
  );

/** Creates a business glossary term. */
export const makeCreateGlossaryTerm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createGlossaryTermOperation()),
  );

/** Creates a group profile in Amazon DataZone. */
export const makeCreateGroupProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createGroupProfileOperation()),
  );

/** Publishes a listing (a record of an asset at a given time) or removes a listing from the catalog. */
export const makeCreateListingChangeSet = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createListingChangeSetOperation()),
  );

/** Creates a notebook in Amazon SageMaker Unified Studio. A notebook is a collaborative document within a project that contains code cells for interactive computing. */
export const makeCreateNotebook = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createNotebookOperation()),
  );

/** Creates an Amazon DataZone project. */
export const makeCreateProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createProjectOperation()),
  );

/** Creates a project membership in Amazon DataZone. Success means AWS accepted the request. */
export const makeCreateProjectMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createProjectMembershipOperation()),
  );

/** Creates a project profile. */
export const makeCreateProjectProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createProjectProfileOperation()),
  );

/** Creates a rule in Amazon DataZone. A rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards. */
export const makeCreateRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createRuleOperation()),
  );

/** Creates a subsscription grant in Amazon DataZone. */
export const makeCreateSubscriptionGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createSubscriptionGrantOperation()),
  );

/** Creates a subscription request in Amazon DataZone. */
export const makeCreateSubscriptionRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createSubscriptionRequestOperation()),
  );

/** Creates a subscription target in Amazon DataZone. */
export const makeCreateSubscriptionTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createSubscriptionTargetOperation()),
  );

/** Creates a user profile in Amazon DataZone. */
export const makeCreateUserProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(createUserProfileOperation()),
  );

/** Deletes an account pool. Success means AWS accepted the request. */
export const makeDeleteAccountPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteAccountPoolOperation()),
  );

/** Deletes an asset in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteAsset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteAssetOperation()),
  );

/** Deletes an asset filter. Success means AWS accepted the request. */
export const makeDeleteAssetFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteAssetFilterOperation()),
  );

/** Deletes an asset type in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteAssetType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteAssetTypeOperation()),
  );

/** Deletes and connection. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services. */
export const makeDeleteConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteConnectionOperation()),
  );

/** Deletes data export configuration for a domain. Success means AWS accepted the request. */
export const makeDeleteDataExportConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(
      deleteDataExportConfigurationOperation(),
    ),
  );

/** Deletes a data product in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteDataProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteDataProductOperation()),
  );

/** Deletes a data source in Amazon DataZone. */
export const makeDeleteDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteDataSourceOperation()),
  );

/** Deletes a user-created designation. Managed designations cannot be deleted. The call fails if the designation has deletionProtection enabled or if any project member still holds it. This operation is idempotent. Success means AWS accepted the request. */
export const makeDeleteDesignation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteDesignationOperation()),
  );

/** Deletes a Amazon DataZone domain. */
export const makeDeleteDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteDomainOperation()),
  );

/** Deletes a domain unit. Success means AWS accepted the request. */
export const makeDeleteDomainUnit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteDomainUnitOperation()),
  );

/** Deletes an environment in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteEnvironmentOperation()),
  );

/** Deletes an action for the environment, for example, deletes a console link for an analytics tool that is available in this environment. Success means AWS accepted the request. */
export const makeDeleteEnvironmentAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteEnvironmentActionOperation()),
  );

/** Deletes a blueprint in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteEnvironmentBlueprint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteEnvironmentBlueprintOperation()),
  );

/** Deletes the blueprint configuration in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteEnvironmentBlueprintConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(
      deleteEnvironmentBlueprintConfigurationOperation(),
    ),
  );

/** Deletes an environment profile in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteEnvironmentProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteEnvironmentProfileOperation()),
  );

/** Deletes and metadata form type in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteFormType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteFormTypeOperation()),
  );

/** Deletes a business glossary in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteGlossary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteGlossaryOperation()),
  );

/** Deletes a business glossary term in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteGlossaryTerm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteGlossaryTermOperation()),
  );

/** Deletes the specified lineage event. */
export const makeDeleteLineageEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteLineageEventOperation()),
  );

/** Deletes a listing (a record of an asset at a given time). Success means AWS accepted the request. */
export const makeDeleteListing = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteListingOperation()),
  );

/** Deletes a notebook in Amazon SageMaker Unified Studio. Success means AWS accepted the request. */
export const makeDeleteNotebook = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteNotebookOperation()),
  );

/** Deletes a project in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteProjectOperation()),
  );

/** Deletes project membership in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteProjectMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteProjectMembershipOperation()),
  );

/** Deletes a project profile. Success means AWS accepted the request. */
export const makeDeleteProjectProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteProjectProfileOperation()),
  );

/** Deletes a rule in Amazon DataZone. A rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards. Success means AWS accepted the request. */
export const makeDeleteRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteRuleOperation()),
  );

/** Deletes and subscription grant in Amazon DataZone. */
export const makeDeleteSubscriptionGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteSubscriptionGrantOperation()),
  );

/** Deletes a subscription request in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteSubscriptionRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteSubscriptionRequestOperation()),
  );

/** Deletes a subscription target in Amazon DataZone. Success means AWS accepted the request. */
export const makeDeleteSubscriptionTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteSubscriptionTargetOperation()),
  );

/** Deletes the specified time series form for the specified asset. Success means AWS accepted the request. */
export const makeDeleteTimeSeriesDataPoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(deleteTimeSeriesDataPointsOperation()),
  );

/** Disassociates the environment role in Amazon DataZone. Success means AWS accepted the request. */
export const makeDisassociateEnvironmentRole = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(disassociateEnvironmentRoleOperation()),
  );

/** Disassociates restricted terms from an asset. Success means AWS accepted the request. */
export const makeDisassociateGovernedTerms = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(disassociateGovernedTermsOperation()),
  );

/** Gets the details of the account pool. */
export const makeGetAccountPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getAccountPoolOperation()),
  );

/** Gets an Amazon DataZone asset. */
export const makeGetAsset = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getAssetOperation()),
  );

/** Gets an asset filter. */
export const makeGetAssetFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getAssetFilterOperation()),
  );

/** Gets an Amazon DataZone asset type. */
export const makeGetAssetType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getAssetTypeOperation()),
  );

/** Gets a connection. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services. */
export const makeGetConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getConnectionOperation()),
  );

/** Gets data export configuration details. */
export const makeGetDataExportConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getDataExportConfigurationOperation()),
  );

/** Gets the data product. */
export const makeGetDataProduct = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getDataProductOperation()),
  );

/** Gets an Amazon DataZone data source. */
export const makeGetDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getDataSourceOperation()),
  );

/** Gets an Amazon DataZone data source run. */
export const makeGetDataSourceRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getDataSourceRunOperation()),
  );

/** Gets the details of a designation, including its Cedar permit policy. Returns the full designation record for both system-managed and user-created designations. */
export const makeGetDesignation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getDesignationOperation()),
  );

/** Gets an Amazon DataZone domain. */
export const makeGetDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getDomainOperation()),
  );

/** Gets the details of the specified domain unit. */
export const makeGetDomainUnit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getDomainUnitOperation()),
  );

/** Gets an Amazon DataZone environment. */
export const makeGetEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getEnvironmentOperation()),
  );

/** Gets the specified environment action. */
export const makeGetEnvironmentAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getEnvironmentActionOperation()),
  );

/** Gets an Amazon DataZone blueprint. */
export const makeGetEnvironmentBlueprint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getEnvironmentBlueprintOperation()),
  );

/** Gets the blueprint configuration in Amazon DataZone. */
export const makeGetEnvironmentBlueprintConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(
      getEnvironmentBlueprintConfigurationOperation(),
    ),
  );

/** Gets the credentials of an environment in Amazon DataZone. */
export const makeGetEnvironmentCredentials = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getEnvironmentCredentialsOperation()),
  );

/** Gets an evinronment profile in Amazon DataZone. */
export const makeGetEnvironmentProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getEnvironmentProfileOperation()),
  );

/** Gets a metadata form type in Amazon DataZone. */
export const makeGetFormType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getFormTypeOperation()),
  );

/** Gets a business glossary in Amazon DataZone. */
export const makeGetGlossary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getGlossaryOperation()),
  );

/** Gets a business glossary term in Amazon DataZone. */
export const makeGetGlossaryTerm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getGlossaryTermOperation()),
  );

/** Gets a group profile in Amazon DataZone. */
export const makeGetGroupProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getGroupProfileOperation()),
  );

/** Gets the data portal URL for the specified Amazon DataZone domain. */
export const makeGetIamPortalLoginUrl = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getIamPortalLoginUrlOperation()),
  );

/** The details of the job run. */
export const makeGetJobRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getJobRunOperation()),
  );

/** Describes the lineage event. */
export const makeGetLineageEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getLineageEventOperation()),
  );

/** Gets the data lineage node. */
export const makeGetLineageNode = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getLineageNodeOperation()),
  );

/** Gets a listing (a record of an asset at a given time). If you specify a listing version, only details that are specific to that version are returned. */
export const makeGetListing = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getListingOperation()),
  );

/** Gets a metadata generation run in Amazon DataZone. */
export const makeGetMetadataGenerationRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getMetadataGenerationRunOperation()),
  );

/** Gets the details of a notebook in Amazon SageMaker Unified Studio. */
export const makeGetNotebook = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getNotebookOperation()),
  );

/** Gets the details of a notebook export in Amazon SageMaker Unified Studio. */
export const makeGetNotebookExport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getNotebookExportOperation()),
  );

/** Gets the details of a notebook run in Amazon SageMaker Unified Studio. */
export const makeGetNotebookRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getNotebookRunOperation()),
  );

/** Gets a project in Amazon DataZone. */
export const makeGetProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getProjectOperation()),
  );

/** The details of the project profile. */
export const makeGetProjectProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getProjectProfileOperation()),
  );

/** Gets the details of a rule in Amazon DataZone. A rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards. */
export const makeGetRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getRuleOperation()),
  );

/** Gets a subscription in Amazon DataZone. */
export const makeGetSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getSubscriptionOperation()),
  );

/** Gets the subscription grant in Amazon DataZone. */
export const makeGetSubscriptionGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getSubscriptionGrantOperation()),
  );

/** Gets the details of the specified subscription request. */
export const makeGetSubscriptionRequestDetails = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(
      getSubscriptionRequestDetailsOperation(),
    ),
  );

/** Gets the subscription target in Amazon DataZone. */
export const makeGetSubscriptionTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getSubscriptionTargetOperation()),
  );

/** Gets the existing data point for the asset. */
export const makeGetTimeSeriesDataPoint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getTimeSeriesDataPointOperation()),
  );

/** Gets a user profile in Amazon DataZone. */
export const makeGetUserProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(getUserProfileOperation()),
  );

/** Lists existing account pools. This call returns one page. Use listAccountPoolsPages to read subsequent pages. */
export const makeListAccountPools = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listAccountPoolsOperation()),
  );

/** Lists the accounts in the specified account pool. This call returns one page. Use listAccountsInAccountPoolPages to read subsequent pages. */
export const makeListAccountsInAccountPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listAccountsInAccountPoolOperation()),
  );

/** Lists asset filters. This call returns one page. Use listAssetFiltersPages to read subsequent pages. */
export const makeListAssetFilters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listAssetFiltersOperation()),
  );

/** Lists the revisions for the asset. This call returns one page. Use listAssetRevisionsPages to read subsequent pages. */
export const makeListAssetRevisions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listAssetRevisionsOperation()),
  );

/** Lists connections. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services. This call returns one page. Use listConnectionsPages to read subsequent pages. */
export const makeListConnections = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listConnectionsOperation()),
  );

/** Lists data product revisions. This call returns one page. Use listDataProductRevisionsPages to read subsequent pages. */
export const makeListDataProductRevisions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listDataProductRevisionsOperation()),
  );

/** Lists data source run activities. This call returns one page. Use listDataSourceRunActivitiesPages to read subsequent pages. */
export const makeListDataSourceRunActivities = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listDataSourceRunActivitiesOperation()),
  );

/** Lists data source runs in Amazon DataZone. This call returns one page. Use listDataSourceRunsPages to read subsequent pages. */
export const makeListDataSourceRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listDataSourceRunsOperation()),
  );

/** Lists data sources in Amazon DataZone. This call returns one page. Use listDataSourcesPages to read subsequent pages. */
export const makeListDataSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listDataSourcesOperation()),
  );

/** Lists the designations in a domain. The response returns system-managed designations first, followed by user-created designations in alphabetical order by name. Results are paginated. Use nextToken to retrieve additional pages of results. This call returns one page. Use listDesignationsPages to read subsequent pages. */
export const makeListDesignations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listDesignationsOperation()),
  );

/** Lists child domain units for the specified parent domain unit. This call returns one page. Use listDomainUnitsForParentPages to read subsequent pages. */
export const makeListDomainUnitsForParent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listDomainUnitsForParentOperation()),
  );

/** Lists Amazon DataZone domains. This call returns one page. Use listDomainsPages to read subsequent pages. */
export const makeListDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listDomainsOperation()),
  );

/** Lists the entity (domain units) owners. This call returns one page. Use listEntityOwnersPages to read subsequent pages. */
export const makeListEntityOwners = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listEntityOwnersOperation()),
  );

/** Lists existing environment actions. This call returns one page. Use listEnvironmentActionsPages to read subsequent pages. */
export const makeListEnvironmentActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listEnvironmentActionsOperation()),
  );

/** Lists blueprint configurations for a Amazon DataZone environment. This call returns one page. Use listEnvironmentBlueprintConfigurationsPages to read subsequent pages. */
export const makeListEnvironmentBlueprintConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(
      listEnvironmentBlueprintConfigurationsOperation(),
    ),
  );

/** Lists blueprints in an Amazon DataZone environment. This call returns one page. Use listEnvironmentBlueprintsPages to read subsequent pages. */
export const makeListEnvironmentBlueprints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listEnvironmentBlueprintsOperation()),
  );

/** Lists Amazon DataZone environment profiles. This call returns one page. Use listEnvironmentProfilesPages to read subsequent pages. */
export const makeListEnvironmentProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listEnvironmentProfilesOperation()),
  );

/** Lists Amazon DataZone environments. This call returns one page. Use listEnvironmentsPages to read subsequent pages. */
export const makeListEnvironments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listEnvironmentsOperation()),
  );

/** Lists job runs. This call returns one page. Use listJobRunsPages to read subsequent pages. */
export const makeListJobRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listJobRunsOperation()),
  );

/** Lists lineage events. This call returns one page. Use listLineageEventsPages to read subsequent pages. */
export const makeListLineageEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listLineageEventsOperation()),
  );

/** Lists the history of the specified data lineage node. This call returns one page. Use listLineageNodeHistoryPages to read subsequent pages. */
export const makeListLineageNodeHistory = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listLineageNodeHistoryOperation()),
  );

/** Lists all metadata generation runs. This call returns one page. Use listMetadataGenerationRunsPages to read subsequent pages. */
export const makeListMetadataGenerationRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listMetadataGenerationRunsOperation()),
  );

/** Lists notebook runs in Amazon SageMaker Unified Studio. This call returns one page. Use listNotebookRunsPages to read subsequent pages. */
export const makeListNotebookRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listNotebookRunsOperation()),
  );

/** Lists notebooks in Amazon SageMaker Unified Studio. This call returns one page. Use listNotebooksPages to read subsequent pages. */
export const makeListNotebooks = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listNotebooksOperation()),
  );

/** Lists all Amazon DataZone notifications. This call returns one page. Use listNotificationsPages to read subsequent pages. */
export const makeListNotifications = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listNotificationsOperation()),
  );

/** Lists policy grants. This call returns one page. Use listPolicyGrantsPages to read subsequent pages. */
export const makeListPolicyGrants = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listPolicyGrantsOperation()),
  );

/** Lists all members of the specified project. This call returns one page. Use listProjectMembershipsPages to read subsequent pages. */
export const makeListProjectMemberships = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listProjectMembershipsOperation()),
  );

/** Lists project profiles. This call returns one page. Use listProjectProfilesPages to read subsequent pages. */
export const makeListProjectProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listProjectProfilesOperation()),
  );

/** Lists Amazon DataZone projects. This call returns one page. Use listProjectsPages to read subsequent pages. */
export const makeListProjects = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listProjectsOperation()),
  );

/** Lists existing rules. In Amazon DataZone, a rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards. This call returns one page. Use listRulesPages to read subsequent pages. */
export const makeListRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listRulesOperation()),
  );

/** Lists subscription grants. This call returns one page. Use listSubscriptionGrantsPages to read subsequent pages. */
export const makeListSubscriptionGrants = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listSubscriptionGrantsOperation()),
  );

/** Lists Amazon DataZone subscription requests. This call returns one page. Use listSubscriptionRequestsPages to read subsequent pages. */
export const makeListSubscriptionRequests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listSubscriptionRequestsOperation()),
  );

/** Lists subscription targets in Amazon DataZone. This call returns one page. Use listSubscriptionTargetsPages to read subsequent pages. */
export const makeListSubscriptionTargets = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listSubscriptionTargetsOperation()),
  );

/** Lists subscriptions in Amazon DataZone. This call returns one page. Use listSubscriptionsPages to read subsequent pages. */
export const makeListSubscriptions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listSubscriptionsOperation()),
  );

/** Lists tags for the specified resource in Amazon DataZone. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listTagsForResourceOperation()),
  );

/** Lists time series data points. This call returns one page. Use listTimeSeriesDataPointsPages to read subsequent pages. */
export const makeListTimeSeriesDataPoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(listTimeSeriesDataPointsOperation()),
  );

/** Posts a data lineage event. */
export const makePostLineageEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(postLineageEventOperation()),
  );

/** Posts time series data points to Amazon DataZone for the specified asset. */
export const makePostTimeSeriesDataPoints = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(postTimeSeriesDataPointsOperation()),
  );

/** Creates data export configuration details. Success means AWS accepted the request. */
export const makePutDataExportConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(putDataExportConfigurationOperation()),
  );

/** Writes the configuration for the specified environment blueprint in Amazon DataZone. */
export const makePutEnvironmentBlueprintConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(
      putEnvironmentBlueprintConfigurationOperation(),
    ),
  );

/** Queries entities in the graph store. This call returns one page. Use queryGraphPages to read subsequent pages. */
export const makeQueryGraph = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(queryGraphOperation()),
  );

/** Rejects automatically generated business-friendly metadata for your Amazon DataZone assets. */
export const makeRejectPredictions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(rejectPredictionsOperation()),
  );

/** Rejects the specified subscription request. */
export const makeRejectSubscriptionRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(rejectSubscriptionRequestOperation()),
  );

/** Removes an owner from an entity. Success means AWS accepted the request. */
export const makeRemoveEntityOwner = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(removeEntityOwnerOperation()),
  );

/** Removes a policy grant. Success means AWS accepted the request. */
export const makeRemovePolicyGrant = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(removePolicyGrantOperation()),
  );

/** Revokes a specified subscription in Amazon DataZone. */
export const makeRevokeSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(revokeSubscriptionOperation()),
  );

/** Searches for assets in Amazon DataZone. This call returns one page. Use searchPages to read subsequent pages. */
export const makeSearch = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(searchOperation()),
  );

/** Searches group profiles in Amazon DataZone. This call returns one page. Use searchGroupProfilesPages to read subsequent pages. */
export const makeSearchGroupProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(searchGroupProfilesOperation()),
  );

/** Searches listings in Amazon DataZone. This call returns one page. Use searchListingsPages to read subsequent pages. */
export const makeSearchListings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(searchListingsOperation()),
  );

/** Searches for types in Amazon DataZone. This call returns one page. Use searchTypesPages to read subsequent pages. */
export const makeSearchTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(searchTypesOperation()),
  );

/** Searches user profiles in Amazon DataZone. This call returns one page. Use searchUserProfilesPages to read subsequent pages. */
export const makeSearchUserProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(searchUserProfilesOperation()),
  );

/** Start the run of the specified data source in Amazon DataZone. */
export const makeStartDataSourceRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(startDataSourceRunOperation()),
  );

/** Starts the metadata generation run. */
export const makeStartMetadataGenerationRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(startMetadataGenerationRunOperation()),
  );

/** Starts a notebook export in Amazon SageMaker Unified Studio. This operation exports a notebook to a specified file format and stores the output in Amazon Simple Storage Service. */
export const makeStartNotebookExport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(startNotebookExportOperation()),
  );

/** Starts a notebook import in Amazon SageMaker Unified Studio. This operation imports a notebook from an Amazon Simple Storage Service location into a project. */
export const makeStartNotebookImport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(startNotebookImportOperation()),
  );

/** Starts a notebook run in Amazon SageMaker Unified Studio. A notebook run represents the execution of an Amazon SageMaker notebook within a project. You can configure compute, network, timeout, and environment settings for the run. */
export const makeStartNotebookRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(startNotebookRunOperation()),
  );

/** Starts a notebook sync in Amazon SageMaker Unified Studio. This operation syncs a notebook from a Git repository into a project. */
export const makeStartNotebookSync = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(startNotebookSyncOperation()),
  );

/** Stops a running notebook run in Amazon SageMaker Unified Studio. */
export const makeStopNotebookRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(stopNotebookRunOperation()),
  );

/** Tags a resource in Amazon DataZone. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(tagResourceOperation()),
  );

/** Untags a resource in Amazon DataZone. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(untagResourceOperation()),
  );

/** Updates the account pool. */
export const makeUpdateAccountPool = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateAccountPoolOperation()),
  );

/** Updates an asset filter. */
export const makeUpdateAssetFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateAssetFilterOperation()),
  );

/** Transfers the ownership of an asset to another project in the same Amazon DataZone domain. The transfer changes the asset's owning project and moves its published listing, subscriptions, and subscription grants to the target project. */
export const makeUpdateAssetOwner = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateAssetOwnerOperation()),
  );

/** Updates a connection. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services. */
export const makeUpdateConnection = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateConnectionOperation()),
  );

/** Updates the specified data source in Amazon DataZone. */
export const makeUpdateDataSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateDataSourceOperation()),
  );

/** Updates an existing user-created designation. Managed designations cannot be modified. Omit a field to leave its current value unchanged. */
export const makeUpdateDesignation = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateDesignationOperation()),
  );

/** Updates a Amazon DataZone domain. */
export const makeUpdateDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateDomainOperation()),
  );

/** Updates the domain unit. */
export const makeUpdateDomainUnit = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateDomainUnitOperation()),
  );

/** Updates the specified environment in Amazon DataZone. */
export const makeUpdateEnvironment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateEnvironmentOperation()),
  );

/** Updates an environment action. */
export const makeUpdateEnvironmentAction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateEnvironmentActionOperation()),
  );

/** Updates an environment blueprint in Amazon DataZone. */
export const makeUpdateEnvironmentBlueprint = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateEnvironmentBlueprintOperation()),
  );

/** Updates the specified environment profile in Amazon DataZone. */
export const makeUpdateEnvironmentProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateEnvironmentProfileOperation()),
  );

/** Updates the business glossary in Amazon DataZone. */
export const makeUpdateGlossary = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateGlossaryOperation()),
  );

/** Updates a business glossary term in Amazon DataZone. */
export const makeUpdateGlossaryTerm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateGlossaryTermOperation()),
  );

/** Updates the specified group profile in Amazon DataZone. */
export const makeUpdateGroupProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateGroupProfileOperation()),
  );

/** Updates a notebook in Amazon SageMaker Unified Studio. */
export const makeUpdateNotebook = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateNotebookOperation()),
  );

/** Updates the specified project in Amazon DataZone. */
export const makeUpdateProject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateProjectOperation()),
  );

/** Updates a project profile. */
export const makeUpdateProjectProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateProjectProfileOperation()),
  );

/** Updates the owner of the root domain unit. Success means AWS accepted the request. */
export const makeUpdateRootDomainUnitOwner = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateRootDomainUnitOwnerOperation()),
  );

/** Updates a rule. In Amazon DataZone, a rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards. */
export const makeUpdateRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateRuleOperation()),
  );

/** Updates the status of the specified subscription grant status in Amazon DataZone. */
export const makeUpdateSubscriptionGrantStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(
      updateSubscriptionGrantStatusOperation(),
    ),
  );

/** Updates a specified subscription request in Amazon DataZone. */
export const makeUpdateSubscriptionRequest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateSubscriptionRequestOperation()),
  );

/** Updates the specified subscription target in Amazon DataZone. */
export const makeUpdateSubscriptionTarget = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateSubscriptionTargetOperation()),
  );

/** Updates the specified user profile in Amazon DataZone. */
export const makeUpdateUserProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(dataZoneService)(updateUserProfileOperation()),
  );

/** The makeDataZoneClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDataZoneClient = /* @__PURE__ */ map(AwsClient, (aws) => {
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
  const listProjectProfilesOperationDefinition = listProjectProfilesOperation();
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
  const searchGroupProfilesOperationDefinition = searchGroupProfilesOperation();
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
    /** Creates a new user-defined designation with a Cedar permit policy. The designation defines a named role that can be assigned to project members through CreateProjectMembership or granted through AddPolicyGrant. */
    createDesignation: bindOperation(createDesignationOperation()),
    /** Creates an Amazon DataZone domain. */
    createDomain: bindOperation(createDomainOperation()),
    /** Creates a domain unit in Amazon DataZone. */
    createDomainUnit: bindOperation(createDomainUnitOperation()),
    /** Create an Amazon DataZone environment. */
    createEnvironment: bindOperation(createEnvironmentOperation()),
    /** Creates an action for the environment, for example, creates a console link for an analytics tool that is available in this environment. */
    createEnvironmentAction: bindOperation(createEnvironmentActionOperation()),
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
    createProjectMembership: bindOperation(createProjectMembershipOperation()),
    /** Creates a project profile. */
    createProjectProfile: bindOperation(createProjectProfileOperation()),
    /** Creates a rule in Amazon DataZone. A rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards. */
    createRule: bindOperation(createRuleOperation()),
    /** Creates a subsscription grant in Amazon DataZone. */
    createSubscriptionGrant: bindOperation(createSubscriptionGrantOperation()),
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
    /** Deletes a user-created designation. Managed designations cannot be deleted. The call fails if the designation has deletionProtection enabled or if any project member still holds it. This operation is idempotent. Success means AWS accepted the request. */
    deleteDesignation: bindOperation(deleteDesignationOperation()),
    /** Deletes a Amazon DataZone domain. */
    deleteDomain: bindOperation(deleteDomainOperation()),
    /** Deletes a domain unit. Success means AWS accepted the request. */
    deleteDomainUnit: bindOperation(deleteDomainUnitOperation()),
    /** Deletes an environment in Amazon DataZone. Success means AWS accepted the request. */
    deleteEnvironment: bindOperation(deleteEnvironmentOperation()),
    /** Deletes an action for the environment, for example, deletes a console link for an analytics tool that is available in this environment. Success means AWS accepted the request. */
    deleteEnvironmentAction: bindOperation(deleteEnvironmentActionOperation()),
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
    deleteProjectMembership: bindOperation(deleteProjectMembershipOperation()),
    /** Deletes a project profile. Success means AWS accepted the request. */
    deleteProjectProfile: bindOperation(deleteProjectProfileOperation()),
    /** Deletes a rule in Amazon DataZone. A rule is a formal agreement that enforces specific requirements across user workflows (e.g., publishing assets to the catalog, requesting subscriptions, creating projects) within the Amazon DataZone data portal. These rules help maintain consistency, ensure compliance, and uphold governance standards in data management processes. For instance, a metadata enforcement rule can specify the required information for creating a subscription request or publishing a data asset to the catalog, ensuring alignment with organizational standards. Success means AWS accepted the request. */
    deleteRule: bindOperation(deleteRuleOperation()),
    /** Deletes and subscription grant in Amazon DataZone. */
    deleteSubscriptionGrant: bindOperation(deleteSubscriptionGrantOperation()),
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
    /** Gets the details of a designation, including its Cedar permit policy. Returns the full designation record for both system-managed and user-created designations. */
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
    getEnvironmentBlueprint: bindOperation(getEnvironmentBlueprintOperation()),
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
    /** Lists the designations in a domain. The response returns system-managed designations first, followed by user-created designations in alphabetical order by name. Results are paginated. Use nextToken to retrieve additional pages of results. This call returns one page. Use listDesignationsPages to read subsequent pages. */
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
    listProjectProfiles: bindOperation(listProjectProfilesOperationDefinition),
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
    searchGroupProfiles: bindOperation(searchGroupProfilesOperationDefinition),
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
    /** Transfers the ownership of an asset to another project in the same Amazon DataZone domain. The transfer changes the asset's owning project and moves its published listing, subscriptions, and subscription grants to the target project. */
    updateAssetOwner: bindOperation(updateAssetOwnerOperation()),
    /** Updates a connection. In Amazon DataZone, a connection enables you to connect your resources (domains, projects, and environments) to external resources and services. */
    updateConnection: bindOperation(updateConnectionOperation()),
    /** Updates the specified data source in Amazon DataZone. */
    updateDataSource: bindOperation(updateDataSourceOperation()),
    /** Updates an existing user-created designation. Managed designations cannot be modified. Omit a field to leave its current value unchanged. */
    updateDesignation: bindOperation(updateDesignationOperation()),
    /** Updates a Amazon DataZone domain. */
    updateDomain: bindOperation(updateDomainOperation()),
    /** Updates the domain unit. */
    updateDomainUnit: bindOperation(updateDomainUnitOperation()),
    /** Updates the specified environment in Amazon DataZone. */
    updateEnvironment: bindOperation(updateEnvironmentOperation()),
    /** Updates an environment action. */
    updateEnvironmentAction: bindOperation(updateEnvironmentActionOperation()),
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
    searchListingsPages: bindOperationPages(searchListingsOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchTypesPages: bindOperationPages(searchTypesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    searchUserProfilesPages: bindOperationPages(
      searchUserProfilesOperationDefinition,
    ),
  };
});
