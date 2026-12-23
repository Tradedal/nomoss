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
  AddProfileKeyRequest,
  AddProfileKeyResponseContent,
  AssociateStreamForSegmentsRequest,
  BadRequestException,
  BatchGetCalculatedAttributeForProfileRequest,
  BatchGetCalculatedAttributeForProfileResponseContent,
  BatchGetIntentForProfileRequest,
  BatchGetIntentForProfileResponseContent,
  BatchGetProfileRequest,
  BatchGetProfileResponseContent,
  BatchPutProfileObjectRequest,
  BatchPutProfileObjectResponseContent,
  ConflictException,
  CreateCalculatedAttributeDefinitionRequest,
  CreateCalculatedAttributeDefinitionResponseContent,
  CreateDomainLayoutRequest,
  CreateDomainLayoutResponseContent,
  CreateDomainReplicaDefinitionRequest,
  CreateDomainReplicaDefinitionResponseContent,
  CreateDomainRequest,
  CreateDomainResponseContent,
  CreateEventStreamRequest,
  CreateEventStreamResponseContent,
  CreateEventTriggerRequest,
  CreateEventTriggerResponseContent,
  CreateIntegrationWorkflowRequest,
  CreateIntegrationWorkflowResponseContent,
  CreateProfileRequest,
  CreateProfileResponseContent,
  CreateRecommenderFilterRequest,
  CreateRecommenderFilterResponseContent,
  CreateRecommenderRequest,
  CreateRecommenderResponseContent,
  CreateRecommenderSchemaRequest,
  CreateRecommenderSchemaResponseContent,
  CreateSegmentDefinitionRequest,
  CreateSegmentDefinitionResponseContent,
  CreateSegmentEstimateRequest,
  CreateSegmentEstimateResponse,
  CreateSegmentSnapshotRequest,
  CreateSegmentSnapshotResponseContent,
  CreateUploadJobRequest,
  CreateUploadJobResponseContent,
  DeleteCalculatedAttributeDefinitionRequest,
  DeleteDomainLayoutRequest,
  DeleteDomainLayoutResponseContent,
  DeleteDomainObjectTypeRequest,
  DeleteDomainRequest,
  DeleteDomainResponseContent,
  DeleteEventStreamRequest,
  DeleteEventTriggerRequest,
  DeleteEventTriggerResponseContent,
  DeleteIntegrationRequest,
  DeleteIntegrationResponseContent,
  DeleteIntentDefinitionRequest,
  DeleteProfileKeyRequest,
  DeleteProfileKeyResponseContent,
  DeleteProfileObjectRequest,
  DeleteProfileObjectResponseContent,
  DeleteProfileObjectTypeRequest,
  DeleteProfileObjectTypeResponseContent,
  DeleteProfileRequest,
  DeleteProfileResponseContent,
  DeleteRecommenderFilterRequest,
  DeleteRecommenderFilterResponseContent,
  DeleteRecommenderRequest,
  DeleteRecommenderSchemaRequest,
  DeleteSegmentDefinitionRequest,
  DeleteSegmentDefinitionResponseContent,
  DeleteSegmentSubscriptionRequest,
  DeleteSegmentSubscriptionResponseContent,
  DeleteWorkflowRequest,
  DetectProfileObjectTypeRequest,
  DetectProfileObjectTypeResponseContent,
  DisassociateStreamForSegmentsRequest,
  DisassociateStreamForSegmentsResponseContent,
  GetAutoMergingPreviewRequest,
  GetAutoMergingPreviewResponseContent,
  GetCalculatedAttributeDefinitionRequest,
  GetCalculatedAttributeDefinitionResponseContent,
  GetCalculatedAttributeForProfileRequest,
  GetCalculatedAttributeForProfileResponseContent,
  GetDomainLayoutRequest,
  GetDomainLayoutResponseContent,
  GetDomainObjectTypeRequest,
  GetDomainObjectTypeResponseContent,
  GetDomainReplicaDefinitionRequest,
  GetDomainReplicaDefinitionResponseContent,
  GetDomainRequest,
  GetDomainResponseContent,
  GetEventStreamRequest,
  GetEventStreamResponseContent,
  GetEventTriggerRequest,
  GetEventTriggerResponseContent,
  GetIdentityResolutionJobRequest,
  GetIdentityResolutionJobResponseContent,
  GetIntegrationRequest,
  GetIntegrationResponseContent,
  GetIntentDefinitionRequest,
  GetIntentDefinitionResponseContent,
  GetMatchesRequest,
  GetMatchesResponseContent,
  GetObjectTypeAttributeStatisticsRequest,
  GetObjectTypeAttributeStatisticsResponseContent,
  GetProfileHistoryRecordRequest,
  GetProfileHistoryRecordResponseContent,
  GetProfileObjectTypeRequest,
  GetProfileObjectTypeResponseContent,
  GetProfileObjectTypeTemplateRequest,
  GetProfileObjectTypeTemplateResponseContent,
  GetProfileRecommendationsRequest,
  GetProfileRecommendationsResponseContent,
  GetRecommenderFilterRequest,
  GetRecommenderFilterResponseContent,
  GetRecommenderRequest,
  GetRecommenderResponseContent,
  GetRecommenderSchemaRequest,
  GetRecommenderSchemaResponseContent,
  GetSegmentDefinitionRequest,
  GetSegmentDefinitionResponseContent,
  GetSegmentEstimateRequest,
  GetSegmentEstimateResponse,
  GetSegmentMembershipRequest,
  GetSegmentMembershipResponseContent,
  GetSegmentSnapshotRequest,
  GetSegmentSnapshotResponseContent,
  GetSegmentSubscriptionRequest,
  GetSegmentSubscriptionResponseContent,
  GetSimilarProfilesRequest,
  GetSimilarProfilesResponseContent,
  GetStreamForSegmentsRequest,
  GetStreamForSegmentsResponseContent,
  GetUploadJobPathRequest,
  GetUploadJobPathResponseContent,
  GetUploadJobRequest,
  GetUploadJobResponseContent,
  GetWorkflowRequest,
  GetWorkflowResponseContent,
  GetWorkflowStepsRequest,
  GetWorkflowStepsResponseContent,
  InternalServerException,
  ListAccountIntegrationsRequest,
  ListAccountIntegrationsResponseContent,
  ListCalculatedAttributeDefinitionsRequest,
  ListCalculatedAttributeDefinitionsResponseContent,
  ListCalculatedAttributesForProfileRequest,
  ListCalculatedAttributesForProfileResponseContent,
  ListDomainLayoutsRequest,
  ListDomainLayoutsResponseContent,
  ListDomainObjectTypesRequest,
  ListDomainObjectTypesResponseContent,
  ListDomainReplicaDefinitionsRequest,
  ListDomainReplicaDefinitionsResponseContent,
  ListDomainsRequest,
  ListDomainsResponseContent,
  ListEventStreamsRequest,
  ListEventStreamsResponseContent,
  ListEventTriggersRequest,
  ListEventTriggersResponseContent,
  ListIdentityResolutionJobsRequest,
  ListIdentityResolutionJobsResponseContent,
  ListIntegrationsRequest,
  ListIntegrationsResponseContent,
  ListIntentTypesRequest,
  ListIntentTypesResponseContent,
  ListObjectTypeAttributesRequest,
  ListObjectTypeAttributesResponseContent,
  ListObjectTypeAttributeValuesRequest,
  ListObjectTypeAttributeValuesResponseContent,
  ListProfileHistoryRecordsRequest,
  ListProfileHistoryRecordsResponseContent,
  ListProfileObjectsRequest,
  ListProfileObjectsResponseContent,
  ListProfileObjectTypesRequest,
  ListProfileObjectTypesResponseContent,
  ListProfileObjectTypeTemplatesRequest,
  ListProfileObjectTypeTemplatesResponseContent,
  ListRecommenderFiltersRequest,
  ListRecommenderFiltersResponseContent,
  ListRecommenderRecipesRequest,
  ListRecommenderRecipesResponseContent,
  ListRecommenderSchemasRequest,
  ListRecommenderSchemasResponseContent,
  ListRecommendersRequest,
  ListRecommendersResponseContent,
  ListRuleBasedMatchesRequest,
  ListRuleBasedMatchesResponseContent,
  ListSegmentDefinitionsRequest,
  ListSegmentDefinitionsResponseContent,
  ListSegmentSubscriptionEventsRequest,
  ListSegmentSubscriptionEventsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListUploadJobsRequest,
  ListUploadJobsResponseContent,
  ListWorkflowsRequest,
  ListWorkflowsResponseContent,
  MergeProfilesRequest,
  MergeProfilesResponseContent,
  ProfileAttributeValuesRequest,
  ProfileAttributeValuesResponse,
  PutDomainObjectTypeRequest,
  PutDomainObjectTypeResponseContent,
  PutIntegrationRequest,
  PutIntegrationResponseContent,
  PutIntentDefinitionRequest,
  PutIntentDefinitionResponseContent,
  PutProfileObjectRequest,
  PutProfileObjectResponseContent,
  PutProfileObjectTypeRequest,
  PutProfileObjectTypeResponseContent,
  PutSegmentSubscriptionRequest,
  PutSegmentSubscriptionResponseContent,
  ResourceNotFoundException,
  SearchProfilesRequest,
  SearchProfilesResponseContent,
  SearchRecommendationsRequest,
  SearchRecommendationsResponseContent,
  StartRecommenderRequest,
  StartUploadJobRequest,
  StopRecommenderRequest,
  StopUploadJobRequest,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateCalculatedAttributeDefinitionRequest,
  UpdateCalculatedAttributeDefinitionResponseContent,
  UpdateDomainLayoutRequest,
  UpdateDomainLayoutResponseContent,
  UpdateDomainReplicaDefinitionRequest,
  UpdateDomainReplicaDefinitionResponseContent,
  UpdateDomainRequest,
  UpdateDomainResponseContent,
  UpdateEventTriggerRequest,
  UpdateEventTriggerResponseContent,
  UpdateProfileRequest,
  UpdateProfileResponseContent,
  UpdateRecommenderRequest,
  UpdateRecommenderResponseContent,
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
  schema: AccessDeniedException,
};

