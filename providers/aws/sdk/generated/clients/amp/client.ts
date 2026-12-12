import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsHttpQueryParams } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { Empty as HttpApiSchema_Empty } from "effect/http-api/HttpApiSchema";
import { pick as FxStruct_pick } from "effect/Struct";
import {
  AccessDeniedException as Schemas_AccessDeniedException,
  ConflictException as Schemas_ConflictException,
  CreateAlertManagerDefinitionRequest as Schemas_CreateAlertManagerDefinitionRequest,
  CreateAlertManagerDefinitionResponseContent as Schemas_CreateAlertManagerDefinitionResponseContent,
  CreateAnomalyDetectorRequest as Schemas_CreateAnomalyDetectorRequest,
  CreateAnomalyDetectorResponseContent as Schemas_CreateAnomalyDetectorResponseContent,
  CreateLoggingConfigurationRequest as Schemas_CreateLoggingConfigurationRequest,
  CreateLoggingConfigurationResponseContent as Schemas_CreateLoggingConfigurationResponseContent,
  CreateQueryLoggingConfigurationRequest as Schemas_CreateQueryLoggingConfigurationRequest,
  CreateQueryLoggingConfigurationResponseContent as Schemas_CreateQueryLoggingConfigurationResponseContent,
  CreateRuleGroupsNamespaceRequest as Schemas_CreateRuleGroupsNamespaceRequest,
  CreateRuleGroupsNamespaceResponseContent as Schemas_CreateRuleGroupsNamespaceResponseContent,
  CreateScraperRequest as Schemas_CreateScraperRequest,
  CreateScraperResponseContent as Schemas_CreateScraperResponseContent,
  CreateWorkspaceRequest as Schemas_CreateWorkspaceRequest,
  CreateWorkspaceResponseContent as Schemas_CreateWorkspaceResponseContent,
  DeleteAlertManagerDefinitionRequest as Schemas_DeleteAlertManagerDefinitionRequest,
  DeleteAnomalyDetectorRequest as Schemas_DeleteAnomalyDetectorRequest,
  DeleteLoggingConfigurationRequest as Schemas_DeleteLoggingConfigurationRequest,
  DeleteQueryLoggingConfigurationRequest as Schemas_DeleteQueryLoggingConfigurationRequest,
  DeleteResourcePolicyRequest as Schemas_DeleteResourcePolicyRequest,
  DeleteRuleGroupsNamespaceRequest as Schemas_DeleteRuleGroupsNamespaceRequest,
  DeleteScraperLoggingConfigurationRequest as Schemas_DeleteScraperLoggingConfigurationRequest,
  DeleteScraperRequest as Schemas_DeleteScraperRequest,
  DeleteScraperResponseContent as Schemas_DeleteScraperResponseContent,
  DeleteWorkspaceRequest as Schemas_DeleteWorkspaceRequest,
  DescribeAlertManagerDefinitionRequest as Schemas_DescribeAlertManagerDefinitionRequest,
  DescribeAlertManagerDefinitionResponseContent as Schemas_DescribeAlertManagerDefinitionResponseContent,
  DescribeAnomalyDetectorRequest as Schemas_DescribeAnomalyDetectorRequest,
  DescribeAnomalyDetectorResponseContent as Schemas_DescribeAnomalyDetectorResponseContent,
  DescribeLoggingConfigurationRequest as Schemas_DescribeLoggingConfigurationRequest,
  DescribeLoggingConfigurationResponseContent as Schemas_DescribeLoggingConfigurationResponseContent,
  DescribeQueryLoggingConfigurationRequest as Schemas_DescribeQueryLoggingConfigurationRequest,
  DescribeQueryLoggingConfigurationResponseContent as Schemas_DescribeQueryLoggingConfigurationResponseContent,
  DescribeResourcePolicyRequest as Schemas_DescribeResourcePolicyRequest,
  DescribeResourcePolicyResponseContent as Schemas_DescribeResourcePolicyResponseContent,
  DescribeRuleGroupsNamespaceRequest as Schemas_DescribeRuleGroupsNamespaceRequest,
  DescribeRuleGroupsNamespaceResponseContent as Schemas_DescribeRuleGroupsNamespaceResponseContent,
  DescribeScraperLoggingConfigurationRequest as Schemas_DescribeScraperLoggingConfigurationRequest,
  DescribeScraperLoggingConfigurationResponseContent as Schemas_DescribeScraperLoggingConfigurationResponseContent,
  DescribeScraperRequest as Schemas_DescribeScraperRequest,
  DescribeScraperResponseContent as Schemas_DescribeScraperResponseContent,
  DescribeWorkspaceConfigurationRequest as Schemas_DescribeWorkspaceConfigurationRequest,
  DescribeWorkspaceConfigurationResponseContent as Schemas_DescribeWorkspaceConfigurationResponseContent,
  DescribeWorkspaceRequest as Schemas_DescribeWorkspaceRequest,
  DescribeWorkspaceResponseContent as Schemas_DescribeWorkspaceResponseContent,
  GetDefaultScraperConfigurationRequest as Schemas_GetDefaultScraperConfigurationRequest,
  GetDefaultScraperConfigurationResponseContent as Schemas_GetDefaultScraperConfigurationResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAnomalyDetectorsRequest as Schemas_ListAnomalyDetectorsRequest,
  ListAnomalyDetectorsResponseContent as Schemas_ListAnomalyDetectorsResponseContent,
  ListRuleGroupsNamespacesRequest as Schemas_ListRuleGroupsNamespacesRequest,
  ListRuleGroupsNamespacesResponseContent as Schemas_ListRuleGroupsNamespacesResponseContent,
  ListScrapersRequest as Schemas_ListScrapersRequest,
  ListScrapersResponseContent as Schemas_ListScrapersResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListWorkspacesRequest as Schemas_ListWorkspacesRequest,
  ListWorkspacesResponseContent as Schemas_ListWorkspacesResponseContent,
  PutAlertManagerDefinitionRequest as Schemas_PutAlertManagerDefinitionRequest,
  PutAlertManagerDefinitionResponseContent as Schemas_PutAlertManagerDefinitionResponseContent,
  PutAnomalyDetectorRequest as Schemas_PutAnomalyDetectorRequest,
  PutAnomalyDetectorResponseContent as Schemas_PutAnomalyDetectorResponseContent,
  PutResourcePolicyRequest as Schemas_PutResourcePolicyRequest,
  PutResourcePolicyResponseContent as Schemas_PutResourcePolicyResponseContent,
  PutRuleGroupsNamespaceRequest as Schemas_PutRuleGroupsNamespaceRequest,
  PutRuleGroupsNamespaceResponseContent as Schemas_PutRuleGroupsNamespaceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateLoggingConfigurationRequest as Schemas_UpdateLoggingConfigurationRequest,
  UpdateLoggingConfigurationResponseContent as Schemas_UpdateLoggingConfigurationResponseContent,
  UpdateQueryLoggingConfigurationRequest as Schemas_UpdateQueryLoggingConfigurationRequest,
  UpdateQueryLoggingConfigurationResponseContent as Schemas_UpdateQueryLoggingConfigurationResponseContent,
  UpdateScraperLoggingConfigurationRequest as Schemas_UpdateScraperLoggingConfigurationRequest,
  UpdateScraperLoggingConfigurationResponseContent as Schemas_UpdateScraperLoggingConfigurationResponseContent,
  UpdateScraperRequest as Schemas_UpdateScraperRequest,
  UpdateScraperResponseContent as Schemas_UpdateScraperResponseContent,
  UpdateWorkspaceAliasRequest as Schemas_UpdateWorkspaceAliasRequest,
  UpdateWorkspaceConfigurationRequest as Schemas_UpdateWorkspaceConfigurationRequest,
  UpdateWorkspaceConfigurationResponseContent as Schemas_UpdateWorkspaceConfigurationResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const ampService: AwsServiceDefinition = {
  service: "com.amazonaws.amp#AmazonPrometheusService",
  version: "2020-08-01",
  protocol: "restJson1",
  signingName: "aps",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://aps.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://aps.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://aps.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://aps.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://aps.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://aps.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://aps-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://aps-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://aps-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://aps-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://aps-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://aps-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://aps.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://aps.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://aps.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://aps.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://aps.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://aps.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://aps-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://aps-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://aps-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://aps-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://aps-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://aps-fips.{region}.api.amazonwebservices.eu",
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

const ampErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const ampErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const ampErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const ampErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const ampErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const ampErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const ampErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const createAlertManagerDefinitionOperation = () =>
  ({
    name: "CreateAlertManagerDefinition",
    method: "POST",
    path: "/workspaces/:workspaceId/alertmanager/definition",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateAlertManagerDefinitionRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_CreateAlertManagerDefinitionRequest.mapFields(
        FxStruct_pick(["data", "clientToken"]),
      ),
    },
    input: Schemas_CreateAlertManagerDefinitionRequest,
    output: Schemas_CreateAlertManagerDefinitionResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorServiceQuotaExceededException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const createAnomalyDetectorOperation = () =>
  ({
    name: "CreateAnomalyDetector",
    method: "POST",
    path: "/workspaces/:workspaceId/anomalydetectors",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateAnomalyDetectorRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_CreateAnomalyDetectorRequest.mapFields(
        FxStruct_pick([
          "configuration",
          "clientToken",
          "alias",
          "evaluationIntervalInSeconds",
          "missingDataAction",
          "labels",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateAnomalyDetectorRequest,
    output: Schemas_CreateAnomalyDetectorResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorServiceQuotaExceededException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const createLoggingConfigurationOperation = () =>
  ({
    name: "CreateLoggingConfiguration",
    method: "POST",
    path: "/workspaces/:workspaceId/logging",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_CreateLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["logGroupArn", "clientToken"]),
      ),
    },
    input: Schemas_CreateLoggingConfigurationRequest,
    output: Schemas_CreateLoggingConfigurationResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorValidationException,
    ],
  }) as const;

const createQueryLoggingConfigurationOperation = () =>
  ({
    name: "CreateQueryLoggingConfiguration",
    method: "POST",
    path: "/workspaces/:workspaceId/logging/query",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateQueryLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_CreateQueryLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["clientToken", "destinations"]),
      ),
    },
    input: Schemas_CreateQueryLoggingConfigurationRequest,
    output: Schemas_CreateQueryLoggingConfigurationResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorValidationException,
    ],
  }) as const;

