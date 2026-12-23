import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { Empty } from "effect/http-api/HttpApiSchema";
import { pick } from "effect/Struct";
import {
  AccessDeniedException,
  ConflictException,
  CreateAssertionRequest,
  CreateAssertionResponseContent,
  CreateInputSourceRequest,
  CreateInputSourceResponseContent,
  CreatePolicyRequest,
  CreatePolicyResponseContent,
  CreateReportRequest,
  CreateReportResponseContent,
  CreateServiceFunctionRequest,
  CreateServiceFunctionResourcesRequest,
  CreateServiceFunctionResourcesResponseContent,
  CreateServiceFunctionResponseContent,
  CreateServiceRequest,
  CreateServiceResponseContent,
  CreateSystemRequest,
  CreateSystemResponseContent,
  CreateTestRequest,
  CreateTestResponseContent,
  CreateTestTemplateRequest,
  CreateTestTemplateResponseContent,
  CreateTestTemplateVersionRequest,
  CreateTestTemplateVersionResponseContent,
  CreateUserJourneyRequest,
  CreateUserJourneyResponseContent,
  DeleteAssertionRequest,
  DeleteAssertionResponseContent,
  DeleteInputSourceRequest,
  DeleteInputSourceResponseContent,
  DeletePolicyRequest,
  DeletePolicyResponseContent,
  DeleteServiceFunctionRequest,
  DeleteServiceFunctionResourcesRequest,
  DeleteServiceFunctionResourcesResponseContent,
  DeleteServiceFunctionResponseContent,
  DeleteServiceRequest,
  DeleteServiceResponseContent,
  DeleteSystemRequest,
  DeleteSystemResponseContent,
  DeleteTestRequest,
  DeleteTestResponseContent,
  DeleteTestSourcesRequest,
  DeleteTestTemplateRequest,
  DeleteTestTemplateResponseContent,
  DeleteUserJourneyRequest,
  DeleteUserJourneyResponseContent,
  GetDependencyInsightsRequest,
  GetDependencyInsightsResponseContent,
  GetFailureModeFindingRequest,
  GetFailureModeFindingResponseContent,
  GetPolicyRequest,
  GetPolicyResponseContent,
  GetResilienceScoreRequest,
  GetResilienceScoreResponseContent,
  GetScoringConfigurationRequest,
  GetScoringConfigurationResponseContent,
  GetServiceRequest,
  GetServiceResponseContent,
  GetSystemRequest,
  GetSystemResponseContent,
  GetTestRequest,
  GetTestResponseContent,
  GetTestRunRequest,
  GetTestRunResponseContent,
  GetTestTemplateRequest,
  GetTestTemplateResponseContent,
  GetUserJourneyRequest,
  GetUserJourneyResponseContent,
  ImportAppRequest,
  ImportAppResponseContent,
  ImportPolicyRequest,
  ImportPolicyResponseContent,
  InternalServerException,
  ListAssertionsRequest,
  ListAssertionsResponseContent,
  ListDependenciesRequest,
  ListDependenciesResponseContent,
  ListFailureModeAssessmentsRequest,
  ListFailureModeAssessmentsResponseContent,
  ListFailureModeFindingsRequest,
  ListFailureModeFindingsResponseContent,
  ListInputSourcesRequest,
  ListInputSourcesResponseContent,
  ListPoliciesRequest,
  ListPoliciesResponseContent,
  ListPolicyEventsRequest,
  ListPolicyEventsResponseContent,
  ListReportsRequest,
  ListReportsResponseContent,
  ListResolvedTestRunTargetResourcesRequest,
  ListResolvedTestRunTargetResourcesResponseContent,
  ListResourcesRequest,
  ListResourcesResponseContent,
  ListServiceEventsRequest,
  ListServiceEventsResponseContent,
  ListServiceFunctionsRequest,
  ListServiceFunctionsResponseContent,
  ListServiceScoreEventsRequest,
  ListServiceScoreEventsResponseContent,
  ListServicesRequest,
  ListServicesResponseContent,
  ListServiceTopologyEdgesRequest,
  ListServiceTopologyEdgesResponseContent,
  ListSystemEventsRequest,
  ListSystemEventsResponseContent,
  ListSystemsRequest,
  ListSystemsResponseContent,
  ListTagsForResourceRequest,
  ListTagsForResourceResponseContent,
  ListTestRunDependenciesRequest,
  ListTestRunDependenciesResponseContent,
  ListTestRunEventsRequest,
  ListTestRunEventsResponseContent,
  ListTestRunSourceEventsRequest,
  ListTestRunSourceEventsResponseContent,
  ListTestRunSourcesRequest,
  ListTestRunSourcesResponseContent,
  ListTestRunsRequest,
  ListTestRunsResponseContent,
  ListTestSourcesRequest,
  ListTestSourcesResponseContent,
  ListTestsRequest,
  ListTestsResponseContent,
  ListTestTemplatesRequest,
  ListTestTemplatesResponseContent,
  ListTestTemplateVersionsRequest,
  ListTestTemplateVersionsResponseContent,
  ListUserJourneysRequest,
  ListUserJourneysResponseContent,
  PutScoringConfigurationRequest,
  PutScoringConfigurationResponseContent,
  PutTestSourcesRequest,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  StartDependencyInsightsRequest,
  StartDependencyInsightsResponseContent,
  StartFailureModeAssessmentRequest,
  StartFailureModeAssessmentResponseContent,
  StartTestRunRequest,
  StartTestRunResponseContent,
  StopTestRunRequest,
  StopTestRunResponseContent,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateAssertionRequest,
  UpdateAssertionResponseContent,
  UpdateDependencyRequest,
  UpdateDependencyResponseContent,
  UpdateFailureModeFindingRequest,
  UpdateFailureModeFindingResponseContent,
  UpdatePolicyRequest,
  UpdatePolicyResponseContent,
  UpdateServiceFunctionRequest,
  UpdateServiceFunctionResponseContent,
  UpdateServiceRequest,
  UpdateServiceResponseContent,
  UpdateSystemRequest,
  UpdateSystemResponseContent,
  UpdateTestRequest,
  UpdateTestResponseContent,
  UpdateTestTemplateRequest,
  UpdateTestTemplateResponseContent,
  UpdateUserJourneyRequest,
  UpdateUserJourneyResponseContent,
  ValidationException,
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
  schema: AccessDeniedException,
};

