import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException,
  AssociateAccountsRequest,
  AssociateAccountsResponse,
  ConflictException,
  CreateAutomationRuleRequest,
  CreateAutomationRuleResponse,
  DeleteAutomationRuleRequest,
  DeleteOrganizationEnrollmentConfigurationRequest,
  DisassociateAccountsRequest,
  DisassociateAccountsResponse,
  ForbiddenException,
  GetAutomationEventRequest,
  GetAutomationEventResponse,
  GetAutomationRuleRequest,
  GetAutomationRuleResponse,
  GetEnrollmentConfigurationRequest,
  GetEnrollmentConfigurationResponse,
  IdempotencyTokenInUseException,
  IdempotentParameterMismatchException,
  InternalServerException,
  InvalidParameterValueException,
  ListAccountsRequest,
  ListAccountsResponse,
  ListAutomationEventStepsRequest,
  ListAutomationEventStepsResponse,
  ListAutomationEventSummariesRequest,
  ListAutomationEventSummariesResponse,
  ListAutomationEventsRequest,
  ListAutomationEventsResponse,
  ListAutomationRulePreviewRequest,
  ListAutomationRulePreviewResponse,
  ListAutomationRulePreviewSummariesRequest,
  ListAutomationRulePreviewSummariesResponse,
  ListAutomationRulesRequest,
  ListAutomationRulesResponse,
  ListOrganizationalUnitsRequest,
  ListOrganizationalUnitsResponse,
  ListOrganizationEnrollmentConfigurationsRequest,
  ListOrganizationEnrollmentConfigurationsResponse,
  ListRecommendedActionSummariesRequest,
  ListRecommendedActionSummariesResponse,
  ListRecommendedActionsRequest,
  ListRecommendedActionsResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  NotManagementAccountException,
  OptInRequiredException,
  PutOrganizationEnrollmentConfigurationRequest,
  ResourceNotFoundException,
  RollbackAutomationEventRequest,
  RollbackAutomationEventResponse,
  ServiceQuotaExceededException,
  ServiceUnavailableException,
  StartAutomationEventRequest,
  StartAutomationEventResponse,
  TagResourceRequest,
  ThrottlingException,
  UntagResourceRequest,
  UpdateAutomationRuleRequest,
  UpdateAutomationRuleResponse,
  UpdateEnrollmentConfigurationRequest,
  UpdateEnrollmentConfigurationResponse,
} from "./schemas.js";

export const computeOptimizerAutomationService: AwsServiceDefinition = {
  service:
    "com.amazonaws.computeoptimizerautomation#ComputeOptimizerAutomationService",
  version: "2025-09-22",
  protocol: "awsJson1_0",
  signingName: "aco-automation",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://aco-automation.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://aco-automation.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://aco-automation.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://aco-automation.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://aco-automation.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://aco-automation.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://aco-automation-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://aco-automation-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://aco-automation-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://aco-automation-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://aco-automation-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://aco-automation-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://aco-automation.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://aco-automation.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://aco-automation.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://aco-automation.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://aco-automation.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://aco-automation.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://aco-automation-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://aco-automation-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://aco-automation-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://aco-automation-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://aco-automation-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://aco-automation-fips.{region}.api.amazonwebservices.eu",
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

const computeOptimizerAutomationErrorInvalidParameterValueException = {
  name: "InvalidParameterValueException",
  retryable: null,
  schema: InvalidParameterValueException,
};

const computeOptimizerAutomationErrorNotManagementAccountException = {
  name: "NotManagementAccountException",
  retryable: null,
  schema: NotManagementAccountException,
};

const computeOptimizerAutomationErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: AccessDeniedException,
};

const computeOptimizerAutomationErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: ForbiddenException,
};

const computeOptimizerAutomationErrorOptInRequiredException = {
  name: "OptInRequiredException",
  retryable: null,
  schema: OptInRequiredException,
};

const computeOptimizerAutomationErrorIdempotencyTokenInUseException = {
  name: "IdempotencyTokenInUseException",
  retryable: null,
  schema: IdempotencyTokenInUseException,
};

