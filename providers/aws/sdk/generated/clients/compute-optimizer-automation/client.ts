import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  AssociateAccountsRequest as Schemas_AssociateAccountsRequest,
  AssociateAccountsResponse as Schemas_AssociateAccountsResponse,
  CreateAutomationRuleRequest as Schemas_CreateAutomationRuleRequest,
  CreateAutomationRuleResponse as Schemas_CreateAutomationRuleResponse,
  DeleteAutomationRuleRequest as Schemas_DeleteAutomationRuleRequest,
  DisassociateAccountsRequest as Schemas_DisassociateAccountsRequest,
  DisassociateAccountsResponse as Schemas_DisassociateAccountsResponse,
  ForbiddenException as Schemas_ForbiddenException,
  GetAutomationEventRequest as Schemas_GetAutomationEventRequest,
  GetAutomationEventResponse as Schemas_GetAutomationEventResponse,
  GetAutomationRuleRequest as Schemas_GetAutomationRuleRequest,
  GetAutomationRuleResponse as Schemas_GetAutomationRuleResponse,
  GetEnrollmentConfigurationRequest as Schemas_GetEnrollmentConfigurationRequest,
  GetEnrollmentConfigurationResponse as Schemas_GetEnrollmentConfigurationResponse,
  IdempotencyTokenInUseException as Schemas_IdempotencyTokenInUseException,
  IdempotentParameterMismatchException as Schemas_IdempotentParameterMismatchException,
  InternalServerException as Schemas_InternalServerException,
  InvalidParameterValueException as Schemas_InvalidParameterValueException,
  ListAccountsRequest as Schemas_ListAccountsRequest,
  ListAccountsResponse as Schemas_ListAccountsResponse,
  ListAutomationEventStepsRequest as Schemas_ListAutomationEventStepsRequest,
  ListAutomationEventStepsResponse as Schemas_ListAutomationEventStepsResponse,
  ListAutomationEventSummariesRequest as Schemas_ListAutomationEventSummariesRequest,
  ListAutomationEventSummariesResponse as Schemas_ListAutomationEventSummariesResponse,
  ListAutomationEventsRequest as Schemas_ListAutomationEventsRequest,
  ListAutomationEventsResponse as Schemas_ListAutomationEventsResponse,
  ListAutomationRulePreviewRequest as Schemas_ListAutomationRulePreviewRequest,
  ListAutomationRulePreviewResponse as Schemas_ListAutomationRulePreviewResponse,
  ListAutomationRulePreviewSummariesRequest as Schemas_ListAutomationRulePreviewSummariesRequest,
  ListAutomationRulePreviewSummariesResponse as Schemas_ListAutomationRulePreviewSummariesResponse,
  ListAutomationRulesRequest as Schemas_ListAutomationRulesRequest,
  ListAutomationRulesResponse as Schemas_ListAutomationRulesResponse,
  ListRecommendedActionSummariesRequest as Schemas_ListRecommendedActionSummariesRequest,
  ListRecommendedActionSummariesResponse as Schemas_ListRecommendedActionSummariesResponse,
  ListRecommendedActionsRequest as Schemas_ListRecommendedActionsRequest,
  ListRecommendedActionsResponse as Schemas_ListRecommendedActionsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  NotManagementAccountException as Schemas_NotManagementAccountException,
  OptInRequiredException as Schemas_OptInRequiredException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RollbackAutomationEventRequest as Schemas_RollbackAutomationEventRequest,
  RollbackAutomationEventResponse as Schemas_RollbackAutomationEventResponse,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  StartAutomationEventRequest as Schemas_StartAutomationEventRequest,
  StartAutomationEventResponse as Schemas_StartAutomationEventResponse,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAutomationRuleRequest as Schemas_UpdateAutomationRuleRequest,
  UpdateAutomationRuleResponse as Schemas_UpdateAutomationRuleResponse,
  UpdateEnrollmentConfigurationRequest as Schemas_UpdateEnrollmentConfigurationRequest,
  UpdateEnrollmentConfigurationResponse as Schemas_UpdateEnrollmentConfigurationResponse,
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
  schema: Schemas_InvalidParameterValueException,
};

const computeOptimizerAutomationErrorNotManagementAccountException = {
  name: "NotManagementAccountException",
  retryable: null,
  schema: Schemas_NotManagementAccountException,
};

const computeOptimizerAutomationErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const computeOptimizerAutomationErrorForbiddenException = {
  name: "ForbiddenException",
  retryable: null,
  schema: Schemas_ForbiddenException,
};