const createRuleGroupsNamespaceOperation = () =>
  ({
    name: "CreateRuleGroupsNamespace",
    method: "POST",
    path: "/workspaces/:workspaceId/rulegroupsnamespaces",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateRuleGroupsNamespaceRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_CreateRuleGroupsNamespaceRequest.mapFields(
        FxStruct_pick(["data", "clientToken", "name", "tags"]),
      ),
    },
    input: Schemas_CreateRuleGroupsNamespaceRequest,
    output: Schemas_CreateRuleGroupsNamespaceResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorServiceQuotaExceededException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const createScraperOperation = () =>
  ({
    name: "CreateScraper",
    method: "POST",
    path: "/scrapers",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateScraperRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "destination",
          "roleConfiguration",
          "alias",
          "source",
          "scrapeConfiguration",
          "tags",
          "exporters",
        ]),
      ),
    },
    input: Schemas_CreateScraperRequest,
    output: Schemas_CreateScraperResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorServiceQuotaExceededException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const createWorkspaceOperation = () =>
  ({
    name: "CreateWorkspace",
    method: "POST",
    path: "/workspaces",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateWorkspaceRequest.mapFields(
        FxStruct_pick(["clientToken", "kmsKeyArn", "alias", "tags"]),
      ),
    },
    input: Schemas_CreateWorkspaceRequest,
    output: Schemas_CreateWorkspaceResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorServiceQuotaExceededException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const deleteAlertManagerDefinitionOperation = () =>
  ({
    name: "DeleteAlertManagerDefinition",
    method: "DELETE",
    path: "/workspaces/:workspaceId/alertmanager/definition",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteAlertManagerDefinitionRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      query: Schemas_DeleteAlertManagerDefinitionRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteAlertManagerDefinitionRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const deleteAnomalyDetectorOperation = () =>
  ({
    name: "DeleteAnomalyDetector",
    method: "DELETE",
    path: "/workspaces/:workspaceId/anomalydetectors/:anomalyDetectorId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteAnomalyDetectorRequest.mapFields(
        FxStruct_pick(["anomalyDetectorId", "workspaceId"]),
      ),
      query: Schemas_DeleteAnomalyDetectorRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteAnomalyDetectorRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const deleteLoggingConfigurationOperation = () =>
  ({
    name: "DeleteLoggingConfiguration",
    method: "DELETE",
    path: "/workspaces/:workspaceId/logging",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      query: Schemas_DeleteLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteLoggingConfigurationRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorValidationException,
    ],
  }) as const;

const deleteQueryLoggingConfigurationOperation = () =>
  ({
    name: "DeleteQueryLoggingConfiguration",
    method: "DELETE",
    path: "/workspaces/:workspaceId/logging/query",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteQueryLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      query: Schemas_DeleteQueryLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteQueryLoggingConfigurationRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorValidationException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "DELETE",
    path: "/workspaces/:workspaceId/policy",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteResourcePolicyRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      query: Schemas_DeleteResourcePolicyRequest.mapFields(
        FxStruct_pick(["revisionId", "clientToken"]),
      ),
    },
    input: Schemas_DeleteResourcePolicyRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const deleteRuleGroupsNamespaceOperation = () =>
  ({
    name: "DeleteRuleGroupsNamespace",
    method: "DELETE",
    path: "/workspaces/:workspaceId/rulegroupsnamespaces/:name",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteRuleGroupsNamespaceRequest.mapFields(
        FxStruct_pick(["name", "workspaceId"]),
      ),
      query: Schemas_DeleteRuleGroupsNamespaceRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteRuleGroupsNamespaceRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const deleteScraperOperation = () =>
  ({
    name: "DeleteScraper",
    method: "DELETE",
    path: "/scrapers/:scraperId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteScraperRequest.mapFields(
        FxStruct_pick(["scraperId"]),
      ),
      query: Schemas_DeleteScraperRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteScraperRequest,
    output: Schemas_DeleteScraperResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const deleteScraperLoggingConfigurationOperation = () =>
  ({
    name: "DeleteScraperLoggingConfiguration",
    method: "DELETE",
    path: "/scrapers/:scraperId/logging-configuration",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteScraperLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["scraperId"]),
      ),
      query: Schemas_DeleteScraperLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteScraperLoggingConfigurationRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorValidationException,
    ],
  }) as const;

const deleteWorkspaceOperation = () =>
  ({
    name: "DeleteWorkspace",
    method: "DELETE",
    path: "/workspaces/:workspaceId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteWorkspaceRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      query: Schemas_DeleteWorkspaceRequest.mapFields(
        FxStruct_pick(["clientToken"]),
      ),
    },
    input: Schemas_DeleteWorkspaceRequest,
    output: HttpApiSchema_Empty(202),
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const describeAlertManagerDefinitionOperation = () =>
  ({
    name: "DescribeAlertManagerDefinition",
    method: "GET",
    path: "/workspaces/:workspaceId/alertmanager/definition",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeAlertManagerDefinitionRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
    },
    input: Schemas_DescribeAlertManagerDefinitionRequest,
    output: Schemas_DescribeAlertManagerDefinitionResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const describeAnomalyDetectorOperation = () =>
  ({
    name: "DescribeAnomalyDetector",
    method: "GET",
    path: "/workspaces/:workspaceId/anomalydetectors/:anomalyDetectorId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeAnomalyDetectorRequest.mapFields(
        FxStruct_pick(["anomalyDetectorId", "workspaceId"]),
      ),
    },
    input: Schemas_DescribeAnomalyDetectorRequest,
    output: Schemas_DescribeAnomalyDetectorResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const describeLoggingConfigurationOperation = () =>
  ({
    name: "DescribeLoggingConfiguration",
    method: "GET",
    path: "/workspaces/:workspaceId/logging",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
    },
    input: Schemas_DescribeLoggingConfigurationRequest,
    output: Schemas_DescribeLoggingConfigurationResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorValidationException,
    ],
  }) as const;

const describeQueryLoggingConfigurationOperation = () =>
  ({
    name: "DescribeQueryLoggingConfiguration",
    method: "GET",
    path: "/workspaces/:workspaceId/logging/query",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeQueryLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
    },
    input: Schemas_DescribeQueryLoggingConfigurationRequest,
    output: Schemas_DescribeQueryLoggingConfigurationResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorValidationException,
    ],
  }) as const;

const describeResourcePolicyOperation = () =>
  ({
    name: "DescribeResourcePolicy",
    method: "GET",
    path: "/workspaces/:workspaceId/policy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeResourcePolicyRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
    },
    input: Schemas_DescribeResourcePolicyRequest,
    output: Schemas_DescribeResourcePolicyResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const describeRuleGroupsNamespaceOperation = () =>
  ({
    name: "DescribeRuleGroupsNamespace",
    method: "GET",
    path: "/workspaces/:workspaceId/rulegroupsnamespaces/:name",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeRuleGroupsNamespaceRequest.mapFields(
        FxStruct_pick(["name", "workspaceId"]),
      ),
    },
    input: Schemas_DescribeRuleGroupsNamespaceRequest,
    output: Schemas_DescribeRuleGroupsNamespaceResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const describeScraperOperation = () =>
  ({
    name: "DescribeScraper",
    method: "GET",
    path: "/scrapers/:scraperId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeScraperRequest.mapFields(
        FxStruct_pick(["scraperId"]),
      ),
    },
    input: Schemas_DescribeScraperRequest,
    output: Schemas_DescribeScraperResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const describeScraperLoggingConfigurationOperation = () =>
  ({
    name: "DescribeScraperLoggingConfiguration",
    method: "GET",
    path: "/scrapers/:scraperId/logging-configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeScraperLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["scraperId"]),
      ),
    },
    input: Schemas_DescribeScraperLoggingConfigurationRequest,
    output: Schemas_DescribeScraperLoggingConfigurationResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorValidationException,
    ],
  }) as const;