const customerProfilesErrorBadRequestException = {
  name: "BadRequestException",
  retryable: null,
  schema: BadRequestException,
};

const customerProfilesErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const customerProfilesErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const customerProfilesErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const customerProfilesErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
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
      params: AddProfileKeyRequest.mapFields(pick(["DomainName"])),
      payload: AddProfileKeyRequest.mapFields(
        pick(["ProfileId", "KeyName", "Values"]),
      ),
    },
    input: AddProfileKeyRequest,
    output: AddProfileKeyResponseContent,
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
      params: AssociateStreamForSegmentsRequest.mapFields(pick(["DomainName"])),
      payload: AssociateStreamForSegmentsRequest.mapFields(
        pick(["DestinationRoleArn", "DestinationArn"]),
      ),
    },
    input: AssociateStreamForSegmentsRequest,
    output: Empty(200),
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
      params: BatchGetCalculatedAttributeForProfileRequest.mapFields(
        pick(["DomainName", "CalculatedAttributeName"]),
      ),
      payload: BatchGetCalculatedAttributeForProfileRequest.mapFields(
        pick(["ProfileIds", "ConditionOverrides"]),
      ),
    },
    input: BatchGetCalculatedAttributeForProfileRequest,
    output: BatchGetCalculatedAttributeForProfileResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const batchGetIntentForProfileOperation = () =>
  ({
    name: "BatchGetIntentForProfile",
    method: "POST",
    path: "/domains/:DomainName/intents/:IntentDomain/batch-get-for-profile",
    rest: {
      status: 200,
    },
    requestFields: {
      params: BatchGetIntentForProfileRequest.mapFields(
        pick(["IntentDomain", "DomainName"]),
      ),
      payload: BatchGetIntentForProfileRequest.mapFields(
        pick(["KeyName", "Intents", "KeyValues"]),
      ),
    },
    input: BatchGetIntentForProfileRequest,
    output: BatchGetIntentForProfileResponseContent,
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
      params: BatchGetProfileRequest.mapFields(pick(["DomainName"])),
      payload: BatchGetProfileRequest.mapFields(pick(["ProfileIds"])),
    },
    input: BatchGetProfileRequest,
    output: BatchGetProfileResponseContent,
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
      params: BatchPutProfileObjectRequest.mapFields(pick(["DomainName"])),
      payload: BatchPutProfileObjectRequest.mapFields(
        pick(["ObjectTypeName", "Items"]),
      ),
    },
    input: BatchPutProfileObjectRequest,
    output: BatchPutProfileObjectResponseContent,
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
      params: CreateCalculatedAttributeDefinitionRequest.mapFields(
        pick(["DomainName", "CalculatedAttributeName"]),
      ),
      payload: CreateCalculatedAttributeDefinitionRequest.mapFields(
        pick([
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
    input: CreateCalculatedAttributeDefinitionRequest,
    output: CreateCalculatedAttributeDefinitionResponseContent,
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
      params: CreateDomainRequest.mapFields(pick(["DomainName"])),
      payload: CreateDomainRequest.mapFields(
        pick([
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
    input: CreateDomainRequest,
    output: CreateDomainResponseContent,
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
      params: CreateDomainLayoutRequest.mapFields(
        pick(["DomainName", "LayoutDefinitionName"]),
      ),
      payload: CreateDomainLayoutRequest.mapFields(
        pick([
          "IsDefault",
          "Description",
          "Layout",
          "DisplayName",
          "LayoutType",
          "Tags",
        ]),
      ),
    },
    input: CreateDomainLayoutRequest,
    output: CreateDomainLayoutResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const createDomainReplicaDefinitionOperation = () =>
  ({
    name: "CreateDomainReplicaDefinition",
    method: "POST",
    path: "/domains/:DomainName/replica-definitions",
    rest: {
      status: 200,
    },
    requestFields: {
      params: CreateDomainReplicaDefinitionRequest.mapFields(
        pick(["DomainName"]),
      ),
      payload: CreateDomainReplicaDefinitionRequest.mapFields(
        pick(["DeadLetterQueueUrl", "Region", "KmsKey"]),
      ),
    },
    input: CreateDomainReplicaDefinitionRequest,
    output: CreateDomainReplicaDefinitionResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorConflictException,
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
      params: CreateEventStreamRequest.mapFields(
        pick(["DomainName", "EventStreamName"]),
      ),
      payload: CreateEventStreamRequest.mapFields(pick(["Uri", "Tags"])),
    },
    input: CreateEventStreamRequest,
    output: CreateEventStreamResponseContent,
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
      params: CreateEventTriggerRequest.mapFields(
        pick(["DomainName", "EventTriggerName"]),
      ),
      payload: CreateEventTriggerRequest.mapFields(
        pick([
          "EventTriggerLimits",
          "Description",
          "ObjectTypeName",
          "SegmentFilter",
          "EventTriggerConditions",
          "IntentFilterDefinition",
          "Tags",
        ]),
      ),
    },
    input: CreateEventTriggerRequest,
    output: CreateEventTriggerResponseContent,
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
      params: CreateIntegrationWorkflowRequest.mapFields(pick(["DomainName"])),
      payload: CreateIntegrationWorkflowRequest.mapFields(
        pick([
          "IntegrationConfig",
          "WorkflowType",
          "ObjectTypeName",
          "RoleArn",
          "Tags",
        ]),
      ),
    },
    input: CreateIntegrationWorkflowRequest,
    output: CreateIntegrationWorkflowResponseContent,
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
      params: CreateProfileRequest.mapFields(pick(["DomainName"])),
      payload: CreateProfileRequest.mapFields(
        pick([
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
    input: CreateProfileRequest,
    output: CreateProfileResponseContent,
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
      params: CreateRecommenderRequest.mapFields(
        pick(["RecommenderName", "DomainName"]),
      ),
      payload: CreateRecommenderRequest.mapFields(
        pick([
          "RecommenderRecipeName",
          "Description",
          "RecommenderConfig",
          "RecommenderSchemaName",
          "Tags",
        ]),
      ),
    },
    input: CreateRecommenderRequest,
    output: CreateRecommenderResponseContent,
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
      params: CreateRecommenderFilterRequest.mapFields(
        pick(["DomainName", "RecommenderFilterName"]),
      ),
      payload: CreateRecommenderFilterRequest.mapFields(
        pick([
          "Description",
          "RecommenderFilterExpression",
          "RecommenderSchemaName",
          "Tags",
        ]),
      ),
    },
    input: CreateRecommenderFilterRequest,
    output: CreateRecommenderFilterResponseContent,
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
      params: CreateRecommenderSchemaRequest.mapFields(
        pick(["DomainName", "RecommenderSchemaName"]),
      ),
      payload: CreateRecommenderSchemaRequest.mapFields(
        pick(["Fields", "Tags"]),
      ),
    },
    input: CreateRecommenderSchemaRequest,
    output: CreateRecommenderSchemaResponseContent,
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
      params: CreateSegmentDefinitionRequest.mapFields(
        pick(["DomainName", "SegmentDefinitionName"]),
      ),
      payload: CreateSegmentDefinitionRequest.mapFields(
        pick([
          "Description",
          "SegmentGroups",
          "DisplayName",
          "SegmentSort",
          "SegmentSqlQuery",
          "Tags",
        ]),
      ),
    },
    input: CreateSegmentDefinitionRequest,
    output: CreateSegmentDefinitionResponseContent,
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
      params: CreateSegmentEstimateRequest.mapFields(pick(["DomainName"])),
      payload: CreateSegmentEstimateRequest.mapFields(
        pick(["SegmentQuery", "SegmentSqlQuery"]),
      ),
    },
    input: CreateSegmentEstimateRequest,
    output: CreateSegmentEstimateResponse,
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
      params: CreateSegmentSnapshotRequest.mapFields(
        pick(["DomainName", "SegmentDefinitionName"]),
      ),
      payload: CreateSegmentSnapshotRequest.mapFields(
        pick(["DataFormat", "EncryptionKey", "RoleArn", "DestinationUri"]),
      ),
    },
    input: CreateSegmentSnapshotRequest,
    output: CreateSegmentSnapshotResponseContent,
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
      params: CreateUploadJobRequest.mapFields(pick(["DomainName"])),
      payload: CreateUploadJobRequest.mapFields(
        pick(["Fields", "UniqueKey", "DisplayName", "DataExpiry"]),
      ),
    },
    input: CreateUploadJobRequest,
    output: CreateUploadJobResponseContent,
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
      params: DeleteCalculatedAttributeDefinitionRequest.mapFields(
        pick(["DomainName", "CalculatedAttributeName"]),
      ),
    },
    input: DeleteCalculatedAttributeDefinitionRequest,
    output: Empty(200),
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
      params: DeleteDomainRequest.mapFields(pick(["DomainName"])),
    },
    input: DeleteDomainRequest,
    output: DeleteDomainResponseContent,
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
      params: DeleteDomainLayoutRequest.mapFields(
        pick(["DomainName", "LayoutDefinitionName"]),
      ),
    },
    input: DeleteDomainLayoutRequest,
    output: DeleteDomainLayoutResponseContent,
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
      params: DeleteDomainObjectTypeRequest.mapFields(
        pick(["DomainName", "ObjectTypeName"]),
      ),
    },
    input: DeleteDomainObjectTypeRequest,
    output: Empty(200),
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
      params: DeleteEventStreamRequest.mapFields(
        pick(["DomainName", "EventStreamName"]),
      ),
    },
    input: DeleteEventStreamRequest,
    output: Empty(200),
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
      params: DeleteEventTriggerRequest.mapFields(
        pick(["DomainName", "EventTriggerName"]),
      ),
    },
    input: DeleteEventTriggerRequest,
    output: DeleteEventTriggerResponseContent,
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
      params: DeleteIntegrationRequest.mapFields(pick(["DomainName"])),
      payload: DeleteIntegrationRequest.mapFields(pick(["Uri"])),
    },
    input: DeleteIntegrationRequest,
    output: DeleteIntegrationResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const deleteIntentDefinitionOperation = () =>
  ({
    name: "DeleteIntentDefinition",
    method: "DELETE",
    path: "/domains/:DomainName/intents/:IntentDomain",
    rest: {
      status: 200,
    },
    requestFields: {
      params: DeleteIntentDefinitionRequest.mapFields(
        pick(["IntentDomain", "DomainName"]),
      ),
    },
    input: DeleteIntentDefinitionRequest,
    output: Empty(200),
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
      params: DeleteProfileRequest.mapFields(pick(["DomainName"])),
      payload: DeleteProfileRequest.mapFields(pick(["ProfileId"])),
    },
    input: DeleteProfileRequest,
    output: DeleteProfileResponseContent,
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
      params: DeleteProfileKeyRequest.mapFields(pick(["DomainName"])),
      payload: DeleteProfileKeyRequest.mapFields(
        pick(["ProfileId", "KeyName", "Values"]),
      ),
    },
    input: DeleteProfileKeyRequest,
    output: DeleteProfileKeyResponseContent,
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
      params: DeleteProfileObjectRequest.mapFields(pick(["DomainName"])),
      payload: DeleteProfileObjectRequest.mapFields(
        pick(["ProfileId", "ObjectTypeName", "ProfileObjectUniqueKey"]),
      ),
    },
    input: DeleteProfileObjectRequest,
    output: DeleteProfileObjectResponseContent,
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
      params: DeleteProfileObjectTypeRequest.mapFields(
        pick(["DomainName", "ObjectTypeName"]),
      ),
    },
    input: DeleteProfileObjectTypeRequest,
    output: DeleteProfileObjectTypeResponseContent,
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
      params: DeleteRecommenderRequest.mapFields(
        pick(["RecommenderName", "DomainName"]),
      ),
    },
    input: DeleteRecommenderRequest,
    output: Empty(200),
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
      params: DeleteRecommenderFilterRequest.mapFields(
        pick(["DomainName", "RecommenderFilterName"]),
      ),
    },
    input: DeleteRecommenderFilterRequest,
    output: DeleteRecommenderFilterResponseContent,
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
      params: DeleteRecommenderSchemaRequest.mapFields(
        pick(["DomainName", "RecommenderSchemaName"]),
      ),
    },
    input: DeleteRecommenderSchemaRequest,
    output: Empty(200),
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
      params: DeleteSegmentDefinitionRequest.mapFields(
        pick(["DomainName", "SegmentDefinitionName"]),
      ),
    },
    input: DeleteSegmentDefinitionRequest,
    output: DeleteSegmentDefinitionResponseContent,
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
      params: DeleteSegmentSubscriptionRequest.mapFields(
        pick(["DomainName", "SegmentDefinitionName"]),
      ),
    },
    input: DeleteSegmentSubscriptionRequest,
    output: DeleteSegmentSubscriptionResponseContent,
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
      params: DeleteWorkflowRequest.mapFields(
        pick(["DomainName", "WorkflowId"]),
      ),
    },
    input: DeleteWorkflowRequest,
    output: Empty(200),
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
      params: DetectProfileObjectTypeRequest.mapFields(pick(["DomainName"])),
      payload: DetectProfileObjectTypeRequest.mapFields(pick(["Objects"])),
    },
    input: DetectProfileObjectTypeRequest,
    output: DetectProfileObjectTypeResponseContent,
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
      params: DisassociateStreamForSegmentsRequest.mapFields(
        pick(["DomainName"]),
      ),
    },
    input: DisassociateStreamForSegmentsRequest,
    output: DisassociateStreamForSegmentsResponseContent,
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
      params: GetAutoMergingPreviewRequest.mapFields(pick(["DomainName"])),
      payload: GetAutoMergingPreviewRequest.mapFields(
        pick([
          "Consolidation",
          "ConflictResolution",
          "MinAllowedConfidenceScoreForMerging",
        ]),
      ),
    },
    input: GetAutoMergingPreviewRequest,
    output: GetAutoMergingPreviewResponseContent,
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
      params: GetCalculatedAttributeDefinitionRequest.mapFields(
        pick(["DomainName", "CalculatedAttributeName"]),
      ),
    },
    input: GetCalculatedAttributeDefinitionRequest,
    output: GetCalculatedAttributeDefinitionResponseContent,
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
      params: GetCalculatedAttributeForProfileRequest.mapFields(
        pick(["ProfileId", "DomainName", "CalculatedAttributeName"]),
      ),
    },
    input: GetCalculatedAttributeForProfileRequest,
    output: GetCalculatedAttributeForProfileResponseContent,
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
      params: GetDomainRequest.mapFields(pick(["DomainName"])),
    },
    input: GetDomainRequest,
    output: GetDomainResponseContent,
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
      params: GetDomainLayoutRequest.mapFields(
        pick(["DomainName", "LayoutDefinitionName"]),
      ),
    },
    input: GetDomainLayoutRequest,
    output: GetDomainLayoutResponseContent,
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
      params: GetDomainObjectTypeRequest.mapFields(
        pick(["DomainName", "ObjectTypeName"]),
      ),
    },
    input: GetDomainObjectTypeRequest,
    output: GetDomainObjectTypeResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getDomainReplicaDefinitionOperation = () =>
  ({
    name: "GetDomainReplicaDefinition",
    method: "GET",
    path: "/domains/:DomainName/replica-definitions/:Region",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetDomainReplicaDefinitionRequest.mapFields(
        pick(["DomainName", "Region"]),
      ),
    },
    input: GetDomainReplicaDefinitionRequest,
    output: GetDomainReplicaDefinitionResponseContent,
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
      params: GetEventStreamRequest.mapFields(
        pick(["DomainName", "EventStreamName"]),
      ),
    },
    input: GetEventStreamRequest,
    output: GetEventStreamResponseContent,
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
      params: GetEventTriggerRequest.mapFields(
        pick(["DomainName", "EventTriggerName"]),
      ),
    },
    input: GetEventTriggerRequest,
    output: GetEventTriggerResponseContent,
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
      params: GetIdentityResolutionJobRequest.mapFields(
        pick(["DomainName", "JobId"]),
      ),
    },
    input: GetIdentityResolutionJobRequest,
    output: GetIdentityResolutionJobResponseContent,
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
      params: GetIntegrationRequest.mapFields(pick(["DomainName"])),
      payload: GetIntegrationRequest.mapFields(pick(["Uri"])),
    },
    input: GetIntegrationRequest,
    output: GetIntegrationResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const getIntentDefinitionOperation = () =>
  ({
    name: "GetIntentDefinition",
    method: "GET",
    path: "/domains/:DomainName/intents/:IntentDomain",
    rest: {
      status: 200,
    },
    requestFields: {
      params: GetIntentDefinitionRequest.mapFields(
        pick(["IntentDomain", "DomainName"]),
      ),
    },
    input: GetIntentDefinitionRequest,
    output: GetIntentDefinitionResponseContent,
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
      params: GetMatchesRequest.mapFields(pick(["DomainName"])),
      query: GetMatchesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: GetMatchesRequest,
    output: GetMatchesResponseContent,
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
      params: GetObjectTypeAttributeStatisticsRequest.mapFields(
        pick(["DomainName", "ObjectTypeName", "AttributeName"]),
      ),
    },
    input: GetObjectTypeAttributeStatisticsRequest,
    output: GetObjectTypeAttributeStatisticsResponseContent,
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
      params: GetProfileHistoryRecordRequest.mapFields(
        pick(["ProfileId", "DomainName", "Id"]),
      ),
    },
    input: GetProfileHistoryRecordRequest,
    output: GetProfileHistoryRecordResponseContent,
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
      params: GetProfileObjectTypeRequest.mapFields(
        pick(["DomainName", "ObjectTypeName"]),
      ),
    },
    input: GetProfileObjectTypeRequest,
    output: GetProfileObjectTypeResponseContent,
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
      params: GetProfileObjectTypeTemplateRequest.mapFields(
        pick(["TemplateId"]),
      ),
    },
    input: GetProfileObjectTypeTemplateRequest,
    output: GetProfileObjectTypeTemplateResponseContent,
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
      params: GetProfileRecommendationsRequest.mapFields(
        pick(["ProfileId", "DomainName"]),
      ),
      payload: GetProfileRecommendationsRequest.mapFields(
        pick([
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
    input: GetProfileRecommendationsRequest,
    output: GetProfileRecommendationsResponseContent,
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
      params: GetRecommenderRequest.mapFields(
        pick(["RecommenderName", "DomainName"]),
      ),
      query: GetRecommenderRequest.mapFields(
        pick(["TrainingMetricsCount"]),
      ).pipe(
        encodeKeys({
          TrainingMetricsCount: "training-metrics-count",
        }),
      ),
    },
    input: GetRecommenderRequest,
    output: GetRecommenderResponseContent,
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
      params: GetRecommenderFilterRequest.mapFields(
        pick(["DomainName", "RecommenderFilterName"]),
      ),
    },
    input: GetRecommenderFilterRequest,
    output: GetRecommenderFilterResponseContent,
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
      params: GetRecommenderSchemaRequest.mapFields(
        pick(["DomainName", "RecommenderSchemaName"]),
      ),
    },
    input: GetRecommenderSchemaRequest,
    output: GetRecommenderSchemaResponseContent,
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
      params: GetSegmentDefinitionRequest.mapFields(
        pick(["DomainName", "SegmentDefinitionName"]),
      ),
    },
    input: GetSegmentDefinitionRequest,
    output: GetSegmentDefinitionResponseContent,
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
      params: GetSegmentEstimateRequest.mapFields(
        pick(["DomainName", "EstimateId"]),
      ),
    },
    input: GetSegmentEstimateRequest,
    output: GetSegmentEstimateResponse,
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
      params: GetSegmentMembershipRequest.mapFields(
        pick(["DomainName", "SegmentDefinitionName"]),
      ),
      payload: GetSegmentMembershipRequest.mapFields(pick(["ProfileIds"])),
    },
    input: GetSegmentMembershipRequest,
    output: GetSegmentMembershipResponseContent,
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
      params: GetSegmentSnapshotRequest.mapFields(
        pick(["SnapshotId", "DomainName", "SegmentDefinitionName"]),
      ),
    },
    input: GetSegmentSnapshotRequest,
    output: GetSegmentSnapshotResponseContent,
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
      params: GetSegmentSubscriptionRequest.mapFields(
        pick(["DomainName", "SegmentDefinitionName"]),
      ),
    },
    input: GetSegmentSubscriptionRequest,
    output: GetSegmentSubscriptionResponseContent,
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
      params: GetSimilarProfilesRequest.mapFields(pick(["DomainName"])),
      query: GetSimilarProfilesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      payload: GetSimilarProfilesRequest.mapFields(
        pick(["MatchType", "SearchValue", "SearchKey"]),
      ),
    },
    input: GetSimilarProfilesRequest,
    output: GetSimilarProfilesResponseContent,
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
      params: GetStreamForSegmentsRequest.mapFields(pick(["DomainName"])),
    },
    input: GetStreamForSegmentsRequest,
    output: GetStreamForSegmentsResponseContent,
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
      params: GetUploadJobRequest.mapFields(pick(["DomainName", "JobId"])),
    },
    input: GetUploadJobRequest,
    output: GetUploadJobResponseContent,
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
      params: GetUploadJobPathRequest.mapFields(pick(["DomainName", "JobId"])),
    },
    input: GetUploadJobPathRequest,
    output: GetUploadJobPathResponseContent,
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
      params: GetWorkflowRequest.mapFields(pick(["DomainName", "WorkflowId"])),
    },
    input: GetWorkflowRequest,
    output: GetWorkflowResponseContent,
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
      params: GetWorkflowStepsRequest.mapFields(
        pick(["DomainName", "WorkflowId"]),
      ),
      query: GetWorkflowStepsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: GetWorkflowStepsRequest,
    output: GetWorkflowStepsResponseContent,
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
      query: ListAccountIntegrationsRequest.mapFields(
        pick(["IncludeHidden", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          IncludeHidden: "include-hidden",
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      payload: ListAccountIntegrationsRequest.mapFields(pick(["Uri"])),
    },
    input: ListAccountIntegrationsRequest,
    output: ListAccountIntegrationsResponseContent,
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
      params: ListCalculatedAttributeDefinitionsRequest.mapFields(
        pick(["DomainName"]),
      ),
      query: ListCalculatedAttributeDefinitionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListCalculatedAttributeDefinitionsRequest,
    output: ListCalculatedAttributeDefinitionsResponseContent,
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
      params: ListCalculatedAttributesForProfileRequest.mapFields(
        pick(["ProfileId", "DomainName"]),
      ),
      query: ListCalculatedAttributesForProfileRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListCalculatedAttributesForProfileRequest,
    output: ListCalculatedAttributesForProfileResponseContent,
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
      params: ListDomainLayoutsRequest.mapFields(pick(["DomainName"])),
      query: ListDomainLayoutsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListDomainLayoutsRequest,
    output: ListDomainLayoutsResponseContent,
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
      params: ListDomainObjectTypesRequest.mapFields(pick(["DomainName"])),
      query: ListDomainObjectTypesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListDomainObjectTypesRequest,
    output: ListDomainObjectTypesResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listDomainReplicaDefinitionsOperation = () =>
  ({
    name: "ListDomainReplicaDefinitions",
    method: "GET",
    path: "/domains/:DomainName/replica-definitions",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: ListDomainReplicaDefinitionsRequest.mapFields(
        pick(["DomainName"]),
      ),
      query: ListDomainReplicaDefinitionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListDomainReplicaDefinitionsRequest,
    output: ListDomainReplicaDefinitionsResponseContent,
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
      query: ListDomainsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListDomainsRequest,
    output: ListDomainsResponseContent,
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
      params: ListEventStreamsRequest.mapFields(pick(["DomainName"])),
      query: ListEventStreamsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListEventStreamsRequest,
    output: ListEventStreamsResponseContent,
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
      params: ListEventTriggersRequest.mapFields(pick(["DomainName"])),
      query: ListEventTriggersRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListEventTriggersRequest,
    output: ListEventTriggersResponseContent,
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
      params: ListIdentityResolutionJobsRequest.mapFields(pick(["DomainName"])),
      query: ListIdentityResolutionJobsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListIdentityResolutionJobsRequest,
    output: ListIdentityResolutionJobsResponseContent,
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
      params: ListIntegrationsRequest.mapFields(pick(["DomainName"])),
      query: ListIntegrationsRequest.mapFields(
        pick(["IncludeHidden", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          IncludeHidden: "include-hidden",
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListIntegrationsRequest,
    output: ListIntegrationsResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const listIntentTypesOperation = () =>
  ({
    name: "ListIntentTypes",
    method: "GET",
    path: "/intent-types",
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListIntentTypesRequest.mapFields(
        pick(["IntentDomain", "NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          IntentDomain: "intent-domain",
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListIntentTypesRequest,
    output: ListIntentTypesResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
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
      params: ListObjectTypeAttributeValuesRequest.mapFields(
        pick(["DomainName", "ObjectTypeName", "AttributeName"]),
      ),
      query: ListObjectTypeAttributeValuesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListObjectTypeAttributeValuesRequest,
    output: ListObjectTypeAttributeValuesResponseContent,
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
      params: ListObjectTypeAttributesRequest.mapFields(
        pick(["DomainName", "ObjectTypeName"]),
      ),
      query: ListObjectTypeAttributesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListObjectTypeAttributesRequest,
    output: ListObjectTypeAttributesResponseContent,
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
      params: ProfileAttributeValuesRequest.mapFields(
        pick(["DomainName", "AttributeName"]),
      ),
    },
    input: ProfileAttributeValuesRequest,
    output: ProfileAttributeValuesResponse,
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
      params: ListProfileHistoryRecordsRequest.mapFields(pick(["DomainName"])),
      query: ListProfileHistoryRecordsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      payload: ListProfileHistoryRecordsRequest.mapFields(
        pick(["ProfileId", "ActionType", "ObjectTypeName", "PerformedBy"]),
      ),
    },
    input: ListProfileHistoryRecordsRequest,
    output: ListProfileHistoryRecordsResponseContent,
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
      query: ListProfileObjectTypeTemplatesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListProfileObjectTypeTemplatesRequest,
    output: ListProfileObjectTypeTemplatesResponseContent,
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
      params: ListProfileObjectTypesRequest.mapFields(pick(["DomainName"])),
      query: ListProfileObjectTypesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListProfileObjectTypesRequest,
    output: ListProfileObjectTypesResponseContent,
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
      params: ListProfileObjectsRequest.mapFields(pick(["DomainName"])),
      query: ListProfileObjectsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      payload: ListProfileObjectsRequest.mapFields(
        pick(["ProfileId", "ObjectTypeName", "ObjectFilter"]),
      ),
    },
    input: ListProfileObjectsRequest,
    output: ListProfileObjectsResponseContent,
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
      params: ListRecommenderFiltersRequest.mapFields(pick(["DomainName"])),
      query: ListRecommenderFiltersRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListRecommenderFiltersRequest,
    output: ListRecommenderFiltersResponseContent,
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
      query: ListRecommenderRecipesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListRecommenderRecipesRequest,
    output: ListRecommenderRecipesResponseContent,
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
      params: ListRecommenderSchemasRequest.mapFields(pick(["DomainName"])),
      query: ListRecommenderSchemasRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListRecommenderSchemasRequest,
    output: ListRecommenderSchemasResponseContent,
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
      params: ListRecommendersRequest.mapFields(pick(["DomainName"])),
      query: ListRecommendersRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListRecommendersRequest,
    output: ListRecommendersResponseContent,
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
      params: ListRuleBasedMatchesRequest.mapFields(pick(["DomainName"])),
      query: ListRuleBasedMatchesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListRuleBasedMatchesRequest,
    output: ListRuleBasedMatchesResponseContent,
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
      params: ListSegmentDefinitionsRequest.mapFields(pick(["DomainName"])),
      query: ListSegmentDefinitionsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListSegmentDefinitionsRequest,
    output: ListSegmentDefinitionsResponseContent,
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
      params: ListSegmentSubscriptionEventsRequest.mapFields(
        pick(["DomainName", "SegmentDefinitionName"]),
      ),
      query: ListSegmentSubscriptionEventsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListSegmentSubscriptionEventsRequest,
    output: ListSegmentSubscriptionEventsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: ListUploadJobsRequest.mapFields(pick(["DomainName"])),
      query: ListUploadJobsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
    },
    input: ListUploadJobsRequest,
    output: ListUploadJobsResponseContent,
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
      params: ListWorkflowsRequest.mapFields(pick(["DomainName"])),
      query: ListWorkflowsRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      payload: ListWorkflowsRequest.mapFields(
        pick(["Status", "QueryEndDate", "WorkflowType", "QueryStartDate"]),
      ),
    },
    input: ListWorkflowsRequest,
    output: ListWorkflowsResponseContent,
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
      params: MergeProfilesRequest.mapFields(pick(["DomainName"])),
      payload: MergeProfilesRequest.mapFields(
        pick([
          "MainProfileId",
          "FieldSourceProfileIds",
          "ProfileIdsToBeMerged",
        ]),
      ),
    },
    input: MergeProfilesRequest,
    output: MergeProfilesResponseContent,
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
      params: PutDomainObjectTypeRequest.mapFields(
        pick(["DomainName", "ObjectTypeName"]),
      ),
      payload: PutDomainObjectTypeRequest.mapFields(
        pick(["Description", "Fields", "EncryptionKey", "Tags"]),
      ),
    },
    input: PutDomainObjectTypeRequest,
    output: PutDomainObjectTypeResponseContent,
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
      params: PutIntegrationRequest.mapFields(pick(["DomainName"])),
      payload: PutIntegrationRequest.mapFields(
        pick([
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
    input: PutIntegrationRequest,
    output: PutIntegrationResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const putIntentDefinitionOperation = () =>
  ({
    name: "PutIntentDefinition",
    method: "PUT",
    path: "/domains/:DomainName/intents/:IntentDomain",
    rest: {
      status: 200,
    },
    requestFields: {
      params: PutIntentDefinitionRequest.mapFields(
        pick(["IntentDomain", "DomainName"]),
      ),
      payload: PutIntentDefinitionRequest.mapFields(pick(["Intents", "Tags"])),
    },
    input: PutIntentDefinitionRequest,
    output: PutIntentDefinitionResponseContent,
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
      params: PutProfileObjectRequest.mapFields(pick(["DomainName"])),
      payload: PutProfileObjectRequest.mapFields(
        pick(["ObjectTypeName", "Object"]),
      ),
    },
    input: PutProfileObjectRequest,
    output: PutProfileObjectResponseContent,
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
      params: PutProfileObjectTypeRequest.mapFields(
        pick(["DomainName", "ObjectTypeName"]),
      ),
      payload: PutProfileObjectTypeRequest.mapFields(
        pick([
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
    input: PutProfileObjectTypeRequest,
    output: PutProfileObjectTypeResponseContent,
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
      params: PutSegmentSubscriptionRequest.mapFields(
        pick(["DomainName", "SegmentDefinitionName"]),
      ),
      payload: PutSegmentSubscriptionRequest.mapFields(
        pick(["ScheduleConfiguration"]),
      ),
    },
    input: PutSegmentSubscriptionRequest,
    output: PutSegmentSubscriptionResponseContent,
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
      params: SearchProfilesRequest.mapFields(pick(["DomainName"])),
      query: SearchProfilesRequest.mapFields(
        pick(["NextToken", "MaxResults"]),
      ).pipe(
        encodeKeys({
          NextToken: "next-token",
          MaxResults: "max-results",
        }),
      ),
      payload: SearchProfilesRequest.mapFields(
        pick(["KeyName", "LogicalOperator", "Values", "AdditionalSearchKeys"]),
      ),
    },
    input: SearchProfilesRequest,
    output: SearchProfilesResponseContent,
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
      params: SearchRecommendationsRequest.mapFields(pick(["DomainName"])),
      payload: SearchRecommendationsRequest.mapFields(
        pick([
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
    input: SearchRecommendationsRequest,
    output: SearchRecommendationsResponseContent,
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
      params: StartRecommenderRequest.mapFields(
        pick(["RecommenderName", "DomainName"]),
      ),
    },
    input: StartRecommenderRequest,
    output: Empty(200),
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
      params: StartUploadJobRequest.mapFields(pick(["DomainName", "JobId"])),
    },
    input: StartUploadJobRequest,
    output: Empty(200),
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
      params: StopRecommenderRequest.mapFields(
        pick(["RecommenderName", "DomainName"]),
      ),
    },
    input: StopRecommenderRequest,
    output: Empty(200),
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
      params: StopUploadJobRequest.mapFields(pick(["DomainName", "JobId"])),
    },
    input: StopUploadJobRequest,
    output: Empty(200),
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
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      params: UpdateCalculatedAttributeDefinitionRequest.mapFields(
        pick(["DomainName", "CalculatedAttributeName"]),
      ),
      payload: UpdateCalculatedAttributeDefinitionRequest.mapFields(
        pick(["Description", "DisplayName", "Conditions"]),
      ),
    },
    input: UpdateCalculatedAttributeDefinitionRequest,
    output: UpdateCalculatedAttributeDefinitionResponseContent,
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
      params: UpdateDomainRequest.mapFields(pick(["DomainName"])),
      payload: UpdateDomainRequest.mapFields(
        pick([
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
    input: UpdateDomainRequest,
    output: UpdateDomainResponseContent,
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
      params: UpdateDomainLayoutRequest.mapFields(
        pick(["DomainName", "LayoutDefinitionName"]),
      ),
      payload: UpdateDomainLayoutRequest.mapFields(
        pick([
          "IsDefault",
          "Description",
          "Layout",
          "DisplayName",
          "LayoutType",
        ]),
      ),
    },
    input: UpdateDomainLayoutRequest,
    output: UpdateDomainLayoutResponseContent,
    errors: [
      customerProfilesErrorAccessDeniedException,
      customerProfilesErrorBadRequestException,
      customerProfilesErrorInternalServerException,
      customerProfilesErrorResourceNotFoundException,
      customerProfilesErrorThrottlingException,
    ],
  }) as const;

const updateDomainReplicaDefinitionOperation = () =>
  ({
    name: "UpdateDomainReplicaDefinition",
    method: "POST",
    path: "/domains/:DomainName/replica-definitions/:Region",
    rest: {
      status: 200,
    },
    requestFields: {
      params: UpdateDomainReplicaDefinitionRequest.mapFields(
        pick(["DomainName", "Region"]),
      ),
      payload: UpdateDomainReplicaDefinitionRequest.mapFields(
        pick(["DeadLetterQueueUrl"]),
      ),
    },
    input: UpdateDomainReplicaDefinitionRequest,
    output: UpdateDomainReplicaDefinitionResponseContent,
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
      params: UpdateEventTriggerRequest.mapFields(
        pick(["DomainName", "EventTriggerName"]),
      ),
      payload: UpdateEventTriggerRequest.mapFields(
        pick([
          "EventTriggerLimits",
          "Description",
          "ObjectTypeName",
          "SegmentFilter",
          "EventTriggerConditions",
          "IntentFilterDefinition",
        ]),
      ),
    },
    input: UpdateEventTriggerRequest,
    output: UpdateEventTriggerResponseContent,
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
      params: UpdateProfileRequest.mapFields(pick(["DomainName"])),
      payload: UpdateProfileRequest.mapFields(
        pick([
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
    input: UpdateProfileRequest,
    output: UpdateProfileResponseContent,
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
      params: UpdateRecommenderRequest.mapFields(
        pick(["RecommenderName", "DomainName"]),
      ),
      payload: UpdateRecommenderRequest.mapFields(
        pick(["Description", "RecommenderConfig", "RecommenderVersionName"]),
      ),
    },
    input: UpdateRecommenderRequest,
    output: UpdateRecommenderResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(addProfileKeyOperation()),
  );

/** Associates an Amazon Kinesis data stream to receive segment membership events for a given domain. This is a domain-level configuration that applies to all segment subscriptions within the domain. A domain can have only one associated stream at a time. Success means AWS accepted the request. */
export const makeAssociateStreamForSegments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      associateStreamForSegmentsOperation(),
    ),
  );

/** Fetch the possible attribute values given the attribute name. */
export const makeBatchGetCalculatedAttributeForProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      batchGetCalculatedAttributeForProfileOperation(),
    ),
  );

/** Returns intents for a profile. Predictive Intent analyzes the recent web clickstream activity of the profile to generate the requested intents. The profile is identified using a search key, which consists of a KeyName and a KeyValues list. */
export const makeBatchGetIntentForProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      batchGetIntentForProfileOperation(),
    ),
  );

/** Get a batch of profiles. */
export const makeBatchGetProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(batchGetProfileOperation()),
  );

/** Adds multiple profile objects to a domain of a given ObjectType in a single API call. */
export const makeBatchPutProfileObject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      batchPutProfileObjectOperation(),
    ),
  );

/** Creates a new calculated attribute definition. After creation, new object data ingested into Customer Profiles will be included in the calculated attribute, which can be retrieved for a profile using the GetCalculatedAttributeForProfile API. Defining a calculated attribute makes it available for all profiles within a domain. Each calculated attribute can only reference one ObjectType and at most, two fields from that ObjectType. */
export const makeCreateCalculatedAttributeDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      createCalculatedAttributeDefinitionOperation(),
    ),
  );