const resilienceHubV2ErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const resilienceHubV2ErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const resilienceHubV2ErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const resilienceHubV2ErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const resilienceHubV2ErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const resilienceHubV2ErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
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
      payload: CreateAssertionRequest.mapFields(
        pick(["clientToken", "serviceArn", "text"]),
      ),
    },
    input: CreateAssertionRequest,
    output: CreateAssertionResponseContent,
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
      payload: CreateInputSourceRequest.mapFields(
        pick(["clientToken", "serviceArn", "resourceConfiguration"]),
      ),
    },
    input: CreateInputSourceRequest,
    output: CreateInputSourceResponseContent,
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
      payload: CreatePolicyRequest.mapFields(
        pick([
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
    input: CreatePolicyRequest,
    output: CreatePolicyResponseContent,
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
      payload: CreateReportRequest.mapFields(
        pick(["reportType", "testRunId", "clientToken", "serviceArn"]),
      ),
    },
    input: CreateReportRequest,
    output: CreateReportResponseContent,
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
      payload: CreateServiceRequest.mapFields(
        pick([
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
    input: CreateServiceRequest,
    output: CreateServiceResponseContent,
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
      payload: CreateServiceFunctionRequest.mapFields(
        pick([
          "clientToken",
          "name",
          "criticality",
          "serviceArn",
          "description",
        ]),
      ),
    },
    input: CreateServiceFunctionRequest,
    output: CreateServiceFunctionResponseContent,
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
      payload: CreateServiceFunctionResourcesRequest.mapFields(
        pick(["serviceFunctionId", "serviceArn", "resources"]),
      ),
    },
    input: CreateServiceFunctionResourcesRequest,
    output: CreateServiceFunctionResourcesResponseContent,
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
      payload: CreateSystemRequest.mapFields(
        pick([
          "clientToken",
          "name",
          "description",
          "kmsKeyId",
          "sharingEnabled",
          "tags",
        ]),
      ),
    },
    input: CreateSystemRequest,
    output: CreateSystemResponseContent,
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
      payload: CreateTestRequest.mapFields(
        pick([
          "stopConditions",
          "roleName",
          "serviceArn",
          "testTemplateArn",
          "loggingConfiguration",
          "parameters",
          "testTemplateVersion",
        ]),
      ),
    },
    input: CreateTestRequest,
    output: CreateTestResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const createTestTemplateOperation = () =>
  ({
    name: "CreateTestTemplate",
    method: "POST",
    path: "/v2/create-test-template",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateTestTemplateRequest.mapFields(
        pick([
          "testBoundary",
          "clientToken",
          "name",
          "evaluationCriteria",
          "description",
          "actions",
          "sharingEnabled",
          "tags",
        ]),
      ),
    },
    input: CreateTestTemplateRequest,
    output: CreateTestTemplateResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorServiceQuotaExceededException,
      resilienceHubV2ErrorThrottlingException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const createTestTemplateVersionOperation = () =>
  ({
    name: "CreateTestTemplateVersion",
    method: "POST",
    path: "/v2/create-test-template-version",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: CreateTestTemplateVersionRequest.mapFields(
        pick([
          "versionDescription",
          "clientToken",
          "evaluationCriteria",
          "testTemplateArn",
          "actions",
        ]),
      ),
    },
    input: CreateTestTemplateVersionRequest,
    output: CreateTestTemplateVersionResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorThrottlingException,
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
      payload: CreateUserJourneyRequest.mapFields(
        pick(["policyArn", "systemArn", "clientToken", "name", "description"]),
      ),
    },
    input: CreateUserJourneyRequest,
    output: CreateUserJourneyResponseContent,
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
      payload: DeleteAssertionRequest.mapFields(
        pick(["assertionId", "serviceArn"]),
      ),
    },
    input: DeleteAssertionRequest,
    output: DeleteAssertionResponseContent,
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
      payload: DeleteInputSourceRequest.mapFields(
        pick(["inputSourceId", "serviceArn"]),
      ),
    },
    input: DeleteInputSourceRequest,
    output: DeleteInputSourceResponseContent,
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
      payload: DeletePolicyRequest.mapFields(pick(["policyArn"])),
    },
    input: DeletePolicyRequest,
    output: DeletePolicyResponseContent,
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
      payload: DeleteServiceRequest.mapFields(pick(["serviceArn"])),
    },
    input: DeleteServiceRequest,
    output: DeleteServiceResponseContent,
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
      payload: DeleteServiceFunctionRequest.mapFields(
        pick(["serviceFunctionId", "serviceArn"]),
      ),
    },
    input: DeleteServiceFunctionRequest,
    output: DeleteServiceFunctionResponseContent,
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
      payload: DeleteServiceFunctionResourcesRequest.mapFields(
        pick(["serviceFunctionId", "serviceArn", "resources"]),
      ),
    },
    input: DeleteServiceFunctionResourcesRequest,
    output: DeleteServiceFunctionResourcesResponseContent,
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
      payload: DeleteSystemRequest.mapFields(pick(["systemArn"])),
    },
    input: DeleteSystemRequest,
    output: DeleteSystemResponseContent,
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
      payload: DeleteTestRequest.mapFields(pick(["serviceArn", "testId"])),
    },
    input: DeleteTestRequest,
    output: DeleteTestResponseContent,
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
      payload: DeleteTestSourcesRequest.mapFields(
        pick(["testSources", "serviceArn", "testId"]),
      ),
    },
    input: DeleteTestSourcesRequest,
    output: Empty(200),
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const deleteTestTemplateOperation = () =>
  ({
    name: "DeleteTestTemplate",
    method: "POST",
    path: "/v2/delete-test-template",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: DeleteTestTemplateRequest.mapFields(pick(["testTemplateArn"])),
    },
    input: DeleteTestTemplateRequest,
    output: DeleteTestTemplateResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorThrottlingException,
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
      payload: DeleteUserJourneyRequest.mapFields(
        pick(["systemArn", "userJourneyId"]),
      ),
    },
    input: DeleteUserJourneyRequest,
    output: DeleteUserJourneyResponseContent,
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
      query: GetDependencyInsightsRequest.mapFields(pick(["serviceArn"])),
    },
    input: GetDependencyInsightsRequest,
    output: GetDependencyInsightsResponseContent,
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
      query: GetFailureModeFindingRequest.mapFields(
        pick(["findingId", "serviceArn"]),
      ),
    },
    input: GetFailureModeFindingRequest,
    output: GetFailureModeFindingResponseContent,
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
      query: GetPolicyRequest.mapFields(pick(["policyArn"])),
    },
    input: GetPolicyRequest,
    output: GetPolicyResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const getResilienceScoreOperation = () =>
  ({
    name: "GetResilienceScore",
    method: "POST",
    path: "/v2/get-resilience-score",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: GetResilienceScoreRequest.mapFields(
        pick(["scoreThresholds", "signals", "serviceArn"]),
      ),
    },
    input: GetResilienceScoreRequest,
    output: GetResilienceScoreResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorThrottlingException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const getScoringConfigurationOperation = () =>
  ({
    name: "GetScoringConfiguration",
    method: "GET",
    path: "/v2/get-scoring-configuration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: GetScoringConfigurationRequest,
    output: GetScoringConfigurationResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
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
      query: GetServiceRequest.mapFields(pick(["serviceArn"])),
    },
    input: GetServiceRequest,
    output: GetServiceResponseContent,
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
      query: GetSystemRequest.mapFields(pick(["systemArn"])),
    },
    input: GetSystemRequest,
    output: GetSystemResponseContent,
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
      query: GetTestRequest.mapFields(pick(["serviceArn", "testId"])),
    },
    input: GetTestRequest,
    output: GetTestResponseContent,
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
      query: GetTestRunRequest.mapFields(pick(["testRunId", "serviceArn"])),
    },
    input: GetTestRunRequest,
    output: GetTestRunResponseContent,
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
      query: GetTestTemplateRequest.mapFields(
        pick(["testTemplateArn", "testTemplateVersion"]),
      ),
    },
    input: GetTestTemplateRequest,
    output: GetTestTemplateResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorThrottlingException,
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
      query: GetUserJourneyRequest.mapFields(
        pick(["systemArn", "userJourneyId"]),
      ),
    },
    input: GetUserJourneyRequest,
    output: GetUserJourneyResponseContent,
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
      payload: ImportAppRequest.mapFields(
        pick([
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
    input: ImportAppRequest,
    output: ImportAppResponseContent,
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
      payload: ImportPolicyRequest.mapFields(
        pick([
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
    input: ImportPolicyRequest,
    output: ImportPolicyResponseContent,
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
      query: ListAssertionsRequest.mapFields(
        pick(["maxResults", "nextToken", "serviceArn", "source"]),
      ),
    },
    input: ListAssertionsRequest,
    output: ListAssertionsResponseContent,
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
      query: ListDependenciesRequest.mapFields(
        pick([
          "queryRangeStartTime",
          "queryRangeEndTime",
          "queryRangeGranularity",
          "maxResults",
          "nextToken",
          "serviceArn",
        ]),
      ),
    },
    input: ListDependenciesRequest,
    output: ListDependenciesResponseContent,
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
      query: ListFailureModeAssessmentsRequest.mapFields(
        pick([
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
    input: ListFailureModeAssessmentsRequest,
    output: ListFailureModeAssessmentsResponseContent,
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
      query: ListFailureModeFindingsRequest.mapFields(
        pick([
          "severity",
          "failureCategory",
          "maxResults",
          "nextToken",
          "serviceArn",
          "status",
        ]),
      ),
    },
    input: ListFailureModeFindingsRequest,
    output: ListFailureModeFindingsResponseContent,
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
      query: ListInputSourcesRequest.mapFields(
        pick(["maxResults", "nextToken", "serviceArn", "type"]),
      ),
    },
    input: ListInputSourcesRequest,
    output: ListInputSourcesResponseContent,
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
      query: ListPoliciesRequest.mapFields(
        pick(["accountId", "maxResults", "nextToken"]),
      ),
    },
    input: ListPoliciesRequest,
    output: ListPoliciesResponseContent,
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
      query: ListPolicyEventsRequest.mapFields(
        pick([
          "policyArn",
          "maxResults",
          "nextToken",
          "startTime",
          "endTime",
          "eventTypes",
        ]),
      ),
    },
    input: ListPolicyEventsRequest,
    output: ListPolicyEventsResponseContent,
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
      query: ListReportsRequest.mapFields(
        pick([
          "reportType",
          "testRunId",
          "maxResults",
          "nextToken",
          "serviceArn",
        ]),
      ),
    },
    input: ListReportsRequest,
    output: ListReportsResponseContent,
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
      params: ListResolvedTestRunTargetResourcesRequest.mapFields(
        pick(["testRunId"]),
      ),
      query: ListResolvedTestRunTargetResourcesRequest.mapFields(
        pick(["maxResults", "nextToken", "serviceArn"]),
      ),
    },
    input: ListResolvedTestRunTargetResourcesRequest,
    output: ListResolvedTestRunTargetResourcesResponseContent,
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
      query: ListResourcesRequest.mapFields(
        pick([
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
    input: ListResourcesRequest,
    output: ListResourcesResponseContent,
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
      query: ListServiceEventsRequest.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "serviceArn",
          "startTime",
          "endTime",
          "eventTypes",
        ]),
      ),
    },
    input: ListServiceEventsRequest,
    output: ListServiceEventsResponseContent,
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
      query: ListServiceFunctionsRequest.mapFields(
        pick(["maxResults", "nextToken", "serviceArn"]),
      ),
    },
    input: ListServiceFunctionsRequest,
    output: ListServiceFunctionsResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listServiceScoreEventsOperation = () =>
  ({
    name: "ListServiceScoreEvents",
    method: "GET",
    path: "/v2/list-service-score-events",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListServiceScoreEventsRequest.mapFields(
        pick(["maxResults", "nextToken", "serviceArn", "startTime", "endTime"]),
      ),
    },
    input: ListServiceScoreEventsRequest,
    output: ListServiceScoreEventsResponseContent,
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
      query: ListServiceTopologyEdgesRequest.mapFields(
        pick(["maxResults", "nextToken", "serviceArn"]),
      ),
    },
    input: ListServiceTopologyEdgesRequest,
    output: ListServiceTopologyEdgesResponseContent,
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
      query: ListServicesRequest.mapFields(
        pick([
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
    input: ListServicesRequest,
    output: ListServicesResponseContent,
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
      query: ListSystemEventsRequest.mapFields(
        pick([
          "systemArn",
          "maxResults",
          "nextToken",
          "startTime",
          "endTime",
          "eventTypes",
        ]),
      ),
    },
    input: ListSystemEventsRequest,
    output: ListSystemEventsResponseContent,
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
      query: ListSystemsRequest.mapFields(
        pick(["ouId", "maxResults", "nextToken"]),
      ),
    },
    input: ListSystemsRequest,
    output: ListSystemsResponseContent,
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
      params: ListTagsForResourceRequest.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponseContent,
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
      params: ListTestRunDependenciesRequest.mapFields(pick(["testRunId"])),
      query: ListTestRunDependenciesRequest.mapFields(
        pick(["maxResults", "nextToken", "serviceArn"]),
      ),
    },
    input: ListTestRunDependenciesRequest,
    output: ListTestRunDependenciesResponseContent,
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
      params: ListTestRunEventsRequest.mapFields(pick(["testRunId"])),
      query: ListTestRunEventsRequest.mapFields(
        pick(["endedAt", "maxResults", "nextToken", "serviceArn", "startedAt"]),
      ),
    },
    input: ListTestRunEventsRequest,
    output: ListTestRunEventsResponseContent,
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
      params: ListTestRunSourceEventsRequest.mapFields(pick(["testRunId"])),
      query: ListTestRunSourceEventsRequest.mapFields(
        pick(["sourceArn", "maxResults", "nextToken", "serviceArn"]),
      ),
    },
    input: ListTestRunSourceEventsRequest,
    output: ListTestRunSourceEventsResponseContent,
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
      params: ListTestRunSourcesRequest.mapFields(pick(["testRunId"])),
      query: ListTestRunSourcesRequest.mapFields(
        pick(["maxResults", "nextToken", "serviceArn", "type"]),
      ),
    },
    input: ListTestRunSourcesRequest,
    output: ListTestRunSourcesResponseContent,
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
      query: ListTestRunsRequest.mapFields(
        pick(["maxResults", "nextToken", "serviceArn", "testId"]),
      ),
    },
    input: ListTestRunsRequest,
    output: ListTestRunsResponseContent,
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
      params: ListTestSourcesRequest.mapFields(pick(["testId"])),
      query: ListTestSourcesRequest.mapFields(
        pick(["maxResults", "nextToken", "serviceArn", "type"]),
      ),
    },
    input: ListTestSourcesRequest,
    output: ListTestSourcesResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listTestTemplateVersionsOperation = () =>
  ({
    name: "ListTestTemplateVersions",
    method: "GET",
    path: "/v2/list-test-template-versions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListTestTemplateVersionsRequest.mapFields(
        pick(["maxResults", "nextToken", "testTemplateArn"]),
      ),
    },
    input: ListTestTemplateVersionsRequest,
    output: ListTestTemplateVersionsResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorThrottlingException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const listTestTemplatesOperation = () =>
  ({
    name: "ListTestTemplates",
    method: "GET",
    path: "/v2/list-test-templates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListTestTemplatesRequest.mapFields(
        pick(["maxResults", "nextToken", "source"]),
      ),
    },
    input: ListTestTemplatesRequest,
    output: ListTestTemplatesResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorThrottlingException,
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
      query: ListTestsRequest.mapFields(
        pick(["maxResults", "nextToken", "serviceArn"]),
      ),
    },
    input: ListTestsRequest,
    output: ListTestsResponseContent,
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
      query: ListUserJourneysRequest.mapFields(
        pick(["systemArn", "maxResults", "nextToken"]),
      ),
    },
    input: ListUserJourneysRequest,
    output: ListUserJourneysResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const putScoringConfigurationOperation = () =>
  ({
    name: "PutScoringConfiguration",
    method: "POST",
    path: "/v2/put-scoring-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: PutScoringConfigurationRequest.mapFields(
        pick(["scoreThresholds", "signals", "scope", "status"]),
      ),
    },
    input: PutScoringConfigurationRequest,
    output: PutScoringConfigurationResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorInternalServerException,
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
      payload: PutTestSourcesRequest.mapFields(
        pick(["testSources", "serviceArn", "testId"]),
      ),
    },
    input: PutTestSourcesRequest,
    output: Empty(200),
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
      payload: StartDependencyInsightsRequest.mapFields(
        pick(["clientToken", "serviceArn"]),
      ),
    },
    input: StartDependencyInsightsRequest,
    output: StartDependencyInsightsResponseContent,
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
      payload: StartFailureModeAssessmentRequest.mapFields(
        pick(["clientToken", "serviceArn"]),
      ),
    },
    input: StartFailureModeAssessmentRequest,
    output: StartFailureModeAssessmentResponseContent,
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
      payload: StartTestRunRequest.mapFields(pick(["serviceArn", "testId"])),
    },
    input: StartTestRunRequest,
    output: StartTestRunResponseContent,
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
      payload: StopTestRunRequest.mapFields(pick(["testRunId", "serviceArn"])),
    },
    input: StopTestRunRequest,
    output: StopTestRunResponseContent,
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
      params: TagResourceRequest.mapFields(pick(["resourceArn"])),
      payload: TagResourceRequest.mapFields(pick(["tags"])),
    },
    input: TagResourceRequest,
    output: Empty(200),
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
      params: UntagResourceRequest.mapFields(pick(["resourceArn"])),
      query: UntagResourceRequest.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceRequest,
    output: Empty(200),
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
      payload: UpdateAssertionRequest.mapFields(
        pick(["assertionId", "serviceArn", "text"]),
      ),
    },
    input: UpdateAssertionRequest,
    output: UpdateAssertionResponseContent,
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
      payload: UpdateDependencyRequest.mapFields(
        pick(["dependencyId", "criticality", "serviceArn", "comment"]),
      ),
    },
    input: UpdateDependencyRequest,
    output: UpdateDependencyResponseContent,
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
      payload: UpdateFailureModeFindingRequest.mapFields(
        pick(["findingId", "serviceArn", "comment", "status"]),
      ),
    },
    input: UpdateFailureModeFindingRequest,
    output: UpdateFailureModeFindingResponseContent,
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
      payload: UpdatePolicyRequest.mapFields(
        pick([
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
    input: UpdatePolicyRequest,
    output: UpdatePolicyResponseContent,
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
      payload: UpdateServiceRequest.mapFields(
        pick([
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
    input: UpdateServiceRequest,
    output: UpdateServiceResponseContent,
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
      payload: UpdateServiceFunctionRequest.mapFields(
        pick([
          "serviceFunctionId",
          "name",
          "criticality",
          "serviceArn",
          "description",
        ]),
      ),
    },
    input: UpdateServiceFunctionRequest,
    output: UpdateServiceFunctionResponseContent,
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
      payload: UpdateSystemRequest.mapFields(
        pick(["systemArn", "description", "sharingEnabled"]),
      ),
    },
    input: UpdateSystemRequest,
    output: UpdateSystemResponseContent,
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
      payload: UpdateTestRequest.mapFields(
        pick([
          "stopConditions",
          "roleName",
          "serviceArn",
          "testId",
          "loggingConfiguration",
          "parameters",
          "testTemplateVersion",
        ]),
      ),
    },
    input: UpdateTestRequest,
    output: UpdateTestResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorValidationException,
    ],
  }) as const;

