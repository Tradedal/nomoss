import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AcceptResourceGroupingRecommendationsRequest as Schemas_AcceptResourceGroupingRecommendationsRequest,
  AcceptResourceGroupingRecommendationsResponseContent as Schemas_AcceptResourceGroupingRecommendationsResponseContent,
  AccessDeniedException as Schemas_AccessDeniedException,
  AddDraftAppVersionResourceMappingsRequest as Schemas_AddDraftAppVersionResourceMappingsRequest,
  AddDraftAppVersionResourceMappingsResponseContent as Schemas_AddDraftAppVersionResourceMappingsResponseContent,
  BatchUpdateRecommendationStatusRequest as Schemas_BatchUpdateRecommendationStatusRequest,
  BatchUpdateRecommendationStatusResponseContent as Schemas_BatchUpdateRecommendationStatusResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateAppRequest as Schemas_CreateAppRequest,
  CreateAppResponseContent as Schemas_CreateAppResponseContent,
  CreateAppVersionAppComponentRequest as Schemas_CreateAppVersionAppComponentRequest,
  CreateAppVersionAppComponentResponseContent as Schemas_CreateAppVersionAppComponentResponseContent,
  CreateAppVersionResourceRequest as Schemas_CreateAppVersionResourceRequest,
  CreateAppVersionResourceResponseContent as Schemas_CreateAppVersionResourceResponseContent,
  CreateRecommendationTemplateRequest as Schemas_CreateRecommendationTemplateRequest,
  CreateRecommendationTemplateResponseContent as Schemas_CreateRecommendationTemplateResponseContent,
  CreateResiliencyPolicyRequest as Schemas_CreateResiliencyPolicyRequest,
  CreateResiliencyPolicyResponseContent as Schemas_CreateResiliencyPolicyResponseContent,
  DeleteAppAssessmentRequest as Schemas_DeleteAppAssessmentRequest,
  DeleteAppAssessmentResponseContent as Schemas_DeleteAppAssessmentResponseContent,
  DeleteAppInputSourceRequest as Schemas_DeleteAppInputSourceRequest,
  DeleteAppInputSourceResponseContent as Schemas_DeleteAppInputSourceResponseContent,
  DeleteAppRequest as Schemas_DeleteAppRequest,
  DeleteAppResponseContent as Schemas_DeleteAppResponseContent,
  DeleteAppVersionAppComponentRequest as Schemas_DeleteAppVersionAppComponentRequest,
  DeleteAppVersionAppComponentResponseContent as Schemas_DeleteAppVersionAppComponentResponseContent,
  DeleteAppVersionResourceRequest as Schemas_DeleteAppVersionResourceRequest,
  DeleteAppVersionResourceResponseContent as Schemas_DeleteAppVersionResourceResponseContent,
  DeleteRecommendationTemplateRequest as Schemas_DeleteRecommendationTemplateRequest,
  DeleteRecommendationTemplateResponseContent as Schemas_DeleteRecommendationTemplateResponseContent,
  DeleteResiliencyPolicyRequest as Schemas_DeleteResiliencyPolicyRequest,
  DeleteResiliencyPolicyResponseContent as Schemas_DeleteResiliencyPolicyResponseContent,
  DescribeAppAssessmentRequest as Schemas_DescribeAppAssessmentRequest,
  DescribeAppAssessmentResponseContent as Schemas_DescribeAppAssessmentResponseContent,
  DescribeAppRequest as Schemas_DescribeAppRequest,
  DescribeAppResponseContent as Schemas_DescribeAppResponseContent,
  DescribeAppVersionAppComponentRequest as Schemas_DescribeAppVersionAppComponentRequest,
  DescribeAppVersionAppComponentResponseContent as Schemas_DescribeAppVersionAppComponentResponseContent,
  DescribeAppVersionRequest as Schemas_DescribeAppVersionRequest,
  DescribeAppVersionResourceRequest as Schemas_DescribeAppVersionResourceRequest,
  DescribeAppVersionResourceResponseContent as Schemas_DescribeAppVersionResourceResponseContent,
  DescribeAppVersionResourcesResolutionStatusRequest as Schemas_DescribeAppVersionResourcesResolutionStatusRequest,
  DescribeAppVersionResourcesResolutionStatusResponseContent as Schemas_DescribeAppVersionResourcesResolutionStatusResponseContent,
  DescribeAppVersionResponseContent as Schemas_DescribeAppVersionResponseContent,
  DescribeAppVersionTemplateRequest as Schemas_DescribeAppVersionTemplateRequest,
  DescribeAppVersionTemplateResponseContent as Schemas_DescribeAppVersionTemplateResponseContent,
  DescribeDraftAppVersionResourcesImportStatusRequest as Schemas_DescribeDraftAppVersionResourcesImportStatusRequest,
  DescribeDraftAppVersionResourcesImportStatusResponseContent as Schemas_DescribeDraftAppVersionResourcesImportStatusResponseContent,
  DescribeMetricsExportRequest as Schemas_DescribeMetricsExportRequest,
  DescribeMetricsExportResponseContent as Schemas_DescribeMetricsExportResponseContent,
  DescribeResiliencyPolicyRequest as Schemas_DescribeResiliencyPolicyRequest,
  DescribeResiliencyPolicyResponseContent as Schemas_DescribeResiliencyPolicyResponseContent,
  DescribeResourceGroupingRecommendationTaskRequest as Schemas_DescribeResourceGroupingRecommendationTaskRequest,
  DescribeResourceGroupingRecommendationTaskResponseContent as Schemas_DescribeResourceGroupingRecommendationTaskResponseContent,
  ImportResourcesToDraftAppVersionRequest as Schemas_ImportResourcesToDraftAppVersionRequest,
  ImportResourcesToDraftAppVersionResponseContent as Schemas_ImportResourcesToDraftAppVersionResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAlarmRecommendationsRequest as Schemas_ListAlarmRecommendationsRequest,
  ListAlarmRecommendationsResponseContent as Schemas_ListAlarmRecommendationsResponseContent,
  ListAppAssessmentComplianceDriftsRequest as Schemas_ListAppAssessmentComplianceDriftsRequest,
  ListAppAssessmentComplianceDriftsResponseContent as Schemas_ListAppAssessmentComplianceDriftsResponseContent,
  ListAppAssessmentResourceDriftsRequest as Schemas_ListAppAssessmentResourceDriftsRequest,
  ListAppAssessmentResourceDriftsResponseContent as Schemas_ListAppAssessmentResourceDriftsResponseContent,
  ListAppAssessmentsRequest as Schemas_ListAppAssessmentsRequest,
  ListAppAssessmentsResponseContent as Schemas_ListAppAssessmentsResponseContent,
  ListAppComponentCompliancesRequest as Schemas_ListAppComponentCompliancesRequest,
  ListAppComponentCompliancesResponseContent as Schemas_ListAppComponentCompliancesResponseContent,
  ListAppComponentRecommendationsRequest as Schemas_ListAppComponentRecommendationsRequest,
  ListAppComponentRecommendationsResponseContent as Schemas_ListAppComponentRecommendationsResponseContent,
  ListAppInputSourcesRequest as Schemas_ListAppInputSourcesRequest,
  ListAppInputSourcesResponseContent as Schemas_ListAppInputSourcesResponseContent,
  ListAppsRequest as Schemas_ListAppsRequest,
  ListAppsResponseContent as Schemas_ListAppsResponseContent,
  ListAppVersionAppComponentsRequest as Schemas_ListAppVersionAppComponentsRequest,
  ListAppVersionAppComponentsResponseContent as Schemas_ListAppVersionAppComponentsResponseContent,
  ListAppVersionResourceMappingsRequest as Schemas_ListAppVersionResourceMappingsRequest,
  ListAppVersionResourceMappingsResponseContent as Schemas_ListAppVersionResourceMappingsResponseContent,
  ListAppVersionResourcesRequest as Schemas_ListAppVersionResourcesRequest,
  ListAppVersionResourcesResponseContent as Schemas_ListAppVersionResourcesResponseContent,
  ListAppVersionsRequest as Schemas_ListAppVersionsRequest,
  ListAppVersionsResponseContent as Schemas_ListAppVersionsResponseContent,
  ListMetricsRequest as Schemas_ListMetricsRequest,
  ListMetricsResponseContent as Schemas_ListMetricsResponseContent,
  ListRecommendationTemplatesRequest as Schemas_ListRecommendationTemplatesRequest,
  ListRecommendationTemplatesResponseContent as Schemas_ListRecommendationTemplatesResponseContent,
  ListResiliencyPoliciesRequest as Schemas_ListResiliencyPoliciesRequest,
  ListResiliencyPoliciesResponseContent as Schemas_ListResiliencyPoliciesResponseContent,
  ListResourceGroupingRecommendationsRequest as Schemas_ListResourceGroupingRecommendationsRequest,
  ListResourceGroupingRecommendationsResponseContent as Schemas_ListResourceGroupingRecommendationsResponseContent,
  ListSopRecommendationsRequest as Schemas_ListSopRecommendationsRequest,
  ListSopRecommendationsResponseContent as Schemas_ListSopRecommendationsResponseContent,
  ListSuggestedResiliencyPoliciesRequest as Schemas_ListSuggestedResiliencyPoliciesRequest,
  ListSuggestedResiliencyPoliciesResponseContent as Schemas_ListSuggestedResiliencyPoliciesResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTestRecommendationsRequest as Schemas_ListTestRecommendationsRequest,
  ListTestRecommendationsResponseContent as Schemas_ListTestRecommendationsResponseContent,
  ListUnsupportedAppVersionResourcesRequest as Schemas_ListUnsupportedAppVersionResourcesRequest,
  ListUnsupportedAppVersionResourcesResponseContent as Schemas_ListUnsupportedAppVersionResourcesResponseContent,
  PublishAppVersionRequest as Schemas_PublishAppVersionRequest,
  PublishAppVersionResponseContent as Schemas_PublishAppVersionResponseContent,
  PutDraftAppVersionTemplateRequest as Schemas_PutDraftAppVersionTemplateRequest,
  PutDraftAppVersionTemplateResponseContent as Schemas_PutDraftAppVersionTemplateResponseContent,
  RejectResourceGroupingRecommendationsRequest as Schemas_RejectResourceGroupingRecommendationsRequest,
  RejectResourceGroupingRecommendationsResponseContent as Schemas_RejectResourceGroupingRecommendationsResponseContent,
  RemoveDraftAppVersionResourceMappingsRequest as Schemas_RemoveDraftAppVersionResourceMappingsRequest,
  RemoveDraftAppVersionResourceMappingsResponseContent as Schemas_RemoveDraftAppVersionResourceMappingsResponseContent,
  ResolveAppVersionResourcesRequest as Schemas_ResolveAppVersionResourcesRequest,
  ResolveAppVersionResourcesResponseContent as Schemas_ResolveAppVersionResourcesResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartAppAssessmentRequest as Schemas_StartAppAssessmentRequest,
  StartAppAssessmentResponseContent as Schemas_StartAppAssessmentResponseContent,
  StartMetricsExportRequest as Schemas_StartMetricsExportRequest,
  StartMetricsExportResponseContent as Schemas_StartMetricsExportResponseContent,
  StartResourceGroupingRecommendationTaskRequest as Schemas_StartResourceGroupingRecommendationTaskRequest,
  StartResourceGroupingRecommendationTaskResponseContent as Schemas_StartResourceGroupingRecommendationTaskResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAppRequest as Schemas_UpdateAppRequest,
  UpdateAppResponseContent as Schemas_UpdateAppResponseContent,
  UpdateAppVersionAppComponentRequest as Schemas_UpdateAppVersionAppComponentRequest,
  UpdateAppVersionAppComponentResponseContent as Schemas_UpdateAppVersionAppComponentResponseContent,
  UpdateAppVersionRequest as Schemas_UpdateAppVersionRequest,
  UpdateAppVersionResourceRequest as Schemas_UpdateAppVersionResourceRequest,
  UpdateAppVersionResourceResponseContent as Schemas_UpdateAppVersionResourceResponseContent,
  UpdateAppVersionResponseContent as Schemas_UpdateAppVersionResponseContent,
  UpdateResiliencyPolicyRequest as Schemas_UpdateResiliencyPolicyRequest,
  UpdateResiliencyPolicyResponseContent as Schemas_UpdateResiliencyPolicyResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const resilienceHubService: AwsServiceDefinition = {
  service: "com.amazonaws.resiliencehub#AwsResilienceHub",
  version: "2020-04-30",
  protocol: "restJson1",
  signingName: "resiliencehub",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://resiliencehub.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://resiliencehub.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://resiliencehub.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://resiliencehub.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://resiliencehub.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://resiliencehub.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://resiliencehub-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://resiliencehub-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://resiliencehub-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://resiliencehub-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://resiliencehub-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://resiliencehub-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://resiliencehub.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://resiliencehub.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://resiliencehub.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://resiliencehub.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://resiliencehub.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://resiliencehub.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://resiliencehub-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://resiliencehub-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://resiliencehub-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://resiliencehub-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://resiliencehub-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://resiliencehub-fips.{region}.api.amazonwebservices.eu",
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

const resilienceHubErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const resilienceHubErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const resilienceHubErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const resilienceHubErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const resilienceHubErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const resilienceHubErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const resilienceHubErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const acceptResourceGroupingRecommendationsOperation = () =>
  ({
    name: "AcceptResourceGroupingRecommendations",
    method: "POST",
    path: "/accept-resource-grouping-recommendations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AcceptResourceGroupingRecommendationsRequest.mapFields(
        FxStruct_pick(["entries", "appArn"]),
      ),
    },
    input: Schemas_AcceptResourceGroupingRecommendationsRequest,
    output: Schemas_AcceptResourceGroupingRecommendationsResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const addDraftAppVersionResourceMappingsOperation = () =>
  ({
    name: "AddDraftAppVersionResourceMappings",
    method: "POST",
    path: "/add-draft-app-version-resource-mappings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_AddDraftAppVersionResourceMappingsRequest.mapFields(
        FxStruct_pick(["resourceMappings", "appArn"]),
      ),
    },
    input: Schemas_AddDraftAppVersionResourceMappingsRequest,
    output: Schemas_AddDraftAppVersionResourceMappingsResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorServiceQuotaExceededException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const batchUpdateRecommendationStatusOperation = () =>
  ({
    name: "BatchUpdateRecommendationStatus",
    method: "POST",
    path: "/batch-update-recommendation-status",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_BatchUpdateRecommendationStatusRequest.mapFields(
        FxStruct_pick(["appArn", "requestEntries"]),
      ),
    },
    input: Schemas_BatchUpdateRecommendationStatusRequest,
    output: Schemas_BatchUpdateRecommendationStatusResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const createAppOperation = () =>
  ({
    name: "CreateApp",
    method: "POST",
    path: "/create-app",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAppRequest.mapFields(
        FxStruct_pick([
          "policyArn",
          "awsApplicationArn",
          "assessmentSchedule",
          "permissionModel",
          "clientToken",
          "name",
          "description",
          "eventSubscriptions",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAppRequest,
    output: Schemas_CreateAppResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorServiceQuotaExceededException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const createAppVersionAppComponentOperation = () =>
  ({
    name: "CreateAppVersionAppComponent",
    method: "POST",
    path: "/create-app-version-app-component",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAppVersionAppComponentRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "appArn",
          "name",
          "additionalInfo",
          "id",
          "type",
        ]),
      ),
    },
    input: Schemas_CreateAppVersionAppComponentRequest,
    output: Schemas_CreateAppVersionAppComponentResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorServiceQuotaExceededException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const createAppVersionResourceOperation = () =>
  ({
    name: "CreateAppVersionResource",
    method: "POST",
    path: "/create-app-version-resource",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAppVersionResourceRequest.mapFields(
        FxStruct_pick([
          "physicalResourceId",
          "awsRegion",
          "awsAccountId",
          "appComponents",
          "clientToken",
          "appArn",
          "additionalInfo",
          "logicalResourceId",
          "resourceName",
          "resourceType",
        ]),
      ),
    },
    input: Schemas_CreateAppVersionResourceRequest,
    output: Schemas_CreateAppVersionResourceResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorServiceQuotaExceededException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const createRecommendationTemplateOperation = () =>
  ({
    name: "CreateRecommendationTemplate",
    method: "POST",
    path: "/create-recommendation-template",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateRecommendationTemplateRequest.mapFields(
        FxStruct_pick([
          "bucketName",
          "clientToken",
          "recommendationIds",
          "format",
          "recommendationTypes",
          "name",
          "assessmentArn",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateRecommendationTemplateRequest,
    output: Schemas_CreateRecommendationTemplateResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorServiceQuotaExceededException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const createResiliencyPolicyOperation = () =>
  ({
    name: "CreateResiliencyPolicy",
    method: "POST",
    path: "/create-resiliency-policy",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateResiliencyPolicyRequest.mapFields(
        FxStruct_pick([
          "policyDescription",
          "tier",
          "policyName",
          "dataLocationConstraint",
          "clientToken",
          "policy",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateResiliencyPolicyRequest,
    output: Schemas_CreateResiliencyPolicyResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorServiceQuotaExceededException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const deleteAppOperation = () =>
  ({
    name: "DeleteApp",
    method: "POST",
    path: "/delete-app",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteAppRequest.mapFields(
        FxStruct_pick(["forceDelete", "clientToken", "appArn"]),
      ),
    },
    input: Schemas_DeleteAppRequest,
    output: Schemas_DeleteAppResponseContent,
    errors: [
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const deleteAppAssessmentOperation = () =>
  ({
    name: "DeleteAppAssessment",
    method: "POST",
    path: "/delete-app-assessment",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteAppAssessmentRequest.mapFields(
        FxStruct_pick(["clientToken", "assessmentArn"]),
      ),
    },
    input: Schemas_DeleteAppAssessmentRequest,
    output: Schemas_DeleteAppAssessmentResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const deleteAppInputSourceOperation = () =>
  ({
    name: "DeleteAppInputSource",
    method: "POST",
    path: "/delete-app-input-source",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteAppInputSourceRequest.mapFields(
        FxStruct_pick([
          "sourceArn",
          "eksSourceClusterNamespace",
          "terraformSource",
          "clientToken",
          "appArn",
        ]),
      ),
    },
    input: Schemas_DeleteAppInputSourceRequest,
    output: Schemas_DeleteAppInputSourceResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const deleteAppVersionAppComponentOperation = () =>
  ({
    name: "DeleteAppVersionAppComponent",
    method: "POST",
    path: "/delete-app-version-app-component",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteAppVersionAppComponentRequest.mapFields(
        FxStruct_pick(["clientToken", "appArn", "id"]),
      ),
    },
    input: Schemas_DeleteAppVersionAppComponentRequest,
    output: Schemas_DeleteAppVersionAppComponentResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const deleteAppVersionResourceOperation = () =>
  ({
    name: "DeleteAppVersionResource",
    method: "POST",
    path: "/delete-app-version-resource",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteAppVersionResourceRequest.mapFields(
        FxStruct_pick([
          "physicalResourceId",
          "awsRegion",
          "awsAccountId",
          "clientToken",
          "appArn",
          "logicalResourceId",
          "resourceName",
        ]),
      ),
    },
    input: Schemas_DeleteAppVersionResourceRequest,
    output: Schemas_DeleteAppVersionResourceResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const deleteRecommendationTemplateOperation = () =>
  ({
    name: "DeleteRecommendationTemplate",
    method: "POST",
    path: "/delete-recommendation-template",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteRecommendationTemplateRequest.mapFields(
        FxStruct_pick(["clientToken", "recommendationTemplateArn"]),
      ),
    },
    input: Schemas_DeleteRecommendationTemplateRequest,
    output: Schemas_DeleteRecommendationTemplateResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const deleteResiliencyPolicyOperation = () =>
  ({
    name: "DeleteResiliencyPolicy",
    method: "POST",
    path: "/delete-resiliency-policy",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteResiliencyPolicyRequest.mapFields(
        FxStruct_pick(["policyArn", "clientToken"]),
      ),
    },
    input: Schemas_DeleteResiliencyPolicyRequest,
    output: Schemas_DeleteResiliencyPolicyResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const describeAppOperation = () =>
  ({
    name: "DescribeApp",
    method: "POST",
    path: "/describe-app",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeAppRequest.mapFields(FxStruct_pick(["appArn"])),
    },
    input: Schemas_DescribeAppRequest,
    output: Schemas_DescribeAppResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const describeAppAssessmentOperation = () =>
  ({
    name: "DescribeAppAssessment",
    method: "POST",
    path: "/describe-app-assessment",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeAppAssessmentRequest.mapFields(
        FxStruct_pick(["assessmentArn"]),
      ),
    },
    input: Schemas_DescribeAppAssessmentRequest,
    output: Schemas_DescribeAppAssessmentResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const describeAppVersionOperation = () =>
  ({
    name: "DescribeAppVersion",
    method: "POST",
    path: "/describe-app-version",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeAppVersionRequest.mapFields(
        FxStruct_pick(["appVersion", "appArn"]),
      ),
    },
    input: Schemas_DescribeAppVersionRequest,
    output: Schemas_DescribeAppVersionResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const describeAppVersionAppComponentOperation = () =>
  ({
    name: "DescribeAppVersionAppComponent",
    method: "POST",
    path: "/describe-app-version-app-component",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeAppVersionAppComponentRequest.mapFields(
        FxStruct_pick(["appVersion", "appArn", "id"]),
      ),
    },
    input: Schemas_DescribeAppVersionAppComponentRequest,
    output: Schemas_DescribeAppVersionAppComponentResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const describeAppVersionResourceOperation = () =>
  ({
    name: "DescribeAppVersionResource",
    method: "POST",
    path: "/describe-app-version-resource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeAppVersionResourceRequest.mapFields(
        FxStruct_pick([
          "appVersion",
          "physicalResourceId",
          "awsRegion",
          "awsAccountId",
          "appArn",
          "logicalResourceId",
          "resourceName",
        ]),
      ),
    },
    input: Schemas_DescribeAppVersionResourceRequest,
    output: Schemas_DescribeAppVersionResourceResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const describeAppVersionResourcesResolutionStatusOperation = () =>
  ({
    name: "DescribeAppVersionResourcesResolutionStatus",
    method: "POST",
    path: "/describe-app-version-resources-resolution-status",
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_DescribeAppVersionResourcesResolutionStatusRequest.mapFields(
          FxStruct_pick(["resolutionId", "appVersion", "appArn"]),
        ),
    },
    input: Schemas_DescribeAppVersionResourcesResolutionStatusRequest,
    output: Schemas_DescribeAppVersionResourcesResolutionStatusResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const describeAppVersionTemplateOperation = () =>
  ({
    name: "DescribeAppVersionTemplate",
    method: "POST",
    path: "/describe-app-version-template",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeAppVersionTemplateRequest.mapFields(
        FxStruct_pick(["appVersion", "appArn"]),
      ),
    },
    input: Schemas_DescribeAppVersionTemplateRequest,
    output: Schemas_DescribeAppVersionTemplateResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const describeDraftAppVersionResourcesImportStatusOperation = () =>
  ({
    name: "DescribeDraftAppVersionResourcesImportStatus",
    method: "POST",
    path: "/describe-draft-app-version-resources-import-status",
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_DescribeDraftAppVersionResourcesImportStatusRequest.mapFields(
          FxStruct_pick(["appArn"]),
        ),
    },
    input: Schemas_DescribeDraftAppVersionResourcesImportStatusRequest,
    output: Schemas_DescribeDraftAppVersionResourcesImportStatusResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const describeMetricsExportOperation = () =>
  ({
    name: "DescribeMetricsExport",
    method: "POST",
    path: "/describe-metrics-export",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeMetricsExportRequest.mapFields(
        FxStruct_pick(["metricsExportId"]),
      ),
    },
    input: Schemas_DescribeMetricsExportRequest,
    output: Schemas_DescribeMetricsExportResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const describeResiliencyPolicyOperation = () =>
  ({
    name: "DescribeResiliencyPolicy",
    method: "POST",
    path: "/describe-resiliency-policy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DescribeResiliencyPolicyRequest.mapFields(
        FxStruct_pick(["policyArn"]),
      ),
    },
    input: Schemas_DescribeResiliencyPolicyRequest,
    output: Schemas_DescribeResiliencyPolicyResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const describeResourceGroupingRecommendationTaskOperation = () =>
  ({
    name: "DescribeResourceGroupingRecommendationTask",
    method: "POST",
    path: "/describe-resource-grouping-recommendation-task",
    rest: {
      status: 200,
    },
    requestFields: {
      payload:
        Schemas_DescribeResourceGroupingRecommendationTaskRequest.mapFields(
          FxStruct_pick(["groupingId", "appArn"]),
        ),
    },
    input: Schemas_DescribeResourceGroupingRecommendationTaskRequest,
    output: Schemas_DescribeResourceGroupingRecommendationTaskResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const importResourcesToDraftAppVersionOperation = () =>
  ({
    name: "ImportResourcesToDraftAppVersion",
    method: "POST",
    path: "/import-resources-to-draft-app-version",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ImportResourcesToDraftAppVersionRequest.mapFields(
        FxStruct_pick([
          "appArn",
          "sourceArns",
          "eksSources",
          "importStrategy",
          "terraformSources",
        ]),
      ),
    },
    input: Schemas_ImportResourcesToDraftAppVersionRequest,
    output: Schemas_ImportResourcesToDraftAppVersionResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorServiceQuotaExceededException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const listAlarmRecommendationsOperation = () =>
  ({
    name: "ListAlarmRecommendations",
    method: "POST",
    path: "/list-alarm-recommendations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAlarmRecommendationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "assessmentArn"]),
      ),
    },
    input: Schemas_ListAlarmRecommendationsRequest,
    output: Schemas_ListAlarmRecommendationsResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const listAppAssessmentComplianceDriftsOperation = () =>
  ({
    name: "ListAppAssessmentComplianceDrifts",
    method: "POST",
    path: "/list-app-assessment-compliance-drifts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAppAssessmentComplianceDriftsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "assessmentArn"]),
      ),
    },
    input: Schemas_ListAppAssessmentComplianceDriftsRequest,
    output: Schemas_ListAppAssessmentComplianceDriftsResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const listAppAssessmentResourceDriftsOperation = () =>
  ({
    name: "ListAppAssessmentResourceDrifts",
    method: "POST",
    path: "/list-app-assessment-resource-drifts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAppAssessmentResourceDriftsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "assessmentArn"]),
      ),
    },
    input: Schemas_ListAppAssessmentResourceDriftsRequest,
    output: Schemas_ListAppAssessmentResourceDriftsResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const listAppAssessmentsOperation = () =>
  ({
    name: "ListAppAssessments",
    method: "GET",
    path: "/list-app-assessments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAppAssessmentsRequest.mapFields(
        FxStruct_pick([
          "reverseOrder",
          "nextToken",
          "maxResults",
          "assessmentName",
          "appArn",
          "complianceStatus",
          "assessmentStatus",
          "invoker",
        ]),
      ),
    },
    input: Schemas_ListAppAssessmentsRequest,
    output: Schemas_ListAppAssessmentsResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const listAppComponentCompliancesOperation = () =>
  ({
    name: "ListAppComponentCompliances",
    method: "POST",
    path: "/list-app-component-compliances",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAppComponentCompliancesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "assessmentArn"]),
      ),
    },
    input: Schemas_ListAppComponentCompliancesRequest,
    output: Schemas_ListAppComponentCompliancesResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const listAppComponentRecommendationsOperation = () =>
  ({
    name: "ListAppComponentRecommendations",
    method: "POST",
    path: "/list-app-component-recommendations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAppComponentRecommendationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "assessmentArn"]),
      ),
    },
    input: Schemas_ListAppComponentRecommendationsRequest,
    output: Schemas_ListAppComponentRecommendationsResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const listAppInputSourcesOperation = () =>
  ({
    name: "ListAppInputSources",
    method: "POST",
    path: "/list-app-input-sources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAppInputSourcesRequest.mapFields(
        FxStruct_pick(["appVersion", "nextToken", "maxResults", "appArn"]),
      ),
    },
    input: Schemas_ListAppInputSourcesRequest,
    output: Schemas_ListAppInputSourcesResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const listAppVersionAppComponentsOperation = () =>
  ({
    name: "ListAppVersionAppComponents",
    method: "POST",
    path: "/list-app-version-app-components",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAppVersionAppComponentsRequest.mapFields(
        FxStruct_pick(["appVersion", "nextToken", "maxResults", "appArn"]),
      ),
    },
    input: Schemas_ListAppVersionAppComponentsRequest,
    output: Schemas_ListAppVersionAppComponentsResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const listAppVersionResourceMappingsOperation = () =>
  ({
    name: "ListAppVersionResourceMappings",
    method: "POST",
    path: "/list-app-version-resource-mappings",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAppVersionResourceMappingsRequest.mapFields(
        FxStruct_pick(["appVersion", "nextToken", "maxResults", "appArn"]),
      ),
    },
    input: Schemas_ListAppVersionResourceMappingsRequest,
    output: Schemas_ListAppVersionResourceMappingsResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const listAppVersionResourcesOperation = () =>
  ({
    name: "ListAppVersionResources",
    method: "POST",
    path: "/list-app-version-resources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAppVersionResourcesRequest.mapFields(
        FxStruct_pick([
          "resolutionId",
          "appVersion",
          "nextToken",
          "maxResults",
          "appArn",
        ]),
      ),
    },
    input: Schemas_ListAppVersionResourcesRequest,
    output: Schemas_ListAppVersionResourcesResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const listAppVersionsOperation = () =>
  ({
    name: "ListAppVersions",
    method: "POST",
    path: "/list-app-versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListAppVersionsRequest.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "appArn",
          "startTime",
          "endTime",
        ]),
      ),
    },
    input: Schemas_ListAppVersionsRequest,
    output: Schemas_ListAppVersionsResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const listAppsOperation = () =>
  ({
    name: "ListApps",
    method: "GET",
    path: "/list-apps",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAppsRequest.mapFields(
        FxStruct_pick([
          "awsApplicationArn",
          "nextToken",
          "maxResults",
          "reverseOrder",
          "name",
          "appArn",
          "toLastAssessmentTime",
          "fromLastAssessmentTime",
        ]),
      ),
    },
    input: Schemas_ListAppsRequest,
    output: Schemas_ListAppsResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const listMetricsOperation = () =>
  ({
    name: "ListMetrics",
    method: "POST",
    path: "/list-metrics",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListMetricsRequest.mapFields(
        FxStruct_pick([
          "nextToken",
          "maxResults",
          "fields",
          "conditions",
          "dataSource",
          "sorts",
        ]),
      ),
    },
    input: Schemas_ListMetricsRequest,
    output: Schemas_ListMetricsResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const listRecommendationTemplatesOperation = () =>
  ({
    name: "ListRecommendationTemplates",
    method: "GET",
    path: "/list-recommendation-templates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRecommendationTemplatesRequest.mapFields(
        FxStruct_pick([
          "reverseOrder",
          "nextToken",
          "maxResults",
          "name",
          "assessmentArn",
          "recommendationTemplateArn",
          "status",
        ]),
      ),
    },
    input: Schemas_ListRecommendationTemplatesRequest,
    output: Schemas_ListRecommendationTemplatesResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const listResiliencyPoliciesOperation = () =>
  ({
    name: "ListResiliencyPolicies",
    method: "GET",
    path: "/list-resiliency-policies",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListResiliencyPoliciesRequest.mapFields(
        FxStruct_pick(["policyName", "nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListResiliencyPoliciesRequest,
    output: Schemas_ListResiliencyPoliciesResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const listResourceGroupingRecommendationsOperation = () =>
  ({
    name: "ListResourceGroupingRecommendations",
    method: "GET",
    path: "/list-resource-grouping-recommendations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListResourceGroupingRecommendationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "appArn"]),
      ),
    },
    input: Schemas_ListResourceGroupingRecommendationsRequest,
    output: Schemas_ListResourceGroupingRecommendationsResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const listSopRecommendationsOperation = () =>
  ({
    name: "ListSopRecommendations",
    method: "POST",
    path: "/list-sop-recommendations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListSopRecommendationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "assessmentArn"]),
      ),
    },
    input: Schemas_ListSopRecommendationsRequest,
    output: Schemas_ListSopRecommendationsResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const listSuggestedResiliencyPoliciesOperation = () =>
  ({
    name: "ListSuggestedResiliencyPolicies",
    method: "GET",
    path: "/list-suggested-resiliency-policies",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSuggestedResiliencyPoliciesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListSuggestedResiliencyPoliciesRequest,
    output: Schemas_ListSuggestedResiliencyPoliciesResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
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
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const listTestRecommendationsOperation = () =>
  ({
    name: "ListTestRecommendations",
    method: "POST",
    path: "/list-test-recommendations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListTestRecommendationsRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "assessmentArn"]),
      ),
    },
    input: Schemas_ListTestRecommendationsRequest,
    output: Schemas_ListTestRecommendationsResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const listUnsupportedAppVersionResourcesOperation = () =>
  ({
    name: "ListUnsupportedAppVersionResources",
    method: "POST",
    path: "/list-unsupported-app-version-resources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListUnsupportedAppVersionResourcesRequest.mapFields(
        FxStruct_pick([
          "resolutionId",
          "appVersion",
          "nextToken",
          "maxResults",
          "appArn",
        ]),
      ),
    },
    input: Schemas_ListUnsupportedAppVersionResourcesRequest,
    output: Schemas_ListUnsupportedAppVersionResourcesResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const publishAppVersionOperation = () =>
  ({
    name: "PublishAppVersion",
    method: "POST",
    path: "/publish-app-version",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PublishAppVersionRequest.mapFields(
        FxStruct_pick(["appArn", "versionName"]),
      ),
    },
    input: Schemas_PublishAppVersionRequest,
    output: Schemas_PublishAppVersionResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const putDraftAppVersionTemplateOperation = () =>
  ({
    name: "PutDraftAppVersionTemplate",
    method: "POST",
    path: "/put-draft-app-version-template",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutDraftAppVersionTemplateRequest.mapFields(
        FxStruct_pick(["appArn", "appTemplateBody"]),
      ),
    },
    input: Schemas_PutDraftAppVersionTemplateRequest,
    output: Schemas_PutDraftAppVersionTemplateResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const rejectResourceGroupingRecommendationsOperation = () =>
  ({
    name: "RejectResourceGroupingRecommendations",
    method: "POST",
    path: "/reject-resource-grouping-recommendations",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RejectResourceGroupingRecommendationsRequest.mapFields(
        FxStruct_pick(["entries", "appArn"]),
      ),
    },
    input: Schemas_RejectResourceGroupingRecommendationsRequest,
    output: Schemas_RejectResourceGroupingRecommendationsResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const removeDraftAppVersionResourceMappingsOperation = () =>
  ({
    name: "RemoveDraftAppVersionResourceMappings",
    method: "POST",
    path: "/remove-draft-app-version-resource-mappings",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_RemoveDraftAppVersionResourceMappingsRequest.mapFields(
        FxStruct_pick([
          "resourceNames",
          "logicalStackNames",
          "resourceGroupNames",
          "eksSourceNames",
          "appArn",
          "appRegistryAppNames",
          "terraformSourceNames",
        ]),
      ),
    },
    input: Schemas_RemoveDraftAppVersionResourceMappingsRequest,
    output: Schemas_RemoveDraftAppVersionResourceMappingsResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const resolveAppVersionResourcesOperation = () =>
  ({
    name: "ResolveAppVersionResources",
    method: "POST",
    path: "/resolve-app-version-resources",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ResolveAppVersionResourcesRequest.mapFields(
        FxStruct_pick(["appVersion", "appArn"]),
      ),
    },
    input: Schemas_ResolveAppVersionResourcesRequest,
    output: Schemas_ResolveAppVersionResourcesResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const startAppAssessmentOperation = () =>
  ({
    name: "StartAppAssessment",
    method: "POST",
    path: "/start-app-assessment",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartAppAssessmentRequest.mapFields(
        FxStruct_pick([
          "appVersion",
          "clientToken",
          "assessmentName",
          "appArn",
          "tags",
        ]),
      ),
    },
    input: Schemas_StartAppAssessmentRequest,
    output: Schemas_StartAppAssessmentResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorServiceQuotaExceededException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const startMetricsExportOperation = () =>
  ({
    name: "StartMetricsExport",
    method: "POST",
    path: "/start-metrics-export",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartMetricsExportRequest.mapFields(
        FxStruct_pick(["bucketName", "clientToken"]),
      ),
    },
    input: Schemas_StartMetricsExportRequest,
    output: Schemas_StartMetricsExportResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorServiceQuotaExceededException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const startResourceGroupingRecommendationTaskOperation = () =>
  ({
    name: "StartResourceGroupingRecommendationTask",
    method: "POST",
    path: "/start-resource-grouping-recommendation-task",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartResourceGroupingRecommendationTaskRequest.mapFields(
        FxStruct_pick(["appArn"]),
      ),
    },
    input: Schemas_StartResourceGroupingRecommendationTaskRequest,
    output: Schemas_StartResourceGroupingRecommendationTaskResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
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
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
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
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const updateAppOperation = () =>
  ({
    name: "UpdateApp",
    method: "POST",
    path: "/update-app",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateAppRequest.mapFields(
        FxStruct_pick([
          "policyArn",
          "clearResiliencyPolicyArn",
          "assessmentSchedule",
          "permissionModel",
          "appArn",
          "description",
          "eventSubscriptions",
        ]),
      ),
    },
    input: Schemas_UpdateAppRequest,
    output: Schemas_UpdateAppResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const updateAppVersionOperation = () =>
  ({
    name: "UpdateAppVersion",
    method: "POST",
    path: "/update-app-version",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateAppVersionRequest.mapFields(
        FxStruct_pick(["appArn", "additionalInfo"]),
      ),
    },
    input: Schemas_UpdateAppVersionRequest,
    output: Schemas_UpdateAppVersionResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const updateAppVersionAppComponentOperation = () =>
  ({
    name: "UpdateAppVersionAppComponent",
    method: "POST",
    path: "/update-app-version-app-component",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateAppVersionAppComponentRequest.mapFields(
        FxStruct_pick(["appArn", "name", "additionalInfo", "id", "type"]),
      ),
    },
    input: Schemas_UpdateAppVersionAppComponentRequest,
    output: Schemas_UpdateAppVersionAppComponentResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const updateAppVersionResourceOperation = () =>
  ({
    name: "UpdateAppVersionResource",
    method: "POST",
    path: "/update-app-version-resource",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateAppVersionResourceRequest.mapFields(
        FxStruct_pick([
          "excluded",
          "physicalResourceId",
          "awsRegion",
          "awsAccountId",
          "appComponents",
          "appArn",
          "additionalInfo",
          "logicalResourceId",
          "resourceName",
          "resourceType",
        ]),
      ),
    },
    input: Schemas_UpdateAppVersionResourceRequest,
    output: Schemas_UpdateAppVersionResourceResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorServiceQuotaExceededException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

const updateResiliencyPolicyOperation = () =>
  ({
    name: "UpdateResiliencyPolicy",
    method: "POST",
    path: "/update-resiliency-policy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateResiliencyPolicyRequest.mapFields(
        FxStruct_pick([
          "policyArn",
          "policyDescription",
          "tier",
          "policyName",
          "dataLocationConstraint",
          "policy",
        ]),
      ),
    },
    input: Schemas_UpdateResiliencyPolicyRequest,
    output: Schemas_UpdateResiliencyPolicyResponseContent,
    errors: [
      resilienceHubErrorAccessDeniedException,
      resilienceHubErrorConflictException,
      resilienceHubErrorInternalServerException,
      resilienceHubErrorResourceNotFoundException,
      resilienceHubErrorThrottlingException,
      resilienceHubErrorValidationException,
    ],
  }) as const;

/** Accepts the resource grouping recommendations suggested by Resilience Hub for your application. */
export const makeAcceptResourceGroupingRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      acceptResourceGroupingRecommendationsOperation(),
    ),
  );

/** Adds the source of resource-maps to the draft version of an application. During assessment, Resilience Hub will use these resource-maps to resolve the latest physical ID for each resource in the application template. For more information about different types of resources supported by Resilience Hub and how to add them in your application, see Step 2: How is your application managed? in the Resilience Hub User Guide. */
export const makeAddDraftAppVersionResourceMappings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      addDraftAppVersionResourceMappingsOperation(),
    ),
  );

/** Enables you to include or exclude one or more operational recommendations. */
export const makeBatchUpdateRecommendationStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      batchUpdateRecommendationStatusOperation(),
    ),
  );

/** Creates an Resilience Hub application. An Resilience Hub application is a collection of Amazon Web Services resources structured to prevent and recover Amazon Web Services application disruptions. To describe a Resilience Hub application, you provide an application name, resources from one or more CloudFormation stacks, Resource Groups, Terraform state files, AppRegistry applications, and an appropriate resiliency policy. In addition, you can also add resources that are located on Amazon Elastic Kubernetes Service (Amazon EKS) clusters as optional resources. For more information about the number of resources supported per application, see Service quotas. */
export const makeCreateApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(createAppOperation()),
  );

/** Creates a new Application Component in the Resilience Hub application. */
export const makeCreateAppVersionAppComponent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      createAppVersionAppComponentOperation(),
    ),
  );

/** Adds a resource to the Resilience Hub application and assigns it to the specified Application Components. If you specify a new Application Component, Resilience Hub will automatically create the Application Component. */
export const makeCreateAppVersionResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      createAppVersionResourceOperation(),
    ),
  );

/** Creates a new recommendation template for the Resilience Hub application. */
export const makeCreateRecommendationTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      createRecommendationTemplateOperation(),
    ),
  );

/** Creates a resiliency policy for an application. */
export const makeCreateResiliencyPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(createResiliencyPolicyOperation()),
  );

/** Deletes an Resilience Hub application. This is a destructive action that can't be undone. */
export const makeDeleteApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(deleteAppOperation()),
  );

/** Deletes an Resilience Hub application assessment. This is a destructive action that can't be undone. */
export const makeDeleteAppAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(deleteAppAssessmentOperation()),
  );

/** Deletes the input source and all of its imported resources from the Resilience Hub application. */
export const makeDeleteAppInputSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(deleteAppInputSourceOperation()),
  );

/** Deletes an Application Component from the Resilience Hub application. */
export const makeDeleteAppVersionAppComponent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      deleteAppVersionAppComponentOperation(),
    ),
  );

/** Deletes a resource from the Resilience Hub application. */
export const makeDeleteAppVersionResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      deleteAppVersionResourceOperation(),
    ),
  );

/** Deletes a recommendation template. This is a destructive action that can't be undone. */
export const makeDeleteRecommendationTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      deleteRecommendationTemplateOperation(),
    ),
  );

/** Deletes a resiliency policy. This is a destructive action that can't be undone. */
export const makeDeleteResiliencyPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(deleteResiliencyPolicyOperation()),
  );

/** Describes an Resilience Hub application. */
export const makeDescribeApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(describeAppOperation()),
  );

/** Describes an assessment for an Resilience Hub application. */
export const makeDescribeAppAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(describeAppAssessmentOperation()),
  );

/** Describes the Resilience Hub application version. */
export const makeDescribeAppVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(describeAppVersionOperation()),
  );

/** Describes an Application Component in the Resilience Hub application. */
export const makeDescribeAppVersionAppComponent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      describeAppVersionAppComponentOperation(),
    ),
  );

/** Describes a resource of the Resilience Hub application. */
export const makeDescribeAppVersionResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      describeAppVersionResourceOperation(),
    ),
  );

/** Returns the resolution status for the specified resolution identifier for an application version. If resolutionId is not specified, the current resolution status is returned. */
export const makeDescribeAppVersionResourcesResolutionStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      describeAppVersionResourcesResolutionStatusOperation(),
    ),
  );

/** Describes details about an Resilience Hub application. */
export const makeDescribeAppVersionTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      describeAppVersionTemplateOperation(),
    ),
  );

/** Describes the status of importing resources to an application version. */
export const makeDescribeDraftAppVersionResourcesImportStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      describeDraftAppVersionResourcesImportStatusOperation(),
    ),
  );

/** Describes the metrics of the application configuration being exported. */
export const makeDescribeMetricsExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(describeMetricsExportOperation()),
  );

/** Describes a specified resiliency policy for an Resilience Hub application. The returned policy object includes creation time, data location constraints, the Amazon Resource Name (ARN) for the policy, tags, tier, and more. */
export const makeDescribeResiliencyPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      describeResiliencyPolicyOperation(),
    ),
  );

/** Describes the resource grouping recommendation tasks run by Resilience Hub for your application. */
export const makeDescribeResourceGroupingRecommendationTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      describeResourceGroupingRecommendationTaskOperation(),
    ),
  );

/** Imports resources to Resilience Hub application draft version from different input sources. For more information about the input sources supported by Resilience Hub, see Discover the structure and describe your Resilience Hub application. */
export const makeImportResourcesToDraftAppVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      importResourcesToDraftAppVersionOperation(),
    ),
  );

/** Lists the alarm recommendations for an Resilience Hub application. This call returns one page. Use listAlarmRecommendationsPages to read subsequent pages. */
export const makeListAlarmRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      listAlarmRecommendationsOperation(),
    ),
  );

/** List of compliance drifts that were detected while running an assessment. This call returns one page. Use listAppAssessmentComplianceDriftsPages to read subsequent pages. */
export const makeListAppAssessmentComplianceDrifts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      listAppAssessmentComplianceDriftsOperation(),
    ),
  );

/** List of resource drifts that were detected while running an assessment. This call returns one page. Use listAppAssessmentResourceDriftsPages to read subsequent pages. */
export const makeListAppAssessmentResourceDrifts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      listAppAssessmentResourceDriftsOperation(),
    ),
  );

/** Lists the assessments for an Resilience Hub application. You can use request parameters to refine the results for the response object. This call returns one page. Use listAppAssessmentsPages to read subsequent pages. */
export const makeListAppAssessments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(listAppAssessmentsOperation()),
  );

/** Lists the compliances for an Resilience Hub Application Component. This call returns one page. Use listAppComponentCompliancesPages to read subsequent pages. */
export const makeListAppComponentCompliances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      listAppComponentCompliancesOperation(),
    ),
  );

