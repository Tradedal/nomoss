import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateAssertionRequest as Schemas_CreateAssertionRequest,
  CreateAssertionResponseContent as Schemas_CreateAssertionResponseContent,
  CreateInputSourceRequest as Schemas_CreateInputSourceRequest,
  CreateInputSourceResponseContent as Schemas_CreateInputSourceResponseContent,
  CreatePolicyRequest as Schemas_CreatePolicyRequest,
  CreatePolicyResponseContent as Schemas_CreatePolicyResponseContent,
  CreateReportRequest as Schemas_CreateReportRequest,
  CreateReportResponseContent as Schemas_CreateReportResponseContent,
  CreateServiceFunctionRequest as Schemas_CreateServiceFunctionRequest,
  CreateServiceFunctionResourcesRequest as Schemas_CreateServiceFunctionResourcesRequest,
  CreateServiceFunctionResourcesResponseContent as Schemas_CreateServiceFunctionResourcesResponseContent,
  CreateServiceFunctionResponseContent as Schemas_CreateServiceFunctionResponseContent,
  CreateServiceRequest as Schemas_CreateServiceRequest,
  CreateServiceResponseContent as Schemas_CreateServiceResponseContent,
  CreateSystemRequest as Schemas_CreateSystemRequest,
  CreateSystemResponseContent as Schemas_CreateSystemResponseContent,
  CreateTestRequest as Schemas_CreateTestRequest,
  CreateTestResponseContent as Schemas_CreateTestResponseContent,
  CreateUserJourneyRequest as Schemas_CreateUserJourneyRequest,
  CreateUserJourneyResponseContent as Schemas_CreateUserJourneyResponseContent,
  DeleteAssertionRequest as Schemas_DeleteAssertionRequest,
  DeleteAssertionResponseContent as Schemas_DeleteAssertionResponseContent,
  DeleteInputSourceRequest as Schemas_DeleteInputSourceRequest,
  DeleteInputSourceResponseContent as Schemas_DeleteInputSourceResponseContent,
  DeletePolicyRequest as Schemas_DeletePolicyRequest,
  DeletePolicyResponseContent as Schemas_DeletePolicyResponseContent,
  DeleteServiceFunctionRequest as Schemas_DeleteServiceFunctionRequest,
  DeleteServiceFunctionResourcesRequest as Schemas_DeleteServiceFunctionResourcesRequest,
  DeleteServiceFunctionResourcesResponseContent as Schemas_DeleteServiceFunctionResourcesResponseContent,
  DeleteServiceFunctionResponseContent as Schemas_DeleteServiceFunctionResponseContent,
  DeleteServiceRequest as Schemas_DeleteServiceRequest,
  DeleteServiceResponseContent as Schemas_DeleteServiceResponseContent,
  DeleteSystemRequest as Schemas_DeleteSystemRequest,
  DeleteSystemResponseContent as Schemas_DeleteSystemResponseContent,
  DeleteTestRequest as Schemas_DeleteTestRequest,
  DeleteTestResponseContent as Schemas_DeleteTestResponseContent,
  DeleteTestSourcesRequest as Schemas_DeleteTestSourcesRequest,
  DeleteUserJourneyRequest as Schemas_DeleteUserJourneyRequest,
  DeleteUserJourneyResponseContent as Schemas_DeleteUserJourneyResponseContent,
  GetDependencyInsightsRequest as Schemas_GetDependencyInsightsRequest,
  GetDependencyInsightsResponseContent as Schemas_GetDependencyInsightsResponseContent,
  GetFailureModeFindingRequest as Schemas_GetFailureModeFindingRequest,
  GetFailureModeFindingResponseContent as Schemas_GetFailureModeFindingResponseContent,
  GetPolicyRequest as Schemas_GetPolicyRequest,
  GetPolicyResponseContent as Schemas_GetPolicyResponseContent,
  GetServiceRequest as Schemas_GetServiceRequest,
  GetServiceResponseContent as Schemas_GetServiceResponseContent,
  GetSystemRequest as Schemas_GetSystemRequest,
  GetSystemResponseContent as Schemas_GetSystemResponseContent,
  GetTestRequest as Schemas_GetTestRequest,
  GetTestResponseContent as Schemas_GetTestResponseContent,
  GetTestRunRequest as Schemas_GetTestRunRequest,
  GetTestRunResponseContent as Schemas_GetTestRunResponseContent,
  GetTestTemplateRequest as Schemas_GetTestTemplateRequest,
  GetTestTemplateResponseContent as Schemas_GetTestTemplateResponseContent,
  GetUserJourneyRequest as Schemas_GetUserJourneyRequest,
  GetUserJourneyResponseContent as Schemas_GetUserJourneyResponseContent,
  ImportAppRequest as Schemas_ImportAppRequest,
  ImportAppResponseContent as Schemas_ImportAppResponseContent,
  ImportPolicyRequest as Schemas_ImportPolicyRequest,
  ImportPolicyResponseContent as Schemas_ImportPolicyResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAssertionsRequest as Schemas_ListAssertionsRequest,
  ListAssertionsResponseContent as Schemas_ListAssertionsResponseContent,
  ListDependenciesRequest as Schemas_ListDependenciesRequest,
  ListDependenciesResponseContent as Schemas_ListDependenciesResponseContent,
  ListFailureModeAssessmentsRequest as Schemas_ListFailureModeAssessmentsRequest,
  ListFailureModeAssessmentsResponseContent as Schemas_ListFailureModeAssessmentsResponseContent,
  ListFailureModeFindingsRequest as Schemas_ListFailureModeFindingsRequest,
  ListFailureModeFindingsResponseContent as Schemas_ListFailureModeFindingsResponseContent,
  ListInputSourcesRequest as Schemas_ListInputSourcesRequest,
  ListInputSourcesResponseContent as Schemas_ListInputSourcesResponseContent,
  ListPoliciesRequest as Schemas_ListPoliciesRequest,
  ListPoliciesResponseContent as Schemas_ListPoliciesResponseContent,
  ListPolicyEventsRequest as Schemas_ListPolicyEventsRequest,
  ListPolicyEventsResponseContent as Schemas_ListPolicyEventsResponseContent,
  ListReportsRequest as Schemas_ListReportsRequest,
  ListReportsResponseContent as Schemas_ListReportsResponseContent,
  ListResolvedTestRunTargetResourcesRequest as Schemas_ListResolvedTestRunTargetResourcesRequest,
  ListResolvedTestRunTargetResourcesResponseContent as Schemas_ListResolvedTestRunTargetResourcesResponseContent,
  ListResourcesRequest as Schemas_ListResourcesRequest,
  ListResourcesResponseContent as Schemas_ListResourcesResponseContent,
  ListServiceEventsRequest as Schemas_ListServiceEventsRequest,
  ListServiceEventsResponseContent as Schemas_ListServiceEventsResponseContent,
  ListServiceFunctionsRequest as Schemas_ListServiceFunctionsRequest,
  ListServiceFunctionsResponseContent as Schemas_ListServiceFunctionsResponseContent,
  ListServicesRequest as Schemas_ListServicesRequest,
  ListServicesResponseContent as Schemas_ListServicesResponseContent,
  ListServiceTopologyEdgesRequest as Schemas_ListServiceTopologyEdgesRequest,
  ListServiceTopologyEdgesResponseContent as Schemas_ListServiceTopologyEdgesResponseContent,
  ListSystemEventsRequest as Schemas_ListSystemEventsRequest,
  ListSystemEventsResponseContent as Schemas_ListSystemEventsResponseContent,
  ListSystemsRequest as Schemas_ListSystemsRequest,
  ListSystemsResponseContent as Schemas_ListSystemsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTestRunDependenciesRequest as Schemas_ListTestRunDependenciesRequest,
  ListTestRunDependenciesResponseContent as Schemas_ListTestRunDependenciesResponseContent,
  ListTestRunEventsRequest as Schemas_ListTestRunEventsRequest,
  ListTestRunEventsResponseContent as Schemas_ListTestRunEventsResponseContent,
  ListTestRunSourceEventsRequest as Schemas_ListTestRunSourceEventsRequest,
  ListTestRunSourceEventsResponseContent as Schemas_ListTestRunSourceEventsResponseContent,
  ListTestRunSourcesRequest as Schemas_ListTestRunSourcesRequest,
  ListTestRunSourcesResponseContent as Schemas_ListTestRunSourcesResponseContent,
  ListTestRunsRequest as Schemas_ListTestRunsRequest,
  ListTestRunsResponseContent as Schemas_ListTestRunsResponseContent,
  ListTestSourcesRequest as Schemas_ListTestSourcesRequest,
  ListTestSourcesResponseContent as Schemas_ListTestSourcesResponseContent,
  ListTestsRequest as Schemas_ListTestsRequest,
  ListTestsResponseContent as Schemas_ListTestsResponseContent,
  ListTestTemplatesRequest as Schemas_ListTestTemplatesRequest,
  ListTestTemplatesResponseContent as Schemas_ListTestTemplatesResponseContent,
  ListUserJourneysRequest as Schemas_ListUserJourneysRequest,
  ListUserJourneysResponseContent as Schemas_ListUserJourneysResponseContent,
  PutTestSourcesRequest as Schemas_PutTestSourcesRequest,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartDependencyInsightsRequest as Schemas_StartDependencyInsightsRequest,
  StartDependencyInsightsResponseContent as Schemas_StartDependencyInsightsResponseContent,
  StartFailureModeAssessmentRequest as Schemas_StartFailureModeAssessmentRequest,
  StartFailureModeAssessmentResponseContent as Schemas_StartFailureModeAssessmentResponseContent,
  StartTestRunRequest as Schemas_StartTestRunRequest,
  StartTestRunResponseContent as Schemas_StartTestRunResponseContent,
  StopTestRunRequest as Schemas_StopTestRunRequest,
  StopTestRunResponseContent as Schemas_StopTestRunResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAssertionRequest as Schemas_UpdateAssertionRequest,
  UpdateAssertionResponseContent as Schemas_UpdateAssertionResponseContent,
  UpdateDependencyRequest as Schemas_UpdateDependencyRequest,
  UpdateDependencyResponseContent as Schemas_UpdateDependencyResponseContent,
  UpdateFailureModeFindingRequest as Schemas_UpdateFailureModeFindingRequest,
  UpdateFailureModeFindingResponseContent as Schemas_UpdateFailureModeFindingResponseContent,
  UpdatePolicyRequest as Schemas_UpdatePolicyRequest,
  UpdatePolicyResponseContent as Schemas_UpdatePolicyResponseContent,
  UpdateServiceFunctionRequest as Schemas_UpdateServiceFunctionRequest,
  UpdateServiceFunctionResponseContent as Schemas_UpdateServiceFunctionResponseContent,
  UpdateServiceRequest as Schemas_UpdateServiceRequest,
  UpdateServiceResponseContent as Schemas_UpdateServiceResponseContent,
  UpdateSystemRequest as Schemas_UpdateSystemRequest,
  UpdateSystemResponseContent as Schemas_UpdateSystemResponseContent,
  UpdateTestRequest as Schemas_UpdateTestRequest,
  UpdateTestResponseContent as Schemas_UpdateTestResponseContent,
  UpdateUserJourneyRequest as Schemas_UpdateUserJourneyRequest,
  UpdateUserJourneyResponseContent as Schemas_UpdateUserJourneyResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const resilienceHubV2Service: AwsServiceDefinition = {
  service: "com.amazonaws.resiliencehubv2#NGRHServiceCore",
  version: "2026-02-17",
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

const resilienceHubV2ErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const resilienceHubV2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const resilienceHubV2ErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const resilienceHubV2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const resilienceHubV2ErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const resilienceHubV2ErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const resilienceHubV2ErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const createAssertionOperation = () =>
  ({
    name: "CreateAssertion",
    method: "POST",
    path: "/v2/create-assertion",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateAssertionRequest.mapFields(
        FxStruct_pick(["clientToken", "serviceArn", "text"]),
      ),
    },
    input: Schemas_CreateAssertionRequest,
    output: Schemas_CreateAssertionResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorServiceQuotaExceededException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const createInputSourceOperation = () =>
  ({
    name: "CreateInputSource",
    method: "POST",
    path: "/v2/create-input-source",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateInputSourceRequest.mapFields(
        FxStruct_pick(["clientToken", "serviceArn", "resourceConfiguration"]),
      ),
    },
    input: Schemas_CreateInputSourceRequest,
    output: Schemas_CreateInputSourceResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorServiceQuotaExceededException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const createPolicyOperation = () =>
  ({
    name: "CreatePolicy",
    method: "POST",
    path: "/v2/create-policy",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreatePolicyRequest.mapFields(
        FxStruct_pick([
          "multiAz",
          "dataRecovery",
          "clientToken",
          "name",
          "description",
          "kmsKeyId",
          "availabilitySlo",
          "multiRegion",
          "sharingEnabled",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreatePolicyRequest,
    output: Schemas_CreatePolicyResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorServiceQuotaExceededException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const createReportOperation = () =>
  ({
    name: "CreateReport",
    method: "POST",
    path: "/v2/create-report",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateReportRequest.mapFields(
        FxStruct_pick(["reportType", "clientToken", "serviceArn"]),
      ),
    },
    input: Schemas_CreateReportRequest,
    output: Schemas_CreateReportResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorThrottlingException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const createServiceOperation = () =>
  ({
    name: "CreateService",
    method: "POST",
    path: "/v2/create-service",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateServiceRequest.mapFields(
        FxStruct_pick([
          "policyArn",
          "regions",
          "permissionModel",
          "clientToken",
          "reportConfiguration",
          "name",
          "associatedSystems",
          "description",
          "kmsKeyId",
          "devOpsAgentConfiguration",
          "dependencyDiscovery",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateServiceRequest,
    output: Schemas_CreateServiceResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorServiceQuotaExceededException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const createServiceFunctionOperation = () =>
  ({
    name: "CreateServiceFunction",
    method: "POST",
    path: "/v2/create-service-function",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateServiceFunctionRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "name",
          "criticality",
          "serviceArn",
          "description",
        ]),
      ),
    },
    input: Schemas_CreateServiceFunctionRequest,
    output: Schemas_CreateServiceFunctionResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorServiceQuotaExceededException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const createServiceFunctionResourcesOperation = () =>
  ({
    name: "CreateServiceFunctionResources",
    method: "POST",
    path: "/v2/create-service-function-resources",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateServiceFunctionResourcesRequest.mapFields(
        FxStruct_pick(["serviceFunctionId", "serviceArn", "resources"]),
      ),
    },
    input: Schemas_CreateServiceFunctionResourcesRequest,
    output: Schemas_CreateServiceFunctionResourcesResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const createSystemOperation = () =>
  ({
    name: "CreateSystem",
    method: "POST",
    path: "/v2/create-system",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSystemRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "name",
          "description",
          "kmsKeyId",
          "sharingEnabled",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateSystemRequest,
    output: Schemas_CreateSystemResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorServiceQuotaExceededException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const createTestOperation = () =>
  ({
    name: "CreateTest",
    method: "POST",
    path: "/v2/create-test",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateTestRequest.mapFields(
        FxStruct_pick([
          "stopConditions",
          "roleName",
          "serviceArn",
          "testTemplateArn",
          "loggingConfiguration",
          "parameters",
        ]),
      ),
    },
    input: Schemas_CreateTestRequest,
    output: Schemas_CreateTestResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const createUserJourneyOperation = () =>
  ({
    name: "CreateUserJourney",
    method: "POST",
    path: "/v2/create-user-journey",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateUserJourneyRequest.mapFields(
        FxStruct_pick([
          "policyArn",
          "systemArn",
          "clientToken",
          "name",
          "description",
        ]),
      ),
    },
    input: Schemas_CreateUserJourneyRequest,
    output: Schemas_CreateUserJourneyResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorServiceQuotaExceededException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const deleteAssertionOperation = () =>
  ({
    name: "DeleteAssertion",
    method: "POST",
    path: "/v2/delete-assertion",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteAssertionRequest.mapFields(
        FxStruct_pick(["assertionId", "serviceArn"]),
      ),
    },
    input: Schemas_DeleteAssertionRequest,
    output: Schemas_DeleteAssertionResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const deleteInputSourceOperation = () =>
  ({
    name: "DeleteInputSource",
    method: "POST",
    path: "/v2/delete-input-source",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteInputSourceRequest.mapFields(
        FxStruct_pick(["inputSourceId", "serviceArn"]),
      ),
    },
    input: Schemas_DeleteInputSourceRequest,
    output: Schemas_DeleteInputSourceResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const deletePolicyOperation = () =>
  ({
    name: "DeletePolicy",
    method: "POST",
    path: "/v2/delete-policy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeletePolicyRequest.mapFields(
        FxStruct_pick(["policyArn"]),
      ),
    },
    input: Schemas_DeletePolicyRequest,
    output: Schemas_DeletePolicyResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const deleteServiceOperation = () =>
  ({
    name: "DeleteService",
    method: "POST",
    path: "/v2/delete-service",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteServiceRequest.mapFields(
        FxStruct_pick(["serviceArn"]),
      ),
    },
    input: Schemas_DeleteServiceRequest,
    output: Schemas_DeleteServiceResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const deleteServiceFunctionOperation = () =>
  ({
    name: "DeleteServiceFunction",
    method: "POST",
    path: "/v2/delete-function",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteServiceFunctionRequest.mapFields(
        FxStruct_pick(["serviceFunctionId", "serviceArn"]),
      ),
    },
    input: Schemas_DeleteServiceFunctionRequest,
    output: Schemas_DeleteServiceFunctionResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const deleteServiceFunctionResourcesOperation = () =>
  ({
    name: "DeleteServiceFunctionResources",
    method: "POST",
    path: "/v2/delete-service-function-resources",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteServiceFunctionResourcesRequest.mapFields(
        FxStruct_pick(["serviceFunctionId", "serviceArn", "resources"]),
      ),
    },
    input: Schemas_DeleteServiceFunctionResourcesRequest,
    output: Schemas_DeleteServiceFunctionResourcesResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const deleteSystemOperation = () =>
  ({
    name: "DeleteSystem",
    method: "POST",
    path: "/v2/delete-system",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteSystemRequest.mapFields(
        FxStruct_pick(["systemArn"]),
      ),
    },
    input: Schemas_DeleteSystemRequest,
    output: Schemas_DeleteSystemResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const deleteTestOperation = () =>
  ({
    name: "DeleteTest",
    method: "POST",
    path: "/v2/delete-test",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteTestRequest.mapFields(
        FxStruct_pick(["serviceArn", "testId"]),
      ),
    },
    input: Schemas_DeleteTestRequest,
    output: Schemas_DeleteTestResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const deleteTestSourcesOperation = () =>
  ({
    name: "DeleteTestSources",
    method: "POST",
    path: "/v2/delete-test-sources",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteTestSourcesRequest.mapFields(
        FxStruct_pick(["testSources", "serviceArn", "testId"]),
      ),
    },
    input: Schemas_DeleteTestSourcesRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const deleteUserJourneyOperation = () =>
  ({
    name: "DeleteUserJourney",
    method: "POST",
    path: "/v2/delete-user-journey",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_DeleteUserJourneyRequest.mapFields(
        FxStruct_pick(["systemArn", "userJourneyId"]),
      ),
    },
    input: Schemas_DeleteUserJourneyRequest,
    output: Schemas_DeleteUserJourneyResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const getDependencyInsightsOperation = () =>
  ({
    name: "GetDependencyInsights",
    method: "GET",
    path: "/v2/get-dependency-insights",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetDependencyInsightsRequest.mapFields(
        FxStruct_pick(["serviceArn"]),
      ),
    },
    input: Schemas_GetDependencyInsightsRequest,
    output: Schemas_GetDependencyInsightsResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorThrottlingException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const getFailureModeFindingOperation = () =>
  ({
    name: "GetFailureModeFinding",
    method: "GET",
    path: "/v2/get-failure-mode-finding",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetFailureModeFindingRequest.mapFields(
        FxStruct_pick(["findingId", "serviceArn"]),
      ),
    },
    input: Schemas_GetFailureModeFindingRequest,
    output: Schemas_GetFailureModeFindingResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const getPolicyOperation = () =>
  ({
    name: "GetPolicy",
    method: "GET",
    path: "/v2/get-policy",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetPolicyRequest.mapFields(FxStruct_pick(["policyArn"])),
    },
    input: Schemas_GetPolicyRequest,
    output: Schemas_GetPolicyResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const getServiceOperation = () =>
  ({
    name: "GetService",
    method: "GET",
    path: "/v2/get-service",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetServiceRequest.mapFields(FxStruct_pick(["serviceArn"])),
    },
    input: Schemas_GetServiceRequest,
    output: Schemas_GetServiceResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const getSystemOperation = () =>
  ({
    name: "GetSystem",
    method: "GET",
    path: "/v2/get-system",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetSystemRequest.mapFields(FxStruct_pick(["systemArn"])),
    },
    input: Schemas_GetSystemRequest,
    output: Schemas_GetSystemResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const getTestOperation = () =>
  ({
    name: "GetTest",
    method: "GET",
    path: "/v2/get-test",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetTestRequest.mapFields(
        FxStruct_pick(["serviceArn", "testId"]),
      ),
    },
    input: Schemas_GetTestRequest,
    output: Schemas_GetTestResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const getTestRunOperation = () =>
  ({
    name: "GetTestRun",
    method: "GET",
    path: "/v2/get-test-run",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetTestRunRequest.mapFields(
        FxStruct_pick(["testRunId", "serviceArn"]),
      ),
    },
    input: Schemas_GetTestRunRequest,
    output: Schemas_GetTestRunResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const getTestTemplateOperation = () =>
  ({
    name: "GetTestTemplate",
    method: "GET",
    path: "/v2/get-test-template",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetTestTemplateRequest.mapFields(
        FxStruct_pick(["testTemplateArn"]),
      ),
    },
    input: Schemas_GetTestTemplateRequest,
    output: Schemas_GetTestTemplateResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const getUserJourneyOperation = () =>
  ({
    name: "GetUserJourney",
    method: "GET",
    path: "/v2/get-user-journey",
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_GetUserJourneyRequest.mapFields(
        FxStruct_pick(["systemArn", "userJourneyId"]),
      ),
    },
    input: Schemas_GetUserJourneyRequest,
    output: Schemas_GetUserJourneyResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const importAppOperation = () =>
  ({
    name: "ImportApp",
    method: "POST",
    path: "/v2/import-app",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ImportAppRequest.mapFields(
        FxStruct_pick([
          "policyArn",
          "v1AppArn",
          "clientToken",
          "associatedSystems",
          "kmsKeyId",
          "skipManuallyAddedResources",
          "tags",
        ]),
      ),
    },
    input: Schemas_ImportAppRequest,
    output: Schemas_ImportAppResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorServiceQuotaExceededException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const importPolicyOperation = () =>
  ({
    name: "ImportPolicy",
    method: "POST",
    path: "/v2/import-policy",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ImportPolicyRequest.mapFields(
        FxStruct_pick([
          "multiAzDisasterRecoveryApproach",
          "multiRegionDisasterRecoveryApproach",
          "clientToken",
          "v1PolicyArn",
          "kmsKeyId",
          "availabilitySlo",
          "tags",
        ]),
      ),
    },
    input: Schemas_ImportPolicyRequest,
    output: Schemas_ImportPolicyResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorServiceQuotaExceededException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listAssertionsOperation = () =>
  ({
    name: "ListAssertions",
    method: "GET",
    path: "/v2/list-assertions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAssertionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "serviceArn", "source"]),
      ),
    },
    input: Schemas_ListAssertionsRequest,
    output: Schemas_ListAssertionsResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listDependenciesOperation = () =>
  ({
    name: "ListDependencies",
    method: "GET",
    path: "/v2/list-dependencies",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDependenciesRequest.mapFields(
        FxStruct_pick([
          "queryRangeStartTime",
          "queryRangeEndTime",
          "queryRangeGranularity",
          "maxResults",
          "nextToken",
          "serviceArn",
        ]),
      ),
    },
    input: Schemas_ListDependenciesRequest,
    output: Schemas_ListDependenciesResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listFailureModeAssessmentsOperation = () =>
  ({
    name: "ListFailureModeAssessments",
    method: "GET",
    path: "/v2/list-failure-mode-assessments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListFailureModeAssessmentsRequest.mapFields(
        FxStruct_pick([
          "endedBefore",
          "maxResults",
          "nextToken",
          "sortOrder",
          "serviceArn",
          "startedAfter",
          "sortBy",
          "assessmentStatuses",
        ]),
      ),
    },
    input: Schemas_ListFailureModeAssessmentsRequest,
    output: Schemas_ListFailureModeAssessmentsResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listFailureModeFindingsOperation = () =>
  ({
    name: "ListFailureModeFindings",
    method: "GET",
    path: "/v2/list-failure-mode-findings",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListFailureModeFindingsRequest.mapFields(
        FxStruct_pick([
          "severity",
          "failureCategory",
          "maxResults",
          "nextToken",
          "serviceArn",
          "status",
        ]),
      ),
    },
    input: Schemas_ListFailureModeFindingsRequest,
    output: Schemas_ListFailureModeFindingsResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listInputSourcesOperation = () =>
  ({
    name: "ListInputSources",
    method: "GET",
    path: "/v2/list-input-sources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListInputSourcesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "serviceArn", "type"]),
      ),
    },
    input: Schemas_ListInputSourcesRequest,
    output: Schemas_ListInputSourcesResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listPoliciesOperation = () =>
  ({
    name: "ListPolicies",
    method: "GET",
    path: "/v2/list-policies",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPoliciesRequest.mapFields(
        FxStruct_pick(["accountId", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListPoliciesRequest,
    output: Schemas_ListPoliciesResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listPolicyEventsOperation = () =>
  ({
    name: "ListPolicyEvents",
    method: "GET",
    path: "/v2/list-policy-events",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPolicyEventsRequest.mapFields(
        FxStruct_pick([
          "policyArn",
          "maxResults",
          "nextToken",
          "startTime",
          "endTime",
          "eventTypes",
        ]),
      ),
    },
    input: Schemas_ListPolicyEventsRequest,
    output: Schemas_ListPolicyEventsResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listReportsOperation = () =>
  ({
    name: "ListReports",
    method: "GET",
    path: "/v2/list-reports",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListReportsRequest.mapFields(
        FxStruct_pick([
          "reportType",
          "testRunId",
          "maxResults",
          "nextToken",
          "serviceArn",
        ]),
      ),
    },
    input: Schemas_ListReportsRequest,
    output: Schemas_ListReportsResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorThrottlingException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listResolvedTestRunTargetResourcesOperation = () =>
  ({
    name: "ListResolvedTestRunTargetResources",
    method: "GET",
    path: "/v2/test-runs/:testRunId/resolved-target-resources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListResolvedTestRunTargetResourcesRequest.mapFields(
        FxStruct_pick(["testRunId"]),
      ),
      query: Schemas_ListResolvedTestRunTargetResourcesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "serviceArn"]),
      ),
    },
    input: Schemas_ListResolvedTestRunTargetResourcesRequest,
    output: Schemas_ListResolvedTestRunTargetResourcesResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listResourcesOperation = () =>
  ({
    name: "ListResources",
    method: "GET",
    path: "/v2/list-resources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListResourcesRequest.mapFields(
        FxStruct_pick([
          "resourceTypes",
          "serviceFunctionId",
          "awsRegion",
          "maxResults",
          "nextToken",
          "serviceArn",
          "billable",
        ]),
      ),
    },
    input: Schemas_ListResourcesRequest,
    output: Schemas_ListResourcesResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listServiceEventsOperation = () =>
  ({
    name: "ListServiceEvents",
    method: "GET",
    path: "/v2/list-service-events",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListServiceEventsRequest.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "serviceArn",
          "startTime",
          "endTime",
          "eventTypes",
        ]),
      ),
    },
    input: Schemas_ListServiceEventsRequest,
    output: Schemas_ListServiceEventsResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listServiceFunctionsOperation = () =>
  ({
    name: "ListServiceFunctions",
    method: "GET",
    path: "/v2/list-functions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListServiceFunctionsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "serviceArn"]),
      ),
    },
    input: Schemas_ListServiceFunctionsRequest,
    output: Schemas_ListServiceFunctionsResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listServiceTopologyEdgesOperation = () =>
  ({
    name: "ListServiceTopologyEdges",
    method: "GET",
    path: "/v2/list-service-topology-edges",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListServiceTopologyEdgesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "serviceArn"]),
      ),
    },
    input: Schemas_ListServiceTopologyEdgesRequest,
    output: Schemas_ListServiceTopologyEdgesResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listServicesOperation = () =>
  ({
    name: "ListServices",
    method: "GET",
    path: "/v2/list-services",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListServicesRequest.mapFields(
        FxStruct_pick([
          "policyArn",
          "accountId",
          "systemArn",
          "ouId",
          "maxResults",
          "nextToken",
          "userJourneyId",
          "assessmentStatus",
        ]),
      ),
    },
    input: Schemas_ListServicesRequest,
    output: Schemas_ListServicesResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listSystemEventsOperation = () =>
  ({
    name: "ListSystemEvents",
    method: "GET",
    path: "/v2/list-system-events",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSystemEventsRequest.mapFields(
        FxStruct_pick([
          "systemArn",
          "maxResults",
          "nextToken",
          "startTime",
          "endTime",
          "eventTypes",
        ]),
      ),
    },
    input: Schemas_ListSystemEventsRequest,
    output: Schemas_ListSystemEventsResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listSystemsOperation = () =>
  ({
    name: "ListSystems",
    method: "GET",
    path: "/v2/list-systems",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSystemsRequest.mapFields(
        FxStruct_pick(["ouId", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListSystemsRequest,
    output: Schemas_ListSystemsResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/v2/tags/:resourceArn",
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
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorThrottlingException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listTestRunDependenciesOperation = () =>
  ({
    name: "ListTestRunDependencies",
    method: "GET",
    path: "/v2/test-runs/:testRunId/dependencies",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTestRunDependenciesRequest.mapFields(
        FxStruct_pick(["testRunId"]),
      ),
      query: Schemas_ListTestRunDependenciesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "serviceArn"]),
      ),
    },
    input: Schemas_ListTestRunDependenciesRequest,
    output: Schemas_ListTestRunDependenciesResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listTestRunEventsOperation = () =>
  ({
    name: "ListTestRunEvents",
    method: "GET",
    path: "/v2/test-runs/:testRunId/events",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTestRunEventsRequest.mapFields(
        FxStruct_pick(["testRunId"]),
      ),
      query: Schemas_ListTestRunEventsRequest.mapFields(
        FxStruct_pick([
          "endedAt",
          "maxResults",
          "nextToken",
          "serviceArn",
          "startedAt",
        ]),
      ),
    },
    input: Schemas_ListTestRunEventsRequest,
    output: Schemas_ListTestRunEventsResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listTestRunSourceEventsOperation = () =>
  ({
    name: "ListTestRunSourceEvents",
    method: "GET",
    path: "/v2/test-runs/:testRunId/source-events",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTestRunSourceEventsRequest.mapFields(
        FxStruct_pick(["testRunId"]),
      ),
      query: Schemas_ListTestRunSourceEventsRequest.mapFields(
        FxStruct_pick(["sourceArn", "maxResults", "nextToken", "serviceArn"]),
      ),
    },
    input: Schemas_ListTestRunSourceEventsRequest,
    output: Schemas_ListTestRunSourceEventsResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listTestRunSourcesOperation = () =>
  ({
    name: "ListTestRunSources",
    method: "GET",
    path: "/v2/test-runs/:testRunId/sources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTestRunSourcesRequest.mapFields(
        FxStruct_pick(["testRunId"]),
      ),
      query: Schemas_ListTestRunSourcesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "serviceArn", "type"]),
      ),
    },
    input: Schemas_ListTestRunSourcesRequest,
    output: Schemas_ListTestRunSourcesResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listTestRunsOperation = () =>
  ({
    name: "ListTestRuns",
    method: "GET",
    path: "/v2/list-test-runs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTestRunsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "serviceArn", "testId"]),
      ),
    },
    input: Schemas_ListTestRunsRequest,
    output: Schemas_ListTestRunsResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listTestSourcesOperation = () =>
  ({
    name: "ListTestSources",
    method: "GET",
    path: "/v2/tests/:testId/sources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTestSourcesRequest.mapFields(
        FxStruct_pick(["testId"]),
      ),
      query: Schemas_ListTestSourcesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "serviceArn", "type"]),
      ),
    },
    input: Schemas_ListTestSourcesRequest,
    output: Schemas_ListTestSourcesResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listTestTemplatesOperation = () =>
  ({
    name: "ListTestTemplates",
    method: "GET",
    path: "/v2/list-test-templates",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_ListTestTemplatesRequest,
    output: Schemas_ListTestTemplatesResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listTestsOperation = () =>
  ({
    name: "ListTests",
    method: "GET",
    path: "/v2/list-tests",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTestsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "serviceArn"]),
      ),
    },
    input: Schemas_ListTestsRequest,
    output: Schemas_ListTestsResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listUserJourneysOperation = () =>
  ({
    name: "ListUserJourneys",
    method: "GET",
    path: "/v2/list-user-journeys",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListUserJourneysRequest.mapFields(
        FxStruct_pick(["systemArn", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListUserJourneysRequest,
    output: Schemas_ListUserJourneysResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const putTestSourcesOperation = () =>
  ({
    name: "PutTestSources",
    method: "POST",
    path: "/v2/put-test-sources",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutTestSourcesRequest.mapFields(
        FxStruct_pick(["testSources", "serviceArn", "testId"]),
      ),
    },
    input: Schemas_PutTestSourcesRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorServiceQuotaExceededException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const startDependencyInsightsOperation = () =>
  ({
    name: "StartDependencyInsights",
    method: "POST",
    path: "/v2/start-dependency-insights",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_StartDependencyInsightsRequest.mapFields(
        FxStruct_pick(["clientToken", "serviceArn"]),
      ),
    },
    input: Schemas_StartDependencyInsightsRequest,
    output: Schemas_StartDependencyInsightsResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorThrottlingException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const startFailureModeAssessmentOperation = () =>
  ({
    name: "StartFailureModeAssessment",
    method: "POST",
    path: "/v2/start-failure-mode-assessment",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartFailureModeAssessmentRequest.mapFields(
        FxStruct_pick(["clientToken", "serviceArn"]),
      ),
    },
    input: Schemas_StartFailureModeAssessmentRequest,
    output: Schemas_StartFailureModeAssessmentResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorThrottlingException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const startTestRunOperation = () =>
  ({
    name: "StartTestRun",
    method: "POST",
    path: "/v2/start-test-run",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StartTestRunRequest.mapFields(
        FxStruct_pick(["serviceArn", "testId"]),
      ),
    },
    input: Schemas_StartTestRunRequest,
    output: Schemas_StartTestRunResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const stopTestRunOperation = () =>
  ({
    name: "StopTestRun",
    method: "POST",
    path: "/v2/stop-test-run",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_StopTestRunRequest.mapFields(
        FxStruct_pick(["testRunId", "serviceArn"]),
      ),
    },
    input: Schemas_StopTestRunRequest,
    output: Schemas_StopTestRunResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/v2/tags/:resourceArn",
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
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorThrottlingException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/v2/tags/:resourceArn",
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
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorThrottlingException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const updateAssertionOperation = () =>
  ({
    name: "UpdateAssertion",
    method: "POST",
    path: "/v2/update-assertion",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateAssertionRequest.mapFields(
        FxStruct_pick(["assertionId", "serviceArn", "text"]),
      ),
    },
    input: Schemas_UpdateAssertionRequest,
    output: Schemas_UpdateAssertionResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const updateDependencyOperation = () =>
  ({
    name: "UpdateDependency",
    method: "POST",
    path: "/v2/update-dependency",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateDependencyRequest.mapFields(
        FxStruct_pick(["dependencyId", "criticality", "serviceArn", "comment"]),
      ),
    },
    input: Schemas_UpdateDependencyRequest,
    output: Schemas_UpdateDependencyResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const updateFailureModeFindingOperation = () =>
  ({
    name: "UpdateFailureModeFinding",
    method: "POST",
    path: "/v2/update-failure-mode-finding",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateFailureModeFindingRequest.mapFields(
        FxStruct_pick(["findingId", "serviceArn", "comment", "status"]),
      ),
    },
    input: Schemas_UpdateFailureModeFindingRequest,
    output: Schemas_UpdateFailureModeFindingResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const updatePolicyOperation = () =>
  ({
    name: "UpdatePolicy",
    method: "POST",
    path: "/v2/update-policy",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdatePolicyRequest.mapFields(
        FxStruct_pick([
          "policyArn",
          "multiAz",
          "dataRecovery",
          "description",
          "availabilitySlo",
          "multiRegion",
          "sharingEnabled",
        ]),
      ),
    },
    input: Schemas_UpdatePolicyRequest,
    output: Schemas_UpdatePolicyResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const updateServiceOperation = () =>
  ({
    name: "UpdateService",
    method: "POST",
    path: "/v2/update-service",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateServiceRequest.mapFields(
        FxStruct_pick([
          "policyArn",
          "regions",
          "permissionModel",
          "reportConfiguration",
          "associatedSystems",
          "serviceArn",
          "description",
          "devOpsAgentConfiguration",
          "dependencyDiscovery",
        ]),
      ),
    },
    input: Schemas_UpdateServiceRequest,
    output: Schemas_UpdateServiceResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorServiceQuotaExceededException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const updateServiceFunctionOperation = () =>
  ({
    name: "UpdateServiceFunction",
    method: "POST",
    path: "/v2/update-function",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateServiceFunctionRequest.mapFields(
        FxStruct_pick([
          "serviceFunctionId",
          "name",
          "criticality",
          "serviceArn",
          "description",
        ]),
      ),
    },
    input: Schemas_UpdateServiceFunctionRequest,
    output: Schemas_UpdateServiceFunctionResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const updateSystemOperation = () =>
  ({
    name: "UpdateSystem",
    method: "POST",
    path: "/v2/update-system",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateSystemRequest.mapFields(
        FxStruct_pick(["systemArn", "description", "sharingEnabled"]),
      ),
    },
    input: Schemas_UpdateSystemRequest,
    output: Schemas_UpdateSystemResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const updateTestOperation = () =>
  ({
    name: "UpdateTest",
    method: "POST",
    path: "/v2/update-test",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateTestRequest.mapFields(
        FxStruct_pick([
          "stopConditions",
          "roleName",
          "serviceArn",
          "testId",
          "loggingConfiguration",
          "parameters",
        ]),
      ),
    },
    input: Schemas_UpdateTestRequest,
    output: Schemas_UpdateTestResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const updateUserJourneyOperation = () =>
  ({
    name: "UpdateUserJourney",
    method: "POST",
    path: "/v2/update-user-journey",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_UpdateUserJourneyRequest.mapFields(
        FxStruct_pick([
          "policyArn",
          "systemArn",
          "userJourneyId",
          "name",
          "description",
        ]),
      ),
    },
    input: Schemas_UpdateUserJourneyRequest,
    output: Schemas_UpdateUserJourneyResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

/** Creates a resilience assertion for a service. */
export const makeCreateAssertion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(createAssertionOperation()),
  );

/** Creates an input source for a service. */
export const makeCreateInputSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(createInputSourceOperation()),
  );

/** Creates a resilience policy that defines availability and disaster recovery requirements. */
export const makeCreatePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(createPolicyOperation()),
  );

/** On-demand report creation. Idempotent — duplicate requests with same clientToken return existing result. */
export const makeCreateReport = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(createReportOperation()),
  );

/** Creates a service. */
export const makeCreateService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(createServiceOperation()),
  );

/** Creates a service function within a service. */
export const makeCreateServiceFunction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(createServiceFunctionOperation()),
  );

/** Associates resources with a service function. */
export const makeCreateServiceFunctionResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      createServiceFunctionResourcesOperation(),
    ),
  );

/** Creates a system that represents a logical grouping of services. */
export const makeCreateSystem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(createSystemOperation()),
  );

/** Creates a test for a service by configuring a test template. Each service has one test per template. */
export const makeCreateTest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(createTestOperation()),
  );

/** Creates a user journey within a system. */
export const makeCreateUserJourney = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(createUserJourneyOperation()),
  );

/** Deletes a resilience assertion from a service. */
export const makeDeleteAssertion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(deleteAssertionOperation()),
  );

/** Deletes an input source. */
export const makeDeleteInputSource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(deleteInputSourceOperation()),
  );

/** Deletes a resilience policy. */
export const makeDeletePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(deletePolicyOperation()),
  );

/** Deletes a service. */
export const makeDeleteService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(deleteServiceOperation()),
  );

/** Deletes a service function. */
export const makeDeleteServiceFunction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(deleteServiceFunctionOperation()),
  );

/** Removes resources from a service function. */
export const makeDeleteServiceFunctionResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      deleteServiceFunctionResourcesOperation(),
    ),
  );

/** Deletes a system. */
export const makeDeleteSystem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(deleteSystemOperation()),
  );

/** Deletes a test. */
export const makeDeleteTest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(deleteTestOperation()),
  );

/** Removes monitoring sources from a test. The operation is transactional and idempotent — removing a source that is not attached is a no-op. Success means AWS accepted the request. */
export const makeDeleteTestSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(deleteTestSourcesOperation()),
  );

/** Deletes a user journey. */
export const makeDeleteUserJourney = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(deleteUserJourneyOperation()),
  );

/** Retrieves the dependency insights generated for a service. The response reports the current generation status; insights are populated once generation has completed. If generation failed, the response includes an error code, whose possible values are listed under the response's errorCode field, and a message describing the cause. To use this operation, you must have the resiliencehub:GetDependencyInsights permission on the service. */
export const makeGetDependencyInsights = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(getDependencyInsightsOperation()),
  );

/** Retrieves a finding by findingId. */
export const makeGetFailureModeFinding = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(getFailureModeFindingOperation()),
  );

/** Retrieves a resilience policy by ARN. */
export const makeGetPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(getPolicyOperation()),
  );

/** Retrieves a service by ARN. */
export const makeGetService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(getServiceOperation()),
  );

/** Retrieves a system by ARN. */
export const makeGetSystem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(getSystemOperation()),
  );

/** Retrieves a test by ID. */
export const makeGetTest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(getTestOperation()),
  );

/** Retrieves a test run by ID, including its status, results, and the configuration snapshotted when the run started. */
export const makeGetTestRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(getTestRunOperation()),
  );

/** Retrieves a resilience test template by ARN, including the parameters it accepts and the fault actions it runs. */
export const makeGetTestTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(getTestTemplateOperation()),
  );

/** Retrieves a user journey. */
export const makeGetUserJourney = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(getUserJourneyOperation()),
  );

/** Imports a V1 app into the V2 resource model, creating a service with the same name. */
export const makeImportApp = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(importAppOperation()),
  );

/** Imports a V1 policy into V2, mapping RTO/RPO values from V1 scenarios. */
export const makeImportPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(importPolicyOperation()),
  );

/** Lists resilience assertions for a service. This call returns one page. Use listAssertionsPages to read subsequent pages. */
export const makeListAssertions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listAssertionsOperation()),
  );

/** Lists dependencies discovered for services. This call returns one page. Use listDependenciesPages to read subsequent pages. */
export const makeListDependencies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listDependenciesOperation()),
  );

/** Lists failure mode assessments. This call returns one page. Use listFailureModeAssessmentsPages to read subsequent pages. */
export const makeListFailureModeAssessments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      listFailureModeAssessmentsOperation(),
    ),
  );

/** List findings. This call returns one page. Use listFailureModeFindingsPages to read subsequent pages. */
export const makeListFailureModeFindings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      listFailureModeFindingsOperation(),
    ),
  );

/** Lists input sources for a service. This call returns one page. Use listInputSourcesPages to read subsequent pages. */
export const makeListInputSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listInputSourcesOperation()),
  );

/** Lists resilience policies. This call returns one page. Use listPoliciesPages to read subsequent pages. */
export const makeListPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listPoliciesOperation()),
  );

/** Lists events for a resilience policy, including services that started or stopped using it, changes to cross-account sharing, and deletion of the policy. This call returns one page. Use listPolicyEventsPages to read subsequent pages. */
export const makeListPolicyEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listPolicyEventsOperation()),
  );

/** List reports for a service, or all reports owned by the account if serviceArn is not provided. This call returns one page. Use listReportsPages to read subsequent pages. */
export const makeListReports = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listReportsOperation()),
  );

/** Lists the AWS resources that AWS Fault Injection Service (AWS FIS) resolved as targets for a test run. This call returns one page. Use listResolvedTestRunTargetResourcesPages to read subsequent pages. */
export const makeListResolvedTestRunTargetResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      listResolvedTestRunTargetResourcesOperation(),
    ),
  );

/** List resources. This call returns one page. Use listResourcesPages to read subsequent pages. */
export const makeListResources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listResourcesOperation()),
  );

/** Lists events for a service. This call returns one page. Use listServiceEventsPages to read subsequent pages. */
export const makeListServiceEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listServiceEventsOperation()),
  );

/** Lists service functions for a service. This call returns one page. Use listServiceFunctionsPages to read subsequent pages. */
export const makeListServiceFunctions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listServiceFunctionsOperation()),
  );

/** Lists topology edges for a service. This call returns one page. Use listServiceTopologyEdgesPages to read subsequent pages. */
export const makeListServiceTopologyEdges = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      listServiceTopologyEdgesOperation(),
    ),
  );