const updateTestTemplateOperation = () =>
  ({
    name: "UpdateTestTemplate",
    method: "POST",
    path: "/v2/update-test-template",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: UpdateTestTemplateRequest.mapFields(
        pick(["description", "testTemplateArn", "sharingEnabled"]),
      ),
    },
    input: UpdateTestTemplateRequest,
    output: UpdateTestTemplateResponseContent,
    errors: [
      resilienceHubV2ErrorAccessDeniedException,
      resilienceHubV2ErrorConflictException,
      resilienceHubV2ErrorInternalServerException,
      resilienceHubV2ErrorResourceNotFoundException,
      resilienceHubV2ErrorThrottlingException,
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
      payload: UpdateUserJourneyRequest.mapFields(
        pick([
          "policyArn",
          "systemArn",
          "userJourneyId",
          "name",
          "description",
        ]),
      ),
    },
    input: UpdateUserJourneyRequest,
    output: UpdateUserJourneyResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(createAssertionOperation()),
  );

/** Creates an input source for a service. */
export const makeCreateInputSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(createInputSourceOperation()),
  );

/** Creates a resilience policy that defines availability and disaster recovery requirements. */
export const makeCreatePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(createPolicyOperation()),
  );

/** On-demand report creation. Idempotent — duplicate requests with same clientToken return existing result. */
export const makeCreateReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(createReportOperation()),
  );