/** Lists the recommendations for an Resilience Hub Application Component. This call returns one page. Use listAppComponentRecommendationsPages to read subsequent pages. */
export const makeListAppComponentRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      listAppComponentRecommendationsOperation(),
    ),
  );

/** Lists all the input sources of the Resilience Hub application. For more information about the input sources supported by Resilience Hub, see Discover the structure and describe your Resilience Hub application. This call returns one page. Use listAppInputSourcesPages to read subsequent pages. */
export const makeListAppInputSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(listAppInputSourcesOperation()),
  );

/** Lists all the Application Components in the Resilience Hub application. This call returns one page. Use listAppVersionAppComponentsPages to read subsequent pages. */
export const makeListAppVersionAppComponents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      listAppVersionAppComponentsOperation(),
    ),
  );

/** Lists how the resources in an application version are mapped/sourced from. Mappings can be physical resource identifiers, CloudFormation stacks, resource-groups, or an application registry app. This call returns one page. Use listAppVersionResourceMappingsPages to read subsequent pages. */
export const makeListAppVersionResourceMappings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      listAppVersionResourceMappingsOperation(),
    ),
  );

/** Lists all the resources in an Resilience Hub application. This call returns one page. Use listAppVersionResourcesPages to read subsequent pages. */
export const makeListAppVersionResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(listAppVersionResourcesOperation()),
  );