/** Lists services. This call returns one page. Use listServicesPages to read subsequent pages. */
export const makeListServices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listServicesOperation()),
  );

/** Lists events for a system. This call returns one page. Use listSystemEventsPages to read subsequent pages. */
export const makeListSystemEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listSystemEventsOperation()),
  );

/** Lists systems. This call returns one page. Use listSystemsPages to read subsequent pages. */
export const makeListSystems = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listSystemsOperation()),
  );

/** Lists the tags for a resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listTagsForResourceOperation()),
  );

/** Lists the dependencies that a test run blocked. Each dependency reflects the discovered classification captured when the run started, so results do not change if a dependency is reclassified after the run. This call returns one page. Use listTestRunDependenciesPages to read subsequent pages. */
export const makeListTestRunDependencies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      listTestRunDependenciesOperation(),
    ),
  );

/** Lists the events in a test run's timeline. This call returns one page. Use listTestRunEventsPages to read subsequent pages. */
export const makeListTestRunEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listTestRunEventsOperation()),
  );

/** Lists the state-change events observed for a test run monitoring source. Events are returned for one source per call, in chronological order. This call returns one page. Use listTestRunSourceEventsPages to read subsequent pages. */
export const makeListTestRunSourceEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      listTestRunSourceEventsOperation(),
    ),
  );