const describeWorkspaceOperation = () =>
  ({
    name: "DescribeWorkspace",
    method: "GET",
    path: "/workspaces/:workspaceId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeWorkspaceRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
    },
    input: Schemas_DescribeWorkspaceRequest,
    output: Schemas_DescribeWorkspaceResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const describeWorkspaceConfigurationOperation = () =>
  ({
    name: "DescribeWorkspaceConfiguration",
    method: "GET",
    path: "/workspaces/:workspaceId/configuration",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DescribeWorkspaceConfigurationRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
    },
    input: Schemas_DescribeWorkspaceConfigurationRequest,
    output: Schemas_DescribeWorkspaceConfigurationResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const getDefaultScraperConfigurationOperation = () =>
  ({
    name: "GetDefaultScraperConfiguration",
    method: "GET",
    path: "/scraperconfiguration",
    rest: {
      status: 200,
    },
    requestFields: {},
    input: Schemas_GetDefaultScraperConfigurationRequest,
    output: Schemas_GetDefaultScraperConfigurationResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorInternalServerException,
      ampErrorThrottlingException,
    ],
  }) as const;

const listAnomalyDetectorsOperation = () =>
  ({
    name: "ListAnomalyDetectors",
    method: "GET",
    path: "/workspaces/:workspaceId/anomalydetectors",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListAnomalyDetectorsRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      query: Schemas_ListAnomalyDetectorsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "alias"]),
      ),
    },
    input: Schemas_ListAnomalyDetectorsRequest,
    output: Schemas_ListAnomalyDetectorsResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const listRuleGroupsNamespacesOperation = () =>
  ({
    name: "ListRuleGroupsNamespaces",
    method: "GET",
    path: "/workspaces/:workspaceId/rulegroupsnamespaces",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRuleGroupsNamespacesRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      query: Schemas_ListRuleGroupsNamespacesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "name"]),
      ),
    },
    input: Schemas_ListRuleGroupsNamespacesRequest,
    output: Schemas_ListRuleGroupsNamespacesResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const listScrapersOperation = () =>
  ({
    name: "ListScrapers",
    method: "GET",
    path: "/scrapers",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: awsHttpQueryParams(
        Schemas_ListScrapersRequest.mapFields(FxStruct_pick(["filters"])),
        "filters",
        Schemas_ListScrapersRequest.mapFields(
          FxStruct_pick(["nextToken", "maxResults"]),
        ),
      ),
    },
    input: Schemas_ListScrapersRequest,
    output: Schemas_ListScrapersResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorInternalServerException,
      ampErrorThrottlingException,
      ampErrorValidationException,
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
      ampErrorAccessDeniedException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const listWorkspacesOperation = () =>
  ({
    name: "ListWorkspaces",
    method: "GET",
    path: "/workspaces",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListWorkspacesRequest.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "alias"]),
      ),
    },
    input: Schemas_ListWorkspacesRequest,
    output: Schemas_ListWorkspacesResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorInternalServerException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const putAlertManagerDefinitionOperation = () =>
  ({
    name: "PutAlertManagerDefinition",
    method: "PUT",
    path: "/workspaces/:workspaceId/alertmanager/definition",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_PutAlertManagerDefinitionRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_PutAlertManagerDefinitionRequest.mapFields(
        FxStruct_pick(["data", "clientToken"]),
      ),
    },
    input: Schemas_PutAlertManagerDefinitionRequest,
    output: Schemas_PutAlertManagerDefinitionResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorServiceQuotaExceededException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const putAnomalyDetectorOperation = () =>
  ({
    name: "PutAnomalyDetector",
    method: "PUT",
    path: "/workspaces/:workspaceId/anomalydetectors/:anomalyDetectorId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_PutAnomalyDetectorRequest.mapFields(
        FxStruct_pick(["anomalyDetectorId", "workspaceId"]),
      ),
      payload: Schemas_PutAnomalyDetectorRequest.mapFields(
        FxStruct_pick([
          "configuration",
          "clientToken",
          "evaluationIntervalInSeconds",
          "missingDataAction",
          "labels",
        ]),
      ),
    },
    input: Schemas_PutAnomalyDetectorRequest,
    output: Schemas_PutAnomalyDetectorResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorServiceQuotaExceededException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "PUT",
    path: "/workspaces/:workspaceId/policy",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_PutResourcePolicyRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_PutResourcePolicyRequest.mapFields(
        FxStruct_pick(["policyDocument", "revisionId", "clientToken"]),
      ),
    },
    input: Schemas_PutResourcePolicyRequest,
    output: Schemas_PutResourcePolicyResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const putRuleGroupsNamespaceOperation = () =>
  ({
    name: "PutRuleGroupsNamespace",
    method: "PUT",
    path: "/workspaces/:workspaceId/rulegroupsnamespaces/:name",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_PutRuleGroupsNamespaceRequest.mapFields(
        FxStruct_pick(["name", "workspaceId"]),
      ),
      payload: Schemas_PutRuleGroupsNamespaceRequest.mapFields(
        FxStruct_pick(["data", "clientToken"]),
      ),
    },
    input: Schemas_PutRuleGroupsNamespaceRequest,
    output: Schemas_PutRuleGroupsNamespaceResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorServiceQuotaExceededException,
      ampErrorThrottlingException,
      ampErrorValidationException,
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
      ampErrorAccessDeniedException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorThrottlingException,
      ampErrorValidationException,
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
      ampErrorAccessDeniedException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const updateLoggingConfigurationOperation = () =>
  ({
    name: "UpdateLoggingConfiguration",
    method: "PUT",
    path: "/workspaces/:workspaceId/logging",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_UpdateLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["logGroupArn", "clientToken"]),
      ),
    },
    input: Schemas_UpdateLoggingConfigurationRequest,
    output: Schemas_UpdateLoggingConfigurationResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorValidationException,
    ],
  }) as const;