/** Lists the different versions for the Resilience Hub applications. This call returns one page. Use listAppVersionsPages to read subsequent pages. */
export const makeListAppVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(listAppVersionsOperation()),
  );

/** Lists your Resilience Hub applications. This call returns one page. Use listAppsPages to read subsequent pages. */
export const makeListApps = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(listAppsOperation()),
  );

/** Lists the metrics that can be exported. This call returns one page. Use listMetricsPages to read subsequent pages. */
export const makeListMetrics = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(listMetricsOperation()),
  );

/** Lists the recommendation templates for the Resilience Hub applications. This call returns one page. Use listRecommendationTemplatesPages to read subsequent pages. */
export const makeListRecommendationTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      listRecommendationTemplatesOperation(),
    ),
  );

/** Lists the resiliency policies for the Resilience Hub applications. This call returns one page. Use listResiliencyPoliciesPages to read subsequent pages. */
export const makeListResiliencyPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(listResiliencyPoliciesOperation()),
  );

/** Lists the resource grouping recommendations suggested by Resilience Hub for your application. This call returns one page. Use listResourceGroupingRecommendationsPages to read subsequent pages. */
export const makeListResourceGroupingRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      listResourceGroupingRecommendationsOperation(),
    ),
  );

/** Lists the standard operating procedure (SOP) recommendations for the Resilience Hub applications. This call returns one page. Use listSopRecommendationsPages to read subsequent pages. */
export const makeListSopRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(listSopRecommendationsOperation()),
  );

