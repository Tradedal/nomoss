import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { encodeKeys as FxSchema_encodeKeys } from "effect/Schema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AddProfileKeyRequest as Schemas_AddProfileKeyRequest,
  AddProfileKeyResponseContent as Schemas_AddProfileKeyResponseContent,
  AssociateStreamForSegmentsRequest as Schemas_AssociateStreamForSegmentsRequest,
  BadRequestException as Schemas_BadRequestException,
  BatchGetCalculatedAttributeForProfileRequest as Schemas_BatchGetCalculatedAttributeForProfileRequest,
  BatchGetCalculatedAttributeForProfileResponseContent as Schemas_BatchGetCalculatedAttributeForProfileResponseContent,
  BatchGetProfileRequest as Schemas_BatchGetProfileRequest,
  BatchGetProfileResponseContent as Schemas_BatchGetProfileResponseContent,
  BatchPutProfileObjectRequest as Schemas_BatchPutProfileObjectRequest,
  BatchPutProfileObjectResponseContent as Schemas_BatchPutProfileObjectResponseContent,
  CreateCalculatedAttributeDefinitionRequest as Schemas_CreateCalculatedAttributeDefinitionRequest,
  CreateCalculatedAttributeDefinitionResponseContent as Schemas_CreateCalculatedAttributeDefinitionResponseContent,
  CreateDomainLayoutRequest as Schemas_CreateDomainLayoutRequest,
  CreateDomainLayoutResponseContent as Schemas_CreateDomainLayoutResponseContent,
  CreateDomainRequest as Schemas_CreateDomainRequest,
  CreateDomainResponseContent as Schemas_CreateDomainResponseContent,
  CreateEventStreamRequest as Schemas_CreateEventStreamRequest,
  CreateEventStreamResponseContent as Schemas_CreateEventStreamResponseContent,
  CreateEventTriggerRequest as Schemas_CreateEventTriggerRequest,
  CreateEventTriggerResponseContent as Schemas_CreateEventTriggerResponseContent,
  CreateIntegrationWorkflowRequest as Schemas_CreateIntegrationWorkflowRequest,
  CreateIntegrationWorkflowResponseContent as Schemas_CreateIntegrationWorkflowResponseContent,
  CreateProfileRequest as Schemas_CreateProfileRequest,
  CreateProfileResponseContent as Schemas_CreateProfileResponseContent,
  CreateRecommenderFilterRequest as Schemas_CreateRecommenderFilterRequest,
  CreateRecommenderFilterResponseContent as Schemas_CreateRecommenderFilterResponseContent,
  CreateRecommenderRequest as Schemas_CreateRecommenderRequest,
  CreateRecommenderResponseContent as Schemas_CreateRecommenderResponseContent,
  CreateRecommenderSchemaRequest as Schemas_CreateRecommenderSchemaRequest,
  CreateRecommenderSchemaResponseContent as Schemas_CreateRecommenderSchemaResponseContent,
  CreateSegmentDefinitionRequest as Schemas_CreateSegmentDefinitionRequest,
  CreateSegmentDefinitionResponseContent as Schemas_CreateSegmentDefinitionResponseContent,
  CreateSegmentEstimateRequest as Schemas_CreateSegmentEstimateRequest,
  CreateSegmentEstimateResponse as Schemas_CreateSegmentEstimateResponse,
  CreateSegmentSnapshotRequest as Schemas_CreateSegmentSnapshotRequest,
  CreateSegmentSnapshotResponseContent as Schemas_CreateSegmentSnapshotResponseContent,
  CreateUploadJobRequest as Schemas_CreateUploadJobRequest,
  CreateUploadJobResponseContent as Schemas_CreateUploadJobResponseContent,
  DeleteCalculatedAttributeDefinitionRequest as Schemas_DeleteCalculatedAttributeDefinitionRequest,
  DeleteDomainLayoutRequest as Schemas_DeleteDomainLayoutRequest,
  DeleteDomainLayoutResponseContent as Schemas_DeleteDomainLayoutResponseContent,
  DeleteDomainObjectTypeRequest as Schemas_DeleteDomainObjectTypeRequest,
  DeleteDomainRequest as Schemas_DeleteDomainRequest,
  DeleteDomainResponseContent as Schemas_DeleteDomainResponseContent,
  DeleteEventStreamRequest as Schemas_DeleteEventStreamRequest,
  DeleteEventTriggerRequest as Schemas_DeleteEventTriggerRequest,
  DeleteEventTriggerResponseContent as Schemas_DeleteEventTriggerResponseContent,
  DeleteIntegrationRequest as Schemas_DeleteIntegrationRequest,
  DeleteIntegrationResponseContent as Schemas_DeleteIntegrationResponseContent,
  DeleteProfileKeyRequest as Schemas_DeleteProfileKeyRequest,
  DeleteProfileKeyResponseContent as Schemas_DeleteProfileKeyResponseContent,
  DeleteProfileObjectRequest as Schemas_DeleteProfileObjectRequest,
  DeleteProfileObjectResponseContent as Schemas_DeleteProfileObjectResponseContent,
  DeleteProfileObjectTypeRequest as Schemas_DeleteProfileObjectTypeRequest,
  DeleteProfileObjectTypeResponseContent as Schemas_DeleteProfileObjectTypeResponseContent,
  DeleteProfileRequest as Schemas_DeleteProfileRequest,
  DeleteProfileResponseContent as Schemas_DeleteProfileResponseContent,
  DeleteRecommenderFilterRequest as Schemas_DeleteRecommenderFilterRequest,
  DeleteRecommenderFilterResponseContent as Schemas_DeleteRecommenderFilterResponseContent,
  DeleteRecommenderRequest as Schemas_DeleteRecommenderRequest,
  DeleteRecommenderSchemaRequest as Schemas_DeleteRecommenderSchemaRequest,
  DeleteSegmentDefinitionRequest as Schemas_DeleteSegmentDefinitionRequest,
  DeleteSegmentDefinitionResponseContent as Schemas_DeleteSegmentDefinitionResponseContent,
  DeleteSegmentSubscriptionRequest as Schemas_DeleteSegmentSubscriptionRequest,
  DeleteSegmentSubscriptionResponseContent as Schemas_DeleteSegmentSubscriptionResponseContent,
  DeleteWorkflowRequest as Schemas_DeleteWorkflowRequest,
  DetectProfileObjectTypeRequest as Schemas_DetectProfileObjectTypeRequest,
  DetectProfileObjectTypeResponseContent as Schemas_DetectProfileObjectTypeResponseContent,
  DisassociateStreamForSegmentsRequest as Schemas_DisassociateStreamForSegmentsRequest,
  DisassociateStreamForSegmentsResponseContent as Schemas_DisassociateStreamForSegmentsResponseContent,
  GetAutoMergingPreviewRequest as Schemas_GetAutoMergingPreviewRequest,
  GetAutoMergingPreviewResponseContent as Schemas_GetAutoMergingPreviewResponseContent,
  GetCalculatedAttributeDefinitionRequest as Schemas_GetCalculatedAttributeDefinitionRequest,
  GetCalculatedAttributeDefinitionResponseContent as Schemas_GetCalculatedAttributeDefinitionResponseContent,
  GetCalculatedAttributeForProfileRequest as Schemas_GetCalculatedAttributeForProfileRequest,
  GetCalculatedAttributeForProfileResponseContent as Schemas_GetCalculatedAttributeForProfileResponseContent,
  GetDomainLayoutRequest as Schemas_GetDomainLayoutRequest,
  GetDomainLayoutResponseContent as Schemas_GetDomainLayoutResponseContent,
  GetDomainObjectTypeRequest as Schemas_GetDomainObjectTypeRequest,
  GetDomainObjectTypeResponseContent as Schemas_GetDomainObjectTypeResponseContent,
  GetDomainRequest as Schemas_GetDomainRequest,
  GetDomainResponseContent as Schemas_GetDomainResponseContent,
  GetEventStreamRequest as Schemas_GetEventStreamRequest,
  GetEventStreamResponseContent as Schemas_GetEventStreamResponseContent,
  GetEventTriggerRequest as Schemas_GetEventTriggerRequest,
  GetEventTriggerResponseContent as Schemas_GetEventTriggerResponseContent,
  GetIdentityResolutionJobRequest as Schemas_GetIdentityResolutionJobRequest,
  GetIdentityResolutionJobResponseContent as Schemas_GetIdentityResolutionJobResponseContent,
  GetIntegrationRequest as Schemas_GetIntegrationRequest,
  GetIntegrationResponseContent as Schemas_GetIntegrationResponseContent,
  GetMatchesRequest as Schemas_GetMatchesRequest,
  GetMatchesResponseContent as Schemas_GetMatchesResponseContent,
  GetObjectTypeAttributeStatisticsRequest as Schemas_GetObjectTypeAttributeStatisticsRequest,
  GetObjectTypeAttributeStatisticsResponseContent as Schemas_GetObjectTypeAttributeStatisticsResponseContent,
  GetProfileHistoryRecordRequest as Schemas_GetProfileHistoryRecordRequest,
  GetProfileHistoryRecordResponseContent as Schemas_GetProfileHistoryRecordResponseContent,
  GetProfileObjectTypeRequest as Schemas_GetProfileObjectTypeRequest,
  GetProfileObjectTypeResponseContent as Schemas_GetProfileObjectTypeResponseContent,
  GetProfileObjectTypeTemplateRequest as Schemas_GetProfileObjectTypeTemplateRequest,
  GetProfileObjectTypeTemplateResponseContent as Schemas_GetProfileObjectTypeTemplateResponseContent,
  GetProfileRecommendationsRequest as Schemas_GetProfileRecommendationsRequest,
  GetProfileRecommendationsResponseContent as Schemas_GetProfileRecommendationsResponseContent,
  GetRecommenderFilterRequest as Schemas_GetRecommenderFilterRequest,
  GetRecommenderFilterResponseContent as Schemas_GetRecommenderFilterResponseContent,
  GetRecommenderRequest as Schemas_GetRecommenderRequest,
  GetRecommenderResponseContent as Schemas_GetRecommenderResponseContent,
  GetRecommenderSchemaRequest as Schemas_GetRecommenderSchemaRequest,
  GetRecommenderSchemaResponseContent as Schemas_GetRecommenderSchemaResponseContent,
  GetSegmentDefinitionRequest as Schemas_GetSegmentDefinitionRequest,
  GetSegmentDefinitionResponseContent as Schemas_GetSegmentDefinitionResponseContent,
  GetSegmentEstimateRequest as Schemas_GetSegmentEstimateRequest,
  GetSegmentEstimateResponse as Schemas_GetSegmentEstimateResponse,
  GetSegmentMembershipRequest as Schemas_GetSegmentMembershipRequest,
  GetSegmentMembershipResponseContent as Schemas_GetSegmentMembershipResponseContent,
  GetSegmentSnapshotRequest as Schemas_GetSegmentSnapshotRequest,
  GetSegmentSnapshotResponseContent as Schemas_GetSegmentSnapshotResponseContent,
  GetSegmentSubscriptionRequest as Schemas_GetSegmentSubscriptionRequest,
  GetSegmentSubscriptionResponseContent as Schemas_GetSegmentSubscriptionResponseContent,
  GetSimilarProfilesRequest as Schemas_GetSimilarProfilesRequest,
  GetSimilarProfilesResponseContent as Schemas_GetSimilarProfilesResponseContent,
  GetStreamForSegmentsRequest as Schemas_GetStreamForSegmentsRequest,
  GetStreamForSegmentsResponseContent as Schemas_GetStreamForSegmentsResponseContent,
  GetUploadJobPathRequest as Schemas_GetUploadJobPathRequest,
  GetUploadJobPathResponseContent as Schemas_GetUploadJobPathResponseContent,
  GetUploadJobRequest as Schemas_GetUploadJobRequest,
  GetUploadJobResponseContent as Schemas_GetUploadJobResponseContent,
  GetWorkflowRequest as Schemas_GetWorkflowRequest,
  GetWorkflowResponseContent as Schemas_GetWorkflowResponseContent,
  GetWorkflowStepsRequest as Schemas_GetWorkflowStepsRequest,
  GetWorkflowStepsResponseContent as Schemas_GetWorkflowStepsResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAccountIntegrationsRequest as Schemas_ListAccountIntegrationsRequest,
  ListAccountIntegrationsResponseContent as Schemas_ListAccountIntegrationsResponseContent,
  ListCalculatedAttributeDefinitionsRequest as Schemas_ListCalculatedAttributeDefinitionsRequest,
  ListCalculatedAttributeDefinitionsResponseContent as Schemas_ListCalculatedAttributeDefinitionsResponseContent,
  ListCalculatedAttributesForProfileRequest as Schemas_ListCalculatedAttributesForProfileRequest,
  ListCalculatedAttributesForProfileResponseContent as Schemas_ListCalculatedAttributesForProfileResponseContent,
  ListDomainLayoutsRequest as Schemas_ListDomainLayoutsRequest,
  ListDomainLayoutsResponseContent as Schemas_ListDomainLayoutsResponseContent,
  ListDomainObjectTypesRequest as Schemas_ListDomainObjectTypesRequest,
  ListDomainObjectTypesResponseContent as Schemas_ListDomainObjectTypesResponseContent,
  ListDomainsRequest as Schemas_ListDomainsRequest,
  ListDomainsResponseContent as Schemas_ListDomainsResponseContent,
  ListEventStreamsRequest as Schemas_ListEventStreamsRequest,
  ListEventStreamsResponseContent as Schemas_ListEventStreamsResponseContent,
  ListEventTriggersRequest as Schemas_ListEventTriggersRequest,
  ListEventTriggersResponseContent as Schemas_ListEventTriggersResponseContent,
  ListIdentityResolutionJobsRequest as Schemas_ListIdentityResolutionJobsRequest,
  ListIdentityResolutionJobsResponseContent as Schemas_ListIdentityResolutionJobsResponseContent,
  ListIntegrationsRequest as Schemas_ListIntegrationsRequest,
  ListIntegrationsResponseContent as Schemas_ListIntegrationsResponseContent,
  ListObjectTypeAttributesRequest as Schemas_ListObjectTypeAttributesRequest,
  ListObjectTypeAttributesResponseContent as Schemas_ListObjectTypeAttributesResponseContent,
  ListObjectTypeAttributeValuesRequest as Schemas_ListObjectTypeAttributeValuesRequest,
  ListObjectTypeAttributeValuesResponseContent as Schemas_ListObjectTypeAttributeValuesResponseContent,
  ListProfileHistoryRecordsRequest as Schemas_ListProfileHistoryRecordsRequest,
  ListProfileHistoryRecordsResponseContent as Schemas_ListProfileHistoryRecordsResponseContent,
  ListProfileObjectsRequest as Schemas_ListProfileObjectsRequest,
  ListProfileObjectsResponseContent as Schemas_ListProfileObjectsResponseContent,
  ListProfileObjectTypesRequest as Schemas_ListProfileObjectTypesRequest,
  ListProfileObjectTypesResponseContent as Schemas_ListProfileObjectTypesResponseContent,
  ListProfileObjectTypeTemplatesRequest as Schemas_ListProfileObjectTypeTemplatesRequest,
  ListProfileObjectTypeTemplatesResponseContent as Schemas_ListProfileObjectTypeTemplatesResponseContent,
  ListRecommenderFiltersRequest as Schemas_ListRecommenderFiltersRequest,
  ListRecommenderFiltersResponseContent as Schemas_ListRecommenderFiltersResponseContent,
  ListRecommenderRecipesRequest as Schemas_ListRecommenderRecipesRequest,
  ListRecommenderRecipesResponseContent as Schemas_ListRecommenderRecipesResponseContent,
  ListRecommenderSchemasRequest as Schemas_ListRecommenderSchemasRequest,
  ListRecommenderSchemasResponseContent as Schemas_ListRecommenderSchemasResponseContent,
  ListRecommendersRequest as Schemas_ListRecommendersRequest,
  ListRecommendersResponseContent as Schemas_ListRecommendersResponseContent,
  ListRuleBasedMatchesRequest as Schemas_ListRuleBasedMatchesRequest,
  ListRuleBasedMatchesResponseContent as Schemas_ListRuleBasedMatchesResponseContent,
  ListSegmentDefinitionsRequest as Schemas_ListSegmentDefinitionsRequest,
  ListSegmentDefinitionsResponseContent as Schemas_ListSegmentDefinitionsResponseContent,
  ListSegmentSubscriptionEventsRequest as Schemas_ListSegmentSubscriptionEventsRequest,
  ListSegmentSubscriptionEventsResponseContent as Schemas_ListSegmentSubscriptionEventsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListUploadJobsRequest as Schemas_ListUploadJobsRequest,
  ListUploadJobsResponseContent as Schemas_ListUploadJobsResponseContent,
  ListWorkflowsRequest as Schemas_ListWorkflowsRequest,
  ListWorkflowsResponseContent as Schemas_ListWorkflowsResponseContent,
  MergeProfilesRequest as Schemas_MergeProfilesRequest,
  MergeProfilesResponseContent as Schemas_MergeProfilesResponseContent,
  ProfileAttributeValuesRequest as Schemas_ProfileAttributeValuesRequest,
  ProfileAttributeValuesResponse as Schemas_ProfileAttributeValuesResponse,
  PutDomainObjectTypeRequest as Schemas_PutDomainObjectTypeRequest,
  PutDomainObjectTypeResponseContent as Schemas_PutDomainObjectTypeResponseContent,
  PutIntegrationRequest as Schemas_PutIntegrationRequest,
  PutIntegrationResponseContent as Schemas_PutIntegrationResponseContent,
  PutProfileObjectRequest as Schemas_PutProfileObjectRequest,
  PutProfileObjectResponseContent as Schemas_PutProfileObjectResponseContent,
  PutProfileObjectTypeRequest as Schemas_PutProfileObjectTypeRequest,
  PutProfileObjectTypeResponseContent as Schemas_PutProfileObjectTypeResponseContent,
  PutSegmentSubscriptionRequest as Schemas_PutSegmentSubscriptionRequest,
  PutSegmentSubscriptionResponseContent as Schemas_PutSegmentSubscriptionResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  SearchProfilesRequest as Schemas_SearchProfilesRequest,
  SearchProfilesResponseContent as Schemas_SearchProfilesResponseContent,
  SearchRecommendationsRequest as Schemas_SearchRecommendationsRequest,
  SearchRecommendationsResponseContent as Schemas_SearchRecommendationsResponseContent,
  StartRecommenderRequest as Schemas_StartRecommenderRequest,
  StartUploadJobRequest as Schemas_StartUploadJobRequest,
  StopRecommenderRequest as Schemas_StopRecommenderRequest,
  StopUploadJobRequest as Schemas_StopUploadJobRequest,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateCalculatedAttributeDefinitionRequest as Schemas_UpdateCalculatedAttributeDefinitionRequest,
  UpdateCalculatedAttributeDefinitionResponseContent as Schemas_UpdateCalculatedAttributeDefinitionResponseContent,
  UpdateDomainLayoutRequest as Schemas_UpdateDomainLayoutRequest,
  UpdateDomainLayoutResponseContent as Schemas_UpdateDomainLayoutResponseContent,
  UpdateDomainRequest as Schemas_UpdateDomainRequest,
  UpdateDomainResponseContent as Schemas_UpdateDomainResponseContent,
  UpdateEventTriggerRequest as Schemas_UpdateEventTriggerRequest,
  UpdateEventTriggerResponseContent as Schemas_UpdateEventTriggerResponseContent,
  UpdateProfileRequest as Schemas_UpdateProfileRequest,
  UpdateProfileResponseContent as Schemas_UpdateProfileResponseContent,
  UpdateRecommenderRequest as Schemas_UpdateRecommenderRequest,
  UpdateRecommenderResponseContent as Schemas_UpdateRecommenderResponseContent,
} from "./schemas.js";