/** Creates a service. */
export const makeCreateService = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(createServiceOperation()),
  );

/** Creates a service function within a service. */
export const makeCreateServiceFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(createServiceFunctionOperation()),
  );

/** Associates resources with a service function. */
export const makeCreateServiceFunctionResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      createServiceFunctionResourcesOperation(),
    ),
  );

/** Creates a system that represents a logical grouping of services. */
export const makeCreateSystem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(createSystemOperation()),
  );

/** Creates a test for a service by configuring a test template. Each service has one test per template. */
export const makeCreateTest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(createTestOperation()),
  );

/** The CreateTestTemplate operation creates a custom test template in AWS Resilience Hub. A custom test template defines the fault actions to run, the order to run them in, the test boundary, and the evaluation criteria. You can then create tests for your services from the template. The new template starts at version 1. */
export const makeCreateTestTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(createTestTemplateOperation()),
  );

/** Creates a new version of a custom test template. You must specify at least one of evaluationCriteria, actions, or versionDescription. Every request creates a new version, even if it matches the previous version. The new version becomes the latest version of the template, and fields that you don't specify keep their values from the previous latest version. */
export const makeCreateTestTemplateVersion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      createTestTemplateVersionOperation(),
    ),
  );

/** Creates a user journey within a system. */
export const makeCreateUserJourney = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(createUserJourneyOperation()),
  );