/** Lists the suggested resiliency policies for the Resilience Hub applications. This call returns one page. Use listSuggestedResiliencyPoliciesPages to read subsequent pages. */
export const makeListSuggestedResiliencyPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      listSuggestedResiliencyPoliciesOperation(),
    ),
  );

/** Lists the tags for your resources in your Resilience Hub applications. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(listTagsForResourceOperation()),
  );

/** Lists the test recommendations for the Resilience Hub application. This call returns one page. Use listTestRecommendationsPages to read subsequent pages. */
export const makeListTestRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(listTestRecommendationsOperation()),
  );

/** Lists the resources that are not currently supported in Resilience Hub. An unsupported resource is a resource that exists in the object that was used to create an app, but is not supported by Resilience Hub. This call returns one page. Use listUnsupportedAppVersionResourcesPages to read subsequent pages. */
export const makeListUnsupportedAppVersionResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      listUnsupportedAppVersionResourcesOperation(),
    ),
  );

/** Publishes a new version of a specific Resilience Hub application. */
export const makePublishAppVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(publishAppVersionOperation()),
  );

/** Adds or updates the app template for an Resilience Hub application draft version. */
export const makePutDraftAppVersionTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      putDraftAppVersionTemplateOperation(),
    ),
  );

/** Rejects resource grouping recommendations. */
export const makeRejectResourceGroupingRecommendations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      rejectResourceGroupingRecommendationsOperation(),
    ),
  );