export const customerProfilesService: AwsServiceDefinition = {
  service: "com.amazonaws.customerprofiles#CustomerProfiles_20200815",
  version: "2020-08-15",
  protocol: "restJson1",
  signingName: "profile",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://profile.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://profile.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://profile.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://profile.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://profile.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://profile.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://profile-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://profile-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://profile-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://profile-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://profile-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://profile-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://profile.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://profile.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://profile.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://profile.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://profile.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://profile.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://profile-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://profile-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://profile-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://profile-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://profile-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://profile-fips.{region}.api.amazonwebservices.eu",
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

const customerProfilesErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const customerProfilesErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: Schemas_BadRequestException,
};

const customerProfilesErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const customerProfilesErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const customerProfilesErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const addProfileKeyOperation = () =>
  ({
    name: "AddProfileKey",
    method: "POST",
    path: "/domains/:DomainName/profiles/keys",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AddProfileKeyRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_AddProfileKeyRequest.mapFields(
        FxStruct_pick(["ProfileId", "KeyName", "Values"]),
      ),
    },
    input: Schemas_AddProfileKeyRequest,
    output: Schemas_AddProfileKeyResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const associateStreamForSegmentsOperation = () =>
  ({
    name: "AssociateStreamForSegments",
    method: "POST",
    path: "/domains/:DomainName/segment-streams",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AssociateStreamForSegmentsRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_AssociateStreamForSegmentsRequest.mapFields(
        FxStruct_pick(["DestinationRoleArn", "DestinationArn"]),
      ),
    },
    input: Schemas_AssociateStreamForSegmentsRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const batchGetCalculatedAttributeForProfileOperation = () =>
  ({
    name: "BatchGetCalculatedAttributeForProfile",
    method: "POST",
    path: "/domains/:DomainName/calculated-attributes/:CalculatedAttributeName/batch-get-for-profiles",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchGetCalculatedAttributeForProfileRequest.mapFields(
        FxStruct_pick(["DomainName", "CalculatedAttributeName"]),
      ),
      payload: Schemas_BatchGetCalculatedAttributeForProfileRequest.mapFields(
        FxStruct_pick(["ProfileIds", "ConditionOverrides"]),
      ),
    },
    input: Schemas_BatchGetCalculatedAttributeForProfileRequest,
    output: Schemas_BatchGetCalculatedAttributeForProfileResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const batchGetProfileOperation = () =>
  ({
    name: "BatchGetProfile",
    method: "POST",
    path: "/domains/:DomainName/batch-get-profiles",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchGetProfileRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_BatchGetProfileRequest.mapFields(
        FxStruct_pick(["ProfileIds"]),
      ),
    },
    input: Schemas_BatchGetProfileRequest,
    output: Schemas_BatchGetProfileResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const batchPutProfileObjectOperation = () =>
  ({
    name: "BatchPutProfileObject",
    method: "PUT",
    path: "/domains/:DomainName/profiles/objects/batch-put-profile-object",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchPutProfileObjectRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_BatchPutProfileObjectRequest.mapFields(
        FxStruct_pick(["ObjectTypeName", "Items"]),
      ),
    },
    input: Schemas_BatchPutProfileObjectRequest,
    output: Schemas_BatchPutProfileObjectResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const createCalculatedAttributeDefinitionOperation = () =>
  ({
    name: "CreateCalculatedAttributeDefinition",
    method: "POST",
    path: "/domains/:DomainName/calculated-attributes/:CalculatedAttributeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateCalculatedAttributeDefinitionRequest.mapFields(
        FxStruct_pick(["DomainName", "CalculatedAttributeName"]),
      ),
      payload: Schemas_CreateCalculatedAttributeDefinitionRequest.mapFields(
        FxStruct_pick([
          "UseHistoricalData",
          "Description",
          "AttributeDetails",
          "Statistic",
          "Filter",
          "DisplayName",
          "Conditions",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateCalculatedAttributeDefinitionRequest,
    output: Schemas_CreateCalculatedAttributeDefinitionResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const createDomainOperation = () =>
  ({
    name: "CreateDomain",
    method: "POST",
    path: "/domains/:DomainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDomainRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_CreateDomainRequest.mapFields(
        FxStruct_pick([
          "Matching",
          "DefaultExpirationDays",
          "DeadLetterQueueUrl",
          "DataStore",
          "DefaultEncryptionKey",
          "RuleBasedMatching",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateDomainRequest,
    output: Schemas_CreateDomainResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const createDomainLayoutOperation = () =>
  ({
    name: "CreateDomainLayout",
    method: "POST",
    path: "/domains/:DomainName/layouts/:LayoutDefinitionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateDomainLayoutRequest.mapFields(
        FxStruct_pick(["DomainName", "LayoutDefinitionName"]),
      ),
      payload: Schemas_CreateDomainLayoutRequest.mapFields(
        FxStruct_pick([
          "IsDefault",
          "Description",
          "Layout",
          "DisplayName",
          "LayoutType",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateDomainLayoutRequest,
    output: Schemas_CreateDomainLayoutResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const createEventStreamOperation = () =>
  ({
    name: "CreateEventStream",
    method: "POST",
    path: "/domains/:DomainName/event-streams/:EventStreamName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateEventStreamRequest.mapFields(
        FxStruct_pick(["DomainName", "EventStreamName"]),
      ),
      payload: Schemas_CreateEventStreamRequest.mapFields(
        FxStruct_pick(["Uri", "Tags"]),
      ),
    },
    input: Schemas_CreateEventStreamRequest,
    output: Schemas_CreateEventStreamResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const createEventTriggerOperation = () =>
  ({
    name: "CreateEventTrigger",
    method: "POST",
    path: "/domains/:DomainName/event-triggers/:EventTriggerName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateEventTriggerRequest.mapFields(
        FxStruct_pick(["DomainName", "EventTriggerName"]),
      ),
      payload: Schemas_CreateEventTriggerRequest.mapFields(
        FxStruct_pick([
          "EventTriggerLimits",
          "Description",
          "ObjectTypeName",
          "SegmentFilter",
          "EventTriggerConditions",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateEventTriggerRequest,
    output: Schemas_CreateEventTriggerResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const createIntegrationWorkflowOperation = () =>
  ({
    name: "CreateIntegrationWorkflow",
    method: "POST",
    path: "/domains/:DomainName/workflows/integrations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateIntegrationWorkflowRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_CreateIntegrationWorkflowRequest.mapFields(
        FxStruct_pick([
          "IntegrationConfig",
          "WorkflowType",
          "ObjectTypeName",
          "RoleArn",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateIntegrationWorkflowRequest,
    output: Schemas_CreateIntegrationWorkflowResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const createProfileOperation = () =>
  ({
    name: "CreateProfile",
    method: "POST",
    path: "/domains/:DomainName/profiles",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateProfileRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_CreateProfileRequest.mapFields(
        FxStruct_pick([
          "Address",
          "BusinessEmailAddress",
          "Attributes",
          "Gender",
          "MobilePhoneNumber",
          "BillingAddress",
          "HomePhoneNumber",
          "PartyType",
          "PartyTypeString",
          "AdditionalInformation",
          "ProfileType",
          "EngagementPreferences",
          "BusinessName",
          "FirstName",
          "PersonalEmailAddress",
          "MailingAddress",
          "BusinessPhoneNumber",
          "MiddleName",
          "EmailAddress",
          "AccountNumber",
          "GenderString",
          "ShippingAddress",
          "PhoneNumber",
          "LastName",
          "BirthDate",
        ]),
      ),
    },
    input: Schemas_CreateProfileRequest,
    output: Schemas_CreateProfileResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const createRecommenderOperation = () =>
  ({
    name: "CreateRecommender",
    method: "POST",
    path: "/domains/:DomainName/recommenders/:RecommenderName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateRecommenderRequest.mapFields(
        FxStruct_pick(["RecommenderName", "DomainName"]),
      ),
      payload: Schemas_CreateRecommenderRequest.mapFields(
        FxStruct_pick([
          "RecommenderRecipeName",
          "Description",
          "RecommenderConfig",
          "RecommenderSchemaName",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateRecommenderRequest,
    output: Schemas_CreateRecommenderResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const createRecommenderFilterOperation = () =>
  ({
    name: "CreateRecommenderFilter",
    method: "POST",
    path: "/domains/:DomainName/recommender-filters/:RecommenderFilterName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateRecommenderFilterRequest.mapFields(
        FxStruct_pick(["DomainName", "RecommenderFilterName"]),
      ),
      payload: Schemas_CreateRecommenderFilterRequest.mapFields(
        FxStruct_pick([
          "Description",
          "RecommenderFilterExpression",
          "RecommenderSchemaName",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateRecommenderFilterRequest,
    output: Schemas_CreateRecommenderFilterResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const createRecommenderSchemaOperation = () =>
  ({
    name: "CreateRecommenderSchema",
    method: "POST",
    path: "/domains/:DomainName/recommender-schemas/:RecommenderSchemaName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateRecommenderSchemaRequest.mapFields(
        FxStruct_pick(["DomainName", "RecommenderSchemaName"]),
      ),
      payload: Schemas_CreateRecommenderSchemaRequest.mapFields(
        FxStruct_pick(["Fields", "Tags"]),
      ),
    },
    input: Schemas_CreateRecommenderSchemaRequest,
    output: Schemas_CreateRecommenderSchemaResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const createSegmentDefinitionOperation = () =>
  ({
    name: "CreateSegmentDefinition",
    method: "POST",
    path: "/domains/:DomainName/segment-definitions/:SegmentDefinitionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateSegmentDefinitionRequest.mapFields(
        FxStruct_pick(["DomainName", "SegmentDefinitionName"]),
      ),
      payload: Schemas_CreateSegmentDefinitionRequest.mapFields(
        FxStruct_pick([
          "Description",
          "SegmentGroups",
          "DisplayName",
          "SegmentSort",
          "SegmentSqlQuery",
          "Tags",
        ]),
      ),
    },
    input: Schemas_CreateSegmentDefinitionRequest,
    output: Schemas_CreateSegmentDefinitionResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const createSegmentEstimateOperation = () =>
  ({
    name: "CreateSegmentEstimate",
    method: "POST",
    path: "/domains/:DomainName/segment-estimates",
    rest: {
      status: 200,
      responseCode: "StatusCode",
    },
    requestFields: {
      params: Schemas_CreateSegmentEstimateRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_CreateSegmentEstimateRequest.mapFields(
        FxStruct_pick(["SegmentQuery", "SegmentSqlQuery"]),
      ),
    },
    input: Schemas_CreateSegmentEstimateRequest,
    output: Schemas_CreateSegmentEstimateResponse,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const createSegmentSnapshotOperation = () =>
  ({
    name: "CreateSegmentSnapshot",
    method: "POST",
    path: "/domains/:DomainName/segments/:SegmentDefinitionName/snapshots",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateSegmentSnapshotRequest.mapFields(
        FxStruct_pick(["DomainName", "SegmentDefinitionName"]),
      ),
      payload: Schemas_CreateSegmentSnapshotRequest.mapFields(
        FxStruct_pick([
          "DataFormat",
          "EncryptionKey",
          "RoleArn",
          "DestinationUri",
        ]),
      ),
    },
    input: Schemas_CreateSegmentSnapshotRequest,
    output: Schemas_CreateSegmentSnapshotResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const createUploadJobOperation = () =>
  ({
    name: "CreateUploadJob",
    method: "POST",
    path: "/domains/:DomainName/upload-jobs",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CreateUploadJobRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_CreateUploadJobRequest.mapFields(
        FxStruct_pick(["Fields", "UniqueKey", "DisplayName", "DataExpiry"]),
      ),
    },
    input: Schemas_CreateUploadJobRequest,
    output: Schemas_CreateUploadJobResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const deleteCalculatedAttributeDefinitionOperation = () =>
  ({
    name: "DeleteCalculatedAttributeDefinition",
    method: "DELETE",
    path: "/domains/:DomainName/calculated-attributes/:CalculatedAttributeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteCalculatedAttributeDefinitionRequest.mapFields(
        FxStruct_pick(["DomainName", "CalculatedAttributeName"]),
      ),
    },
    input: Schemas_DeleteCalculatedAttributeDefinitionRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const deleteDomainOperation = () =>
  ({
    name: "DeleteDomain",
    method: "DELETE",
    path: "/domains/:DomainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDomainRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
    },
    input: Schemas_DeleteDomainRequest,
    output: Schemas_DeleteDomainResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const deleteDomainLayoutOperation = () =>
  ({
    name: "DeleteDomainLayout",
    method: "DELETE",
    path: "/domains/:DomainName/layouts/:LayoutDefinitionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDomainLayoutRequest.mapFields(
        FxStruct_pick(["DomainName", "LayoutDefinitionName"]),
      ),
    },
    input: Schemas_DeleteDomainLayoutRequest,
    output: Schemas_DeleteDomainLayoutResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const deleteDomainObjectTypeOperation = () =>
  ({
    name: "DeleteDomainObjectType",
    method: "DELETE",
    path: "/domains/:DomainName/domain-object-types/:ObjectTypeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteDomainObjectTypeRequest.mapFields(
        FxStruct_pick(["DomainName", "ObjectTypeName"]),
      ),
    },
    input: Schemas_DeleteDomainObjectTypeRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const deleteEventStreamOperation = () =>
  ({
    name: "DeleteEventStream",
    method: "DELETE",
    path: "/domains/:DomainName/event-streams/:EventStreamName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteEventStreamRequest.mapFields(
        FxStruct_pick(["DomainName", "EventStreamName"]),
      ),
    },
    input: Schemas_DeleteEventStreamRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const deleteEventTriggerOperation = () =>
  ({
    name: "DeleteEventTrigger",
    method: "DELETE",
    path: "/domains/:DomainName/event-triggers/:EventTriggerName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteEventTriggerRequest.mapFields(
        FxStruct_pick(["DomainName", "EventTriggerName"]),
      ),
    },
    input: Schemas_DeleteEventTriggerRequest,
    output: Schemas_DeleteEventTriggerResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const deleteIntegrationOperation = () =>
  ({
    name: "DeleteIntegration",
    method: "POST",
    path: "/domains/:DomainName/integrations/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteIntegrationRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_DeleteIntegrationRequest.mapFields(
        FxStruct_pick(["Uri"]),
      ),
    },
    input: Schemas_DeleteIntegrationRequest,
    output: Schemas_DeleteIntegrationResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const deleteProfileOperation = () =>
  ({
    name: "DeleteProfile",
    method: "POST",
    path: "/domains/:DomainName/profiles/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteProfileRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_DeleteProfileRequest.mapFields(
        FxStruct_pick(["ProfileId"]),
      ),
    },
    input: Schemas_DeleteProfileRequest,
    output: Schemas_DeleteProfileResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const deleteProfileKeyOperation = () =>
  ({
    name: "DeleteProfileKey",
    method: "POST",
    path: "/domains/:DomainName/profiles/keys/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteProfileKeyRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_DeleteProfileKeyRequest.mapFields(
        FxStruct_pick(["ProfileId", "KeyName", "Values"]),
      ),
    },
    input: Schemas_DeleteProfileKeyRequest,
    output: Schemas_DeleteProfileKeyResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const deleteProfileObjectOperation = () =>
  ({
    name: "DeleteProfileObject",
    method: "POST",
    path: "/domains/:DomainName/profiles/objects/delete",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteProfileObjectRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_DeleteProfileObjectRequest.mapFields(
        FxStruct_pick([
          "ProfileId",
          "ObjectTypeName",
          "ProfileObjectUniqueKey",
        ]),
      ),
    },
    input: Schemas_DeleteProfileObjectRequest,
    output: Schemas_DeleteProfileObjectResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const deleteProfileObjectTypeOperation = () =>
  ({
    name: "DeleteProfileObjectType",
    method: "DELETE",
    path: "/domains/:DomainName/object-types/:ObjectTypeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteProfileObjectTypeRequest.mapFields(
        FxStruct_pick(["DomainName", "ObjectTypeName"]),
      ),
    },
    input: Schemas_DeleteProfileObjectTypeRequest,
    output: Schemas_DeleteProfileObjectTypeResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const deleteRecommenderOperation = () =>
  ({
    name: "DeleteRecommender",
    method: "DELETE",
    path: "/domains/:DomainName/recommenders/:RecommenderName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRecommenderRequest.mapFields(
        FxStruct_pick(["RecommenderName", "DomainName"]),
      ),
    },
    input: Schemas_DeleteRecommenderRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const deleteRecommenderFilterOperation = () =>
  ({
    name: "DeleteRecommenderFilter",
    method: "DELETE",
    path: "/domains/:DomainName/recommender-filters/:RecommenderFilterName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRecommenderFilterRequest.mapFields(
        FxStruct_pick(["DomainName", "RecommenderFilterName"]),
      ),
    },
    input: Schemas_DeleteRecommenderFilterRequest,
    output: Schemas_DeleteRecommenderFilterResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const deleteRecommenderSchemaOperation = () =>
  ({
    name: "DeleteRecommenderSchema",
    method: "DELETE",
    path: "/domains/:DomainName/recommender-schemas/:RecommenderSchemaName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRecommenderSchemaRequest.mapFields(
        FxStruct_pick(["DomainName", "RecommenderSchemaName"]),
      ),
    },
    input: Schemas_DeleteRecommenderSchemaRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const deleteSegmentDefinitionOperation = () =>
  ({
    name: "DeleteSegmentDefinition",
    method: "DELETE",
    path: "/domains/:DomainName/segment-definitions/:SegmentDefinitionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSegmentDefinitionRequest.mapFields(
        FxStruct_pick(["DomainName", "SegmentDefinitionName"]),
      ),
    },
    input: Schemas_DeleteSegmentDefinitionRequest,
    output: Schemas_DeleteSegmentDefinitionResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const deleteSegmentSubscriptionOperation = () =>
  ({
    name: "DeleteSegmentSubscription",
    method: "DELETE",
    path: "/domains/:DomainName/segment-definitions/:SegmentDefinitionName/subscriptions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSegmentSubscriptionRequest.mapFields(
        FxStruct_pick(["DomainName", "SegmentDefinitionName"]),
      ),
    },
    input: Schemas_DeleteSegmentSubscriptionRequest,
    output: Schemas_DeleteSegmentSubscriptionResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const deleteWorkflowOperation = () =>
  ({
    name: "DeleteWorkflow",
    method: "DELETE",
    path: "/domains/:DomainName/workflows/:WorkflowId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteWorkflowRequest.mapFields(
        FxStruct_pick(["DomainName", "WorkflowId"]),
      ),
    },
    input: Schemas_DeleteWorkflowRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const detectProfileObjectTypeOperation = () =>
  ({
    name: "DetectProfileObjectType",
    method: "POST",
    path: "/domains/:DomainName/detect/object-types",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DetectProfileObjectTypeRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_DetectProfileObjectTypeRequest.mapFields(
        FxStruct_pick(["Objects"]),
      ),
    },
    input: Schemas_DetectProfileObjectTypeRequest,
    output: Schemas_DetectProfileObjectTypeResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const disassociateStreamForSegmentsOperation = () =>
  ({
    name: "DisassociateStreamForSegments",
    method: "DELETE",
    path: "/domains/:DomainName/segment-streams",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DisassociateStreamForSegmentsRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
    },
    input: Schemas_DisassociateStreamForSegmentsRequest,
    output: Schemas_DisassociateStreamForSegmentsResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getAutoMergingPreviewOperation = () =>
  ({
    name: "GetAutoMergingPreview",
    method: "POST",
    path: "/domains/:DomainName/identity-resolution-jobs/auto-merging-preview",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAutoMergingPreviewRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_GetAutoMergingPreviewRequest.mapFields(
        FxStruct_pick([
          "Consolidation",
          "ConflictResolution",
          "MinAllowedConfidenceScoreForMerging",
        ]),
      ),
    },
    input: Schemas_GetAutoMergingPreviewRequest,
    output: Schemas_GetAutoMergingPreviewResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getCalculatedAttributeDefinitionOperation = () =>
  ({
    name: "GetCalculatedAttributeDefinition",
    method: "GET",
    path: "/domains/:DomainName/calculated-attributes/:CalculatedAttributeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCalculatedAttributeDefinitionRequest.mapFields(
        FxStruct_pick(["DomainName", "CalculatedAttributeName"]),
      ),
    },
    input: Schemas_GetCalculatedAttributeDefinitionRequest,
    output: Schemas_GetCalculatedAttributeDefinitionResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getCalculatedAttributeForProfileOperation = () =>
  ({
    name: "GetCalculatedAttributeForProfile",
    method: "GET",
    path: "/domains/:DomainName/profile/:ProfileId/calculated-attributes/:CalculatedAttributeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetCalculatedAttributeForProfileRequest.mapFields(
        FxStruct_pick(["ProfileId", "DomainName", "CalculatedAttributeName"]),
      ),
    },
    input: Schemas_GetCalculatedAttributeForProfileRequest,
    output: Schemas_GetCalculatedAttributeForProfileResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getDomainOperation = () =>
  ({
    name: "GetDomain",
    method: "GET",
    path: "/domains/:DomainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDomainRequest.mapFields(FxStruct_pick(["DomainName"])),
    },
    input: Schemas_GetDomainRequest,
    output: Schemas_GetDomainResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getDomainLayoutOperation = () =>
  ({
    name: "GetDomainLayout",
    method: "GET",
    path: "/domains/:DomainName/layouts/:LayoutDefinitionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDomainLayoutRequest.mapFields(
        FxStruct_pick(["DomainName", "LayoutDefinitionName"]),
      ),
    },
    input: Schemas_GetDomainLayoutRequest,
    output: Schemas_GetDomainLayoutResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getDomainObjectTypeOperation = () =>
  ({
    name: "GetDomainObjectType",
    method: "GET",
    path: "/domains/:DomainName/domain-object-types/:ObjectTypeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDomainObjectTypeRequest.mapFields(
        FxStruct_pick(["DomainName", "ObjectTypeName"]),
      ),
    },
    input: Schemas_GetDomainObjectTypeRequest,
    output: Schemas_GetDomainObjectTypeResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getEventStreamOperation = () =>
  ({
    name: "GetEventStream",
    method: "GET",
    path: "/domains/:DomainName/event-streams/:EventStreamName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEventStreamRequest.mapFields(
        FxStruct_pick(["DomainName", "EventStreamName"]),
      ),
    },
    input: Schemas_GetEventStreamRequest,
    output: Schemas_GetEventStreamResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getEventTriggerOperation = () =>
  ({
    name: "GetEventTrigger",
    method: "GET",
    path: "/domains/:DomainName/event-triggers/:EventTriggerName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetEventTriggerRequest.mapFields(
        FxStruct_pick(["DomainName", "EventTriggerName"]),
      ),
    },
    input: Schemas_GetEventTriggerRequest,
    output: Schemas_GetEventTriggerResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getIdentityResolutionJobOperation = () =>
  ({
    name: "GetIdentityResolutionJob",
    method: "GET",
    path: "/domains/:DomainName/identity-resolution-jobs/:JobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetIdentityResolutionJobRequest.mapFields(
        FxStruct_pick(["DomainName", "JobId"]),
      ),
    },
    input: Schemas_GetIdentityResolutionJobRequest,
    output: Schemas_GetIdentityResolutionJobResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getIntegrationOperation = () =>
  ({
    name: "GetIntegration",
    method: "POST",
    path: "/domains/:DomainName/integrations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetIntegrationRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_GetIntegrationRequest.mapFields(FxStruct_pick(["Uri"])),
    },
    input: Schemas_GetIntegrationRequest,
    output: Schemas_GetIntegrationResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getMatchesOperation = () =>
  ({
    name: "GetMatches",
    method: "GET",
    path: "/domains/:DomainName/matches",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMatchesRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_GetMatchesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_GetMatchesRequest,
    output: Schemas_GetMatchesResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getObjectTypeAttributeStatisticsOperation = () =>
  ({
    name: "GetObjectTypeAttributeStatistics",
    method: "POST",
    path: "/domains/:DomainName/object-types/:ObjectTypeName/attributes/:AttributeName/statistics",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetObjectTypeAttributeStatisticsRequest.mapFields(
        FxStruct_pick(["DomainName", "ObjectTypeName", "AttributeName"]),
      ),
    },
    input: Schemas_GetObjectTypeAttributeStatisticsRequest,
    output: Schemas_GetObjectTypeAttributeStatisticsResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getProfileHistoryRecordOperation = () =>
  ({
    name: "GetProfileHistoryRecord",
    method: "GET",
    path: "/domains/:DomainName/profiles/:ProfileId/history-records/:Id",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetProfileHistoryRecordRequest.mapFields(
        FxStruct_pick(["ProfileId", "DomainName", "Id"]),
      ),
    },
    input: Schemas_GetProfileHistoryRecordRequest,
    output: Schemas_GetProfileHistoryRecordResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getProfileObjectTypeOperation = () =>
  ({
    name: "GetProfileObjectType",
    method: "GET",
    path: "/domains/:DomainName/object-types/:ObjectTypeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetProfileObjectTypeRequest.mapFields(
        FxStruct_pick(["DomainName", "ObjectTypeName"]),
      ),
    },
    input: Schemas_GetProfileObjectTypeRequest,
    output: Schemas_GetProfileObjectTypeResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getProfileObjectTypeTemplateOperation = () =>
  ({
    name: "GetProfileObjectTypeTemplate",
    method: "GET",
    path: "/templates/:TemplateId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetProfileObjectTypeTemplateRequest.mapFields(
        FxStruct_pick(["TemplateId"]),
      ),
    },
    input: Schemas_GetProfileObjectTypeTemplateRequest,
    output: Schemas_GetProfileObjectTypeTemplateResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getProfileRecommendationsOperation = () =>
  ({
    name: "GetProfileRecommendations",
    method: "POST",
    path: "/domains/:DomainName/profiles/:ProfileId/recommendations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetProfileRecommendationsRequest.mapFields(
        FxStruct_pick(["ProfileId", "DomainName"]),
      ),
      payload: Schemas_GetProfileRecommendationsRequest.mapFields(
        FxStruct_pick([
          "Context",
          "RecommenderName",
          "MetadataConfig",
          "CandidateIds",
          "MaxResults",
          "DiversityConfig",
          "RecommenderPromotionalFilters",
          "RecommenderFilters",
        ]),
      ),
    },
    input: Schemas_GetProfileRecommendationsRequest,
    output: Schemas_GetProfileRecommendationsResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getRecommenderOperation = () =>
  ({
    name: "GetRecommender",
    method: "GET",
    path: "/domains/:DomainName/recommenders/:RecommenderName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRecommenderRequest.mapFields(
        FxStruct_pick(["RecommenderName", "DomainName"]),
      ),
      query: Schemas_GetRecommenderRequest.mapFields(
        FxStruct_pick(["TrainingMetricsCount"]),
      ).pipe(
        FxSchema_encodeKeys({
          TrainingMetricsCount: "training-metrics-count",
        }),
      ),
    },
    input: Schemas_GetRecommenderRequest,
    output: Schemas_GetRecommenderResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getRecommenderFilterOperation = () =>
  ({
    name: "GetRecommenderFilter",
    method: "GET",
    path: "/domains/:DomainName/recommender-filters/:RecommenderFilterName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRecommenderFilterRequest.mapFields(
        FxStruct_pick(["DomainName", "RecommenderFilterName"]),
      ),
    },
    input: Schemas_GetRecommenderFilterRequest,
    output: Schemas_GetRecommenderFilterResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getRecommenderSchemaOperation = () =>
  ({
    name: "GetRecommenderSchema",
    method: "GET",
    path: "/domains/:DomainName/recommender-schemas/:RecommenderSchemaName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRecommenderSchemaRequest.mapFields(
        FxStruct_pick(["DomainName", "RecommenderSchemaName"]),
      ),
    },
    input: Schemas_GetRecommenderSchemaRequest,
    output: Schemas_GetRecommenderSchemaResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getSegmentDefinitionOperation = () =>
  ({
    name: "GetSegmentDefinition",
    method: "GET",
    path: "/domains/:DomainName/segment-definitions/:SegmentDefinitionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSegmentDefinitionRequest.mapFields(
        FxStruct_pick(["DomainName", "SegmentDefinitionName"]),
      ),
    },
    input: Schemas_GetSegmentDefinitionRequest,
    output: Schemas_GetSegmentDefinitionResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getSegmentEstimateOperation = () =>
  ({
    name: "GetSegmentEstimate",
    method: "GET",
    path: "/domains/:DomainName/segment-estimates/:EstimateId",
    rest: {
      status: 200,
      responseCode: "StatusCode",
    },
    requestFields: {
      params: Schemas_GetSegmentEstimateRequest.mapFields(
        FxStruct_pick(["DomainName", "EstimateId"]),
      ),
    },
    input: Schemas_GetSegmentEstimateRequest,
    output: Schemas_GetSegmentEstimateResponse,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getSegmentMembershipOperation = () =>
  ({
    name: "GetSegmentMembership",
    method: "POST",
    path: "/domains/:DomainName/segments/:SegmentDefinitionName/membership",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSegmentMembershipRequest.mapFields(
        FxStruct_pick(["DomainName", "SegmentDefinitionName"]),
      ),
      payload: Schemas_GetSegmentMembershipRequest.mapFields(
        FxStruct_pick(["ProfileIds"]),
      ),
    },
    input: Schemas_GetSegmentMembershipRequest,
    output: Schemas_GetSegmentMembershipResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getSegmentSnapshotOperation = () =>
  ({
    name: "GetSegmentSnapshot",
    method: "GET",
    path: "/domains/:DomainName/segments/:SegmentDefinitionName/snapshots/:SnapshotId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSegmentSnapshotRequest.mapFields(
        FxStruct_pick(["SnapshotId", "DomainName", "SegmentDefinitionName"]),
      ),
    },
    input: Schemas_GetSegmentSnapshotRequest,
    output: Schemas_GetSegmentSnapshotResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getSegmentSubscriptionOperation = () =>
  ({
    name: "GetSegmentSubscription",
    method: "GET",
    path: "/domains/:DomainName/segment-definitions/:SegmentDefinitionName/subscriptions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSegmentSubscriptionRequest.mapFields(
        FxStruct_pick(["DomainName", "SegmentDefinitionName"]),
      ),
    },
    input: Schemas_GetSegmentSubscriptionRequest,
    output: Schemas_GetSegmentSubscriptionResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getSimilarProfilesOperation = () =>
  ({
    name: "GetSimilarProfiles",
    method: "POST",
    path: "/domains/:DomainName/matches",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSimilarProfilesRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_GetSimilarProfilesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      payload: Schemas_GetSimilarProfilesRequest.mapFields(
        FxStruct_pick(["MatchType", "SearchValue", "SearchKey"]),
      ),
    },
    input: Schemas_GetSimilarProfilesRequest,
    output: Schemas_GetSimilarProfilesResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getStreamForSegmentsOperation = () =>
  ({
    name: "GetStreamForSegments",
    method: "GET",
    path: "/domains/:DomainName/segment-streams",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetStreamForSegmentsRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
    },
    input: Schemas_GetStreamForSegmentsRequest,
    output: Schemas_GetStreamForSegmentsResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getUploadJobOperation = () =>
  ({
    name: "GetUploadJob",
    method: "GET",
    path: "/domains/:DomainName/upload-jobs/:JobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetUploadJobRequest.mapFields(
        FxStruct_pick(["DomainName", "JobId"]),
      ),
    },
    input: Schemas_GetUploadJobRequest,
    output: Schemas_GetUploadJobResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getUploadJobPathOperation = () =>
  ({
    name: "GetUploadJobPath",
    method: "GET",
    path: "/domains/:DomainName/upload-jobs/:JobId/path",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetUploadJobPathRequest.mapFields(
        FxStruct_pick(["DomainName", "JobId"]),
      ),
    },
    input: Schemas_GetUploadJobPathRequest,
    output: Schemas_GetUploadJobPathResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getWorkflowOperation = () =>
  ({
    name: "GetWorkflow",
    method: "GET",
    path: "/domains/:DomainName/workflows/:WorkflowId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWorkflowRequest.mapFields(
        FxStruct_pick(["DomainName", "WorkflowId"]),
      ),
    },
    input: Schemas_GetWorkflowRequest,
    output: Schemas_GetWorkflowResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getWorkflowStepsOperation = () =>
  ({
    name: "GetWorkflowSteps",
    method: "GET",
    path: "/domains/:DomainName/workflows/:WorkflowId/steps",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetWorkflowStepsRequest.mapFields(
        FxStruct_pick(["DomainName", "WorkflowId"]),
      ),
      query: Schemas_GetWorkflowStepsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_GetWorkflowStepsRequest,
    output: Schemas_GetWorkflowStepsResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listAccountIntegrationsOperation = () =>
  ({
    name: "ListAccountIntegrations",
    method: "POST",
    path: "/integrations",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAccountIntegrationsRequest.mapFields(
        FxStruct_pick(["IncludeHidden", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          IncludeHidden: "include-hidden",
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      payload: Schemas_ListAccountIntegrationsRequest.mapFields(
        FxStruct_pick(["Uri"]),
      ),
    },
    input: Schemas_ListAccountIntegrationsRequest,
    output: Schemas_ListAccountIntegrationsResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listCalculatedAttributeDefinitionsOperation = () =>
  ({
    name: "ListCalculatedAttributeDefinitions",
    method: "GET",
    path: "/domains/:DomainName/calculated-attributes",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListCalculatedAttributeDefinitionsRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListCalculatedAttributeDefinitionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListCalculatedAttributeDefinitionsRequest,
    output: Schemas_ListCalculatedAttributeDefinitionsResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listCalculatedAttributesForProfileOperation = () =>
  ({
    name: "ListCalculatedAttributesForProfile",
    method: "GET",
    path: "/domains/:DomainName/profile/:ProfileId/calculated-attributes",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListCalculatedAttributesForProfileRequest.mapFields(
        FxStruct_pick(["ProfileId", "DomainName"]),
      ),
      query: Schemas_ListCalculatedAttributesForProfileRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListCalculatedAttributesForProfileRequest,
    output: Schemas_ListCalculatedAttributesForProfileResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listDomainLayoutsOperation = () =>
  ({
    name: "ListDomainLayouts",
    method: "GET",
    path: "/domains/:DomainName/layouts",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDomainLayoutsRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListDomainLayoutsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListDomainLayoutsRequest,
    output: Schemas_ListDomainLayoutsResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listDomainObjectTypesOperation = () =>
  ({
    name: "ListDomainObjectTypes",
    method: "GET",
    path: "/domains/:DomainName/domain-object-types",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDomainObjectTypesRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListDomainObjectTypesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListDomainObjectTypesRequest,
    output: Schemas_ListDomainObjectTypesResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listDomainsOperation = () =>
  ({
    name: "ListDomains",
    method: "GET",
    path: "/domains",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDomainsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListDomainsRequest,
    output: Schemas_ListDomainsResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listEventStreamsOperation = () =>
  ({
    name: "ListEventStreams",
    method: "GET",
    path: "/domains/:DomainName/event-streams",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListEventStreamsRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListEventStreamsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListEventStreamsRequest,
    output: Schemas_ListEventStreamsResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listEventTriggersOperation = () =>
  ({
    name: "ListEventTriggers",
    method: "GET",
    path: "/domains/:DomainName/event-triggers",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListEventTriggersRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListEventTriggersRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListEventTriggersRequest,
    output: Schemas_ListEventTriggersResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listIdentityResolutionJobsOperation = () =>
  ({
    name: "ListIdentityResolutionJobs",
    method: "GET",
    path: "/domains/:DomainName/identity-resolution-jobs",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListIdentityResolutionJobsRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListIdentityResolutionJobsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListIdentityResolutionJobsRequest,
    output: Schemas_ListIdentityResolutionJobsResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listIntegrationsOperation = () =>
  ({
    name: "ListIntegrations",
    method: "GET",
    path: "/domains/:DomainName/integrations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListIntegrationsRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListIntegrationsRequest.mapFields(
        FxStruct_pick(["IncludeHidden", "NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          IncludeHidden: "include-hidden",
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListIntegrationsRequest,
    output: Schemas_ListIntegrationsResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listObjectTypeAttributeValuesOperation = () =>
  ({
    name: "ListObjectTypeAttributeValues",
    method: "GET",
    path: "/domains/:DomainName/object-types/:ObjectTypeName/attributes/:AttributeName/values",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListObjectTypeAttributeValuesRequest.mapFields(
        FxStruct_pick(["DomainName", "ObjectTypeName", "AttributeName"]),
      ),
      query: Schemas_ListObjectTypeAttributeValuesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListObjectTypeAttributeValuesRequest,
    output: Schemas_ListObjectTypeAttributeValuesResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listObjectTypeAttributesOperation = () =>
  ({
    name: "ListObjectTypeAttributes",
    method: "GET",
    path: "/domains/:DomainName/object-types/:ObjectTypeName/attributes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListObjectTypeAttributesRequest.mapFields(
        FxStruct_pick(["DomainName", "ObjectTypeName"]),
      ),
      query: Schemas_ListObjectTypeAttributesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListObjectTypeAttributesRequest,
    output: Schemas_ListObjectTypeAttributesResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listProfileAttributeValuesOperation = () =>
  ({
    name: "ListProfileAttributeValues",
    method: "GET",
    path: "/domains/:DomainName/profile-attributes/:AttributeName/values",
    rest: {
      status: 200,
      responseCode: "StatusCode",
    },
    requestFields: {
      params: Schemas_ProfileAttributeValuesRequest.mapFields(
        FxStruct_pick(["DomainName", "AttributeName"]),
      ),
    },
    input: Schemas_ProfileAttributeValuesRequest,
    output: Schemas_ProfileAttributeValuesResponse,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listProfileHistoryRecordsOperation = () =>
  ({
    name: "ListProfileHistoryRecords",
    method: "POST",
    path: "/domains/:DomainName/profiles/history-records",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListProfileHistoryRecordsRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListProfileHistoryRecordsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      payload: Schemas_ListProfileHistoryRecordsRequest.mapFields(
        FxStruct_pick([
          "ProfileId",
          "ActionType",
          "ObjectTypeName",
          "PerformedBy",
        ]),
      ),
    },
    input: Schemas_ListProfileHistoryRecordsRequest,
    output: Schemas_ListProfileHistoryRecordsResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listProfileObjectTypeTemplatesOperation = () =>
  ({
    name: "ListProfileObjectTypeTemplates",
    method: "GET",
    path: "/templates",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListProfileObjectTypeTemplatesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListProfileObjectTypeTemplatesRequest,
    output: Schemas_ListProfileObjectTypeTemplatesResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listProfileObjectTypesOperation = () =>
  ({
    name: "ListProfileObjectTypes",
    method: "GET",
    path: "/domains/:DomainName/object-types",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListProfileObjectTypesRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListProfileObjectTypesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListProfileObjectTypesRequest,
    output: Schemas_ListProfileObjectTypesResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listProfileObjectsOperation = () =>
  ({
    name: "ListProfileObjects",
    method: "POST",
    path: "/domains/:DomainName/profiles/objects",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListProfileObjectsRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListProfileObjectsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      payload: Schemas_ListProfileObjectsRequest.mapFields(
        FxStruct_pick(["ProfileId", "ObjectTypeName", "ObjectFilter"]),
      ),
    },
    input: Schemas_ListProfileObjectsRequest,
    output: Schemas_ListProfileObjectsResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listRecommenderFiltersOperation = () =>
  ({
    name: "ListRecommenderFilters",
    method: "GET",
    path: "/domains/:DomainName/recommender-filters",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRecommenderFiltersRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListRecommenderFiltersRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListRecommenderFiltersRequest,
    output: Schemas_ListRecommenderFiltersResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listRecommenderRecipesOperation = () =>
  ({
    name: "ListRecommenderRecipes",
    method: "GET",
    path: "/recommender-recipes",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRecommenderRecipesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListRecommenderRecipesRequest,
    output: Schemas_ListRecommenderRecipesResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listRecommenderSchemasOperation = () =>
  ({
    name: "ListRecommenderSchemas",
    method: "GET",
    path: "/domains/:DomainName/recommender-schemas",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRecommenderSchemasRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListRecommenderSchemasRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListRecommenderSchemasRequest,
    output: Schemas_ListRecommenderSchemasResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listRecommendersOperation = () =>
  ({
    name: "ListRecommenders",
    method: "GET",
    path: "/domains/:DomainName/recommenders",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRecommendersRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListRecommendersRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListRecommendersRequest,
    output: Schemas_ListRecommendersResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listRuleBasedMatchesOperation = () =>
  ({
    name: "ListRuleBasedMatches",
    method: "GET",
    path: "/domains/:DomainName/profiles/ruleBasedMatches",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRuleBasedMatchesRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListRuleBasedMatchesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListRuleBasedMatchesRequest,
    output: Schemas_ListRuleBasedMatchesResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listSegmentDefinitionsOperation = () =>
  ({
    name: "ListSegmentDefinitions",
    method: "GET",
    path: "/domains/:DomainName/segment-definitions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSegmentDefinitionsRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListSegmentDefinitionsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListSegmentDefinitionsRequest,
    output: Schemas_ListSegmentDefinitionsResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listSegmentSubscriptionEventsOperation = () =>
  ({
    name: "ListSegmentSubscriptionEvents",
    method: "GET",
    path: "/domains/:DomainName/segment-definitions/:SegmentDefinitionName/subscription-events",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListSegmentSubscriptionEventsRequest.mapFields(
        FxStruct_pick(["DomainName", "SegmentDefinitionName"]),
      ),
      query: Schemas_ListSegmentSubscriptionEventsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListSegmentSubscriptionEventsRequest,
    output: Schemas_ListSegmentSubscriptionEventsResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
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
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
    ],
  }) as const;

const listUploadJobsOperation = () =>
  ({
    name: "ListUploadJobs",
    method: "GET",
    path: "/domains/:DomainName/upload-jobs",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListUploadJobsRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListUploadJobsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: Schemas_ListUploadJobsRequest,
    output: Schemas_ListUploadJobsResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listWorkflowsOperation = () =>
  ({
    name: "ListWorkflows",
    method: "POST",
    path: "/domains/:DomainName/workflows",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListWorkflowsRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_ListWorkflowsRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      payload: Schemas_ListWorkflowsRequest.mapFields(
        FxStruct_pick([
          "Status",
          "QueryEndDate",
          "WorkflowType",
          "QueryStartDate",
        ]),
      ),
    },
    input: Schemas_ListWorkflowsRequest,
    output: Schemas_ListWorkflowsResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const mergeProfilesOperation = () =>
  ({
    name: "MergeProfiles",
    method: "POST",
    path: "/domains/:DomainName/profiles/objects/merge",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_MergeProfilesRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_MergeProfilesRequest.mapFields(
        FxStruct_pick([
          "MainProfileId",
          "FieldSourceProfileIds",
          "ProfileIdsToBeMerged",
        ]),
      ),
    },
    input: Schemas_MergeProfilesRequest,
    output: Schemas_MergeProfilesResponseContent,
    errors: [
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const putDomainObjectTypeOperation = () =>
  ({
    name: "PutDomainObjectType",
    method: "PUT",
    path: "/domains/:DomainName/domain-object-types/:ObjectTypeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutDomainObjectTypeRequest.mapFields(
        FxStruct_pick(["DomainName", "ObjectTypeName"]),
      ),
      payload: Schemas_PutDomainObjectTypeRequest.mapFields(
        FxStruct_pick(["Description", "Fields", "EncryptionKey", "Tags"]),
      ),
    },
    input: Schemas_PutDomainObjectTypeRequest,
    output: Schemas_PutDomainObjectTypeResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const putIntegrationOperation = () =>
  ({
    name: "PutIntegration",
    method: "PUT",
    path: "/domains/:DomainName/integrations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutIntegrationRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_PutIntegrationRequest.mapFields(
        FxStruct_pick([
          "EventTriggerNames",
          "ObjectTypeNames",
          "Scope",
          "ObjectTypeName",
          "Uri",
          "FlowDefinition",
          "Tags",
          "RoleArn",
        ]),
      ),
    },
    input: Schemas_PutIntegrationRequest,
    output: Schemas_PutIntegrationResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const putProfileObjectOperation = () =>
  ({
    name: "PutProfileObject",
    method: "PUT",
    path: "/domains/:DomainName/profiles/objects",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutProfileObjectRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_PutProfileObjectRequest.mapFields(
        FxStruct_pick(["ObjectTypeName", "Object"]),
      ),
    },
    input: Schemas_PutProfileObjectRequest,
    output: Schemas_PutProfileObjectResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const putProfileObjectTypeOperation = () =>
  ({
    name: "PutProfileObjectType",
    method: "PUT",
    path: "/domains/:DomainName/object-types/:ObjectTypeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutProfileObjectTypeRequest.mapFields(
        FxStruct_pick(["DomainName", "ObjectTypeName"]),
      ),
      payload: Schemas_PutProfileObjectTypeRequest.mapFields(
        FxStruct_pick([
          "MaxProfileObjectCount",
          "Description",
          "EncryptionKey",
          "ExpirationDays",
          "Fields",
          "AllowProfileCreation",
          "SourcePriority",
          "Keys",
          "SourceLastUpdatedTimestampFormat",
          "TemplateId",
          "Tags",
        ]),
      ),
    },
    input: Schemas_PutProfileObjectTypeRequest,
    output: Schemas_PutProfileObjectTypeResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const putSegmentSubscriptionOperation = () =>
  ({
    name: "PutSegmentSubscription",
    method: "PUT",
    path: "/domains/:DomainName/segment-definitions/:SegmentDefinitionName/subscriptions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutSegmentSubscriptionRequest.mapFields(
        FxStruct_pick(["DomainName", "SegmentDefinitionName"]),
      ),
      payload: Schemas_PutSegmentSubscriptionRequest.mapFields(
        FxStruct_pick(["ScheduleConfiguration"]),
      ),
    },
    input: Schemas_PutSegmentSubscriptionRequest,
    output: Schemas_PutSegmentSubscriptionResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const searchProfilesOperation = () =>
  ({
    name: "SearchProfiles",
    method: "POST",
    path: "/domains/:DomainName/profiles/search",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SearchProfilesRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      query: Schemas_SearchProfilesRequest.mapFields(
        FxStruct_pick(["NextToken", "MaxResults"]),
      ).pipe(
        FxSchema_encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      payload: Schemas_SearchProfilesRequest.mapFields(
        FxStruct_pick([
          "KeyName",
          "LogicalOperator",
          "Values",
          "AdditionalSearchKeys",
        ]),
      ),
    },
    input: Schemas_SearchProfilesRequest,
    output: Schemas_SearchProfilesResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const searchRecommendationsOperation = () =>
  ({
    name: "SearchRecommendations",
    method: "POST",
    path: "/domains/:DomainName/recommendations",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_SearchRecommendationsRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_SearchRecommendationsRequest.mapFields(
        FxStruct_pick([
          "KeyName",
          "Context",
          "Recommender",
          "CandidateIds",
          "Diversity",
          "Metadata",
          "KeyValues",
          "MaxRecommendations",
        ]),
      ),
    },
    input: Schemas_SearchRecommendationsRequest,
    output: Schemas_SearchRecommendationsResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const startRecommenderOperation = () =>
  ({
    name: "StartRecommender",
    method: "PUT",
    path: "/domains/:DomainName/recommenders/:RecommenderName/start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartRecommenderRequest.mapFields(
        FxStruct_pick(["RecommenderName", "DomainName"]),
      ),
    },
    input: Schemas_StartRecommenderRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const startUploadJobOperation = () =>
  ({
    name: "StartUploadJob",
    method: "PUT",
    path: "/domains/:DomainName/upload-jobs/:JobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartUploadJobRequest.mapFields(
        FxStruct_pick(["DomainName", "JobId"]),
      ),
    },
    input: Schemas_StartUploadJobRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const stopRecommenderOperation = () =>
  ({
    name: "StopRecommender",
    method: "PUT",
    path: "/domains/:DomainName/recommenders/:RecommenderName/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopRecommenderRequest.mapFields(
        FxStruct_pick(["RecommenderName", "DomainName"]),
      ),
    },
    input: Schemas_StopRecommenderRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const stopUploadJobOperation = () =>
  ({
    name: "StopUploadJob",
    method: "PUT",
    path: "/domains/:DomainName/upload-jobs/:JobId/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopUploadJobRequest.mapFields(
        FxStruct_pick(["DomainName", "JobId"]),
      ),
    },
    input: Schemas_StopUploadJobRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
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
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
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
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
    ],
  }) as const;

const updateCalculatedAttributeDefinitionOperation = () =>
  ({
    name: "UpdateCalculatedAttributeDefinition",
    method: "PUT",
    path: "/domains/:DomainName/calculated-attributes/:CalculatedAttributeName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateCalculatedAttributeDefinitionRequest.mapFields(
        FxStruct_pick(["DomainName", "CalculatedAttributeName"]),
      ),
      payload: Schemas_UpdateCalculatedAttributeDefinitionRequest.mapFields(
        FxStruct_pick(["Description", "DisplayName", "Conditions"]),
      ),
    },
    input: Schemas_UpdateCalculatedAttributeDefinitionRequest,
    output: Schemas_UpdateCalculatedAttributeDefinitionResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const updateDomainOperation = () =>
  ({
    name: "UpdateDomain",
    method: "PUT",
    path: "/domains/:DomainName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDomainRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_UpdateDomainRequest.mapFields(
        FxStruct_pick([
          "Matching",
          "DefaultExpirationDays",
          "DeadLetterQueueUrl",
          "DataStore",
          "DefaultEncryptionKey",
          "RuleBasedMatching",
          "Tags",
        ]),
      ),
    },
    input: Schemas_UpdateDomainRequest,
    output: Schemas_UpdateDomainResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const updateDomainLayoutOperation = () =>
  ({
    name: "UpdateDomainLayout",
    method: "PUT",
    path: "/domains/:DomainName/layouts/:LayoutDefinitionName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDomainLayoutRequest.mapFields(
        FxStruct_pick(["DomainName", "LayoutDefinitionName"]),
      ),
      payload: Schemas_UpdateDomainLayoutRequest.mapFields(
        FxStruct_pick([
          "IsDefault",
          "Description",
          "Layout",
          "DisplayName",
          "LayoutType",
        ]),
      ),
    },
    input: Schemas_UpdateDomainLayoutRequest,
    output: Schemas_UpdateDomainLayoutResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const updateEventTriggerOperation = () =>
  ({
    name: "UpdateEventTrigger",
    method: "PUT",
    path: "/domains/:DomainName/event-triggers/:EventTriggerName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateEventTriggerRequest.mapFields(
        FxStruct_pick(["DomainName", "EventTriggerName"]),
      ),
      payload: Schemas_UpdateEventTriggerRequest.mapFields(
        FxStruct_pick([
          "EventTriggerLimits",
          "Description",
          "ObjectTypeName",
          "SegmentFilter",
          "EventTriggerConditions",
        ]),
      ),
    },
    input: Schemas_UpdateEventTriggerRequest,
    output: Schemas_UpdateEventTriggerResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const updateProfileOperation = () =>
  ({
    name: "UpdateProfile",
    method: "PUT",
    path: "/domains/:DomainName/profiles",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateProfileRequest.mapFields(
        FxStruct_pick(["DomainName"]),
      ),
      payload: Schemas_UpdateProfileRequest.mapFields(
        FxStruct_pick([
          "ProfileId",
          "Address",
          "BusinessEmailAddress",
          "Attributes",
          "Gender",
          "MobilePhoneNumber",
          "BillingAddress",
          "HomePhoneNumber",
          "PartyType",
          "PartyTypeString",
          "AdditionalInformation",
          "ProfileType",
          "EngagementPreferences",
          "BusinessName",
          "FirstName",
          "PersonalEmailAddress",
          "MailingAddress",
          "BusinessPhoneNumber",
          "MiddleName",
          "EmailAddress",
          "AccountNumber",
          "GenderString",
          "ShippingAddress",
          "PhoneNumber",
          "LastName",
          "BirthDate",
        ]),
      ),
    },
    input: Schemas_UpdateProfileRequest,
    output: Schemas_UpdateProfileResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const updateRecommenderOperation = () =>
  ({
    name: "UpdateRecommender",
    method: "PATCH",
    path: "/domains/:DomainName/recommenders/:RecommenderName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRecommenderRequest.mapFields(
        FxStruct_pick(["RecommenderName", "DomainName"]),
      ),
      payload: Schemas_UpdateRecommenderRequest.mapFields(
        FxStruct_pick([
          "Description",
          "RecommenderConfig",
          "RecommenderVersionName",
        ]),
      ),
    },
    input: Schemas_UpdateRecommenderRequest,
    output: Schemas_UpdateRecommenderResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

/** Associates a new key value with a specific profile, such as a Contact Record ContactId. */
export const makeAddProfileKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(addProfileKeyOperation()),
  );

/** Associates an Amazon Kinesis data stream to receive segment membership events for a given domain. This is a domain-level configuration that applies to all segment subscriptions within the domain. A domain can have only one associated stream at a time. Success means AWS accepted the request. */
export const makeAssociateStreamForSegments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      associateStreamForSegmentsOperation(),
    ),
  );

/** Fetch the possible attribute values given the attribute name. */
export const makeBatchGetCalculatedAttributeForProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      batchGetCalculatedAttributeForProfileOperation(),
    ),
  );

/** Get a batch of profiles. */
export const makeBatchGetProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(batchGetProfileOperation()),
  );

/** Adds multiple profile objects to a domain of a given ObjectType in a single API call. */
export const makeBatchPutProfileObject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      batchPutProfileObjectOperation(),
    ),
  );

/** Creates a new calculated attribute definition. After creation, new object data ingested into Customer Profiles will be included in the calculated attribute, which can be retrieved for a profile using the GetCalculatedAttributeForProfile API. Defining a calculated attribute makes it available for all profiles within a domain. Each calculated attribute can only reference one ObjectType and at most, two fields from that ObjectType. */
export const makeCreateCalculatedAttributeDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      createCalculatedAttributeDefinitionOperation(),
    ),
  );

/** Creates a domain, which is a container for all customer data, such as customer profile attributes, object types, profile keys, and encryption keys. You can create multiple domains, and each domain can have multiple third-party integrations. */
export const makeCreateDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(createDomainOperation()),
  );

/** Creates the layout to view data for a specific domain. This API can only be invoked from the Amazon Connect admin website. */
export const makeCreateDomainLayout = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(createDomainLayoutOperation()),
  );

/** Creates an event stream, which is a subscription to real-time events, such as when profiles are created and updated through Connect Customer Customer Profiles. */
export const makeCreateEventStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(createEventStreamOperation()),
  );

/** Creates an event trigger, which specifies the rules when to perform action based on customer's ingested data. */
export const makeCreateEventTrigger = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(createEventTriggerOperation()),
  );

/** Creates an integration workflow. An integration workflow is an async process which ingests historic data and sets up an integration for ongoing updates. The supported Amazon AppFlow sources are Salesforce, ServiceNow, and Marketo. */
export const makeCreateIntegrationWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      createIntegrationWorkflowOperation(),
    ),
  );

/** Creates a standard profile. */
export const makeCreateProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(createProfileOperation()),
  );

/** Creates a recommender */
export const makeCreateRecommender = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(createRecommenderOperation()),
  );

/** Creates a recommender filter. A recommender filter specifies which items to include or exclude from recommendations. */
export const makeCreateRecommenderFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      createRecommenderFilterOperation(),
    ),
  );

/** Creates a recommender schema. A recommender schema defines the set of data columns available for training recommenders and filters under a domain. */
export const makeCreateRecommenderSchema = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      createRecommenderSchemaOperation(),
    ),
  );

/** Creates a segment definition associated to the given domain. */
export const makeCreateSegmentDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      createSegmentDefinitionOperation(),
    ),
  );

/** Creates a segment estimate query. */
export const makeCreateSegmentEstimate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      createSegmentEstimateOperation(),
    ),
  );

/** Triggers a job to export a segment to a specified destination. */
export const makeCreateSegmentSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      createSegmentSnapshotOperation(),
    ),
  );

/** Creates an Upload job to ingest data for segment imports. The metadata is created for the job with the provided field mapping and unique key. */
export const makeCreateUploadJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(createUploadJobOperation()),
  );

/** Deletes an existing calculated attribute definition. Note that deleting a default calculated attribute is possible, however once deleted, you will be unable to undo that action and will need to recreate it on your own using the CreateCalculatedAttributeDefinition API if you want it back. Success means AWS accepted the request. */
export const makeDeleteCalculatedAttributeDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      deleteCalculatedAttributeDefinitionOperation(),
    ),
  );

/** Deletes a specific domain and all of its customer data, such as customer profile attributes and their related objects. */
export const makeDeleteDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(deleteDomainOperation()),
  );

/** Deletes the layout used to view data for a specific domain. This API can only be invoked from the Amazon Connect admin website. */
export const makeDeleteDomainLayout = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(deleteDomainLayoutOperation()),
  );

/** Delete a DomainObjectType for the given Domain and ObjectType name. Success means AWS accepted the request. */
export const makeDeleteDomainObjectType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      deleteDomainObjectTypeOperation(),
    ),
  );

/** Disables and deletes the specified event stream. Success means AWS accepted the request. */
export const makeDeleteEventStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(deleteEventStreamOperation()),
  );

/** Disable and deletes the Event Trigger. */
export const makeDeleteEventTrigger = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(deleteEventTriggerOperation()),
  );

/** Removes an integration from a specific domain. */
export const makeDeleteIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(deleteIntegrationOperation()),
  );

/** Deletes the standard customer profile and all data pertaining to the profile. */
export const makeDeleteProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(deleteProfileOperation()),
  );

/** Removes a searchable key from a customer profile. */
export const makeDeleteProfileKey = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(deleteProfileKeyOperation()),
  );

/** Removes an object associated with a profile of a given ProfileObjectType. */
export const makeDeleteProfileObject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(deleteProfileObjectOperation()),
  );

/** Removes a ProfileObjectType from a specific domain as well as removes all the ProfileObjects of that type. It also disables integrations from this specific ProfileObjectType. In addition, it scrubs all of the fields of the standard profile that were populated from this ProfileObjectType. */
export const makeDeleteProfileObjectType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      deleteProfileObjectTypeOperation(),
    ),
  );

/** Deletes a recommender. Success means AWS accepted the request. */
export const makeDeleteRecommender = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(deleteRecommenderOperation()),
  );

/** Deletes a recommender filter from a domain. */
export const makeDeleteRecommenderFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      deleteRecommenderFilterOperation(),
    ),
  );

/** Deletes a recommender schema from a domain. Success means AWS accepted the request. */
export const makeDeleteRecommenderSchema = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      deleteRecommenderSchemaOperation(),
    ),
  );

/** Deletes a segment definition from the domain. */
export const makeDeleteSegmentDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      deleteSegmentDefinitionOperation(),
    ),
  );

/** Deletes a segment subscription for membership events. All active event notifications for this segment are stopped. */
export const makeDeleteSegmentSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      deleteSegmentSubscriptionOperation(),
    ),
  );

/** Deletes the specified workflow and all its corresponding resources. This is an async process. Success means AWS accepted the request. */
export const makeDeleteWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(deleteWorkflowOperation()),
  );

/** The process of detecting profile object type mapping by using given objects. */
export const makeDetectProfileObjectType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      detectProfileObjectTypeOperation(),
    ),
  );

/** Disassociates the Amazon Kinesis data stream configured for segment membership events. All active segment subscriptions delivering events to this stream are eventually stopped. */
export const makeDisassociateStreamForSegments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      disassociateStreamForSegmentsOperation(),
    ),
  );

/** Tests the auto-merging settings of your Identity Resolution Job without merging your data. It randomly selects a sample of matching groups from the existing matching results, and applies the automerging settings that you provided. You can then view the number of profiles in the sample, the number of matches, and the number of profiles identified to be merged. This enables you to evaluate the accuracy of the attributes in your matching list. */
export const makeGetAutoMergingPreview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      getAutoMergingPreviewOperation(),
    ),
  );

/** Provides more information on a calculated attribute definition for Customer Profiles. */
export const makeGetCalculatedAttributeDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      getCalculatedAttributeDefinitionOperation(),
    ),
  );

/** Retrieve a calculated attribute for a customer profile. */
export const makeGetCalculatedAttributeForProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      getCalculatedAttributeForProfileOperation(),
    ),
  );

/** Returns information about a specific domain. */
export const makeGetDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getDomainOperation()),
  );

/** Gets the layout to view data for a specific domain. This API can only be invoked from the Amazon Connect admin website. */
export const makeGetDomainLayout = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getDomainLayoutOperation()),
  );

/** Return a DomainObjectType for the input Domain and ObjectType names. */
export const makeGetDomainObjectType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getDomainObjectTypeOperation()),
  );

/** Returns information about the specified event stream in a specific domain. */
export const makeGetEventStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getEventStreamOperation()),
  );

/** Get a specific Event Trigger from the domain. */
export const makeGetEventTrigger = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getEventTriggerOperation()),
  );

/** Returns information about an Identity Resolution Job in a specific domain. */
export const makeGetIdentityResolutionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      getIdentityResolutionJobOperation(),
    ),
  );

/** Returns an integration for a domain. */
export const makeGetIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getIntegrationOperation()),
  );

/** Before calling this API, use CreateDomain or UpdateDomain to enable identity resolution: set Matching to true. */
export const makeGetMatches = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getMatchesOperation()),
  );

/** The GetObjectTypeAttributeValues API delivers statistical insights about attributes within a specific object type, but is exclusively available for domains with data store enabled. This API performs daily calculations to provide statistical information about your attribute values, helping you understand patterns and trends in your data. The statistical calculations are performed once per day, providing a consistent snapshot of your attribute data characteristics. */
export const makeGetObjectTypeAttributeStatistics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      getObjectTypeAttributeStatisticsOperation(),
    ),
  );

/** Returns a history record for a specific profile, for a specific domain. */
export const makeGetProfileHistoryRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      getProfileHistoryRecordOperation(),
    ),
  );

/** Returns the object types for a specific domain. */
export const makeGetProfileObjectType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getProfileObjectTypeOperation()),
  );

/** Returns the template information for a specific object type. */
export const makeGetProfileObjectTypeTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      getProfileObjectTypeTemplateOperation(),
    ),
  );

/** Fetches the recommendations for a profile in the input Customer Profiles domain. Fetches all the profile recommendations */
export const makeGetProfileRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      getProfileRecommendationsOperation(),
    ),
  );

/** Retrieves a recommender. */
export const makeGetRecommender = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getRecommenderOperation()),
  );

/** Retrieves information about a specific recommender filter in a domain. */
export const makeGetRecommenderFilter = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getRecommenderFilterOperation()),
  );

/** Retrieves information about a specific recommender schema in a domain. */
export const makeGetRecommenderSchema = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getRecommenderSchemaOperation()),
  );

/** Gets a segment definition from the domain. */
export const makeGetSegmentDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getSegmentDefinitionOperation()),
  );

/** Gets the result of a segment estimate query. */
export const makeGetSegmentEstimate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getSegmentEstimateOperation()),
  );

/** Determines if the given profiles are within a segment. */
export const makeGetSegmentMembership = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getSegmentMembershipOperation()),
  );

/** Retrieve the latest status of a segment snapshot. */
export const makeGetSegmentSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getSegmentSnapshotOperation()),
  );

/** Returns the current subscription configuration, execution schedule, and status for segment membership events. */
export const makeGetSegmentSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      getSegmentSubscriptionOperation(),
    ),
  );

/** Returns a set of profiles that belong to the same matching group using the matchId or profileId. You can also specify the type of matching that you want for finding similar profiles using either RULE_BASED_MATCHING or ML_BASED_MATCHING. This call returns one page. Use getSimilarProfilesPages to read subsequent pages. */
export const makeGetSimilarProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getSimilarProfilesOperation()),
  );

/** Returns information about the segment membership event stream configured for a specific domain, including the stream state and associated segments. */
export const makeGetStreamForSegments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getStreamForSegmentsOperation()),
  );

/** This API retrieves the details of a specific upload job. */
export const makeGetUploadJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getUploadJobOperation()),
  );