const computeOptimizerAutomationErrorIdempotentParameterMismatchException = {
  name: "IdempotentParameterMismatchException",
  retryable: null,
  schema: IdempotentParameterMismatchException,
};

const computeOptimizerAutomationErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: ThrottlingException,
};

const computeOptimizerAutomationErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: InternalServerException,
};

const computeOptimizerAutomationErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: ServiceUnavailableException,
};

const computeOptimizerAutomationErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const computeOptimizerAutomationErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
};

const computeOptimizerAutomationErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const associateAccountsOperation = () =>
  ({
    name: "AssociateAccounts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerAutomationService.AssociateAccounts",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: AssociateAccountsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: AssociateAccountsRequest,
    output: AssociateAccountsResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorNotManagementAccountException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorIdempotencyTokenInUseException,
      computeOptimizerAutomationErrorIdempotentParameterMismatchException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const createAutomationRuleOperation = () =>
  ({
    name: "CreateAutomationRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerAutomationService.CreateAutomationRule",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: CreateAutomationRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: CreateAutomationRuleRequest,
    output: CreateAutomationRuleResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorServiceQuotaExceededException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorResourceNotFoundException,
      computeOptimizerAutomationErrorIdempotencyTokenInUseException,
      computeOptimizerAutomationErrorIdempotentParameterMismatchException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const deleteAutomationRuleOperation = () =>
  ({
    name: "DeleteAutomationRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerAutomationService.DeleteAutomationRule",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: DeleteAutomationRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteAutomationRuleRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorResourceNotFoundException,
      computeOptimizerAutomationErrorIdempotencyTokenInUseException,
      computeOptimizerAutomationErrorIdempotentParameterMismatchException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const deleteOrganizationEnrollmentConfigurationOperation = () =>
  ({
    name: "DeleteOrganizationEnrollmentConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerAutomationService.DeleteOrganizationEnrollmentConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: DeleteOrganizationEnrollmentConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DeleteOrganizationEnrollmentConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorConflictException,
      computeOptimizerAutomationErrorIdempotencyTokenInUseException,
      computeOptimizerAutomationErrorIdempotentParameterMismatchException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const disassociateAccountsOperation = () =>
  ({
    name: "DisassociateAccounts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerAutomationService.DisassociateAccounts",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: DisassociateAccountsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: DisassociateAccountsRequest,
    output: DisassociateAccountsResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorNotManagementAccountException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorIdempotencyTokenInUseException,
      computeOptimizerAutomationErrorIdempotentParameterMismatchException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const getAutomationEventOperation = () =>
  ({
    name: "GetAutomationEvent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerAutomationService.GetAutomationEvent",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetAutomationEventRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAutomationEventRequest,
    output: GetAutomationEventResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorResourceNotFoundException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const getAutomationRuleOperation = () =>
  ({
    name: "GetAutomationRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerAutomationService.GetAutomationRule",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetAutomationRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetAutomationRuleRequest,
    output: GetAutomationRuleResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorResourceNotFoundException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const getEnrollmentConfigurationOperation = () =>
  ({
    name: "GetEnrollmentConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerAutomationService.GetEnrollmentConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: GetEnrollmentConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: GetEnrollmentConfigurationRequest,
    output: GetEnrollmentConfigurationResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorResourceNotFoundException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const listAccountsOperation = () =>
  ({
    name: "ListAccounts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerAutomationService.ListAccounts",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListAccountsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAccountsRequest,
    output: ListAccountsResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorNotManagementAccountException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const listAutomationEventStepsOperation = () =>
  ({
    name: "ListAutomationEventSteps",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerAutomationService.ListAutomationEventSteps",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListAutomationEventStepsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAutomationEventStepsRequest,
    output: ListAutomationEventStepsResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorResourceNotFoundException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const listAutomationEventSummariesOperation = () =>
  ({
    name: "ListAutomationEventSummaries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerAutomationService.ListAutomationEventSummaries",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListAutomationEventSummariesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAutomationEventSummariesRequest,
    output: ListAutomationEventSummariesResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const listAutomationEventsOperation = () =>
  ({
    name: "ListAutomationEvents",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerAutomationService.ListAutomationEvents",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListAutomationEventsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAutomationEventsRequest,
    output: ListAutomationEventsResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const listAutomationRulePreviewOperation = () =>
  ({
    name: "ListAutomationRulePreview",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerAutomationService.ListAutomationRulePreview",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListAutomationRulePreviewRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAutomationRulePreviewRequest,
    output: ListAutomationRulePreviewResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const listAutomationRulePreviewSummariesOperation = () =>
  ({
    name: "ListAutomationRulePreviewSummaries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerAutomationService.ListAutomationRulePreviewSummaries",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListAutomationRulePreviewSummariesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAutomationRulePreviewSummariesRequest,
    output: ListAutomationRulePreviewSummariesResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const listAutomationRulesOperation = () =>
  ({
    name: "ListAutomationRules",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerAutomationService.ListAutomationRules",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListAutomationRulesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListAutomationRulesRequest,
    output: ListAutomationRulesResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const listOrganizationEnrollmentConfigurationsOperation = () =>
  ({
    name: "ListOrganizationEnrollmentConfigurations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerAutomationService.ListOrganizationEnrollmentConfigurations",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListOrganizationEnrollmentConfigurationsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListOrganizationEnrollmentConfigurationsRequest,
    output: ListOrganizationEnrollmentConfigurationsResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const listOrganizationalUnitsOperation = () =>
  ({
    name: "ListOrganizationalUnits",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerAutomationService.ListOrganizationalUnits",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListOrganizationalUnitsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListOrganizationalUnitsRequest,
    output: ListOrganizationalUnitsResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const listRecommendedActionSummariesOperation = () =>
  ({
    name: "ListRecommendedActionSummaries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerAutomationService.ListRecommendedActionSummaries",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListRecommendedActionSummariesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListRecommendedActionSummariesRequest,
    output: ListRecommendedActionSummariesResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const listRecommendedActionsOperation = () =>
  ({
    name: "ListRecommendedActions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerAutomationService.ListRecommendedActions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListRecommendedActionsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListRecommendedActionsRequest,
    output: ListRecommendedActionsResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerAutomationService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorResourceNotFoundException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const putOrganizationEnrollmentConfigurationOperation = () =>
  ({
    name: "PutOrganizationEnrollmentConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerAutomationService.PutOrganizationEnrollmentConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: PutOrganizationEnrollmentConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: PutOrganizationEnrollmentConfigurationRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorConflictException,
      computeOptimizerAutomationErrorIdempotencyTokenInUseException,
      computeOptimizerAutomationErrorIdempotentParameterMismatchException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const rollbackAutomationEventOperation = () =>
  ({
    name: "RollbackAutomationEvent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerAutomationService.RollbackAutomationEvent",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: RollbackAutomationEventRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: RollbackAutomationEventRequest,
    output: RollbackAutomationEventResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorResourceNotFoundException,
      computeOptimizerAutomationErrorIdempotencyTokenInUseException,
      computeOptimizerAutomationErrorIdempotentParameterMismatchException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const startAutomationEventOperation = () =>
  ({
    name: "StartAutomationEvent",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerAutomationService.StartAutomationEvent",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: StartAutomationEventRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: StartAutomationEventRequest,
    output: StartAutomationEventResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorServiceQuotaExceededException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorResourceNotFoundException,
      computeOptimizerAutomationErrorIdempotencyTokenInUseException,
      computeOptimizerAutomationErrorIdempotentParameterMismatchException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerAutomationService.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorResourceNotFoundException,
      computeOptimizerAutomationErrorIdempotencyTokenInUseException,
      computeOptimizerAutomationErrorIdempotentParameterMismatchException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerAutomationService.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorResourceNotFoundException,
      computeOptimizerAutomationErrorIdempotencyTokenInUseException,
      computeOptimizerAutomationErrorIdempotentParameterMismatchException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const updateAutomationRuleOperation = () =>
  ({
    name: "UpdateAutomationRule",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "ComputeOptimizerAutomationService.UpdateAutomationRule",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: UpdateAutomationRuleRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateAutomationRuleRequest,
    output: UpdateAutomationRuleResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorResourceNotFoundException,
      computeOptimizerAutomationErrorIdempotencyTokenInUseException,
      computeOptimizerAutomationErrorIdempotentParameterMismatchException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

const updateEnrollmentConfigurationOperation = () =>
  ({
    name: "UpdateEnrollmentConfiguration",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "ComputeOptimizerAutomationService.UpdateEnrollmentConfiguration",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: UpdateEnrollmentConfigurationRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: UpdateEnrollmentConfigurationRequest,
    output: UpdateEnrollmentConfigurationResponse,
    errors: [
      computeOptimizerAutomationErrorInvalidParameterValueException,
      computeOptimizerAutomationErrorNotManagementAccountException,
      computeOptimizerAutomationErrorAccessDeniedException,
      computeOptimizerAutomationErrorForbiddenException,
      computeOptimizerAutomationErrorOptInRequiredException,
      computeOptimizerAutomationErrorResourceNotFoundException,
      computeOptimizerAutomationErrorIdempotencyTokenInUseException,
      computeOptimizerAutomationErrorIdempotentParameterMismatchException,
      computeOptimizerAutomationErrorThrottlingException,
      computeOptimizerAutomationErrorInternalServerException,
      computeOptimizerAutomationErrorServiceUnavailableException,
    ],
  }) as const;

/** Associates one or more member accounts with your organization's management account, enabling centralized implementation of optimization actions across those accounts. Once associated, the management account (or a delegated administrator) can apply recommended actions to the member account. When you associate a member account, its organization rule mode is automatically set to "Any allowed," which permits the management account to create Automation rules that automatically apply actions to that account. If the member account has not previously enabled the Automation feature, the association process automatically enables it. */
export const makeAssociateAccounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      associateAccountsOperation(),
    ),
  );

/** Creates a new automation rule to apply recommended actions to resources based on specified criteria. */
export const makeCreateAutomationRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      createAutomationRuleOperation(),
    ),
  );

/** Deletes an existing automation rule. Success means AWS accepted the request. */
export const makeDeleteAutomationRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      deleteAutomationRuleOperation(),
    ),
  );

/** Deletes the specified configuration types from an organization enrollment configuration. After deletion, Automation stays enabled for affected accounts and earlier account associations aren't restored. Affected accounts inherit the organization rule mode from the closest parent that has an organization enrollment configuration, or get None allowed if no parent has one. Success means AWS accepted the request. */
export const makeDeleteOrganizationEnrollmentConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      deleteOrganizationEnrollmentConfigurationOperation(),
    ),
  );

/** Disassociates member accounts from your organization's management account, removing centralized automation capabilities. Once disassociated, organization rules no longer apply to the member account, and the management account (or delegated administrator) can't create automation rules for that account. */
export const makeDisassociateAccounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      disassociateAccountsOperation(),
    ),
  );

/** Retrieves details about a specific automation event. */
export const makeGetAutomationEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      getAutomationEventOperation(),
    ),
  );

/** Retrieves details about a specific automation rule. */
export const makeGetAutomationRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      getAutomationRuleOperation(),
    ),
  );

/** Retrieves the current enrollment configuration for Compute Optimizer Automation. */
export const makeGetEnrollmentConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      getEnrollmentConfigurationOperation(),
    ),
  );

/** Lists the accounts in your organization that are enrolled in Compute Optimizer and whether they have enabled Automation. This call returns one page. Use listAccountsPages to read subsequent pages. */
export const makeListAccounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listAccountsOperation(),
    ),
  );

/** Lists the steps for a specific automation event. You can only list steps for events created within the past year. This call returns one page. Use listAutomationEventStepsPages to read subsequent pages. */
export const makeListAutomationEventSteps = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listAutomationEventStepsOperation(),
    ),
  );

/** Provides a summary of automation events based on specified filters. Only events created within the past year will be included in the summary. This call returns one page. Use listAutomationEventSummariesPages to read subsequent pages. */
export const makeListAutomationEventSummaries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listAutomationEventSummariesOperation(),
    ),
  );

/** Lists automation events based on specified filters. You can retrieve events that were created within the past year. This call returns one page. Use listAutomationEventsPages to read subsequent pages. */
export const makeListAutomationEvents = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listAutomationEventsOperation(),
    ),
  );

/** Returns a preview of the recommended actions that match your Automation rule's configuration and criteria. This call returns one page. Use listAutomationRulePreviewPages to read subsequent pages. */
export const makeListAutomationRulePreview = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listAutomationRulePreviewOperation(),
    ),
  );

/** Returns a summary of the recommended actions that match your rule preview configuration and criteria. This call returns one page. Use listAutomationRulePreviewSummariesPages to read subsequent pages. */
export const makeListAutomationRulePreviewSummaries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listAutomationRulePreviewSummariesOperation(),
    ),
  );

/** Lists the automation rules that match specified filters. This call returns one page. Use listAutomationRulesPages to read subsequent pages. */
export const makeListAutomationRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listAutomationRulesOperation(),
    ),
  );

/** Lists the organization enrollment configurations that are stored directly on accounts, organizational units (OUs), and the organization root. This call returns one page. Use listOrganizationEnrollmentConfigurationsPages to read subsequent pages. */
export const makeListOrganizationEnrollmentConfigurations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listOrganizationEnrollmentConfigurationsOperation(),
    ),
  );

/** Lists the organization root and organizational units (OUs), including whether an applicable organization enrollment configuration enables Automation for member accounts and the effective organization rule mode for each root or OU. This call returns one page. Use listOrganizationalUnitsPages to read subsequent pages. */
export const makeListOrganizationalUnits = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listOrganizationalUnitsOperation(),
    ),
  );

/** Provides a summary of recommended actions based on specified filters. This call returns one page. Use listRecommendedActionSummariesPages to read subsequent pages. */
export const makeListRecommendedActionSummaries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listRecommendedActionSummariesOperation(),
    ),
  );

/** Lists the recommended actions that match the specified filters. This call returns one page. Use listRecommendedActionsPages to read subsequent pages. */
export const makeListRecommendedActions = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listRecommendedActionsOperation(),
    ),
  );

/** Lists the tags for a specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listTagsForResourceOperation(),
    ),
  );

/** Creates or updates an organization enrollment configuration. The organization enrollment configuration sets the organization rule mode on the specified account, organizational unit (OU), or organization root and enables Automation for affected member accounts that have opted in to Compute Optimizer, including accounts that join later. Changes on an OU or the organization root can take up to 5 minutes. Organization enrollment configurations take precedence over settings made by AssociateAccounts and DisassociateAccounts. You must specify at least one configuration in the request. Success means AWS accepted the request. */
export const makePutOrganizationEnrollmentConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      putOrganizationEnrollmentConfigurationOperation(),
    ),
  );

/** Initiates a rollback for a completed automation event. */
export const makeRollbackAutomationEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      rollbackAutomationEventOperation(),
    ),
  );

/** Initiates a one-time, on-demand automation for the specified recommended action. */
export const makeStartAutomationEvent = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      startAutomationEventOperation(),
    ),
  );

/** Adds tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      tagResourceOperation(),
    ),
  );

/** Removes tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      untagResourceOperation(),
    ),
  );

/** Updates an existing automation rule. */
export const makeUpdateAutomationRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      updateAutomationRuleOperation(),
    ),
  );