const updateQueryLoggingConfigurationOperation = () =>
  ({
    name: "UpdateQueryLoggingConfiguration",
    method: "PUT",
    path: "/workspaces/:workspaceId/logging/query",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateQueryLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_UpdateQueryLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["clientToken", "destinations"]),
      ),
    },
    input: Schemas_UpdateQueryLoggingConfigurationRequest,
    output: Schemas_UpdateQueryLoggingConfigurationResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorValidationException,
    ],
  }) as const;

const updateScraperOperation = () =>
  ({
    name: "UpdateScraper",
    method: "PUT",
    path: "/scrapers/:scraperId",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateScraperRequest.mapFields(
        FxStruct_pick(["scraperId"]),
      ),
      payload: Schemas_UpdateScraperRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "destination",
          "roleConfiguration",
          "alias",
          "scrapeConfiguration",
          "exporters",
        ]),
      ),
    },
    input: Schemas_UpdateScraperRequest,
    output: Schemas_UpdateScraperResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorServiceQuotaExceededException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const updateScraperLoggingConfigurationOperation = () =>
  ({
    name: "UpdateScraperLoggingConfiguration",
    method: "PUT",
    path: "/scrapers/:scraperId/logging-configuration",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateScraperLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["scraperId"]),
      ),
      payload: Schemas_UpdateScraperLoggingConfigurationRequest.mapFields(
        FxStruct_pick(["loggingDestination", "scraperComponents"]),
      ),
    },
    input: Schemas_UpdateScraperLoggingConfigurationRequest,
    output: Schemas_UpdateScraperLoggingConfigurationResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorValidationException,
    ],
  }) as const;