/** This API retrieves the pre-signed URL and client token for uploading the file associated with the upload job. */
export const makeGetUploadJobPath = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getUploadJobPathOperation()),
  );

/** Get details of specified workflow. */
export const makeGetWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getWorkflowOperation()),
  );

/** Get granular list of steps in workflow. */
export const makeGetWorkflowSteps = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getWorkflowStepsOperation()),
  );

/** Lists all of the integrations associated to a specific URI in the AWS account. */
export const makeListAccountIntegrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listAccountIntegrationsOperation(),
    ),
  );

/** Lists calculated attribute definitions for Customer Profiles */
export const makeListCalculatedAttributeDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listCalculatedAttributeDefinitionsOperation(),
    ),
  );

/** Retrieve a list of calculated attributes for a customer profile. */
export const makeListCalculatedAttributesForProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listCalculatedAttributesForProfileOperation(),
    ),
  );

/** Lists the existing layouts that can be used to view data for a specific domain. This API can only be invoked from the Amazon Connect admin website. This call returns one page. Use listDomainLayoutsPages to read subsequent pages. */
export const makeListDomainLayouts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listDomainLayoutsOperation()),
  );

/** List all DomainObjectType(s) in a Customer Profiles domain. This call returns one page. Use listDomainObjectTypesPages to read subsequent pages. */
export const makeListDomainObjectTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listDomainObjectTypesOperation(),
    ),
  );