/** Creates a domain, which is a container for all customer data, such as customer profile attributes, object types, profile keys, and encryption keys. You can create multiple domains, and each domain can have multiple third-party integrations. */
export const makeCreateDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(createDomainOperation()),
  );

/** Creates the layout to view data for a specific domain. This API can only be invoked from the Amazon Connect admin website. */
export const makeCreateDomainLayout = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(createDomainLayoutOperation()),
  );

/** Creates a replica definition for a domain. The replica definition enables replication of the domain's Customer Profiles configuration to the specified replica Region. */
export const makeCreateDomainReplicaDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      createDomainReplicaDefinitionOperation(),
    ),
  );

/** Creates an event stream, which is a subscription to real-time events, such as when profiles are created and updated through Connect Customer Customer Profiles. */
export const makeCreateEventStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(createEventStreamOperation()),
  );

/** Creates an event trigger, which specifies the rules when to perform action based on customer's ingested data. */
export const makeCreateEventTrigger = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(createEventTriggerOperation()),
  );

/** Creates an integration workflow. An integration workflow is an async process which ingests historic data and sets up an integration for ongoing updates. The supported Amazon AppFlow sources are Salesforce, ServiceNow, and Marketo. */
export const makeCreateIntegrationWorkflow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      createIntegrationWorkflowOperation(),
    ),
  );