/** Updates your account’s Compute Optimizer Automation enrollment configuration. */
export const makeUpdateEnrollmentConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      updateEnrollmentConfigurationOperation(),
    ),
  );

/** The makeComputeOptimizerAutomationClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeComputeOptimizerAutomationClient = /* @__PURE__ */ map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(computeOptimizerAutomationService);
    const bindOperationPages = aws.bindOperationPages(
      computeOptimizerAutomationService,
    );
    const listAccountsOperationDefinition = listAccountsOperation();
    const listAutomationEventStepsOperationDefinition =
      listAutomationEventStepsOperation();
    const listAutomationEventSummariesOperationDefinition =
      listAutomationEventSummariesOperation();
    const listAutomationEventsOperationDefinition =
      listAutomationEventsOperation();
    const listAutomationRulePreviewOperationDefinition =
      listAutomationRulePreviewOperation();
    const listAutomationRulePreviewSummariesOperationDefinition =
      listAutomationRulePreviewSummariesOperation();
    const listAutomationRulesOperationDefinition =
      listAutomationRulesOperation();
    const listOrganizationEnrollmentConfigurationsOperationDefinition =
      listOrganizationEnrollmentConfigurationsOperation();
    const listOrganizationalUnitsOperationDefinition =
      listOrganizationalUnitsOperation();
    const listRecommendedActionSummariesOperationDefinition =
      listRecommendedActionSummariesOperation();
    const listRecommendedActionsOperationDefinition =
      listRecommendedActionsOperation();
    return {
      /** Associates one or more member accounts with your organization's management account, enabling centralized implementation of optimization actions across those accounts. Once associated, the management account (or a delegated administrator) can apply recommended actions to the member account. When you associate a member account, its organization rule mode is automatically set to "Any allowed," which permits the management account to create Automation rules that automatically apply actions to that account. If the member account has not previously enabled the Automation feature, the association process automatically enables it. */
      associateAccounts: bindOperation(associateAccountsOperation()),
      /** Creates a new automation rule to apply recommended actions to resources based on specified criteria. */
      createAutomationRule: bindOperation(createAutomationRuleOperation()),
      /** Deletes an existing automation rule. Success means AWS accepted the request. */
      deleteAutomationRule: bindOperation(deleteAutomationRuleOperation()),
      /** Deletes the specified configuration types from an organization enrollment configuration. After deletion, Automation stays enabled for affected accounts and earlier account associations aren't restored. Affected accounts inherit the organization rule mode from the closest parent that has an organization enrollment configuration, or get None allowed if no parent has one. Success means AWS accepted the request. */
      deleteOrganizationEnrollmentConfiguration: bindOperation(
        deleteOrganizationEnrollmentConfigurationOperation(),
      ),
      /** Disassociates member accounts from your organization's management account, removing centralized automation capabilities. Once disassociated, organization rules no longer apply to the member account, and the management account (or delegated administrator) can't create automation rules for that account. */
      disassociateAccounts: bindOperation(disassociateAccountsOperation()),
      /** Retrieves details about a specific automation event. */
      getAutomationEvent: bindOperation(getAutomationEventOperation()),
      /** Retrieves details about a specific automation rule. */
      getAutomationRule: bindOperation(getAutomationRuleOperation()),
      /** Retrieves the current enrollment configuration for Compute Optimizer Automation. */
      getEnrollmentConfiguration: bindOperation(
        getEnrollmentConfigurationOperation(),
      ),
      /** Lists the accounts in your organization that are enrolled in Compute Optimizer and whether they have enabled Automation. This call returns one page. Use listAccountsPages to read subsequent pages. */
      listAccounts: bindOperation(listAccountsOperationDefinition),
      /** Lists the steps for a specific automation event. You can only list steps for events created within the past year. This call returns one page. Use listAutomationEventStepsPages to read subsequent pages. */
      listAutomationEventSteps: bindOperation(
        listAutomationEventStepsOperationDefinition,
      ),
      /** Provides a summary of automation events based on specified filters. Only events created within the past year will be included in the summary. This call returns one page. Use listAutomationEventSummariesPages to read subsequent pages. */
      listAutomationEventSummaries: bindOperation(
        listAutomationEventSummariesOperationDefinition,
      ),
      /** Lists automation events based on specified filters. You can retrieve events that were created within the past year. This call returns one page. Use listAutomationEventsPages to read subsequent pages. */
      listAutomationEvents: bindOperation(
        listAutomationEventsOperationDefinition,
      ),
      /** Returns a preview of the recommended actions that match your Automation rule's configuration and criteria. This call returns one page. Use listAutomationRulePreviewPages to read subsequent pages. */
      listAutomationRulePreview: bindOperation(
        listAutomationRulePreviewOperationDefinition,
      ),
      /** Returns a summary of the recommended actions that match your rule preview configuration and criteria. This call returns one page. Use listAutomationRulePreviewSummariesPages to read subsequent pages. */
      listAutomationRulePreviewSummaries: bindOperation(
        listAutomationRulePreviewSummariesOperationDefinition,
      ),
      /** Lists the automation rules that match specified filters. This call returns one page. Use listAutomationRulesPages to read subsequent pages. */
      listAutomationRules: bindOperation(
        listAutomationRulesOperationDefinition,
      ),
      /** Lists the organization enrollment configurations that are stored directly on accounts, organizational units (OUs), and the organization root. This call returns one page. Use listOrganizationEnrollmentConfigurationsPages to read subsequent pages. */
      listOrganizationEnrollmentConfigurations: bindOperation(
        listOrganizationEnrollmentConfigurationsOperationDefinition,
      ),
      /** Lists the organization root and organizational units (OUs), including whether an applicable organization enrollment configuration enables Automation for member accounts and the effective organization rule mode for each root or OU. This call returns one page. Use listOrganizationalUnitsPages to read subsequent pages. */
      listOrganizationalUnits: bindOperation(
        listOrganizationalUnitsOperationDefinition,
      ),
      /** Provides a summary of recommended actions based on specified filters. This call returns one page. Use listRecommendedActionSummariesPages to read subsequent pages. */
      listRecommendedActionSummaries: bindOperation(
        listRecommendedActionSummariesOperationDefinition,
      ),
      /** Lists the recommended actions that match the specified filters. This call returns one page. Use listRecommendedActionsPages to read subsequent pages. */
      listRecommendedActions: bindOperation(
        listRecommendedActionsOperationDefinition,
      ),
      /** Lists the tags for a specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Creates or updates an organization enrollment configuration. The organization enrollment configuration sets the organization rule mode on the specified account, organizational unit (OU), or organization root and enables Automation for affected member accounts that have opted in to Compute Optimizer, including accounts that join later. Changes on an OU or the organization root can take up to 5 minutes. Organization enrollment configurations take precedence over settings made by AssociateAccounts and DisassociateAccounts. You must specify at least one configuration in the request. Success means AWS accepted the request. */
      putOrganizationEnrollmentConfiguration: bindOperation(
        putOrganizationEnrollmentConfigurationOperation(),
      ),
      /** Initiates a rollback for a completed automation event. */
      rollbackAutomationEvent: bindOperation(
        rollbackAutomationEventOperation(),
      ),
      /** Initiates a one-time, on-demand automation for the specified recommended action. */
      startAutomationEvent: bindOperation(startAutomationEventOperation()),
      /** Adds tags to the specified resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing automation rule. */
      updateAutomationRule: bindOperation(updateAutomationRuleOperation()),
      /** Updates your account’s Compute Optimizer Automation enrollment configuration. */
      updateEnrollmentConfiguration: bindOperation(
        updateEnrollmentConfigurationOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccountsPages: bindOperationPages(listAccountsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAutomationEventStepsPages: bindOperationPages(
        listAutomationEventStepsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAutomationEventSummariesPages: bindOperationPages(
        listAutomationEventSummariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAutomationEventsPages: bindOperationPages(
        listAutomationEventsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAutomationRulePreviewPages: bindOperationPages(
        listAutomationRulePreviewOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAutomationRulePreviewSummariesPages: bindOperationPages(
        listAutomationRulePreviewSummariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAutomationRulesPages: bindOperationPages(
        listAutomationRulesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOrganizationEnrollmentConfigurationsPages: bindOperationPages(
        listOrganizationEnrollmentConfigurationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listOrganizationalUnitsPages: bindOperationPages(
        listOrganizationalUnitsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommendedActionSummariesPages: bindOperationPages(
        listRecommendedActionSummariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommendedActionsPages: bindOperationPages(
        listRecommendedActionsOperationDefinition,
      ),
    };
  },
);