/** Returns a list of all the domains for an AWS account that have been created. */
export const makeListDomains = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listDomainsOperation()),
  );

/** Returns a list of all the event streams in a specific domain. This call returns one page. Use listEventStreamsPages to read subsequent pages. */
export const makeListEventStreams = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listEventStreamsOperation()),
  );

/** List all Event Triggers under a domain. This call returns one page. Use listEventTriggersPages to read subsequent pages. */
export const makeListEventTriggers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listEventTriggersOperation()),
  );

/** Lists all of the Identity Resolution Jobs in your domain. The response sorts the list by JobStartTime. */
export const makeListIdentityResolutionJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listIdentityResolutionJobsOperation(),
    ),
  );

/** Lists all of the integrations in your domain. */
export const makeListIntegrations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listIntegrationsOperation()),
  );

/** The ListObjectTypeAttributeValues API provides access to the most recent distinct values for any specified attribute, making it valuable for real-time data validation and consistency checks within your object types. This API works across domain, supporting both custom and standard object types. The API accepts the object type name, attribute name, and domain name as input parameters and returns values up to the storage limit of approximately 350KB. */
export const makeListObjectTypeAttributeValues = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listObjectTypeAttributeValuesOperation(),
    ),
  );

/** Fetch the possible attribute values given the attribute name. This call returns one page. Use listObjectTypeAttributesPages to read subsequent pages. */
export const makeListObjectTypeAttributes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listObjectTypeAttributesOperation(),
    ),
  );