const computeOptimizerAutomationErrorOptInRequiredException = {
  name: "OptInRequiredException",
  retryable: null,
  schema: Schemas_OptInRequiredException,
};

const computeOptimizerAutomationErrorIdempotencyTokenInUseException = {
  name: "IdempotencyTokenInUseException",
  retryable: null,
  schema: Schemas_IdempotencyTokenInUseException,
};

const computeOptimizerAutomationErrorIdempotentParameterMismatchException = {
  name: "IdempotentParameterMismatchException",
  retryable: null,
  schema: Schemas_IdempotentParameterMismatchException,
};

const computeOptimizerAutomationErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const computeOptimizerAutomationErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const computeOptimizerAutomationErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: null,
  schema: Schemas_ServiceUnavailableException,
};

const computeOptimizerAutomationErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const computeOptimizerAutomationErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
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
      payload: Schemas_AssociateAccountsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssociateAccountsRequest,
    output: Schemas_AssociateAccountsResponse,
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
      payload: Schemas_CreateAutomationRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateAutomationRuleRequest,
    output: Schemas_CreateAutomationRuleResponse,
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
      payload: Schemas_DeleteAutomationRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteAutomationRuleRequest,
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
      payload: Schemas_DisassociateAccountsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DisassociateAccountsRequest,
    output: Schemas_DisassociateAccountsResponse,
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
      payload: Schemas_GetAutomationEventRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAutomationEventRequest,
    output: Schemas_GetAutomationEventResponse,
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
      payload: Schemas_GetAutomationRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAutomationRuleRequest,
    output: Schemas_GetAutomationRuleResponse,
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
      payload: Schemas_GetEnrollmentConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetEnrollmentConfigurationRequest,
    output: Schemas_GetEnrollmentConfigurationResponse,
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
      payload: Schemas_ListAccountsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAccountsRequest,
    output: Schemas_ListAccountsResponse,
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
      payload: Schemas_ListAutomationEventStepsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAutomationEventStepsRequest,
    output: Schemas_ListAutomationEventStepsResponse,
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
      payload: Schemas_ListAutomationEventSummariesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAutomationEventSummariesRequest,
    output: Schemas_ListAutomationEventSummariesResponse,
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
      payload: Schemas_ListAutomationEventsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAutomationEventsRequest,
    output: Schemas_ListAutomationEventsResponse,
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
      payload: Schemas_ListAutomationRulePreviewRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAutomationRulePreviewRequest,
    output: Schemas_ListAutomationRulePreviewResponse,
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
      payload: Schemas_ListAutomationRulePreviewSummariesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAutomationRulePreviewSummariesRequest,
    output: Schemas_ListAutomationRulePreviewSummariesResponse,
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
      payload: Schemas_ListAutomationRulesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAutomationRulesRequest,
    output: Schemas_ListAutomationRulesResponse,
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
      payload: Schemas_ListRecommendedActionSummariesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListRecommendedActionSummariesRequest,
    output: Schemas_ListRecommendedActionSummariesResponse,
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
      payload: Schemas_ListRecommendedActionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListRecommendedActionsRequest,
    output: Schemas_ListRecommendedActionsResponse,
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
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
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
      payload: Schemas_RollbackAutomationEventRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RollbackAutomationEventRequest,
    output: Schemas_RollbackAutomationEventResponse,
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
      payload: Schemas_StartAutomationEventRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_StartAutomationEventRequest,
    output: Schemas_StartAutomationEventResponse,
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
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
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
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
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
      payload: Schemas_UpdateAutomationRuleRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateAutomationRuleRequest,
    output: Schemas_UpdateAutomationRuleResponse,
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
      payload: Schemas_UpdateEnrollmentConfigurationRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateEnrollmentConfigurationRequest,
    output: Schemas_UpdateEnrollmentConfigurationResponse,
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
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      associateAccountsOperation(),
    ),
  );

/** Creates a new automation rule to apply recommended actions to resources based on specified criteria. */
export const makeCreateAutomationRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      createAutomationRuleOperation(),
    ),
  );

/** Deletes an existing automation rule. Success means AWS accepted the request. */
export const makeDeleteAutomationRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      deleteAutomationRuleOperation(),
    ),
  );

/** Disassociates member accounts from your organization's management account, removing centralized automation capabilities. Once disassociated, organization rules no longer apply to the member account, and the management account (or delegated administrator) cannot create Automation rules for that account. */
export const makeDisassociateAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      disassociateAccountsOperation(),
    ),
  );

/** Retrieves details about a specific automation event. */
export const makeGetAutomationEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      getAutomationEventOperation(),
    ),
  );