/** Creates a standard profile. */
export const makeCreateProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(createProfileOperation()),
  );

/** Creates a recommender */
export const makeCreateRecommender = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(createRecommenderOperation()),
  );

/** Creates a recommender filter. A recommender filter specifies which items to include or exclude from recommendations. */
export const makeCreateRecommenderFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      createRecommenderFilterOperation(),
    ),
  );

/** Creates a recommender schema. A recommender schema defines the set of data columns available for training recommenders and filters under a domain. */
export const makeCreateRecommenderSchema = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      createRecommenderSchemaOperation(),
    ),
  );

/** Creates a segment definition associated to the given domain. */
export const makeCreateSegmentDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      createSegmentDefinitionOperation(),
    ),
  );

/** Creates a segment estimate query. */
export const makeCreateSegmentEstimate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      createSegmentEstimateOperation(),
    ),
  );

/** Triggers a job to export a segment to a specified destination. */
export const makeCreateSegmentSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      createSegmentSnapshotOperation(),
    ),
  );

/** Creates an Upload job to ingest data for segment imports. The metadata is created for the job with the provided field mapping and unique key. */
export const makeCreateUploadJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(createUploadJobOperation()),
  );

/** Deletes an existing calculated attribute definition. Note that deleting a default calculated attribute is possible, however once deleted, you will be unable to undo that action and will need to recreate it on your own using the CreateCalculatedAttributeDefinition API if you want it back. Success means AWS accepted the request. */
export const makeDeleteCalculatedAttributeDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      deleteCalculatedAttributeDefinitionOperation(),
    ),
  );