/** Lists the monitoring source snapshots captured for a test run, optionally filtered by type. This call returns one page. Use listTestRunSourcesPages to read subsequent pages. */
export const makeListTestRunSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listTestRunSourcesOperation()),
  );

/** Lists the runs of a test, or all test runs for a service. This call returns one page. Use listTestRunsPages to read subsequent pages. */
export const makeListTestRuns = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listTestRunsOperation()),
  );

/** Lists the monitoring sources attached to a test, optionally filtered by type. This call returns one page. Use listTestSourcesPages to read subsequent pages. */
export const makeListTestSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listTestSourcesOperation()),
  );

/** Lists the available resilience test templates. A test template is a pre-configured, AWS recommended test that defines which resilience capability to validate. */
export const makeListTestTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listTestTemplatesOperation()),
  );

/** Lists the tests configured for a service. This call returns one page. Use listTestsPages to read subsequent pages. */
export const makeListTests = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listTestsOperation()),
  );

/** Lists user journeys for a system. This call returns one page. Use listUserJourneysPages to read subsequent pages. */
export const makeListUserJourneys = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listUserJourneysOperation()),
  );

/** Adds or updates the monitoring sources on a test. The operation is transactional — either every source is written or the call fails and nothing is written. Success means AWS accepted the request. */
export const makePutTestSources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(putTestSourcesOperation()),
  );