const updateWorkspaceAliasOperation = () =>
  ({
    name: "UpdateWorkspaceAlias",
    method: "POST",
    path: "/workspaces/:workspaceId/alias",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UpdateWorkspaceAliasRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_UpdateWorkspaceAliasRequest.mapFields(
        FxStruct_pick(["clientToken", "alias"]),
      ),
    },
    input: Schemas_UpdateWorkspaceAliasRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorServiceQuotaExceededException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

const updateWorkspaceConfigurationOperation = () =>
  ({
    name: "UpdateWorkspaceConfiguration",
    method: "PATCH",
    path: "/workspaces/:workspaceId/configuration",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateWorkspaceConfigurationRequest.mapFields(
        FxStruct_pick(["workspaceId"]),
      ),
      payload: Schemas_UpdateWorkspaceConfigurationRequest.mapFields(
        FxStruct_pick([
          "retentionPeriodInDays",
          "ruleQueryOffsetInSeconds",
          "clientToken",
          "limitsPerLabelSet",
          "outOfOrderTimeWindowInSeconds",
        ]),
      ),
    },
    input: Schemas_UpdateWorkspaceConfigurationRequest,
    output: Schemas_UpdateWorkspaceConfigurationResponseContent,
    errors: [
      ampErrorAccessDeniedException,
      ampErrorConflictException,
      ampErrorInternalServerException,
      ampErrorResourceNotFoundException,
      ampErrorServiceQuotaExceededException,
      ampErrorThrottlingException,
      ampErrorValidationException,
    ],
  }) as const;

/** The CreateAlertManagerDefinition operation creates the alert manager definition in a workspace. If a workspace already has an alert manager definition, don't use this operation to update it. Instead, use PutAlertManagerDefinition. */
export const makeCreateAlertManagerDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(createAlertManagerDefinitionOperation()),
  );

/** Creates an anomaly detector within a workspace using the Random Cut Forest algorithm for time-series analysis. The anomaly detector analyzes Amazon Managed Service for Prometheus metrics to identify unusual patterns and behaviors. */
export const makeCreateAnomalyDetector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(createAnomalyDetectorOperation()),
  );

/** The CreateLoggingConfiguration operation creates rules and alerting logging configuration for the workspace. Use this operation to set the CloudWatch log group to which the logs will be published to. */
export const makeCreateLoggingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(createLoggingConfigurationOperation()),
  );

/** Creates a query logging configuration for the specified workspace. This operation enables logging of queries that exceed the specified QSP threshold. */
export const makeCreateQueryLoggingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(createQueryLoggingConfigurationOperation()),
  );

/** The CreateRuleGroupsNamespace operation creates a rule groups namespace within a workspace. A rule groups namespace is associated with exactly one rules file. A workspace can have multiple rule groups namespaces. */
export const makeCreateRuleGroupsNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(createRuleGroupsNamespaceOperation()),
  );

/** Creates a scraper to collect metrics from Prometheus-compatible sources. The scraper sends the collected metrics to Amazon Managed Service for Prometheus workspaces or CloudWatch datasets. You can configure scrapers to collect metrics from Amazon EKS clusters, Amazon MSK clusters, or from VPC-based sources that support DNS-based service discovery. Scrapers are flexible. You can configure a scraper to control which metrics to collect, the frequency of collection, which transformations to apply to the metrics, and more. */
export const makeCreateScraper = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(createScraperOperation()),
  );

/** Creates a Prometheus workspace. A workspace is a logical space dedicated to the storage and querying of Prometheus metrics. You can have one or more workspaces in each Region in your account. */
export const makeCreateWorkspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(createWorkspaceOperation()),
  );

/** Deletes the alert manager definition from a workspace. Success means AWS accepted the request. */
export const makeDeleteAlertManagerDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(deleteAlertManagerDefinitionOperation()),
  );