/** Deletes a specific domain and all of its customer data, such as customer profile attributes and their related objects. */
export const makeDeleteDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(deleteDomainOperation()),
  );

/** Deletes the layout used to view data for a specific domain. This API can only be invoked from the Amazon Connect admin website. */
export const makeDeleteDomainLayout = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(deleteDomainLayoutOperation()),
  );

/** Delete a DomainObjectType for the given Domain and ObjectType name. Success means AWS accepted the request. */
export const makeDeleteDomainObjectType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      deleteDomainObjectTypeOperation(),
    ),
  );

/** Disables and deletes the specified event stream. Success means AWS accepted the request. */
export const makeDeleteEventStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(deleteEventStreamOperation()),
  );

/** Disable and deletes the Event Trigger. */
export const makeDeleteEventTrigger = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(deleteEventTriggerOperation()),
  );

/** Removes an integration from a specific domain. */
export const makeDeleteIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(deleteIntegrationOperation()),
  );

/** Deletes the intent definition for an intent domain in a domain. Success means AWS accepted the request. */
export const makeDeleteIntentDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      deleteIntentDefinitionOperation(),
    ),
  );

/** Deletes the standard customer profile and all data pertaining to the profile. */
export const makeDeleteProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(deleteProfileOperation()),
  );

/** Removes a searchable key from a customer profile. */
export const makeDeleteProfileKey = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(deleteProfileKeyOperation()),
  );