/** Deletes a resilience assertion from a service. */
export const makeDeleteAssertion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(deleteAssertionOperation()),
  );

/** Deletes an input source. */
export const makeDeleteInputSource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(deleteInputSourceOperation()),
  );

/** Deletes a resilience policy. */
export const makeDeletePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(deletePolicyOperation()),
  );

/** Deletes a service. */
export const makeDeleteService = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(deleteServiceOperation()),
  );

/** Deletes a service function. */
export const makeDeleteServiceFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(deleteServiceFunctionOperation()),
  );

/** Removes resources from a service function. */
export const makeDeleteServiceFunctionResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      deleteServiceFunctionResourcesOperation(),
    ),
  );

/** Deletes a system. */
export const makeDeleteSystem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(deleteSystemOperation()),
  );

/** Deletes a test. */
export const makeDeleteTest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(deleteTestOperation()),
  );

/** Removes monitoring sources from a test. The operation is transactional and idempotent — removing a source that is not attached is a no-op. Success means AWS accepted the request. */
export const makeDeleteTestSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(deleteTestSourcesOperation()),
  );

/** Deletes a custom test template and all of its versions. You can't delete recommended test templates. */
export const makeDeleteTestTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(deleteTestTemplateOperation()),
  );

/** Deletes a user journey. */
export const makeDeleteUserJourney = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(deleteUserJourneyOperation()),
  );