/** Removes an anomaly detector from a workspace. This operation is idempotent. Success means AWS accepted the request. */
export const makeDeleteAnomalyDetector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(deleteAnomalyDetectorOperation()),
  );

/** Deletes the rules and alerting logging configuration for a workspace. Success means AWS accepted the request. */
export const makeDeleteLoggingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(deleteLoggingConfigurationOperation()),
  );

/** Deletes the query logging configuration for the specified workspace. Success means AWS accepted the request. */
export const makeDeleteQueryLoggingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(deleteQueryLoggingConfigurationOperation()),
  );

/** Deletes the resource-based policy attached to an Amazon Managed Service for Prometheus workspace. Success means AWS accepted the request. */
export const makeDeleteResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(deleteResourcePolicyOperation()),
  );

/** Deletes one rule groups namespace and its associated rule groups definition. Success means AWS accepted the request. */
export const makeDeleteRuleGroupsNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(deleteRuleGroupsNamespaceOperation()),
  );

/** The DeleteScraper operation deletes one scraper, and stops any metrics collection that the scraper performs. */
export const makeDeleteScraper = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(deleteScraperOperation()),
  );

/** Deletes the logging configuration for a Amazon Managed Service for Prometheus scraper. Success means AWS accepted the request. */
export const makeDeleteScraperLoggingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(deleteScraperLoggingConfigurationOperation()),
  );

/** Deletes an existing workspace. Success means AWS accepted the request. */
export const makeDeleteWorkspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(deleteWorkspaceOperation()),
  );

/** Retrieves the full information about the alert manager definition for a workspace. */
export const makeDescribeAlertManagerDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(describeAlertManagerDefinitionOperation()),
  );

/** Retrieves detailed information about a specific anomaly detector, including its status and configuration. */
export const makeDescribeAnomalyDetector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(describeAnomalyDetectorOperation()),
  );

/** Returns complete information about the current rules and alerting logging configuration of the workspace. */
export const makeDescribeLoggingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(describeLoggingConfigurationOperation()),
  );

/** Retrieves the details of the query logging configuration for the specified workspace. */
export const makeDescribeQueryLoggingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(describeQueryLoggingConfigurationOperation()),
  );

/** Returns information about the resource-based policy attached to an Amazon Managed Service for Prometheus workspace. */
export const makeDescribeResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(describeResourcePolicyOperation()),
  );

/** Returns complete information about one rule groups namespace. To retrieve a list of rule groups namespaces, use ListRuleGroupsNamespaces. */
export const makeDescribeRuleGroupsNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(describeRuleGroupsNamespaceOperation()),
  );

/** The DescribeScraper operation displays information about an existing scraper. */
export const makeDescribeScraper = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(describeScraperOperation()),
  );

/** Describes the logging configuration for a Amazon Managed Service for Prometheus scraper. */
export const makeDescribeScraperLoggingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(
      describeScraperLoggingConfigurationOperation(),
    ),
  );

/** Returns information about an existing workspace. */
export const makeDescribeWorkspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(describeWorkspaceOperation()),
  );

/** Use this operation to return information about the configuration of a workspace. The configuration details returned include workspace configuration status, label set limits, and retention period. */
export const makeDescribeWorkspaceConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(describeWorkspaceConfigurationOperation()),
  );

/** The GetDefaultScraperConfiguration operation returns the default scraper configuration used when Amazon EKS creates a scraper for you. */
export const makeGetDefaultScraperConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(getDefaultScraperConfigurationOperation()),
  );

/** Returns a paginated list of anomaly detectors for a workspace with optional filtering by alias. This call returns one page. Use listAnomalyDetectorsPages to read subsequent pages. */
export const makeListAnomalyDetectors = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(listAnomalyDetectorsOperation()),
  );

/** Returns a list of rule groups namespaces in a workspace. This call returns one page. Use listRuleGroupsNamespacesPages to read subsequent pages. */
export const makeListRuleGroupsNamespaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(listRuleGroupsNamespacesOperation()),
  );

/** The ListScrapers operation lists all of the scrapers in your account. This includes scrapers being created or deleted. You can optionally filter the returned list. This call returns one page. Use listScrapersPages to read subsequent pages. */
export const makeListScrapers = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(listScrapersOperation()),
  );

/** The ListTagsForResource operation returns the tags that are associated with an Amazon Managed Service for Prometheus resource. Currently, the only resources that can be tagged are scrapers, workspaces, and rule groups namespaces. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(listTagsForResourceOperation()),
  );

/** Lists all of the Amazon Managed Service for Prometheus workspaces in your account. This includes workspaces being created or deleted. This call returns one page. Use listWorkspacesPages to read subsequent pages. */
export const makeListWorkspaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(listWorkspacesOperation()),
  );

/** Updates an existing alert manager definition in a workspace. If the workspace does not already have an alert manager definition, don't use this operation to create it. Instead, use CreateAlertManagerDefinition. */
export const makePutAlertManagerDefinition = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(putAlertManagerDefinitionOperation()),
  );

/** When you call PutAnomalyDetector, the operation creates a new anomaly detector if one doesn't exist, or updates an existing one. Each call to this operation triggers a complete retraining of the detector, which includes querying the minimum required samples and backfilling the detector with historical data. This process occurs regardless of whether you're making a minor change like updating the evaluation interval or making more substantial modifications. The operation serves as the single method for creating, updating, and retraining anomaly detectors. */
export const makePutAnomalyDetector = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(putAnomalyDetectorOperation()),
  );

/** Creates or updates a resource-based policy for an Amazon Managed Service for Prometheus workspace. Use resource-based policies to grant permissions to other AWS accounts or services to access your workspace. */
export const makePutResourcePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(putResourcePolicyOperation()),
  );

/** Updates an existing rule groups namespace within a workspace. A rule groups namespace is associated with exactly one rules file. A workspace can have multiple rule groups namespaces. */
export const makePutRuleGroupsNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(putRuleGroupsNamespaceOperation()),
  );