/** Removes an object associated with a profile of a given ProfileObjectType. */
export const makeDeleteProfileObject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(deleteProfileObjectOperation()),
  );

/** Removes a ProfileObjectType from a specific domain as well as removes all the ProfileObjects of that type. It also disables integrations from this specific ProfileObjectType. In addition, it scrubs all of the fields of the standard profile that were populated from this ProfileObjectType. */
export const makeDeleteProfileObjectType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      deleteProfileObjectTypeOperation(),
    ),
  );

/** Deletes a recommender. Success means AWS accepted the request. */
export const makeDeleteRecommender = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(deleteRecommenderOperation()),
  );

/** Deletes a recommender filter from a domain. */
export const makeDeleteRecommenderFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      deleteRecommenderFilterOperation(),
    ),
  );

/** Deletes a recommender schema from a domain. Success means AWS accepted the request. */
export const makeDeleteRecommenderSchema = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      deleteRecommenderSchemaOperation(),
    ),
  );

/** Deletes a segment definition from the domain. */
export const makeDeleteSegmentDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      deleteSegmentDefinitionOperation(),
    ),
  );

/** Deletes a segment subscription for membership events. All active event notifications for this segment are stopped. */
export const makeDeleteSegmentSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      deleteSegmentSubscriptionOperation(),
    ),
  );

/** Deletes the specified workflow and all its corresponding resources. This is an async process. Success means AWS accepted the request. */
export const makeDeleteWorkflow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(deleteWorkflowOperation()),
  );

/** The process of detecting profile object type mapping by using given objects. */
export const makeDetectProfileObjectType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      detectProfileObjectTypeOperation(),
    ),
  );

/** Disassociates the Amazon Kinesis data stream configured for segment membership events. All active segment subscriptions delivering events to this stream are eventually stopped. */
export const makeDisassociateStreamForSegments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      disassociateStreamForSegmentsOperation(),
    ),
  );

/** Tests the auto-merging settings of your Identity Resolution Job without merging your data. It randomly selects a sample of matching groups from the existing matching results, and applies the automerging settings that you provided. You can then view the number of profiles in the sample, the number of matches, and the number of profiles identified to be merged. This enables you to evaluate the accuracy of the attributes in your matching list. */
export const makeGetAutoMergingPreview = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      getAutoMergingPreviewOperation(),
    ),
  );