/** Retrieves the dependency insights generated for a service. The response reports the current generation status; insights are populated once generation has completed. If generation failed, the response includes an error code, whose possible values are listed under the response's errorCode field, and a message describing the cause. To use this operation, you must have the resiliencehub:GetDependencyInsights permission on the service. */
export const makeGetDependencyInsights = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(getDependencyInsightsOperation()),
  );

/** Retrieves a finding by findingId. */
export const makeGetFailureModeFinding = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(getFailureModeFindingOperation()),
  );

/** Retrieves a resilience policy by ARN. */
export const makeGetPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(getPolicyOperation()),
  );

/** Retrieves the resilience score of a service, or previews it under a proposed scoring configuration. */
export const makeGetResilienceScore = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(getResilienceScoreOperation()),
  );

/** Retrieves the active resilience scoring configuration for your account. */
export const makeGetScoringConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      getScoringConfigurationOperation(),
    ),
  );

/** Retrieves a service by ARN. */
export const makeGetService = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(getServiceOperation()),
  );

/** Retrieves a system by ARN. */
export const makeGetSystem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(getSystemOperation()),
  );

/** Retrieves a test by ID. */
export const makeGetTest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(getTestOperation()),
  );

/** Retrieves a test run by ID, including its status, results, and the configuration snapshotted when the run started. */
export const makeGetTestRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(getTestRunOperation()),
  );

/** Retrieves a resilience test template by ARN, including the parameters it accepts and the fault actions it runs. */
export const makeGetTestTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(getTestTemplateOperation()),
  );

/** Retrieves a user journey. */
export const makeGetUserJourney = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(getUserJourneyOperation()),
  );

/** Imports a V1 app into the V2 resource model, creating a service with the same name. */
export const makeImportApp = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(importAppOperation()),
  );

/** Imports a V1 policy into V2, mapping RTO/RPO values from V1 scenarios. */
export const makeImportPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(importPolicyOperation()),
  );

/** Lists resilience assertions for a service. This call returns one page. Use listAssertionsPages to read subsequent pages. */
export const makeListAssertions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listAssertionsOperation()),
  );

/** Lists dependencies discovered for services. This call returns one page. Use listDependenciesPages to read subsequent pages. */
export const makeListDependencies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listDependenciesOperation()),
  );

/** Lists failure mode assessments. This call returns one page. Use listFailureModeAssessmentsPages to read subsequent pages. */
export const makeListFailureModeAssessments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      listFailureModeAssessmentsOperation(),
    ),
  );

/** List findings. This call returns one page. Use listFailureModeFindingsPages to read subsequent pages. */
export const makeListFailureModeFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      listFailureModeFindingsOperation(),
    ),
  );

/** Lists input sources for a service. This call returns one page. Use listInputSourcesPages to read subsequent pages. */
export const makeListInputSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listInputSourcesOperation()),
  );