/** The TagResource operation associates tags with an Amazon Managed Service for Prometheus resource. The only resources that can be tagged are rule groups namespaces, scrapers, and workspaces. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(tagResourceOperation()),
  );

/** Removes the specified tags from an Amazon Managed Service for Prometheus resource. The only resources that can be tagged are rule groups namespaces, scrapers, and workspaces. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(untagResourceOperation()),
  );

/** Updates the log group ARN or the workspace ID of the current rules and alerting logging configuration. */
export const makeUpdateLoggingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(updateLoggingConfigurationOperation()),
  );

/** Updates the query logging configuration for the specified workspace. */
export const makeUpdateQueryLoggingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(updateQueryLoggingConfigurationOperation()),
  );

/** Updates an existing scraper. */
export const makeUpdateScraper = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(updateScraperOperation()),
  );

/** Updates the logging configuration for a Amazon Managed Service for Prometheus scraper. */
export const makeUpdateScraperLoggingConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(updateScraperLoggingConfigurationOperation()),
  );

/** Updates the alias of an existing workspace. Success means AWS accepted the request. */
export const makeUpdateWorkspaceAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(updateWorkspaceAliasOperation()),
  );

/** Use this operation to create or update the label sets, label set limits, and retention period of a workspace. */
export const makeUpdateWorkspaceConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ampService)(updateWorkspaceConfigurationOperation()),
  );