/** Starts generating dependency insights for a service. Generation runs asynchronously; the response returns the initial status, and you retrieve the results with GetDependencyInsights. To use this operation, you must have the resiliencehub:StartDependencyInsights permission on the service. */
export const makeStartDependencyInsights = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      startDependencyInsightsOperation(),
    ),
  );

/** Starts a failure mode assessment. */
export const makeStartFailureModeAssessment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      startFailureModeAssessmentOperation(),
    ),
  );

/** Starts a run of a test. Each run scopes to the current resources in the service and produces a pass or fail outcome. */
export const makeStartTestRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(startTestRunOperation()),
  );

/** Stops an in-progress test run. */
export const makeStopTestRun = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(stopTestRunOperation()),
  );

/** Adds tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(tagResourceOperation()),
  );

/** Removes tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(untagResourceOperation()),
  );

/** Updates a resilience assertion. */
export const makeUpdateAssertion = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(updateAssertionOperation()),
  );

/** Updates a dependency classification. */
export const makeUpdateDependency = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(updateDependencyOperation()),
  );

/** Updates an existing finding. */
export const makeUpdateFailureModeFinding = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      updateFailureModeFindingOperation(),
    ),
  );

/** Updates an existing resilience policy. */
export const makeUpdatePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(updatePolicyOperation()),
  );