/** Provides more information on a calculated attribute definition for Customer Profiles. */
export const makeGetCalculatedAttributeDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      getCalculatedAttributeDefinitionOperation(),
    ),
  );

/** Retrieve a calculated attribute for a customer profile. */
export const makeGetCalculatedAttributeForProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      getCalculatedAttributeForProfileOperation(),
    ),
  );

/** Returns information about a specific domain. */
export const makeGetDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getDomainOperation()),
  );

/** Gets the layout to view data for a specific domain. This API can only be invoked from the Amazon Connect admin website. */
export const makeGetDomainLayout = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getDomainLayoutOperation()),
  );

/** Return a DomainObjectType for the input Domain and ObjectType names. */
export const makeGetDomainObjectType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getDomainObjectTypeOperation()),
  );

/** Returns the replica definition of a domain for the specified replica Region. */
export const makeGetDomainReplicaDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      getDomainReplicaDefinitionOperation(),
    ),
  );

/** Returns information about the specified event stream in a specific domain. */
export const makeGetEventStream = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getEventStreamOperation()),
  );

/** Get a specific Event Trigger from the domain. */
export const makeGetEventTrigger = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getEventTriggerOperation()),
  );

/** Returns information about an Identity Resolution Job in a specific domain. */
export const makeGetIdentityResolutionJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      getIdentityResolutionJobOperation(),
    ),
  );

/** Returns an integration for a domain. */
export const makeGetIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getIntegrationOperation()),
  );

/** Returns the intent definition for an intent domain in a domain. */
export const makeGetIntentDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getIntentDefinitionOperation()),
  );

/** Before calling this API, use CreateDomain or UpdateDomain to enable identity resolution: set Matching to true. */
export const makeGetMatches = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getMatchesOperation()),
  );

/** The GetObjectTypeAttributeValues API delivers statistical insights about attributes within a specific object type, but is exclusively available for domains with data store enabled. This API performs daily calculations to provide statistical information about your attribute values, helping you understand patterns and trends in your data. The statistical calculations are performed once per day, providing a consistent snapshot of your attribute data characteristics. */
export const makeGetObjectTypeAttributeStatistics = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      getObjectTypeAttributeStatisticsOperation(),
    ),
  );

/** Returns a history record for a specific profile, for a specific domain. */
export const makeGetProfileHistoryRecord = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      getProfileHistoryRecordOperation(),
    ),
  );

/** Returns the object types for a specific domain. */
export const makeGetProfileObjectType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getProfileObjectTypeOperation()),
  );

/** Returns the template information for a specific object type. */
export const makeGetProfileObjectTypeTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      getProfileObjectTypeTemplateOperation(),
    ),
  );

/** Fetches the recommendations for a profile in the input Customer Profiles domain. Fetches all the profile recommendations */
export const makeGetProfileRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      getProfileRecommendationsOperation(),
    ),
  );

/** Retrieves a recommender. */
export const makeGetRecommender = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getRecommenderOperation()),
  );

/** Retrieves information about a specific recommender filter in a domain. */
export const makeGetRecommenderFilter = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getRecommenderFilterOperation()),
  );

/** Retrieves information about a specific recommender schema in a domain. */
export const makeGetRecommenderSchema = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getRecommenderSchemaOperation()),
  );

/** Gets a segment definition from the domain. */
export const makeGetSegmentDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getSegmentDefinitionOperation()),
  );

/** Gets the result of a segment estimate query. */
export const makeGetSegmentEstimate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getSegmentEstimateOperation()),
  );

/** Determines if the given profiles are within a segment. */
export const makeGetSegmentMembership = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getSegmentMembershipOperation()),
  );

/** Retrieve the latest status of a segment snapshot. */
export const makeGetSegmentSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getSegmentSnapshotOperation()),
  );

/** Returns the current subscription configuration, execution schedule, and status for segment membership events. */
export const makeGetSegmentSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      getSegmentSubscriptionOperation(),
    ),
  );

/** Returns a set of profiles that belong to the same matching group using the matchId or profileId. You can also specify the type of matching that you want for finding similar profiles using either RULE_BASED_MATCHING or ML_BASED_MATCHING. This call returns one page. Use getSimilarProfilesPages to read subsequent pages. */
export const makeGetSimilarProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getSimilarProfilesOperation()),
  );

/** Returns information about the segment membership event stream configured for a specific domain, including the stream state and associated segments. */
export const makeGetStreamForSegments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getStreamForSegmentsOperation()),
  );

/** This API retrieves the details of a specific upload job. */
export const makeGetUploadJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getUploadJobOperation()),
  );

/** This API retrieves the pre-signed URL and client token for uploading the file associated with the upload job. */
export const makeGetUploadJobPath = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getUploadJobPathOperation()),
  );

/** Get details of specified workflow. */
export const makeGetWorkflow = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getWorkflowOperation()),
  );

/** Get granular list of steps in workflow. */
export const makeGetWorkflowSteps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(getWorkflowStepsOperation()),
  );

/** Lists all of the integrations associated to a specific URI in the AWS account. */
export const makeListAccountIntegrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listAccountIntegrationsOperation(),
    ),
  );

/** Lists calculated attribute definitions for Customer Profiles */
export const makeListCalculatedAttributeDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listCalculatedAttributeDefinitionsOperation(),
    ),
  );

/** Retrieve a list of calculated attributes for a customer profile. */
export const makeListCalculatedAttributesForProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listCalculatedAttributesForProfileOperation(),
    ),
  );

/** Lists the existing layouts that can be used to view data for a specific domain. This API can only be invoked from the Amazon Connect admin website. This call returns one page. Use listDomainLayoutsPages to read subsequent pages. */
export const makeListDomainLayouts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listDomainLayoutsOperation()),
  );

/** List all DomainObjectType(s) in a Customer Profiles domain. This call returns one page. Use listDomainObjectTypesPages to read subsequent pages. */
export const makeListDomainObjectTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listDomainObjectTypesOperation(),
    ),
  );

/** Returns the replica definitions of a domain. This call returns one page. Use listDomainReplicaDefinitionsPages to read subsequent pages. */
export const makeListDomainReplicaDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listDomainReplicaDefinitionsOperation(),
    ),
  );

/** Returns a list of all the domains for an AWS account that have been created. */
export const makeListDomains = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listDomainsOperation()),
  );

/** Returns a list of all the event streams in a specific domain. This call returns one page. Use listEventStreamsPages to read subsequent pages. */
export const makeListEventStreams = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listEventStreamsOperation()),
  );

/** List all Event Triggers under a domain. This call returns one page. Use listEventTriggersPages to read subsequent pages. */
export const makeListEventTriggers = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listEventTriggersOperation()),
  );

/** Lists all of the Identity Resolution Jobs in your domain. The response sorts the list by JobStartTime. */
export const makeListIdentityResolutionJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listIdentityResolutionJobsOperation(),
    ),
  );

/** Lists all of the integrations in your domain. */
export const makeListIntegrations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listIntegrationsOperation()),
  );

/** Returns the Predictive Intent types that you can enable in an intent definition, grouped by intent domain. This call returns one page. Use listIntentTypesPages to read subsequent pages. */
export const makeListIntentTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listIntentTypesOperation()),
  );

/** The ListObjectTypeAttributeValues API provides access to the most recent distinct values for any specified attribute, making it valuable for real-time data validation and consistency checks within your object types. This API works across domain, supporting both custom and standard object types. The API accepts the object type name, attribute name, and domain name as input parameters and returns values up to the storage limit of approximately 350KB. */
export const makeListObjectTypeAttributeValues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listObjectTypeAttributeValuesOperation(),
    ),
  );

/** Fetch the possible attribute values given the attribute name. This call returns one page. Use listObjectTypeAttributesPages to read subsequent pages. */
export const makeListObjectTypeAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listObjectTypeAttributesOperation(),
    ),
  );

/** Fetch the possible attribute values given the attribute name. */
export const makeListProfileAttributeValues = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listProfileAttributeValuesOperation(),
    ),
  );

/** Returns a list of history records for a specific profile, for a specific domain. */
export const makeListProfileHistoryRecords = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listProfileHistoryRecordsOperation(),
    ),
  );

/** Lists all of the template information for object types. */
export const makeListProfileObjectTypeTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listProfileObjectTypeTemplatesOperation(),
    ),
  );

/** Lists all of the templates available within the service. */
export const makeListProfileObjectTypes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listProfileObjectTypesOperation(),
    ),
  );

/** Returns a list of objects associated with a profile of a given ProfileObjectType. */
export const makeListProfileObjects = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listProfileObjectsOperation()),
  );

/** Returns a list of recommender filters in the specified domain. This call returns one page. Use listRecommenderFiltersPages to read subsequent pages. */
export const makeListRecommenderFilters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listRecommenderFiltersOperation(),
    ),
  );

/** Returns a list of available recommender recipes that can be used to create recommenders. This call returns one page. Use listRecommenderRecipesPages to read subsequent pages. */
export const makeListRecommenderRecipes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listRecommenderRecipesOperation(),
    ),
  );