/** Removes resource mappings from a draft application version. */
export const makeRemoveDraftAppVersionResourceMappings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      removeDraftAppVersionResourceMappingsOperation(),
    ),
  );

/** Resolves the resources for an application version. */
export const makeResolveAppVersionResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      resolveAppVersionResourcesOperation(),
    ),
  );

/** Creates a new application assessment for an application. */
export const makeStartAppAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(startAppAssessmentOperation()),
  );

/** Initiates the export task of metrics. */
export const makeStartMetricsExport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(startMetricsExportOperation()),
  );

/** Starts grouping recommendation task. */
export const makeStartResourceGroupingRecommendationTask = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      startResourceGroupingRecommendationTaskOperation(),
    ),
  );

/** Applies one or more tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(tagResourceOperation()),
  );

/** Removes one or more tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(untagResourceOperation()),
  );

/** Updates an application. */
export const makeUpdateApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(updateAppOperation()),
  );

/** Updates the Resilience Hub application version. */
export const makeUpdateAppVersion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(updateAppVersionOperation()),
  );

/** Updates an existing Application Component in the Resilience Hub application. */
export const makeUpdateAppVersionAppComponent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      updateAppVersionAppComponentOperation(),
    ),
  );

/** Updates the resource details in the Resilience Hub application. */
export const makeUpdateAppVersionResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(
      updateAppVersionResourceOperation(),
    ),
  );