/** Fetch the possible attribute values given the attribute name. */
export const makeListProfileAttributeValues = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listProfileAttributeValuesOperation(),
    ),
  );

/** Returns a list of history records for a specific profile, for a specific domain. */
export const makeListProfileHistoryRecords = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listProfileHistoryRecordsOperation(),
    ),
  );

/** Lists all of the template information for object types. */
export const makeListProfileObjectTypeTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listProfileObjectTypeTemplatesOperation(),
    ),
  );

/** Lists all of the templates available within the service. */
export const makeListProfileObjectTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listProfileObjectTypesOperation(),
    ),
  );

/** Returns a list of objects associated with a profile of a given ProfileObjectType. */
export const makeListProfileObjects = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listProfileObjectsOperation()),
  );

/** Returns a list of recommender filters in the specified domain. This call returns one page. Use listRecommenderFiltersPages to read subsequent pages. */
export const makeListRecommenderFilters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listRecommenderFiltersOperation(),
    ),
  );

/** Returns a list of available recommender recipes that can be used to create recommenders. This call returns one page. Use listRecommenderRecipesPages to read subsequent pages. */
export const makeListRecommenderRecipes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listRecommenderRecipesOperation(),
    ),
  );

/** Returns a list of recommender schemas in the specified domain. This call returns one page. Use listRecommenderSchemasPages to read subsequent pages. */
export const makeListRecommenderSchemas = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listRecommenderSchemasOperation(),
    ),
  );