/** Lists resilience policies. This call returns one page. Use listPoliciesPages to read subsequent pages. */
export const makeListPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listPoliciesOperation()),
  );

/** Lists events for a resilience policy, including services that started or stopped using it, changes to cross-account sharing, and deletion of the policy. This call returns one page. Use listPolicyEventsPages to read subsequent pages. */
export const makeListPolicyEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listPolicyEventsOperation()),
  );

/** List reports for a service, or all reports owned by the account if serviceArn is not provided. This call returns one page. Use listReportsPages to read subsequent pages. */
export const makeListReports = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listReportsOperation()),
  );

/** Lists the AWS resources that AWS Fault Injection Service (AWS FIS) resolved as targets for a test run. This call returns one page. Use listResolvedTestRunTargetResourcesPages to read subsequent pages. */
export const makeListResolvedTestRunTargetResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      listResolvedTestRunTargetResourcesOperation(),
    ),
  );

/** List resources. This call returns one page. Use listResourcesPages to read subsequent pages. */
export const makeListResources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listResourcesOperation()),
  );

/** Lists events for a service. This call returns one page. Use listServiceEventsPages to read subsequent pages. */
export const makeListServiceEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listServiceEventsOperation()),
  );

/** Lists service functions for a service. This call returns one page. Use listServiceFunctionsPages to read subsequent pages. */
export const makeListServiceFunctions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listServiceFunctionsOperation()),
  );

/** Lists score events for a service. This call returns one page. Use listServiceScoreEventsPages to read subsequent pages. */
export const makeListServiceScoreEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      listServiceScoreEventsOperation(),
    ),
  );

/** Lists topology edges for a service. This call returns one page. Use listServiceTopologyEdgesPages to read subsequent pages. */
export const makeListServiceTopologyEdges = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      listServiceTopologyEdgesOperation(),
    ),
  );

/** Lists services. This call returns one page. Use listServicesPages to read subsequent pages. */
export const makeListServices = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listServicesOperation()),
  );

/** Lists events for a system. This call returns one page. Use listSystemEventsPages to read subsequent pages. */
export const makeListSystemEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listSystemEventsOperation()),
  );

/** Lists systems. This call returns one page. Use listSystemsPages to read subsequent pages. */
export const makeListSystems = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listSystemsOperation()),
  );

/** Lists the tags for a resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listTagsForResourceOperation()),
  );

/** Lists the dependencies that a test run blocked. Each dependency reflects the discovered classification captured when the run started, so results do not change if a dependency is reclassified after the run. This call returns one page. Use listTestRunDependenciesPages to read subsequent pages. */
export const makeListTestRunDependencies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      listTestRunDependenciesOperation(),
    ),
  );

/** Lists the events in a test run's timeline. This call returns one page. Use listTestRunEventsPages to read subsequent pages. */
export const makeListTestRunEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listTestRunEventsOperation()),
  );

/** Lists the state-change events observed for a test run monitoring source. Events are returned for one source per call, in chronological order. This call returns one page. Use listTestRunSourceEventsPages to read subsequent pages. */
export const makeListTestRunSourceEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      listTestRunSourceEventsOperation(),
    ),
  );

/** Lists the monitoring source snapshots captured for a test run, optionally filtered by type. This call returns one page. Use listTestRunSourcesPages to read subsequent pages. */
export const makeListTestRunSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listTestRunSourcesOperation()),
  );

/** Lists the runs of a test, or all test runs for a service. This call returns one page. Use listTestRunsPages to read subsequent pages. */
export const makeListTestRuns = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listTestRunsOperation()),
  );

/** Lists the monitoring sources attached to a test, optionally filtered by type. This call returns one page. Use listTestSourcesPages to read subsequent pages. */
export const makeListTestSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listTestSourcesOperation()),
  );

/** Lists the versions of a test template. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listTestTemplateVersionsPages to read subsequent pages. */
export const makeListTestTemplateVersions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      listTestTemplateVersionsOperation(),
    ),
  );

/** Lists the available resilience test templates. A test template is a pre-configured, AWS recommended test that defines which resilience capability to validate. This call returns one page. Use listTestTemplatesPages to read subsequent pages. */
export const makeListTestTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listTestTemplatesOperation()),
  );

/** Lists the tests configured for a service. This call returns one page. Use listTestsPages to read subsequent pages. */
export const makeListTests = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listTestsOperation()),
  );

/** Lists user journeys for a system. This call returns one page. Use listUserJourneysPages to read subsequent pages. */
export const makeListUserJourneys = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(listUserJourneysOperation()),
  );

/** Sets the resilience scoring configuration for your account. */
export const makePutScoringConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      putScoringConfigurationOperation(),
    ),
  );

/** Adds or updates the monitoring sources on a test. The operation is transactional — either every source is written or the call fails and nothing is written. Success means AWS accepted the request. */
export const makePutTestSources = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(putTestSourcesOperation()),
  );

/** Starts generating dependency insights for a service. Generation runs asynchronously; the response returns the initial status, and you retrieve the results with GetDependencyInsights. To use this operation, you must have the resiliencehub:StartDependencyInsights permission on the service. */
export const makeStartDependencyInsights = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      startDependencyInsightsOperation(),
    ),
  );

/** Starts a failure mode assessment. */
export const makeStartFailureModeAssessment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      startFailureModeAssessmentOperation(),
    ),
  );

/** Starts a run of a test. Each run scopes to the current resources in the service and produces a pass or fail outcome. */
export const makeStartTestRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(startTestRunOperation()),
  );