/** Updates a resiliency policy. */
export const makeUpdateResiliencyPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubService)(updateResiliencyPolicyOperation()),
  );

/** The makeResilienceHubClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeResilienceHubClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(resilienceHubService);
    const bindOperationPages = aws.bindOperationPages(resilienceHubService);
    const listAlarmRecommendationsOperationDefinition =
      listAlarmRecommendationsOperation();
    const listAppAssessmentComplianceDriftsOperationDefinition =
      listAppAssessmentComplianceDriftsOperation();
    const listAppAssessmentResourceDriftsOperationDefinition =
      listAppAssessmentResourceDriftsOperation();
    const listAppAssessmentsOperationDefinition = listAppAssessmentsOperation();
    const listAppComponentCompliancesOperationDefinition =
      listAppComponentCompliancesOperation();
    const listAppComponentRecommendationsOperationDefinition =
      listAppComponentRecommendationsOperation();
    const listAppInputSourcesOperationDefinition =
      listAppInputSourcesOperation();
    const listAppVersionAppComponentsOperationDefinition =
      listAppVersionAppComponentsOperation();
    const listAppVersionResourceMappingsOperationDefinition =
      listAppVersionResourceMappingsOperation();
    const listAppVersionResourcesOperationDefinition =
      listAppVersionResourcesOperation();
    const listAppVersionsOperationDefinition = listAppVersionsOperation();
    const listAppsOperationDefinition = listAppsOperation();
    const listMetricsOperationDefinition = listMetricsOperation();
    const listRecommendationTemplatesOperationDefinition =
      listRecommendationTemplatesOperation();
    const listResiliencyPoliciesOperationDefinition =
      listResiliencyPoliciesOperation();
    const listResourceGroupingRecommendationsOperationDefinition =
      listResourceGroupingRecommendationsOperation();
    const listSopRecommendationsOperationDefinition =
      listSopRecommendationsOperation();
    const listSuggestedResiliencyPoliciesOperationDefinition =
      listSuggestedResiliencyPoliciesOperation();
    const listTestRecommendationsOperationDefinition =
      listTestRecommendationsOperation();
    const listUnsupportedAppVersionResourcesOperationDefinition =
      listUnsupportedAppVersionResourcesOperation();
    return {
      /** Accepts the resource grouping recommendations suggested by Resilience Hub for your application. */
      acceptResourceGroupingRecommendations: bindOperation(
        acceptResourceGroupingRecommendationsOperation(),
      ),
      /** Adds the source of resource-maps to the draft version of an application. During assessment, Resilience Hub will use these resource-maps to resolve the latest physical ID for each resource in the application template. For more information about different types of resources supported by Resilience Hub and how to add them in your application, see Step 2: How is your application managed? in the Resilience Hub User Guide. */
      addDraftAppVersionResourceMappings: bindOperation(
        addDraftAppVersionResourceMappingsOperation(),
      ),
      /** Enables you to include or exclude one or more operational recommendations. */
      batchUpdateRecommendationStatus: bindOperation(
        batchUpdateRecommendationStatusOperation(),
      ),
      /** Creates an Resilience Hub application. An Resilience Hub application is a collection of Amazon Web Services resources structured to prevent and recover Amazon Web Services application disruptions. To describe a Resilience Hub application, you provide an application name, resources from one or more CloudFormation stacks, Resource Groups, Terraform state files, AppRegistry applications, and an appropriate resiliency policy. In addition, you can also add resources that are located on Amazon Elastic Kubernetes Service (Amazon EKS) clusters as optional resources. For more information about the number of resources supported per application, see Service quotas. */
      createApp: bindOperation(createAppOperation()),
      /** Creates a new Application Component in the Resilience Hub application. */
      createAppVersionAppComponent: bindOperation(
        createAppVersionAppComponentOperation(),
      ),
      /** Adds a resource to the Resilience Hub application and assigns it to the specified Application Components. If you specify a new Application Component, Resilience Hub will automatically create the Application Component. */
      createAppVersionResource: bindOperation(
        createAppVersionResourceOperation(),
      ),
      /** Creates a new recommendation template for the Resilience Hub application. */
      createRecommendationTemplate: bindOperation(
        createRecommendationTemplateOperation(),
      ),
      /** Creates a resiliency policy for an application. */
      createResiliencyPolicy: bindOperation(createResiliencyPolicyOperation()),
      /** Deletes an Resilience Hub application. This is a destructive action that can't be undone. */
      deleteApp: bindOperation(deleteAppOperation()),
      /** Deletes an Resilience Hub application assessment. This is a destructive action that can't be undone. */
      deleteAppAssessment: bindOperation(deleteAppAssessmentOperation()),
      /** Deletes the input source and all of its imported resources from the Resilience Hub application. */
      deleteAppInputSource: bindOperation(deleteAppInputSourceOperation()),
      /** Deletes an Application Component from the Resilience Hub application. */
      deleteAppVersionAppComponent: bindOperation(
        deleteAppVersionAppComponentOperation(),
      ),
      /** Deletes a resource from the Resilience Hub application. */
      deleteAppVersionResource: bindOperation(
        deleteAppVersionResourceOperation(),
      ),
      /** Deletes a recommendation template. This is a destructive action that can't be undone. */
      deleteRecommendationTemplate: bindOperation(
        deleteRecommendationTemplateOperation(),
      ),
      /** Deletes a resiliency policy. This is a destructive action that can't be undone. */
      deleteResiliencyPolicy: bindOperation(deleteResiliencyPolicyOperation()),
      /** Describes an Resilience Hub application. */
      describeApp: bindOperation(describeAppOperation()),
      /** Describes an assessment for an Resilience Hub application. */
      describeAppAssessment: bindOperation(describeAppAssessmentOperation()),
      /** Describes the Resilience Hub application version. */
      describeAppVersion: bindOperation(describeAppVersionOperation()),
      /** Describes an Application Component in the Resilience Hub application. */
      describeAppVersionAppComponent: bindOperation(
        describeAppVersionAppComponentOperation(),
      ),
      /** Describes a resource of the Resilience Hub application. */
      describeAppVersionResource: bindOperation(
        describeAppVersionResourceOperation(),
      ),
      /** Returns the resolution status for the specified resolution identifier for an application version. If resolutionId is not specified, the current resolution status is returned. */
      describeAppVersionResourcesResolutionStatus: bindOperation(
        describeAppVersionResourcesResolutionStatusOperation(),
      ),
      /** Describes details about an Resilience Hub application. */
      describeAppVersionTemplate: bindOperation(
        describeAppVersionTemplateOperation(),
      ),
      /** Describes the status of importing resources to an application version. */
      describeDraftAppVersionResourcesImportStatus: bindOperation(
        describeDraftAppVersionResourcesImportStatusOperation(),
      ),
      /** Describes the metrics of the application configuration being exported. */
      describeMetricsExport: bindOperation(describeMetricsExportOperation()),
      /** Describes a specified resiliency policy for an Resilience Hub application. The returned policy object includes creation time, data location constraints, the Amazon Resource Name (ARN) for the policy, tags, tier, and more. */
      describeResiliencyPolicy: bindOperation(
        describeResiliencyPolicyOperation(),
      ),
      /** Describes the resource grouping recommendation tasks run by Resilience Hub for your application. */
      describeResourceGroupingRecommendationTask: bindOperation(
        describeResourceGroupingRecommendationTaskOperation(),
      ),
      /** Imports resources to Resilience Hub application draft version from different input sources. For more information about the input sources supported by Resilience Hub, see Discover the structure and describe your Resilience Hub application. */
      importResourcesToDraftAppVersion: bindOperation(
        importResourcesToDraftAppVersionOperation(),
      ),
      /** Lists the alarm recommendations for an Resilience Hub application. This call returns one page. Use listAlarmRecommendationsPages to read subsequent pages. */
      listAlarmRecommendations: bindOperation(
        listAlarmRecommendationsOperationDefinition,
      ),
      /** List of compliance drifts that were detected while running an assessment. This call returns one page. Use listAppAssessmentComplianceDriftsPages to read subsequent pages. */
      listAppAssessmentComplianceDrifts: bindOperation(
        listAppAssessmentComplianceDriftsOperationDefinition,
      ),
      /** List of resource drifts that were detected while running an assessment. This call returns one page. Use listAppAssessmentResourceDriftsPages to read subsequent pages. */
      listAppAssessmentResourceDrifts: bindOperation(
        listAppAssessmentResourceDriftsOperationDefinition,
      ),
      /** Lists the assessments for an Resilience Hub application. You can use request parameters to refine the results for the response object. This call returns one page. Use listAppAssessmentsPages to read subsequent pages. */
      listAppAssessments: bindOperation(listAppAssessmentsOperationDefinition),
      /** Lists the compliances for an Resilience Hub Application Component. This call returns one page. Use listAppComponentCompliancesPages to read subsequent pages. */
      listAppComponentCompliances: bindOperation(
        listAppComponentCompliancesOperationDefinition,
      ),
      /** Lists the recommendations for an Resilience Hub Application Component. This call returns one page. Use listAppComponentRecommendationsPages to read subsequent pages. */
      listAppComponentRecommendations: bindOperation(
        listAppComponentRecommendationsOperationDefinition,
      ),
      /** Lists all the input sources of the Resilience Hub application. For more information about the input sources supported by Resilience Hub, see Discover the structure and describe your Resilience Hub application. This call returns one page. Use listAppInputSourcesPages to read subsequent pages. */
      listAppInputSources: bindOperation(
        listAppInputSourcesOperationDefinition,
      ),
      /** Lists all the Application Components in the Resilience Hub application. This call returns one page. Use listAppVersionAppComponentsPages to read subsequent pages. */
      listAppVersionAppComponents: bindOperation(
        listAppVersionAppComponentsOperationDefinition,
      ),
      /** Lists how the resources in an application version are mapped/sourced from. Mappings can be physical resource identifiers, CloudFormation stacks, resource-groups, or an application registry app. This call returns one page. Use listAppVersionResourceMappingsPages to read subsequent pages. */
      listAppVersionResourceMappings: bindOperation(
        listAppVersionResourceMappingsOperationDefinition,
      ),
      /** Lists all the resources in an Resilience Hub application. This call returns one page. Use listAppVersionResourcesPages to read subsequent pages. */
      listAppVersionResources: bindOperation(
        listAppVersionResourcesOperationDefinition,
      ),
      /** Lists the different versions for the Resilience Hub applications. This call returns one page. Use listAppVersionsPages to read subsequent pages. */
      listAppVersions: bindOperation(listAppVersionsOperationDefinition),
      /** Lists your Resilience Hub applications. This call returns one page. Use listAppsPages to read subsequent pages. */
      listApps: bindOperation(listAppsOperationDefinition),
      /** Lists the metrics that can be exported. This call returns one page. Use listMetricsPages to read subsequent pages. */
      listMetrics: bindOperation(listMetricsOperationDefinition),
      /** Lists the recommendation templates for the Resilience Hub applications. This call returns one page. Use listRecommendationTemplatesPages to read subsequent pages. */
      listRecommendationTemplates: bindOperation(
        listRecommendationTemplatesOperationDefinition,
      ),
      /** Lists the resiliency policies for the Resilience Hub applications. This call returns one page. Use listResiliencyPoliciesPages to read subsequent pages. */
      listResiliencyPolicies: bindOperation(
        listResiliencyPoliciesOperationDefinition,
      ),
      /** Lists the resource grouping recommendations suggested by Resilience Hub for your application. This call returns one page. Use listResourceGroupingRecommendationsPages to read subsequent pages. */
      listResourceGroupingRecommendations: bindOperation(
        listResourceGroupingRecommendationsOperationDefinition,
      ),
      /** Lists the standard operating procedure (SOP) recommendations for the Resilience Hub applications. This call returns one page. Use listSopRecommendationsPages to read subsequent pages. */
      listSopRecommendations: bindOperation(
        listSopRecommendationsOperationDefinition,
      ),
      /** Lists the suggested resiliency policies for the Resilience Hub applications. This call returns one page. Use listSuggestedResiliencyPoliciesPages to read subsequent pages. */
      listSuggestedResiliencyPolicies: bindOperation(
        listSuggestedResiliencyPoliciesOperationDefinition,
      ),
      /** Lists the tags for your resources in your Resilience Hub applications. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists the test recommendations for the Resilience Hub application. This call returns one page. Use listTestRecommendationsPages to read subsequent pages. */
      listTestRecommendations: bindOperation(
        listTestRecommendationsOperationDefinition,
      ),
      /** Lists the resources that are not currently supported in Resilience Hub. An unsupported resource is a resource that exists in the object that was used to create an app, but is not supported by Resilience Hub. This call returns one page. Use listUnsupportedAppVersionResourcesPages to read subsequent pages. */
      listUnsupportedAppVersionResources: bindOperation(
        listUnsupportedAppVersionResourcesOperationDefinition,
      ),
      /** Publishes a new version of a specific Resilience Hub application. */
      publishAppVersion: bindOperation(publishAppVersionOperation()),
      /** Adds or updates the app template for an Resilience Hub application draft version. */
      putDraftAppVersionTemplate: bindOperation(
        putDraftAppVersionTemplateOperation(),
      ),
      /** Rejects resource grouping recommendations. */
      rejectResourceGroupingRecommendations: bindOperation(
        rejectResourceGroupingRecommendationsOperation(),
      ),
      /** Removes resource mappings from a draft application version. */
      removeDraftAppVersionResourceMappings: bindOperation(
        removeDraftAppVersionResourceMappingsOperation(),
      ),
      /** Resolves the resources for an application version. */
      resolveAppVersionResources: bindOperation(
        resolveAppVersionResourcesOperation(),
      ),
      /** Creates a new application assessment for an application. */
      startAppAssessment: bindOperation(startAppAssessmentOperation()),
      /** Initiates the export task of metrics. */
      startMetricsExport: bindOperation(startMetricsExportOperation()),
      /** Starts grouping recommendation task. */
      startResourceGroupingRecommendationTask: bindOperation(
        startResourceGroupingRecommendationTaskOperation(),
      ),
      /** Applies one or more tags to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an application. */
      updateApp: bindOperation(updateAppOperation()),
      /** Updates the Resilience Hub application version. */
      updateAppVersion: bindOperation(updateAppVersionOperation()),
      /** Updates an existing Application Component in the Resilience Hub application. */
      updateAppVersionAppComponent: bindOperation(
        updateAppVersionAppComponentOperation(),
      ),
      /** Updates the resource details in the Resilience Hub application. */
      updateAppVersionResource: bindOperation(
        updateAppVersionResourceOperation(),
      ),
      /** Updates a resiliency policy. */
      updateResiliencyPolicy: bindOperation(updateResiliencyPolicyOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAlarmRecommendationsPages: bindOperationPages(
        listAlarmRecommendationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppAssessmentComplianceDriftsPages: bindOperationPages(
        listAppAssessmentComplianceDriftsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppAssessmentResourceDriftsPages: bindOperationPages(
        listAppAssessmentResourceDriftsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppAssessmentsPages: bindOperationPages(
        listAppAssessmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppComponentCompliancesPages: bindOperationPages(
        listAppComponentCompliancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppComponentRecommendationsPages: bindOperationPages(
        listAppComponentRecommendationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppInputSourcesPages: bindOperationPages(
        listAppInputSourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppVersionAppComponentsPages: bindOperationPages(
        listAppVersionAppComponentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppVersionResourceMappingsPages: bindOperationPages(
        listAppVersionResourceMappingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppVersionResourcesPages: bindOperationPages(
        listAppVersionResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppVersionsPages: bindOperationPages(
        listAppVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAppsPages: bindOperationPages(listAppsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMetricsPages: bindOperationPages(listMetricsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommendationTemplatesPages: bindOperationPages(
        listRecommendationTemplatesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResiliencyPoliciesPages: bindOperationPages(
        listResiliencyPoliciesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceGroupingRecommendationsPages: bindOperationPages(
        listResourceGroupingRecommendationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSopRecommendationsPages: bindOperationPages(
        listSopRecommendationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSuggestedResiliencyPoliciesPages: bindOperationPages(
        listSuggestedResiliencyPoliciesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTestRecommendationsPages: bindOperationPages(
        listTestRecommendationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUnsupportedAppVersionResourcesPages: bindOperationPages(
        listUnsupportedAppVersionResourcesOperationDefinition,
      ),
    };
  },
);