/** Returns a list of recommenders in the specified domain. This call returns one page. Use listRecommendersPages to read subsequent pages. */
export const makeListRecommenders = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listRecommendersOperation()),
  );

/** Returns a set of MatchIds that belong to the given domain. This call returns one page. Use listRuleBasedMatchesPages to read subsequent pages. */
export const makeListRuleBasedMatches = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listRuleBasedMatchesOperation()),
  );

/** Lists all segment definitions under a domain. This call returns one page. Use listSegmentDefinitionsPages to read subsequent pages. */
export const makeListSegmentDefinitions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listSegmentDefinitionsOperation(),
    ),
  );

/** Returns the most recent membership events for a segment. Each event represents a profile that entered or exited the segment. This call returns one page. Use listSegmentSubscriptionEventsPages to read subsequent pages. */
export const makeListSegmentSubscriptionEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listSegmentSubscriptionEventsOperation(),
    ),
  );

/** Displays the tags associated with an Amazon Connect Customer Profiles resource. In Connect Customer Profiles, domains, profile object types, and integrations can be tagged. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listTagsForResourceOperation()),
  );

/** This API retrieves a list of upload jobs for the specified domain. This call returns one page. Use listUploadJobsPages to read subsequent pages. */
export const makeListUploadJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listUploadJobsOperation()),
  );