/** Retrieves details about a specific automation rule. */
export const makeGetAutomationRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      getAutomationRuleOperation(),
    ),
  );

/** Retrieves the current enrollment configuration for Compute Optimizer Automation. */
export const makeGetEnrollmentConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      getEnrollmentConfigurationOperation(),
    ),
  );

/** Lists the accounts in your organization that are enrolled in Compute Optimizer and whether they have enabled Automation. This call returns one page. Use listAccountsPages to read subsequent pages. */
export const makeListAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listAccountsOperation(),
    ),
  );

/** Lists the steps for a specific automation event. You can only list steps for events created within the past year. This call returns one page. Use listAutomationEventStepsPages to read subsequent pages. */
export const makeListAutomationEventSteps = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listAutomationEventStepsOperation(),
    ),
  );

/** Provides a summary of automation events based on specified filters. Only events created within the past year will be included in the summary. This call returns one page. Use listAutomationEventSummariesPages to read subsequent pages. */
export const makeListAutomationEventSummaries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listAutomationEventSummariesOperation(),
    ),
  );

/** Lists automation events based on specified filters. You can retrieve events that were created within the past year. This call returns one page. Use listAutomationEventsPages to read subsequent pages. */
export const makeListAutomationEvents = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listAutomationEventsOperation(),
    ),
  );

/** Returns a preview of the recommended actions that match your Automation rule's configuration and criteria. This call returns one page. Use listAutomationRulePreviewPages to read subsequent pages. */
export const makeListAutomationRulePreview = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listAutomationRulePreviewOperation(),
    ),
  );

/** Returns a summary of the recommended actions that match your rule preview configuration and criteria. This call returns one page. Use listAutomationRulePreviewSummariesPages to read subsequent pages. */
export const makeListAutomationRulePreviewSummaries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listAutomationRulePreviewSummariesOperation(),
    ),
  );

/** Lists the automation rules that match specified filters. This call returns one page. Use listAutomationRulesPages to read subsequent pages. */
export const makeListAutomationRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listAutomationRulesOperation(),
    ),
  );

/** Provides a summary of recommended actions based on specified filters. This call returns one page. Use listRecommendedActionSummariesPages to read subsequent pages. */
export const makeListRecommendedActionSummaries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listRecommendedActionSummariesOperation(),
    ),
  );

/** Lists the recommended actions based that match specified filters. This call returns one page. Use listRecommendedActionsPages to read subsequent pages. */
export const makeListRecommendedActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listRecommendedActionsOperation(),
    ),
  );

/** Lists the tags for a specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      listTagsForResourceOperation(),
    ),
  );

/** Initiates a rollback for a completed automation event. */
export const makeRollbackAutomationEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      rollbackAutomationEventOperation(),
    ),
  );

/** Initiates a one-time, on-demand automation for the specified recommended action. */
export const makeStartAutomationEvent = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      startAutomationEventOperation(),
    ),
  );

/** Adds tags to the specified resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      tagResourceOperation(),
    ),
  );

/** Removes tags from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      untagResourceOperation(),
    ),
  );

/** Updates an existing automation rule. */
export const makeUpdateAutomationRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      updateAutomationRuleOperation(),
    ),
  );

/** Updates your account’s Compute Optimizer Automation enrollment configuration. */
export const makeUpdateEnrollmentConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(computeOptimizerAutomationService)(
      updateEnrollmentConfigurationOperation(),
    ),
  );

/** The makeComputeOptimizerAutomationClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeComputeOptimizerAutomationClient =
  /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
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
      /** Disassociates member accounts from your organization's management account, removing centralized automation capabilities. Once disassociated, organization rules no longer apply to the member account, and the management account (or delegated administrator) cannot create Automation rules for that account. */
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
      /** Provides a summary of recommended actions based on specified filters. This call returns one page. Use listRecommendedActionSummariesPages to read subsequent pages. */
      listRecommendedActionSummaries: bindOperation(
        listRecommendedActionSummariesOperationDefinition,
      ),
      /** Lists the recommended actions based that match specified filters. This call returns one page. Use listRecommendedActionsPages to read subsequent pages. */
      listRecommendedActions: bindOperation(
        listRecommendedActionsOperationDefinition,
      ),
      /** Lists the tags for a specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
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
      listRecommendedActionSummariesPages: bindOperationPages(
        listRecommendedActionSummariesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRecommendedActionsPages: bindOperationPages(
        listRecommendedActionsOperationDefinition,
      ),
    };
  });