/** Returns a list of recommender schemas in the specified domain. This call returns one page. Use listRecommenderSchemasPages to read subsequent pages. */
export const makeListRecommenderSchemas = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listRecommenderSchemasOperation(),
    ),
  );

/** Returns a list of recommenders in the specified domain. This call returns one page. Use listRecommendersPages to read subsequent pages. */
export const makeListRecommenders = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listRecommendersOperation()),
  );

/** Returns a set of MatchIds that belong to the given domain. This call returns one page. Use listRuleBasedMatchesPages to read subsequent pages. */
export const makeListRuleBasedMatches = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listRuleBasedMatchesOperation()),
  );

/** Lists all segment definitions under a domain. This call returns one page. Use listSegmentDefinitionsPages to read subsequent pages. */
export const makeListSegmentDefinitions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listSegmentDefinitionsOperation(),
    ),
  );

/** Returns the most recent membership events for a segment. Each event represents a profile that entered or exited the segment. This call returns one page. Use listSegmentSubscriptionEventsPages to read subsequent pages. */
export const makeListSegmentSubscriptionEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      listSegmentSubscriptionEventsOperation(),
    ),
  );

/** Displays the tags associated with an Amazon Connect Customer Profiles resource. In Connect Customer Profiles, domains, profile object types, and integrations can be tagged. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listTagsForResourceOperation()),
  );

/** This API retrieves a list of upload jobs for the specified domain. This call returns one page. Use listUploadJobsPages to read subsequent pages. */
export const makeListUploadJobs = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listUploadJobsOperation()),
  );

/** Query to list all workflows. */
export const makeListWorkflows = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(listWorkflowsOperation()),
  );

/** Runs an AWS Lambda job that does the following: */
export const makeMergeProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(mergeProfilesOperation()),
  );

/** Create/Update a DomainObjectType in a Customer Profiles domain. To create a new DomainObjectType, Data Store needs to be enabled on the Domain. */
export const makePutDomainObjectType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(putDomainObjectTypeOperation()),
  );

/** Adds an integration between the service and a third-party service, which includes Amazon AppFlow and Amazon Connect. */
export const makePutIntegration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(putIntegrationOperation()),
  );

/** Creates or updates the intent definition for an intent domain in a domain. The intent definition specifies which Predictive Intent types are enabled. Each request replaces the full set of intent configurations, so include every intent type that you want to keep. */
export const makePutIntentDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(putIntentDefinitionOperation()),
  );

/** Adds additional objects to customer profiles of a given ObjectType. */
export const makePutProfileObject = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(putProfileObjectOperation()),
  );

/** Defines a ProfileObjectType. */
export const makePutProfileObjectType = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(putProfileObjectTypeOperation()),
  );

/** Creates or updates a segment subscription for membership events. When a subscription is created, an initial snapshot is taken and the system begins monitoring for membership changes. */
export const makePutSegmentSubscription = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      putSegmentSubscriptionOperation(),
    ),
  );

/** Searches for profiles within a specific domain using one or more predefined search keys (e.g., _fullName, _phone, _email, _account, etc.) and/or custom-defined search keys. A search key is a data type pair that consists of a KeyName and Values list. */
export const makeSearchProfiles = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(searchProfilesOperation()),
  );

/** Retrieves recommendations for a profile in a specific domain. The profile is identified using a search key, which consists of a KeyName and a KeyValues list. The KeyName can be a predefined key (for example, _profileId, _phone, _email) or a custom-defined key. */
export const makeSearchRecommendations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      searchRecommendationsOperation(),
    ),
  );

/** Starts a recommender that was previously stopped. Starting a recommender resumes its ability to generate recommendations. Success means AWS accepted the request. */
export const makeStartRecommender = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(startRecommenderOperation()),
  );

/** This API starts the processing of an upload job to ingest profile data. Success means AWS accepted the request. */
export const makeStartUploadJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(startUploadJobOperation()),
  );

/** Stops a recommender, suspending its ability to generate recommendations. The recommender can be restarted later using StartRecommender. Success means AWS accepted the request. */
export const makeStopRecommender = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(stopRecommenderOperation()),
  );

/** This API stops the processing of an upload job. Success means AWS accepted the request. */
export const makeStopUploadJob = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(stopUploadJobOperation()),
  );

/** Assigns one or more tags (key-value pairs) to the specified Amazon Connect Customer Profiles resource. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. In Connect Customer Profiles, domains, profile object types, and integrations can be tagged. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified Amazon Connect Customer Profiles resource. In Connect Customer Profiles, domains, profile object types, and integrations can be tagged. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(untagResourceOperation()),
  );

/** Updates an existing calculated attribute definition. When updating the Conditions, note that increasing the date range of a calculated attribute will not trigger inclusion of historical data greater than the current date range. */
export const makeUpdateCalculatedAttributeDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      updateCalculatedAttributeDefinitionOperation(),
    ),
  );

/** Updates the properties of a domain, including creating or selecting a dead letter queue or an encryption key. */
export const makeUpdateDomain = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(updateDomainOperation()),
  );

/** Updates the layout used to view data for a specific domain. This API can only be invoked from the Amazon Connect admin website. */
export const makeUpdateDomainLayout = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(updateDomainLayoutOperation()),
  );

/** Updates the replica definition of a domain for the specified replica Region. Only DeadLetterQueueUrl can be updated. Region and KmsKey cannot be changed. */
export const makeUpdateDomainReplicaDefinition = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(
      updateDomainReplicaDefinitionOperation(),
    ),
  );

/** Update the properties of an Event Trigger. */
export const makeUpdateEventTrigger = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(updateEventTriggerOperation()),
  );

/** Updates the properties of a profile. The ProfileId is required for updating a customer profile. */
export const makeUpdateProfile = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(updateProfileOperation()),
  );

/** Updates the properties of an existing recommender, allowing you to modify its configuration and description. */
export const makeUpdateRecommender = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(customerProfilesService)(updateRecommenderOperation()),
  );

/** The makeCustomerProfilesClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCustomerProfilesClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(customerProfilesService);
    const bindOperationPages = aws.bindOperationPages(customerProfilesService);
    const getSimilarProfilesOperationDefinition = getSimilarProfilesOperation();
    const listDomainLayoutsOperationDefinition = listDomainLayoutsOperation();
    const listDomainObjectTypesOperationDefinition =
      listDomainObjectTypesOperation();
    const listDomainReplicaDefinitionsOperationDefinition =
      listDomainReplicaDefinitionsOperation();
    const listEventStreamsOperationDefinition = listEventStreamsOperation();
    const listEventTriggersOperationDefinition = listEventTriggersOperation();
    const listIntentTypesOperationDefinition = listIntentTypesOperation();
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
      /** Returns intents for a profile. Predictive Intent analyzes the recent web clickstream activity of the profile to generate the requested intents. The profile is identified using a search key, which consists of a KeyName and a KeyValues list. */
      batchGetIntentForProfile: bindOperation(
        batchGetIntentForProfileOperation(),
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
      /** Creates a replica definition for a domain. The replica definition enables replication of the domain's Customer Profiles configuration to the specified replica Region. */
      createDomainReplicaDefinition: bindOperation(
        createDomainReplicaDefinitionOperation(),
      ),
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
      /** Deletes the intent definition for an intent domain in a domain. Success means AWS accepted the request. */
      deleteIntentDefinition: bindOperation(deleteIntentDefinitionOperation()),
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
      /** Returns the replica definition of a domain for the specified replica Region. */
      getDomainReplicaDefinition: bindOperation(
        getDomainReplicaDefinitionOperation(),
      ),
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
      /** Returns the intent definition for an intent domain in a domain. */
      getIntentDefinition: bindOperation(getIntentDefinitionOperation()),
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
      /** Returns the replica definitions of a domain. This call returns one page. Use listDomainReplicaDefinitionsPages to read subsequent pages. */
      listDomainReplicaDefinitions: bindOperation(
        listDomainReplicaDefinitionsOperationDefinition,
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
      /** Returns the Predictive Intent types that you can enable in an intent definition, grouped by intent domain. This call returns one page. Use listIntentTypesPages to read subsequent pages. */
      listIntentTypes: bindOperation(listIntentTypesOperationDefinition),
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
      /** Creates or updates the intent definition for an intent domain in a domain. The intent definition specifies which Predictive Intent types are enabled. Each request replaces the full set of intent configurations, so include every intent type that you want to keep. */
      putIntentDefinition: bindOperation(putIntentDefinitionOperation()),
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
      /** Updates the replica definition of a domain for the specified replica Region. Only DeadLetterQueueUrl can be updated. Region and KmsKey cannot be changed. */
      updateDomainReplicaDefinition: bindOperation(
        updateDomainReplicaDefinitionOperation(),
      ),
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
      listDomainReplicaDefinitionsPages: bindOperationPages(
        listDomainReplicaDefinitionsOperationDefinition,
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
      listIntentTypesPages: bindOperationPages(
        listIntentTypesOperationDefinition,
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