/** The makeAmpClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAmpClient = /* @__PURE__ */ FxEffect_map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ampService);
  const bindOperationPages = aws.bindOperationPages(ampService);
  const listAnomalyDetectorsOperationDefinition =
    listAnomalyDetectorsOperation();
  const listRuleGroupsNamespacesOperationDefinition =
    listRuleGroupsNamespacesOperation();
  const listScrapersOperationDefinition = listScrapersOperation();
  const listWorkspacesOperationDefinition = listWorkspacesOperation();
  return {
    /** The CreateAlertManagerDefinition operation creates the alert manager definition in a workspace. If a workspace already has an alert manager definition, don't use this operation to update it. Instead, use PutAlertManagerDefinition. */
    createAlertManagerDefinition: bindOperation(
      createAlertManagerDefinitionOperation(),
    ),
    /** Creates an anomaly detector within a workspace using the Random Cut Forest algorithm for time-series analysis. The anomaly detector analyzes Amazon Managed Service for Prometheus metrics to identify unusual patterns and behaviors. */
    createAnomalyDetector: bindOperation(createAnomalyDetectorOperation()),
    /** The CreateLoggingConfiguration operation creates rules and alerting logging configuration for the workspace. Use this operation to set the CloudWatch log group to which the logs will be published to. */
    createLoggingConfiguration: bindOperation(
      createLoggingConfigurationOperation(),
    ),
    /** Creates a query logging configuration for the specified workspace. This operation enables logging of queries that exceed the specified QSP threshold. */
    createQueryLoggingConfiguration: bindOperation(
      createQueryLoggingConfigurationOperation(),
    ),
    /** The CreateRuleGroupsNamespace operation creates a rule groups namespace within a workspace. A rule groups namespace is associated with exactly one rules file. A workspace can have multiple rule groups namespaces. */
    createRuleGroupsNamespace: bindOperation(
      createRuleGroupsNamespaceOperation(),
    ),
    /** Creates a scraper to collect metrics from Prometheus-compatible sources. The scraper sends the collected metrics to Amazon Managed Service for Prometheus workspaces or CloudWatch datasets. You can configure scrapers to collect metrics from Amazon EKS clusters, Amazon MSK clusters, or from VPC-based sources that support DNS-based service discovery. Scrapers are flexible. You can configure a scraper to control which metrics to collect, the frequency of collection, which transformations to apply to the metrics, and more. */
    createScraper: bindOperation(createScraperOperation()),
    /** Creates a Prometheus workspace. A workspace is a logical space dedicated to the storage and querying of Prometheus metrics. You can have one or more workspaces in each Region in your account. */
    createWorkspace: bindOperation(createWorkspaceOperation()),
    /** Deletes the alert manager definition from a workspace. Success means AWS accepted the request. */
    deleteAlertManagerDefinition: bindOperation(
      deleteAlertManagerDefinitionOperation(),
    ),
    /** Removes an anomaly detector from a workspace. This operation is idempotent. Success means AWS accepted the request. */
    deleteAnomalyDetector: bindOperation(deleteAnomalyDetectorOperation()),
    /** Deletes the rules and alerting logging configuration for a workspace. Success means AWS accepted the request. */
    deleteLoggingConfiguration: bindOperation(
      deleteLoggingConfigurationOperation(),
    ),
    /** Deletes the query logging configuration for the specified workspace. Success means AWS accepted the request. */
    deleteQueryLoggingConfiguration: bindOperation(
      deleteQueryLoggingConfigurationOperation(),
    ),
    /** Deletes the resource-based policy attached to an Amazon Managed Service for Prometheus workspace. Success means AWS accepted the request. */
    deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
    /** Deletes one rule groups namespace and its associated rule groups definition. Success means AWS accepted the request. */
    deleteRuleGroupsNamespace: bindOperation(
      deleteRuleGroupsNamespaceOperation(),
    ),
    /** The DeleteScraper operation deletes one scraper, and stops any metrics collection that the scraper performs. */
    deleteScraper: bindOperation(deleteScraperOperation()),
    /** Deletes the logging configuration for a Amazon Managed Service for Prometheus scraper. Success means AWS accepted the request. */
    deleteScraperLoggingConfiguration: bindOperation(
      deleteScraperLoggingConfigurationOperation(),
    ),
    /** Deletes an existing workspace. Success means AWS accepted the request. */
    deleteWorkspace: bindOperation(deleteWorkspaceOperation()),
    /** Retrieves the full information about the alert manager definition for a workspace. */
    describeAlertManagerDefinition: bindOperation(
      describeAlertManagerDefinitionOperation(),
    ),
    /** Retrieves detailed information about a specific anomaly detector, including its status and configuration. */
    describeAnomalyDetector: bindOperation(describeAnomalyDetectorOperation()),
    /** Returns complete information about the current rules and alerting logging configuration of the workspace. */
    describeLoggingConfiguration: bindOperation(
      describeLoggingConfigurationOperation(),
    ),
    /** Retrieves the details of the query logging configuration for the specified workspace. */
    describeQueryLoggingConfiguration: bindOperation(
      describeQueryLoggingConfigurationOperation(),
    ),
    /** Returns information about the resource-based policy attached to an Amazon Managed Service for Prometheus workspace. */
    describeResourcePolicy: bindOperation(describeResourcePolicyOperation()),
    /** Returns complete information about one rule groups namespace. To retrieve a list of rule groups namespaces, use ListRuleGroupsNamespaces. */
    describeRuleGroupsNamespace: bindOperation(
      describeRuleGroupsNamespaceOperation(),
    ),
    /** The DescribeScraper operation displays information about an existing scraper. */
    describeScraper: bindOperation(describeScraperOperation()),
    /** Describes the logging configuration for a Amazon Managed Service for Prometheus scraper. */
    describeScraperLoggingConfiguration: bindOperation(
      describeScraperLoggingConfigurationOperation(),
    ),
    /** Returns information about an existing workspace. */
    describeWorkspace: bindOperation(describeWorkspaceOperation()),
    /** Use this operation to return information about the configuration of a workspace. The configuration details returned include workspace configuration status, label set limits, and retention period. */
    describeWorkspaceConfiguration: bindOperation(
      describeWorkspaceConfigurationOperation(),
    ),
    /** The GetDefaultScraperConfiguration operation returns the default scraper configuration used when Amazon EKS creates a scraper for you. */
    getDefaultScraperConfiguration: bindOperation(
      getDefaultScraperConfigurationOperation(),
    ),
    /** Returns a paginated list of anomaly detectors for a workspace with optional filtering by alias. This call returns one page. Use listAnomalyDetectorsPages to read subsequent pages. */
    listAnomalyDetectors: bindOperation(
      listAnomalyDetectorsOperationDefinition,
    ),
    /** Returns a list of rule groups namespaces in a workspace. This call returns one page. Use listRuleGroupsNamespacesPages to read subsequent pages. */
    listRuleGroupsNamespaces: bindOperation(
      listRuleGroupsNamespacesOperationDefinition,
    ),
    /** The ListScrapers operation lists all of the scrapers in your account. This includes scrapers being created or deleted. You can optionally filter the returned list. This call returns one page. Use listScrapersPages to read subsequent pages. */
    listScrapers: bindOperation(listScrapersOperationDefinition),
    /** The ListTagsForResource operation returns the tags that are associated with an Amazon Managed Service for Prometheus resource. Currently, the only resources that can be tagged are scrapers, workspaces, and rule groups namespaces. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Lists all of the Amazon Managed Service for Prometheus workspaces in your account. This includes workspaces being created or deleted. This call returns one page. Use listWorkspacesPages to read subsequent pages. */
    listWorkspaces: bindOperation(listWorkspacesOperationDefinition),
    /** Updates an existing alert manager definition in a workspace. If the workspace does not already have an alert manager definition, don't use this operation to create it. Instead, use CreateAlertManagerDefinition. */
    putAlertManagerDefinition: bindOperation(
      putAlertManagerDefinitionOperation(),
    ),
    /** When you call PutAnomalyDetector, the operation creates a new anomaly detector if one doesn't exist, or updates an existing one. Each call to this operation triggers a complete retraining of the detector, which includes querying the minimum required samples and backfilling the detector with historical data. This process occurs regardless of whether you're making a minor change like updating the evaluation interval or making more substantial modifications. The operation serves as the single method for creating, updating, and retraining anomaly detectors. */
    putAnomalyDetector: bindOperation(putAnomalyDetectorOperation()),
    /** Creates or updates a resource-based policy for an Amazon Managed Service for Prometheus workspace. Use resource-based policies to grant permissions to other AWS accounts or services to access your workspace. */
    putResourcePolicy: bindOperation(putResourcePolicyOperation()),
    /** Updates an existing rule groups namespace within a workspace. A rule groups namespace is associated with exactly one rules file. A workspace can have multiple rule groups namespaces. */
    putRuleGroupsNamespace: bindOperation(putRuleGroupsNamespaceOperation()),
    /** The TagResource operation associates tags with an Amazon Managed Service for Prometheus resource. The only resources that can be tagged are rule groups namespaces, scrapers, and workspaces. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes the specified tags from an Amazon Managed Service for Prometheus resource. The only resources that can be tagged are rule groups namespaces, scrapers, and workspaces. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Updates the log group ARN or the workspace ID of the current rules and alerting logging configuration. */
    updateLoggingConfiguration: bindOperation(
      updateLoggingConfigurationOperation(),
    ),
    /** Updates the query logging configuration for the specified workspace. */
    updateQueryLoggingConfiguration: bindOperation(
      updateQueryLoggingConfigurationOperation(),
    ),
    /** Updates an existing scraper. */
    updateScraper: bindOperation(updateScraperOperation()),
    /** Updates the logging configuration for a Amazon Managed Service for Prometheus scraper. */
    updateScraperLoggingConfiguration: bindOperation(
      updateScraperLoggingConfigurationOperation(),
    ),
    /** Updates the alias of an existing workspace. Success means AWS accepted the request. */
    updateWorkspaceAlias: bindOperation(updateWorkspaceAliasOperation()),
    /** Use this operation to create or update the label sets, label set limits, and retention period of a workspace. */
    updateWorkspaceConfiguration: bindOperation(
      updateWorkspaceConfigurationOperation(),
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listAnomalyDetectorsPages: bindOperationPages(
      listAnomalyDetectorsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listRuleGroupsNamespacesPages: bindOperationPages(
      listRuleGroupsNamespacesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listScrapersPages: bindOperationPages(listScrapersOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listWorkspacesPages: bindOperationPages(listWorkspacesOperationDefinition),
  };
});