/** Query to list all workflows. */
export const makeListWorkflows = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listWorkflowsOperation()),
  );

/** Runs an AWS Lambda job that does the following: */
export const makeMergeProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(mergeProfilesOperation()),
  );

/** Create/Update a DomainObjectType in a Customer Profiles domain. To create a new DomainObjectType, Data Store needs to be enabled on the Domain. */
export const makePutDomainObjectType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(putDomainObjectTypeOperation()),
  );

/** Adds an integration between the service and a third-party service, which includes Amazon AppFlow and Amazon Connect. */
export const makePutIntegration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(putIntegrationOperation()),
  );

/** Adds additional objects to customer profiles of a given ObjectType. */
export const makePutProfileObject = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(putProfileObjectOperation()),
  );

/** Defines a ProfileObjectType. */
export const makePutProfileObjectType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(putProfileObjectTypeOperation()),
  );

/** Creates or updates a segment subscription for membership events. When a subscription is created, an initial snapshot is taken and the system begins monitoring for membership changes. */
export const makePutSegmentSubscription = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      putSegmentSubscriptionOperation(),
    ),
  );

/** Searches for profiles within a specific domain using one or more predefined search keys (e.g., _fullName, _phone, _email, _account, etc.) and/or custom-defined search keys. A search key is a data type pair that consists of a KeyName and Values list. */
export const makeSearchProfiles = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(searchProfilesOperation()),
  );

/** Retrieves recommendations for a profile in a specific domain. The profile is identified using a search key, which consists of a KeyName and a KeyValues list. The KeyName can be a predefined key (for example, _profileId, _phone, _email) or a custom-defined key. */
export const makeSearchRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      searchRecommendationsOperation(),
    ),
  );

/** Starts a recommender that was previously stopped. Starting a recommender resumes its ability to generate recommendations. Success means AWS accepted the request. */
export const makeStartRecommender = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(startRecommenderOperation()),
  );

/** This API starts the processing of an upload job to ingest profile data. Success means AWS accepted the request. */
export const makeStartUploadJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(startUploadJobOperation()),
  );

/** Stops a recommender, suspending its ability to generate recommendations. The recommender can be restarted later using StartRecommender. Success means AWS accepted the request. */
export const makeStopRecommender = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(stopRecommenderOperation()),
  );

/** This API stops the processing of an upload job. Success means AWS accepted the request. */
export const makeStopUploadJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(stopUploadJobOperation()),
  );

/** Assigns one or more tags (key-value pairs) to the specified Amazon Connect Customer Profiles resource. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. In Connect Customer Profiles, domains, profile object types, and integrations can be tagged. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified Amazon Connect Customer Profiles resource. In Connect Customer Profiles, domains, profile object types, and integrations can be tagged. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(untagResourceOperation()),
  );

/** Updates an existing calculated attribute definition. When updating the Conditions, note that increasing the date range of a calculated attribute will not trigger inclusion of historical data greater than the current date range. */
export const makeUpdateCalculatedAttributeDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      updateCalculatedAttributeDefinitionOperation(),
    ),
  );

/** Updates the properties of a domain, including creating or selecting a dead letter queue or an encryption key. */
export const makeUpdateDomain = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(updateDomainOperation()),
  );

/** Updates the layout used to view data for a specific domain. This API can only be invoked from the Amazon Connect admin website. */
export const makeUpdateDomainLayout = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(updateDomainLayoutOperation()),
  );

/** Update the properties of an Event Trigger. */
export const makeUpdateEventTrigger = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(updateEventTriggerOperation()),
  );

/** Updates the properties of a profile. The ProfileId is required for updating a customer profile. */
export const makeUpdateProfile = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(updateProfileOperation()),
  );

/** Updates the properties of an existing recommender, allowing you to modify its configuration and description. */
export const makeUpdateRecommender = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(updateRecommenderOperation()),
  );