/** Stops an in-progress test run. */
export const makeStopTestRun = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(stopTestRunOperation()),
  );

/** Adds tags to a resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(tagResourceOperation()),
  );

/** Removes tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(untagResourceOperation()),
  );

/** Updates a resilience assertion. */
export const makeUpdateAssertion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(updateAssertionOperation()),
  );

/** Updates a dependency classification. */
export const makeUpdateDependency = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(updateDependencyOperation()),
  );

/** Updates an existing finding. */
export const makeUpdateFailureModeFinding = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(
      updateFailureModeFindingOperation(),
    ),
  );

/** Updates an existing resilience policy. */
export const makeUpdatePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(updatePolicyOperation()),
  );

/** Updates an existing service. */
export const makeUpdateService = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(updateServiceOperation()),
  );

/** Updates a service function. */
export const makeUpdateServiceFunction = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(updateServiceFunctionOperation()),
  );

/** Updates an existing system. */
export const makeUpdateSystem = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(updateSystemOperation()),
  );

/** Updates the configuration of an existing test. */
export const makeUpdateTest = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(updateTestOperation()),
  );

/** Updates the description and organization sharing of a custom test template. These settings apply to the template as a whole and don't create a new version. To change the actions or evaluation criteria, use CreateTestTemplateVersion. */
export const makeUpdateTestTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(updateTestTemplateOperation()),
  );

/** Updates an existing user journey. */
export const makeUpdateUserJourney = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(resilienceHubV2Service)(updateUserJourneyOperation()),
  );

/** The makeResilienceHubV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeResilienceHubV2Client = /* @__PURE__ */ map(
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
    const listServiceScoreEventsOperationDefinition =
      listServiceScoreEventsOperation();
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
    const listTestTemplateVersionsOperationDefinition =
      listTestTemplateVersionsOperation();
    const listTestTemplatesOperationDefinition = listTestTemplatesOperation();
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
      /** The CreateTestTemplate operation creates a custom test template in AWS Resilience Hub. A custom test template defines the fault actions to run, the order to run them in, the test boundary, and the evaluation criteria. You can then create tests for your services from the template. The new template starts at version 1. */
      createTestTemplate: bindOperation(createTestTemplateOperation()),
      /** Creates a new version of a custom test template. You must specify at least one of evaluationCriteria, actions, or versionDescription. Every request creates a new version, even if it matches the previous version. The new version becomes the latest version of the template, and fields that you don't specify keep their values from the previous latest version. */
      createTestTemplateVersion: bindOperation(
        createTestTemplateVersionOperation(),
      ),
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
      /** Deletes a custom test template and all of its versions. You can't delete recommended test templates. */
      deleteTestTemplate: bindOperation(deleteTestTemplateOperation()),
      /** Deletes a user journey. */
      deleteUserJourney: bindOperation(deleteUserJourneyOperation()),
      /** Retrieves the dependency insights generated for a service. The response reports the current generation status; insights are populated once generation has completed. If generation failed, the response includes an error code, whose possible values are listed under the response's errorCode field, and a message describing the cause. To use this operation, you must have the resiliencehub:GetDependencyInsights permission on the service. */
      getDependencyInsights: bindOperation(getDependencyInsightsOperation()),
      /** Retrieves a finding by findingId. */
      getFailureModeFinding: bindOperation(getFailureModeFindingOperation()),
      /** Retrieves a resilience policy by ARN. */
      getPolicy: bindOperation(getPolicyOperation()),
      /** Retrieves the resilience score of a service, or previews it under a proposed scoring configuration. */
      getResilienceScore: bindOperation(getResilienceScoreOperation()),
      /** Retrieves the active resilience scoring configuration for your account. */
      getScoringConfiguration: bindOperation(
        getScoringConfigurationOperation(),
      ),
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
      /** Lists score events for a service. This call returns one page. Use listServiceScoreEventsPages to read subsequent pages. */
      listServiceScoreEvents: bindOperation(
        listServiceScoreEventsOperationDefinition,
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
      /** Lists the versions of a test template. We recommend using pagination to ensure that the operation returns quickly and successfully. This call returns one page. Use listTestTemplateVersionsPages to read subsequent pages. */
      listTestTemplateVersions: bindOperation(
        listTestTemplateVersionsOperationDefinition,
      ),
      /** Lists the available resilience test templates. A test template is a pre-configured, AWS recommended test that defines which resilience capability to validate. This call returns one page. Use listTestTemplatesPages to read subsequent pages. */
      listTestTemplates: bindOperation(listTestTemplatesOperationDefinition),
      /** Lists the tests configured for a service. This call returns one page. Use listTestsPages to read subsequent pages. */
      listTests: bindOperation(listTestsOperationDefinition),
      /** Lists user journeys for a system. This call returns one page. Use listUserJourneysPages to read subsequent pages. */
      listUserJourneys: bindOperation(listUserJourneysOperationDefinition),
      /** Sets the resilience scoring configuration for your account. */
      putScoringConfiguration: bindOperation(
        putScoringConfigurationOperation(),
      ),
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
      /** Updates the description and organization sharing of a custom test template. These settings apply to the template as a whole and don't create a new version. To change the actions or evaluation criteria, use CreateTestTemplateVersion. */
      updateTestTemplate: bindOperation(updateTestTemplateOperation()),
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
      listServiceScoreEventsPages: bindOperationPages(
        listServiceScoreEventsOperationDefinition,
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
      listTestTemplateVersionsPages: bindOperationPages(
        listTestTemplateVersionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTestTemplatesPages: bindOperationPages(
        listTestTemplatesOperationDefinition,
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