/** Updates an existing service. */
export const makeUpdateService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(updateServiceOperation()),
  );

/** Updates a service function. */
export const makeUpdateServiceFunction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(updateServiceFunctionOperation()),
  );

/** Updates an existing system. */
export const makeUpdateSystem = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(updateSystemOperation()),
  );

/** Updates the configuration of an existing test. */
export const makeUpdateTest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(updateTestOperation()),
  );

/** Updates an existing user journey. */
export const makeUpdateUserJourney = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(updateUserJourneyOperation()),
  );

/** The makeResilienceHubV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeResilienceHubV2Client = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(resilienceHubV2Service);
    const bindOperationPages = aws.bindOperationPages(resilienceHubV2Service);
    const listAssertionsOperationDefinition = listAssertionsOperation();
    const listDependenciesOperationDefinition = listDependenciesOperation();
    const listFailureModeAssessmentsOperationDefinition =
      listFailureModeAssessmentsOperation();
    const listFailureModeFindingsOperationDefinition =
      listFailureModeFindingsOperation();
    const listInputSourcesOperationDefinition = listInputSourcesOperation();
    const listPoliciesOperationDefinition = listPoliciesOperation();
    const listPolicyEventsOperationDefinition = listPolicyEventsOperation();
    const listReportsOperationDefinition = listReportsOperation();
    const listResolvedTestRunTargetResourcesOperationDefinition =
      listResolvedTestRunTargetResourcesOperation();
    const listResourcesOperationDefinition = listResourcesOperation();
    const listServiceEventsOperationDefinition = listServiceEventsOperation();
    const listServiceFunctionsOperationDefinition =
      listServiceFunctionsOperation();
    const listServiceTopologyEdgesOperationDefinition =
      listServiceTopologyEdgesOperation();
    const listServicesOperationDefinition = listServicesOperation();
    const listSystemEventsOperationDefinition = listSystemEventsOperation();
    const listSystemsOperationDefinition = listSystemsOperation();
    const listTestRunDependenciesOperationDefinition =
      listTestRunDependenciesOperation();
    const listTestRunEventsOperationDefinition = listTestRunEventsOperation();
    const listTestRunSourceEventsOperationDefinition =
      listTestRunSourceEventsOperation();
    const listTestRunSourcesOperationDefinition = listTestRunSourcesOperation();
    const listTestRunsOperationDefinition = listTestRunsOperation();
    const listTestSourcesOperationDefinition = listTestSourcesOperation();
    const listTestsOperationDefinition = listTestsOperation();
    const listUserJourneysOperationDefinition = listUserJourneysOperation();
    return {
      /** Creates a resilience assertion for a service. */
      createAssertion: bindOperation(createAssertionOperation()),
      /** Creates an input source for a service. */
      createInputSource: bindOperation(createInputSourceOperation()),
      /** Creates a resilience policy that defines availability and disaster recovery requirements. */
      createPolicy: bindOperation(createPolicyOperation()),
      /** On-demand report creation. Idempotent — duplicate requests with same clientToken return existing result. */
      createReport: bindOperation(createReportOperation()),
      /** Creates a service. */
      createService: bindOperation(createServiceOperation()),
      /** Creates a service function within a service. */
      createServiceFunction: bindOperation(createServiceFunctionOperation()),
      /** Associates resources with a service function. */
      createServiceFunctionResources: bindOperation(
        createServiceFunctionResourcesOperation(),
      ),
      /** Creates a system that represents a logical grouping of services. */
      createSystem: bindOperation(createSystemOperation()),
      /** Creates a test for a service by configuring a test template. Each service has one test per template. */
      createTest: bindOperation(createTestOperation()),
      /** Creates a user journey within a system. */
      createUserJourney: bindOperation(createUserJourneyOperation()),
      /** Deletes a resilience assertion from a service. */
      deleteAssertion: bindOperation(deleteAssertionOperation()),
      /** Deletes an input source. */
      deleteInputSource: bindOperation(deleteInputSourceOperation()),
      /** Deletes a resilience policy. */
      deletePolicy: bindOperation(deletePolicyOperation()),
      /** Deletes a service. */
      deleteService: bindOperation(deleteServiceOperation()),
      /** Deletes a service function. */
      deleteServiceFunction: bindOperation(deleteServiceFunctionOperation()),
      /** Removes resources from a service function. */
      deleteServiceFunctionResources: bindOperation(
        deleteServiceFunctionResourcesOperation(),
      ),
      /** Deletes a system. */
      deleteSystem: bindOperation(deleteSystemOperation()),
      /** Deletes a test. */
      deleteTest: bindOperation(deleteTestOperation()),
      /** Removes monitoring sources from a test. The operation is transactional and idempotent — removing a source that is not attached is a no-op. Success means AWS accepted the request. */
      deleteTestSources: bindOperation(deleteTestSourcesOperation()),
      /** Deletes a user journey. */
      deleteUserJourney: bindOperation(deleteUserJourneyOperation()),
      /** Retrieves the dependency insights generated for a service. The response reports the current generation status; insights are populated once generation has completed. If generation failed, the response includes an error code, whose possible values are listed under the response's errorCode field, and a message describing the cause. To use this operation, you must have the resiliencehub:GetDependencyInsights permission on the service. */
      getDependencyInsights: bindOperation(getDependencyInsightsOperation()),
      /** Retrieves a finding by findingId. */
      getFailureModeFinding: bindOperation(getFailureModeFindingOperation()),
      /** Retrieves a resilience policy by ARN. */
      getPolicy: bindOperation(getPolicyOperation()),
      /** Retrieves a service by ARN. */
      getService: bindOperation(getServiceOperation()),
      /** Retrieves a system by ARN. */
      getSystem: bindOperation(getSystemOperation()),
      /** Retrieves a test by ID. */
      getTest: bindOperation(getTestOperation()),
      /** Retrieves a test run by ID, including its status, results, and the configuration snapshotted when the run started. */
      getTestRun: bindOperation(getTestRunOperation()),
      /** Retrieves a resilience test template by ARN, including the parameters it accepts and the fault actions it runs. */
      getTestTemplate: bindOperation(getTestTemplateOperation()),
      /** Retrieves a user journey. */
      getUserJourney: bindOperation(getUserJourneyOperation()),
      /** Imports a V1 app into the V2 resource model, creating a service with the same name. */
      importApp: bindOperation(importAppOperation()),
      /** Imports a V1 policy into V2, mapping RTO/RPO values from V1 scenarios. */
      importPolicy: bindOperation(importPolicyOperation()),
      /** Lists resilience assertions for a service. This call returns one page. Use listAssertionsPages to read subsequent pages. */
      listAssertions: bindOperation(listAssertionsOperationDefinition),
      /** Lists dependencies discovered for services. This call returns one page. Use listDependenciesPages to read subsequent pages. */
      listDependencies: bindOperation(listDependenciesOperationDefinition),
      /** Lists failure mode assessments. This call returns one page. Use listFailureModeAssessmentsPages to read subsequent pages. */
      listFailureModeAssessments: bindOperation(
        listFailureModeAssessmentsOperationDefinition,
      ),
      /** List findings. This call returns one page. Use listFailureModeFindingsPages to read subsequent pages. */
      listFailureModeFindings: bindOperation(
        listFailureModeFindingsOperationDefinition,
      ),
      /** Lists input sources for a service. This call returns one page. Use listInputSourcesPages to read subsequent pages. */
      listInputSources: bindOperation(listInputSourcesOperationDefinition),
      /** Lists resilience policies. This call returns one page. Use listPoliciesPages to read subsequent pages. */
      listPolicies: bindOperation(listPoliciesOperationDefinition),
      /** Lists events for a resilience policy, including services that started or stopped using it, changes to cross-account sharing, and deletion of the policy. This call returns one page. Use listPolicyEventsPages to read subsequent pages. */
      listPolicyEvents: bindOperation(listPolicyEventsOperationDefinition),
      /** List reports for a service, or all reports owned by the account if serviceArn is not provided. This call returns one page. Use listReportsPages to read subsequent pages. */
      listReports: bindOperation(listReportsOperationDefinition),
      /** Lists the AWS resources that AWS Fault Injection Service (AWS FIS) resolved as targets for a test run. This call returns one page. Use listResolvedTestRunTargetResourcesPages to read subsequent pages. */
      listResolvedTestRunTargetResources: bindOperation(
        listResolvedTestRunTargetResourcesOperationDefinition,
      ),
      /** List resources. This call returns one page. Use listResourcesPages to read subsequent pages. */
      listResources: bindOperation(listResourcesOperationDefinition),
      /** Lists events for a service. This call returns one page. Use listServiceEventsPages to read subsequent pages. */
      listServiceEvents: bindOperation(listServiceEventsOperationDefinition),
      /** Lists service functions for a service. This call returns one page. Use listServiceFunctionsPages to read subsequent pages. */
      listServiceFunctions: bindOperation(
        listServiceFunctionsOperationDefinition,
      ),
      /** Lists topology edges for a service. This call returns one page. Use listServiceTopologyEdgesPages to read subsequent pages. */
      listServiceTopologyEdges: bindOperation(
        listServiceTopologyEdgesOperationDefinition,
      ),
      /** Lists services. This call returns one page. Use listServicesPages to read subsequent pages. */
      listServices: bindOperation(listServicesOperationDefinition),
      /** Lists events for a system. This call returns one page. Use listSystemEventsPages to read subsequent pages. */
      listSystemEvents: bindOperation(listSystemEventsOperationDefinition),
      /** Lists systems. This call returns one page. Use listSystemsPages to read subsequent pages. */
      listSystems: bindOperation(listSystemsOperationDefinition),
      /** Lists the tags for a resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists the dependencies that a test run blocked. Each dependency reflects the discovered classification captured when the run started, so results do not change if a dependency is reclassified after the run. This call returns one page. Use listTestRunDependenciesPages to read subsequent pages. */
      listTestRunDependencies: bindOperation(
        listTestRunDependenciesOperationDefinition,
      ),
      /** Lists the events in a test run's timeline. This call returns one page. Use listTestRunEventsPages to read subsequent pages. */
      listTestRunEvents: bindOperation(listTestRunEventsOperationDefinition),
      /** Lists the state-change events observed for a test run monitoring source. Events are returned for one source per call, in chronological order. This call returns one page. Use listTestRunSourceEventsPages to read subsequent pages. */
      listTestRunSourceEvents: bindOperation(
        listTestRunSourceEventsOperationDefinition,
      ),
      /** Lists the monitoring source snapshots captured for a test run, optionally filtered by type. This call returns one page. Use listTestRunSourcesPages to read subsequent pages. */
      listTestRunSources: bindOperation(listTestRunSourcesOperationDefinition),
      /** Lists the runs of a test, or all test runs for a service. This call returns one page. Use listTestRunsPages to read subsequent pages. */
      listTestRuns: bindOperation(listTestRunsOperationDefinition),
      /** Lists the monitoring sources attached to a test, optionally filtered by type. This call returns one page. Use listTestSourcesPages to read subsequent pages. */
      listTestSources: bindOperation(listTestSourcesOperationDefinition),
      /** Lists the available resilience test templates. A test template is a pre-configured, AWS recommended test that defines which resilience capability to validate. */
      listTestTemplates: bindOperation(listTestTemplatesOperation()),
      /** Lists the tests configured for a service. This call returns one page. Use listTestsPages to read subsequent pages. */
      listTests: bindOperation(listTestsOperationDefinition),
      /** Lists user journeys for a system. This call returns one page. Use listUserJourneysPages to read subsequent pages. */
      listUserJourneys: bindOperation(listUserJourneysOperationDefinition),
      /** Adds or updates the monitoring sources on a test. The operation is transactional — either every source is written or the call fails and nothing is written. Success means AWS accepted the request. */
      putTestSources: bindOperation(putTestSourcesOperation()),
      /** Starts generating dependency insights for a service. Generation runs asynchronously; the response returns the initial status, and you retrieve the results with GetDependencyInsights. To use this operation, you must have the resiliencehub:StartDependencyInsights permission on the service. */
      startDependencyInsights: bindOperation(
        startDependencyInsightsOperation(),
      ),
      /** Starts a failure mode assessment. */
      startFailureModeAssessment: bindOperation(
        startFailureModeAssessmentOperation(),
      ),
      /** Starts a run of a test. Each run scopes to the current resources in the service and produces a pass or fail outcome. */
      startTestRun: bindOperation(startTestRunOperation()),
      /** Stops an in-progress test run. */
      stopTestRun: bindOperation(stopTestRunOperation()),
      /** Adds tags to a resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a resilience assertion. */
      updateAssertion: bindOperation(updateAssertionOperation()),
      /** Updates a dependency classification. */
      updateDependency: bindOperation(updateDependencyOperation()),
      /** Updates an existing finding. */
      updateFailureModeFinding: bindOperation(
        updateFailureModeFindingOperation(),
      ),
      /** Updates an existing resilience policy. */
      updatePolicy: bindOperation(updatePolicyOperation()),
      /** Updates an existing service. */
      updateService: bindOperation(updateServiceOperation()),
      /** Updates a service function. */
      updateServiceFunction: bindOperation(updateServiceFunctionOperation()),
      /** Updates an existing system. */
      updateSystem: bindOperation(updateSystemOperation()),
      /** Updates the configuration of an existing test. */
      updateTest: bindOperation(updateTestOperation()),
      /** Updates an existing user journey. */
      updateUserJourney: bindOperation(updateUserJourneyOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAssertionsPages: bindOperationPages(
        listAssertionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDependenciesPages: bindOperationPages(
        listDependenciesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFailureModeAssessmentsPages: bindOperationPages(
        listFailureModeAssessmentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listFailureModeFindingsPages: bindOperationPages(
        listFailureModeFindingsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInputSourcesPages: bindOperationPages(
        listInputSourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPoliciesPages: bindOperationPages(listPoliciesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPolicyEventsPages: bindOperationPages(
        listPolicyEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listReportsPages: bindOperationPages(listReportsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResolvedTestRunTargetResourcesPages: bindOperationPages(
        listResolvedTestRunTargetResourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourcesPages: bindOperationPages(listResourcesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceEventsPages: bindOperationPages(
        listServiceEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceFunctionsPages: bindOperationPages(
        listServiceFunctionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServiceTopologyEdgesPages: bindOperationPages(
        listServiceTopologyEdgesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listServicesPages: bindOperationPages(listServicesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSystemEventsPages: bindOperationPages(
        listSystemEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSystemsPages: bindOperationPages(listSystemsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTestRunDependenciesPages: bindOperationPages(
        listTestRunDependenciesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTestRunEventsPages: bindOperationPages(
        listTestRunEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTestRunSourceEventsPages: bindOperationPages(
        listTestRunSourceEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTestRunSourcesPages: bindOperationPages(
        listTestRunSourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTestRunsPages: bindOperationPages(listTestRunsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTestSourcesPages: bindOperationPages(
        listTestSourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTestsPages: bindOperationPages(listTestsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listUserJourneysPages: bindOperationPages(
        listUserJourneysOperationDefinition,
      ),
    };
  },
);