/** The makeCustomerProfilesClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCustomerProfilesClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(customerProfilesService);
    const bindOperationPages = aws.bindOperationPages(customerProfilesService);
    const getSimilarProfilesOperationDefinition = getSimilarProfilesOperation();
    const listDomainLayoutsOperationDefinition = listDomainLayoutsOperation();
    const listDomainObjectTypesOperationDefinition =
      listDomainObjectTypesOperation();
    const listEventStreamsOperationDefinition = listEventStreamsOperation();
    const listEventTriggersOperationDefinition = listEventTriggersOperation();
    const listObjectTypeAttributesOperationDefinition =
      listObjectTypeAttributesOperation();
    const listRecommenderFiltersOperationDefinition =
      listRecommenderFiltersOperation();
    const listRecommenderRecipesOperationDefinition =
      listRecommenderRecipesOperation();
    const listRecommenderSchemasOperationDefinition =
      listRecommenderSchemasOperation();
    const listRecommendersOperationDefinition = listRecommendersOperation();
    const listRuleBasedMatchesOperationDefinition =
      listRuleBasedMatchesOperation();
    const listSegmentDefinitionsOperationDefinition =
      listSegmentDefinitionsOperation();
    const listSegmentSubscriptionEventsOperationDefinition =
      listSegmentSubscriptionEventsOperation();
    const listUploadJobsOperationDefinition = listUploadJobsOperation();
    return {
      /** Associates a new key value with a specific profile, such as a Contact Record ContactId. */
      addProfileKey: bindOperation(addProfileKeyOperation()),
      /** Associates an Amazon Kinesis data stream to receive segment membership events for a given domain. This is a domain-level configuration that applies to all segment subscriptions within the domain. A domain can have only one associated stream at a time. Success means AWS accepted the request. */
      associateStreamForSegments: bindOperation(
        associateStreamForSegmentsOperation(),
      ),
      /** Fetch the possible attribute values given the attribute name. */
      batchGetCalculatedAttributeForProfile: bindOperation(
        batchGetCalculatedAttributeForProfileOperation(),
      ),
      /** Get a batch of profiles. */
      batchGetProfile: bindOperation(batchGetProfileOperation()),
      /** Adds multiple profile objects to a domain of a given ObjectType in a single API call. */
      batchPutProfileObject: bindOperation(batchPutProfileObjectOperation()),
      /** Creates a new calculated attribute definition. After creation, new object data ingested into Customer Profiles will be included in the calculated attribute, which can be retrieved for a profile using the GetCalculatedAttributeForProfile API. Defining a calculated attribute makes it available for all profiles within a domain. Each calculated attribute can only reference one ObjectType and at most, two fields from that ObjectType. */
      createCalculatedAttributeDefinition: bindOperation(
        createCalculatedAttributeDefinitionOperation(),
      ),
      /** Creates a domain, which is a container for all customer data, such as customer profile attributes, object types, profile keys, and encryption keys. You can create multiple domains, and each domain can have multiple third-party integrations. */
      createDomain: bindOperation(createDomainOperation()),
      /** Creates the layout to view data for a specific domain. This API can only be invoked from the Amazon Connect admin website. */
      createDomainLayout: bindOperation(createDomainLayoutOperation()),
      /** Creates an event stream, which is a subscription to real-time events, such as when profiles are created and updated through Connect Customer Customer Profiles. */
      createEventStream: bindOperation(createEventStreamOperation()),
      /** Creates an event trigger, which specifies the rules when to perform action based on customer's ingested data. */
      createEventTrigger: bindOperation(createEventTriggerOperation()),
      /** Creates an integration workflow. An integration workflow is an async process which ingests historic data and sets up an integration for ongoing updates. The supported Amazon AppFlow sources are Salesforce, ServiceNow, and Marketo. */
      createIntegrationWorkflow: bindOperation(
        createIntegrationWorkflowOperation(),
      ),
      /** Creates a standard profile. */
      createProfile: bindOperation(createProfileOperation()),
      /** Creates a recommender */
      createRecommender: bindOperation(createRecommenderOperation()),
      /** Creates a recommender filter. A recommender filter specifies which items to include or exclude from recommendations. */
      createRecommenderFilter: bindOperation(
        createRecommenderFilterOperation(),
      ),
      /** Creates a recommender schema. A recommender schema defines the set of data columns available for training recommenders and filters under a domain. */
      createRecommenderSchema: bindOperation(
        createRecommenderSchemaOperation(),
      ),
      /** Creates a segment definition associated to the given domain. */
      createSegmentDefinition: bindOperation(
        createSegmentDefinitionOperation(),
      ),
      /** Creates a segment estimate query. */
      createSegmentEstimate: bindOperation(createSegmentEstimateOperation()),
      /** Triggers a job to export a segment to a specified destination. */
      createSegmentSnapshot: bindOperation(createSegmentSnapshotOperation()),
      /** Creates an Upload job to ingest data for segment imports. The metadata is created for the job with the provided field mapping and unique key. */
      createUploadJob: bindOperation(createUploadJobOperation()),
      /** Deletes an existing calculated attribute definition. Note that deleting a default calculated attribute is possible, however once deleted, you will be unable to undo that action and will need to recreate it on your own using the CreateCalculatedAttributeDefinition API if you want it back. Success means AWS accepted the request. */
      deleteCalculatedAttributeDefinition: bindOperation(
        deleteCalculatedAttributeDefinitionOperation(),
      ),
      /** Deletes a specific domain and all of its customer data, such as customer profile attributes and their related objects. */
      deleteDomain: bindOperation(deleteDomainOperation()),
      /** Deletes the layout used to view data for a specific domain. This API can only be invoked from the Amazon Connect admin website. */
      deleteDomainLayout: bindOperation(deleteDomainLayoutOperation()),
      /** Delete a DomainObjectType for the given Domain and ObjectType name. Success means AWS accepted the request. */
      deleteDomainObjectType: bindOperation(deleteDomainObjectTypeOperation()),
      /** Disables and deletes the specified event stream. Success means AWS accepted the request. */
      deleteEventStream: bindOperation(deleteEventStreamOperation()),
      /** Disable and deletes the Event Trigger. */
      deleteEventTrigger: bindOperation(deleteEventTriggerOperation()),
      /** Removes an integration from a specific domain. */
      deleteIntegration: bindOperation(deleteIntegrationOperation()),
      /** Deletes the standard customer profile and all data pertaining to the profile. */
      deleteProfile: bindOperation(deleteProfileOperation()),
      /** Removes a searchable key from a customer profile. */
      deleteProfileKey: bindOperation(deleteProfileKeyOperation()),
      /** Removes an object associated with a profile of a given ProfileObjectType. */
      deleteProfileObject: bindOperation(deleteProfileObjectOperation()),
      /** Removes a ProfileObjectType from a specific domain as well as removes all the ProfileObjects of that type. It also disables integrations from this specific ProfileObjectType. In addition, it scrubs all of the fields of the standard profile that were populated from this ProfileObjectType. */
      deleteProfileObjectType: bindOperation(
        deleteProfileObjectTypeOperation(),
      ),
      /** Deletes a recommender. Success means AWS accepted the request. */
      deleteRecommender: bindOperation(deleteRecommenderOperation()),
      /** Deletes a recommender filter from a domain. */
      deleteRecommenderFilter: bindOperation(
        deleteRecommenderFilterOperation(),
      ),
      /** Deletes a recommender schema from a domain. Success means AWS accepted the request. */
      deleteRecommenderSchema: bindOperation(
        deleteRecommenderSchemaOperation(),
      ),
      /** Deletes a segment definition from the domain. */
      deleteSegmentDefinition: bindOperation(
        deleteSegmentDefinitionOperation(),
      ),
      /** Deletes a segment subscription for membership events. All active event notifications for this segment are stopped. */
      deleteSegmentSubscription: bindOperation(
        deleteSegmentSubscriptionOperation(),
      ),
      /** Deletes the specified workflow and all its corresponding resources. This is an async process. Success means AWS accepted the request. */
      deleteWorkflow: bindOperation(deleteWorkflowOperation()),
      /** The process of detecting profile object type mapping by using given objects. */
      detectProfileObjectType: bindOperation(
        detectProfileObjectTypeOperation(),
      ),
      /** Disassociates the Amazon Kinesis data stream configured for segment membership events. All active segment subscriptions delivering events to this stream are eventually stopped. */
      disassociateStreamForSegments: bindOperation(
        disassociateStreamForSegmentsOperation(),
      ),
      /** Tests the auto-merging settings of your Identity Resolution Job without merging your data. It randomly selects a sample of matching groups from the existing matching results, and applies the automerging settings that you provided. You can then view the number of profiles in the sample, the number of matches, and the number of profiles identified to be merged. This enables you to evaluate the accuracy of the attributes in your matching list. */
      getAutoMergingPreview: bindOperation(getAutoMergingPreviewOperation()),
      /** Provides more information on a calculated attribute definition for Customer Profiles. */
      getCalculatedAttributeDefinition: bindOperation(
        getCalculatedAttributeDefinitionOperation(),
      ),
      /** Retrieve a calculated attribute for a customer profile. */
      getCalculatedAttributeForProfile: bindOperation(
        getCalculatedAttributeForProfileOperation(),
      ),
      /** Returns information about a specific domain. */
      getDomain: bindOperation(getDomainOperation()),
      /** Gets the layout to view data for a specific domain. This API can only be invoked from the Amazon Connect admin website. */
      getDomainLayout: bindOperation(getDomainLayoutOperation()),
      /** Return a DomainObjectType for the input Domain and ObjectType names. */
      getDomainObjectType: bindOperation(getDomainObjectTypeOperation()),
      /** Returns information about the specified event stream in a specific domain. */
      getEventStream: bindOperation(getEventStreamOperation()),
      /** Get a specific Event Trigger from the domain. */
      getEventTrigger: bindOperation(getEventTriggerOperation()),
      /** Returns information about an Identity Resolution Job in a specific domain. */
      getIdentityResolutionJob: bindOperation(
        getIdentityResolutionJobOperation(),
      ),
      /** Returns an integration for a domain. */
      getIntegration: bindOperation(getIntegrationOperation()),
      /** Before calling this API, use CreateDomain or UpdateDomain to enable identity resolution: set Matching to true. */
      getMatches: bindOperation(getMatchesOperation()),
      /** The GetObjectTypeAttributeValues API delivers statistical insights about attributes within a specific object type, but is exclusively available for domains with data store enabled. This API performs daily calculations to provide statistical information about your attribute values, helping you understand patterns and trends in your data. The statistical calculations are performed once per day, providing a consistent snapshot of your attribute data characteristics. */
      getObjectTypeAttributeStatistics: bindOperation(
        getObjectTypeAttributeStatisticsOperation(),
      ),
      /** Returns a history record for a specific profile, for a specific domain. */
      getProfileHistoryRecord: bindOperation(
        getProfileHistoryRecordOperation(),
      ),
      /** Returns the object types for a specific domain. */
      getProfileObjectType: bindOperation(getProfileObjectTypeOperation()),
      /** Returns the template information for a specific object type. */
      getProfileObjectTypeTemplate: bindOperation(
        getProfileObjectTypeTemplateOperation(),
      ),
      /** Fetches the recommendations for a profile in the input Customer Profiles domain. Fetches all the profile recommendations */
      getProfileRecommendations: bindOperation(
        getProfileRecommendationsOperation(),
      ),
      /** Retrieves a recommender. */
      getRecommender: bindOperation(getRecommenderOperation()),
      /** Retrieves information about a specific recommender filter in a domain. */
      getRecommenderFilter: bindOperation(getRecommenderFilterOperation()),
      /** Retrieves information about a specific recommender schema in a domain. */
      getRecommenderSchema: bindOperation(getRecommenderSchemaOperation()),
      /** Gets a segment definition from the domain. */
      getSegmentDefinition: bindOperation(getSegmentDefinitionOperation()),
      /** Gets the result of a segment estimate query. */
      getSegmentEstimate: bindOperation(getSegmentEstimateOperation()),
      /** Determines if the given profiles are within a segment. */
      getSegmentMembership: bindOperation(getSegmentMembershipOperation()),
      /** Retrieve the latest status of a segment snapshot. */
      getSegmentSnapshot: bindOperation(getSegmentSnapshotOperation()),
      /** Returns the current subscription configuration, execution schedule, and status for segment membership events. */
      getSegmentSubscription: bindOperation(getSegmentSubscriptionOperation()),
      /** Returns a set of profiles that belong to the same matching group using the matchId or profileId. You can also specify the type of matching that you want for finding similar profiles using either RULE_BASED_MATCHING or ML_BASED_MATCHING. This call returns one page. Use getSimilarProfilesPages to read subsequent pages. */
      getSimilarProfiles: bindOperation(getSimilarProfilesOperationDefinition),
      /** Returns information about the segment membership event stream configured for a specific domain, including the stream state and associated segments. */
      getStreamForSegments: bindOperation(getStreamForSegmentsOperation()),
      /** This API retrieves the details of a specific upload job. */
      getUploadJob: bindOperation(getUploadJobOperation()),
      /** This API retrieves the pre-signed URL and client token for uploading the file associated with the upload job. */
      getUploadJobPath: bindOperation(getUploadJobPathOperation()),
      /** Get details of specified workflow. */
      getWorkflow: bindOperation(getWorkflowOperation()),
      /** Get granular list of steps in workflow. */
      getWorkflowSteps: bindOperation(getWorkflowStepsOperation()),
      /** Lists all of the integrations associated to a specific URI in the AWS account. */
      listAccountIntegrations: bindOperation(
        listAccountIntegrationsOperation(),
      ),
      /** Lists calculated attribute definitions for Customer Profiles */
      listCalculatedAttributeDefinitions: bindOperation(
        listCalculatedAttributeDefinitionsOperation(),
      ),
      /** Retrieve a list of calculated attributes for a customer profile. */
      listCalculatedAttributesForProfile: bindOperation(
        listCalculatedAttributesForProfileOperation(),
      ),
      /** Lists the existing layouts that can be used to view data for a specific domain. This API can only be invoked from the Amazon Connect admin website. This call returns one page. Use listDomainLayoutsPages to read subsequent pages. */
      listDomainLayouts: bindOperation(listDomainLayoutsOperationDefinition),
      /** List all DomainObjectType(s) in a Customer Profiles domain. This call returns one page. Use listDomainObjectTypesPages to read subsequent pages. */
      listDomainObjectTypes: bindOperation(
        listDomainObjectTypesOperationDefinition,
      ),
      /** Returns a list of all the domains for an AWS account that have been created. */
      listDomains: bindOperation(listDomainsOperation()),
      /** Returns a list of all the event streams in a specific domain. This call returns one page. Use listEventStreamsPages to read subsequent pages. */
      listEventStreams: bindOperation(listEventStreamsOperationDefinition),
      /** List all Event Triggers under a domain. This call returns one page. Use listEventTriggersPages to read subsequent pages. */
      listEventTriggers: bindOperation(listEventTriggersOperationDefinition),
      /** Lists all of the Identity Resolution Jobs in your domain. The response sorts the list by JobStartTime. */
      listIdentityResolutionJobs: bindOperation(
        listIdentityResolutionJobsOperation(),
      ),
      /** Lists all of the integrations in your domain. */
      listIntegrations: bindOperation(listIntegrationsOperation()),
      /** The ListObjectTypeAttributeValues API provides access to the most recent distinct values for any specified attribute, making it valuable for real-time data validation and consistency checks within your object types. This API works across domain, supporting both custom and standard object types. The API accepts the object type name, attribute name, and domain name as input parameters and returns values up to the storage limit of approximately 350KB. */
      listObjectTypeAttributeValues: bindOperation(
        listObjectTypeAttributeValuesOperation(),
      ),
      /** Fetch the possible attribute values given the attribute name. This call returns one page. Use listObjectTypeAttributesPages to read subsequent pages. */
      listObjectTypeAttributes: bindOperation(
        listObjectTypeAttributesOperationDefinition,
      ),
      /** Fetch the possible attribute values given the attribute name. */
      listProfileAttributeValues: bindOperation(
        listProfileAttributeValuesOperation(),
      ),
      /** Returns a list of history records for a specific profile, for a specific domain. */
      listProfileHistoryRecords: bindOperation(
        listProfileHistoryRecordsOperation(),
      ),
      /** Lists all of the template information for object types. */
      listProfileObjectTypeTemplates: bindOperation(
        listProfileObjectTypeTemplatesOperation(),
      ),
      /** Lists all of the templates available within the service. */
      listProfileObjectTypes: bindOperation(listProfileObjectTypesOperation()),
      /** Returns a list of objects associated with a profile of a given ProfileObjectType. */
      listProfileObjects: bindOperation(listProfileObjectsOperation()),
      /** Returns a list of recommender filters in the specified domain. This call returns one page. Use listRecommenderFiltersPages to read subsequent pages. */
      listRecommenderFilters: bindOperation(
        listRecommenderFiltersOperationDefinition,
      ),
      /** Returns a list of available recommender recipes that can be used to create recommenders. This call returns one page. Use listRecommenderRecipesPages to read subsequent pages. */
      listRecommenderRecipes: bindOperation(
        listRecommenderRecipesOperationDefinition,
      ),
      /** Returns a list of recommender schemas in the specified domain. This call returns one page. Use listRecommenderSchemasPages to read subsequent pages. */
      listRecommenderSchemas: bindOperation(
        listRecommenderSchemasOperationDefinition,
      ),
      /** Returns a list of recommenders in the specified domain. This call returns one page. Use listRecommendersPages to read subsequent pages. */
      listRecommenders: bindOperation(listRecommendersOperationDefinition),
      /** Returns a set of MatchIds that belong to the given domain. This call returns one page. Use listRuleBasedMatchesPages to read subsequent pages. */
      listRuleBasedMatches: bindOperation(
        listRuleBasedMatchesOperationDefinition,
      ),
      /** Lists all segment definitions under a domain. This call returns one page. Use listSegmentDefinitionsPages to read subsequent pages. */
      listSegmentDefinitions: bindOperation(
        listSegmentDefinitionsOperationDefinition,
      ),
      /** Returns the most recent membership events for a segment. Each event represents a profile that entered or exited the segment. This call returns one page. Use listSegmentSubscriptionEventsPages to read subsequent pages. */
      listSegmentSubscriptionEvents: bindOperation(
        listSegmentSubscriptionEventsOperationDefinition,
      ),
      /** Displays the tags associated with an Amazon Connect Customer Profiles resource. In Connect Customer Profiles, domains, profile object types, and integrations can be tagged. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** This API retrieves a list of upload jobs for the specified domain. This call returns one page. Use listUploadJobsPages to read subsequent pages. */
      listUploadJobs: bindOperation(listUploadJobsOperationDefinition),
      /** Query to list all workflows. */
      listWorkflows: bindOperation(listWorkflowsOperation()),
      /** Runs an AWS Lambda job that does the following: */
      mergeProfiles: bindOperation(mergeProfilesOperation()),
      /** Create/Update a DomainObjectType in a Customer Profiles domain. To create a new DomainObjectType, Data Store needs to be enabled on the Domain. */
      putDomainObjectType: bindOperation(putDomainObjectTypeOperation()),
      /** Adds an integration between the service and a third-party service, which includes Amazon AppFlow and Amazon Connect. */
      putIntegration: bindOperation(putIntegrationOperation()),
      /** Adds additional objects to customer profiles of a given ObjectType. */
      putProfileObject: bindOperation(putProfileObjectOperation()),
      /** Defines a ProfileObjectType. */
      putProfileObjectType: bindOperation(putProfileObjectTypeOperation()),
      /** Creates or updates a segment subscription for membership events. When a subscription is created, an initial snapshot is taken and the system begins monitoring for membership changes. */
      putSegmentSubscription: bindOperation(putSegmentSubscriptionOperation()),
      /** Searches for profiles within a specific domain using one or more predefined search keys (e.g., _fullName, _phone, _email, _account, etc.) and/or custom-defined search keys. A search key is a data type pair that consists of a KeyName and Values list. */
      searchProfiles: bindOperation(searchProfilesOperation()),
      /** Retrieves recommendations for a profile in a specific domain. The profile is identified using a search key, which consists of a KeyName and a KeyValues list. The KeyName can be a predefined key (for example, _profileId, _phone, _email) or a custom-defined key. */
      searchRecommendations: bindOperation(searchRecommendationsOperation()),
      /** Starts a recommender that was previously stopped. Starting a recommender resumes its ability to generate recommendations. Success means AWS accepted the request. */
      startRecommender: bindOperation(startRecommenderOperation()),
      /** This API starts the processing of an upload job to ingest profile data. Success means AWS accepted the request. */
      startUploadJob: bindOperation(startUploadJobOperation()),
      /** Stops a recommender, suspending its ability to generate recommendations. The recommender can be restarted later using StartRecommender. Success means AWS accepted the request. */
      stopRecommender: bindOperation(stopRecommenderOperation()),
      /** This API stops the processing of an upload job. Success means AWS accepted the request. */
      stopUploadJob: bindOperation(stopUploadJobOperation()),
      /** Assigns one or more tags (key-value pairs) to the specified Amazon Connect Customer Profiles resource. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. In Connect Customer Profiles, domains, profile object types, and integrations can be tagged. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from the specified Amazon Connect Customer Profiles resource. In Connect Customer Profiles, domains, profile object types, and integrations can be tagged. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing calculated attribute definition. When updating the Conditions, note that increasing the date range of a calculated attribute will not trigger inclusion of historical data greater than the current date range. */
      updateCalculatedAttributeDefinition: bindOperation(
        updateCalculatedAttributeDefinitionOperation(),
      ),
      /** Updates the properties of a domain, including creating or selecting a dead letter queue or an encryption key. */
      updateDomain: bindOperation(updateDomainOperation()),
      /** Updates the layout used to view data for a specific domain. This API can only be invoked from the Amazon Connect admin website. */
      updateDomainLayout: bindOperation(updateDomainLayoutOperation()),
      /** Update the properties of an Event Trigger. */
      updateEventTrigger: bindOperation(updateEventTriggerOperation()),
      /** Updates the properties of a profile. The ProfileId is required for updating a customer profile. */
      updateProfile: bindOperation(updateProfileOperation()),
      /** Updates the properties of an existing recommender, allowing you to modify its configuration and description. */
      updateRecommender: bindOperation(updateRecommenderOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      getSimilarProfilesPages: bindOperationPages(
        getSimilarProfilesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainLayoutsPages: bindOperationPages(
        listDomainLayoutsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDomainObjectTypesPages: bindOperationPages(
        listDomainObjectTypesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEventStreamsPages: bindOperationPages(
        listEventStreamsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listEventTriggersPages: bindOperationPages(
        listEventTriggersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listObjectTypeAttributesPages: bindOperationPages(
        listObjectTypeAttributesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommenderFiltersPages: bindOperationPages(
        listRecommenderFiltersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommenderRecipesPages: bindOperationPages(
        listRecommenderRecipesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommenderSchemasPages: bindOperationPages(
        listRecommenderSchemasOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommendersPages: bindOperationPages(
        listRecommendersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRuleBasedMatchesPages: bindOperationPages(
        listRuleBasedMatchesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSegmentDefinitionsPages: bindOperationPages(
        listSegmentDefinitionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSegmentSubscriptionEventsPages: bindOperationPages(
        listSegmentSubscriptionEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUploadJobsPages: bindOperationPages(
        listUploadJobsOperationDefinition,
      ),
    };
  },
);
