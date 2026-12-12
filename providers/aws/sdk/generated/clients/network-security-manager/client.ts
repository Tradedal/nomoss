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
  CreateDeploymentInput as Schemas_CreateDeploymentInput,
  CreateDeploymentResponseContent as Schemas_CreateDeploymentResponseContent,
  CreateDeploymentSnapshotInput as Schemas_CreateDeploymentSnapshotInput,
  CreateDeploymentSnapshotResponseContent as Schemas_CreateDeploymentSnapshotResponseContent,
  CreatePolicyInput as Schemas_CreatePolicyInput,
  CreatePolicyResponseContent as Schemas_CreatePolicyResponseContent,
  CreatePolicySnapshotInput as Schemas_CreatePolicySnapshotInput,
  CreatePolicySnapshotResponseContent as Schemas_CreatePolicySnapshotResponseContent,
  CreateRuleInput as Schemas_CreateRuleInput,
  CreateRuleResponseContent as Schemas_CreateRuleResponseContent,
  CreateRuleSnapshotInput as Schemas_CreateRuleSnapshotInput,
  CreateRuleSnapshotResponseContent as Schemas_CreateRuleSnapshotResponseContent,
  CreateScopeInput as Schemas_CreateScopeInput,
  CreateScopeResponseContent as Schemas_CreateScopeResponseContent,
  CreateScopeSnapshotInput as Schemas_CreateScopeSnapshotInput,
  CreateScopeSnapshotResponseContent as Schemas_CreateScopeSnapshotResponseContent,
  CreateTemplateInput as Schemas_CreateTemplateInput,
  CreateTemplateResponseContent as Schemas_CreateTemplateResponseContent,
  CreateTemplateSnapshotInput as Schemas_CreateTemplateSnapshotInput,
  CreateTemplateSnapshotResponseContent as Schemas_CreateTemplateSnapshotResponseContent,
  DeleteAdminAccountRequest as Schemas_DeleteAdminAccountRequest,
  DeleteDeploymentInput as Schemas_DeleteDeploymentInput,
  DeletePolicyInput as Schemas_DeletePolicyInput,
  DeleteRuleInput as Schemas_DeleteRuleInput,
  DeleteScopeInput as Schemas_DeleteScopeInput,
  DeleteTemplateInput as Schemas_DeleteTemplateInput,
  GenerateRuleConfigurationRequest as Schemas_GenerateRuleConfigurationRequest,
  GenerateRuleConfigurationResponseContent as Schemas_GenerateRuleConfigurationResponseContent,
  GetAdminAccountRequest as Schemas_GetAdminAccountRequest,
  GetAdminAccountResponseContent as Schemas_GetAdminAccountResponseContent,
  GetDeploymentInput as Schemas_GetDeploymentInput,
  GetDeploymentResponseContent as Schemas_GetDeploymentResponseContent,
  GetPolicyInput as Schemas_GetPolicyInput,
  GetPolicyResponseContent as Schemas_GetPolicyResponseContent,
  GetRuleInput as Schemas_GetRuleInput,
  GetRuleResponseContent as Schemas_GetRuleResponseContent,
  GetScopeInput as Schemas_GetScopeInput,
  GetScopeResponseContent as Schemas_GetScopeResponseContent,
  GetTemplateInput as Schemas_GetTemplateInput,
  GetTemplateResponseContent as Schemas_GetTemplateResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListAdminAccountsRequest as Schemas_ListAdminAccountsRequest,
  ListAdminAccountsResponseContent as Schemas_ListAdminAccountsResponseContent,
  ListAggregateResourceSynchronizationStatusesInput as Schemas_ListAggregateResourceSynchronizationStatusesInput,
  ListAggregateResourceSynchronizationStatusesResponseContent as Schemas_ListAggregateResourceSynchronizationStatusesResponseContent,
  ListDeploymentSnapshotsInput as Schemas_ListDeploymentSnapshotsInput,
  ListDeploymentSnapshotsResponseContent as Schemas_ListDeploymentSnapshotsResponseContent,
  ListDeploymentsInput as Schemas_ListDeploymentsInput,
  ListDeploymentsResponseContent as Schemas_ListDeploymentsResponseContent,
  ListPoliciesInput as Schemas_ListPoliciesInput,
  ListPoliciesResponseContent as Schemas_ListPoliciesResponseContent,
  ListPolicySnapshotsInput as Schemas_ListPolicySnapshotsInput,
  ListPolicySnapshotsResponseContent as Schemas_ListPolicySnapshotsResponseContent,
  ListResourceAssociationsInput as Schemas_ListResourceAssociationsInput,
  ListResourceAssociationsResponseContent as Schemas_ListResourceAssociationsResponseContent,
  ListResourceSynchronizationStatusesInput as Schemas_ListResourceSynchronizationStatusesInput,
  ListResourceSynchronizationStatusesResponseContent as Schemas_ListResourceSynchronizationStatusesResponseContent,
  ListRuleSnapshotsInput as Schemas_ListRuleSnapshotsInput,
  ListRuleSnapshotsResponseContent as Schemas_ListRuleSnapshotsResponseContent,
  ListRulesInput as Schemas_ListRulesInput,
  ListRulesResponseContent as Schemas_ListRulesResponseContent,
  ListScopeSnapshotsInput as Schemas_ListScopeSnapshotsInput,
  ListScopeSnapshotsResponseContent as Schemas_ListScopeSnapshotsResponseContent,
  ListScopesInput as Schemas_ListScopesInput,
  ListScopesResponseContent as Schemas_ListScopesResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ListTemplateSnapshotsInput as Schemas_ListTemplateSnapshotsInput,
  ListTemplateSnapshotsResponseContent as Schemas_ListTemplateSnapshotsResponseContent,
  ListTemplatesInput as Schemas_ListTemplatesInput,
  ListTemplatesResponseContent as Schemas_ListTemplatesResponseContent,
  PutAdminAccountRequest as Schemas_PutAdminAccountRequest,
  PutAdminAccountResponseContent as Schemas_PutAdminAccountResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  ServiceUnavailableException as Schemas_ServiceUnavailableException,
  TagPolicyViolationException as Schemas_TagPolicyViolationException,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateDeploymentInput as Schemas_UpdateDeploymentInput,
  UpdateDeploymentResponseContent as Schemas_UpdateDeploymentResponseContent,
  UpdatePolicyInput as Schemas_UpdatePolicyInput,
  UpdatePolicyResponseContent as Schemas_UpdatePolicyResponseContent,
  UpdateRuleInput as Schemas_UpdateRuleInput,
  UpdateRuleResponseContent as Schemas_UpdateRuleResponseContent,
  UpdateScopeInput as Schemas_UpdateScopeInput,
  UpdateScopeResponseContent as Schemas_UpdateScopeResponseContent,
  UpdateTemplateInput as Schemas_UpdateTemplateInput,
  UpdateTemplateResponseContent as Schemas_UpdateTemplateResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const networkSecurityManagerService: AwsServiceDefinition = {
  service: "com.amazonaws.networksecuritymanager#PiccoloCustomerAPIService",
  version: "2025-10-30",
  protocol: "restJson1",
  signingName: "network-security-manager",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://network-security-manager.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://network-security-manager.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://network-security-manager.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://network-security-manager.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://network-security-manager.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://network-security-manager.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://network-security-manager-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://network-security-manager-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://network-security-manager-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://network-security-manager-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://network-security-manager-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://network-security-manager-fips.{region}.api.amazonwebservices.eu",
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

const networkSecurityManagerErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const networkSecurityManagerErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const networkSecurityManagerErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const networkSecurityManagerErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const networkSecurityManagerErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: {},
  schema: Schemas_ServiceUnavailableException,
};

const networkSecurityManagerErrorTagPolicyViolationException = {
  name: "TagPolicyViolationException",
  retryable: null,
  schema: Schemas_TagPolicyViolationException,
};

const networkSecurityManagerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const networkSecurityManagerErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const networkSecurityManagerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const createDeploymentOperation = () =>
  ({
    name: "CreateDeployment",
    method: "POST",
    path: "/deployments",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateDeploymentInput.mapFields(
        FxStruct_pick([
          "deploymentConfiguration",
          "clientToken",
          "isPublished",
          "deploymentDescription",
          "associatedPolicyList",
          "deploymentName",
          "associatedScopeList",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateDeploymentInput,
    output: Schemas_CreateDeploymentResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorServiceUnavailableException,
      networkSecurityManagerErrorTagPolicyViolationException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const createDeploymentSnapshotOperation = () =>
  ({
    name: "CreateDeploymentSnapshot",
    method: "POST",
    path: "/deployments/:deploymentIdentifier/snapshots",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateDeploymentSnapshotInput.mapFields(
        FxStruct_pick(["deploymentIdentifier"]),
      ),
      payload: Schemas_CreateDeploymentSnapshotInput.mapFields(
        FxStruct_pick(["clientToken", "tags"]),
      ),
    },
    input: Schemas_CreateDeploymentSnapshotInput,
    output: Schemas_CreateDeploymentSnapshotResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const createPolicyOperation = () =>
  ({
    name: "CreatePolicy",
    method: "POST",
    path: "/policies",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreatePolicyInput.mapFields(
        FxStruct_pick([
          "policyDescription",
          "policyName",
          "associatedTemplateAndRuleList",
          "clientToken",
          "isPublished",
          "priority",
          "firewallType",
          "policyConfiguration",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreatePolicyInput,
    output: Schemas_CreatePolicyResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorServiceUnavailableException,
      networkSecurityManagerErrorTagPolicyViolationException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const createPolicySnapshotOperation = () =>
  ({
    name: "CreatePolicySnapshot",
    method: "POST",
    path: "/policies/:policyIdentifier/snapshots",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreatePolicySnapshotInput.mapFields(
        FxStruct_pick(["policyIdentifier"]),
      ),
      payload: Schemas_CreatePolicySnapshotInput.mapFields(
        FxStruct_pick(["clientToken", "tags"]),
      ),
    },
    input: Schemas_CreatePolicySnapshotInput,
    output: Schemas_CreatePolicySnapshotResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const createRuleOperation = () =>
  ({
    name: "CreateRule",
    method: "POST",
    path: "/rules",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateRuleInput.mapFields(
        FxStruct_pick([
          "configuration",
          "clientToken",
          "isPublished",
          "ruleType",
          "ruleName",
          "firewallType",
          "ruleDescription",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateRuleInput,
    output: Schemas_CreateRuleResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorServiceUnavailableException,
      networkSecurityManagerErrorTagPolicyViolationException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const createRuleSnapshotOperation = () =>
  ({
    name: "CreateRuleSnapshot",
    method: "POST",
    path: "/rules/:ruleIdentifier/snapshots",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateRuleSnapshotInput.mapFields(
        FxStruct_pick(["ruleIdentifier"]),
      ),
      payload: Schemas_CreateRuleSnapshotInput.mapFields(
        FxStruct_pick(["clientToken", "tags"]),
      ),
    },
    input: Schemas_CreateRuleSnapshotInput,
    output: Schemas_CreateRuleSnapshotResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const createScopeOperation = () =>
  ({
    name: "CreateScope",
    method: "POST",
    path: "/scopes",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateScopeInput.mapFields(
        FxStruct_pick([
          "clientToken",
          "isPublished",
          "scopeName",
          "scopeConfiguration",
          "scopeDescription",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateScopeInput,
    output: Schemas_CreateScopeResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorServiceUnavailableException,
      networkSecurityManagerErrorTagPolicyViolationException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const createScopeSnapshotOperation = () =>
  ({
    name: "CreateScopeSnapshot",
    method: "POST",
    path: "/scopes/:scopeIdentifier/snapshots",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateScopeSnapshotInput.mapFields(
        FxStruct_pick(["scopeIdentifier"]),
      ),
      payload: Schemas_CreateScopeSnapshotInput.mapFields(
        FxStruct_pick(["clientToken", "tags"]),
      ),
    },
    input: Schemas_CreateScopeSnapshotInput,
    output: Schemas_CreateScopeSnapshotResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const createTemplateOperation = () =>
  ({
    name: "CreateTemplate",
    method: "POST",
    path: "/templates",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      payload: Schemas_CreateTemplateInput.mapFields(
        FxStruct_pick([
          "templateName",
          "clientToken",
          "isPublished",
          "templateDescription",
          "firewallType",
          "associatedRuleList",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateTemplateInput,
    output: Schemas_CreateTemplateResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorServiceUnavailableException,
      networkSecurityManagerErrorTagPolicyViolationException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const createTemplateSnapshotOperation = () =>
  ({
    name: "CreateTemplateSnapshot",
    method: "POST",
    path: "/templates/:templateIdentifier/snapshots",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 201,
    },
    requestFields: {
      params: Schemas_CreateTemplateSnapshotInput.mapFields(
        FxStruct_pick(["templateIdentifier"]),
      ),
      payload: Schemas_CreateTemplateSnapshotInput.mapFields(
        FxStruct_pick(["clientToken", "tags"]),
      ),
    },
    input: Schemas_CreateTemplateSnapshotInput,
    output: Schemas_CreateTemplateSnapshotResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const deleteAdminAccountOperation = () =>
  ({
    name: "DeleteAdminAccount",
    method: "DELETE",
    path: "/admin-account/:accountId",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteAdminAccountRequest.mapFields(
        FxStruct_pick(["accountId"]),
      ),
    },
    input: Schemas_DeleteAdminAccountRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const deleteDeploymentOperation = () =>
  ({
    name: "DeleteDeployment",
    method: "DELETE",
    path: "/deployments/:deploymentIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteDeploymentInput.mapFields(
        FxStruct_pick(["deploymentIdentifier"]),
      ),
    },
    input: Schemas_DeleteDeploymentInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const deletePolicyOperation = () =>
  ({
    name: "DeletePolicy",
    method: "DELETE",
    path: "/policies/:policyIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeletePolicyInput.mapFields(
        FxStruct_pick(["policyIdentifier"]),
      ),
    },
    input: Schemas_DeletePolicyInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const deleteRuleOperation = () =>
  ({
    name: "DeleteRule",
    method: "DELETE",
    path: "/rules/:ruleIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteRuleInput.mapFields(
        FxStruct_pick(["ruleIdentifier"]),
      ),
    },
    input: Schemas_DeleteRuleInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const deleteScopeOperation = () =>
  ({
    name: "DeleteScope",
    method: "DELETE",
    path: "/scopes/:scopeIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteScopeInput.mapFields(
        FxStruct_pick(["scopeIdentifier"]),
      ),
    },
    input: Schemas_DeleteScopeInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const deleteTemplateOperation = () =>
  ({
    name: "DeleteTemplate",
    method: "DELETE",
    path: "/templates/:templateIdentifier",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_DeleteTemplateInput.mapFields(
        FxStruct_pick(["templateIdentifier"]),
      ),
    },
    input: Schemas_DeleteTemplateInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const generateRuleConfigurationOperation = () =>
  ({
    name: "GenerateRuleConfiguration",
    method: "POST",
    path: "/GenerateRuleConfiguration",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_GenerateRuleConfigurationRequest.mapFields(
        FxStruct_pick([
          "clientToken",
          "ruleFirewallType",
          "ruleType",
          "currentConfiguration",
          "prompt",
          "wafConfigDataType",
        ]),
      ),
    },
    input: Schemas_GenerateRuleConfigurationRequest,
    output: Schemas_GenerateRuleConfigurationResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const getAdminAccountOperation = () =>
  ({
    name: "GetAdminAccount",
    method: "GET",
    path: "/admin-account/:accountId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetAdminAccountRequest.mapFields(
        FxStruct_pick(["accountId"]),
      ),
    },
    input: Schemas_GetAdminAccountRequest,
    output: Schemas_GetAdminAccountResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const getDeploymentOperation = () =>
  ({
    name: "GetDeployment",
    method: "GET",
    path: "/deployments/:deploymentIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetDeploymentInput.mapFields(
        FxStruct_pick(["deploymentIdentifier"]),
      ),
    },
    input: Schemas_GetDeploymentInput,
    output: Schemas_GetDeploymentResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const getPolicyOperation = () =>
  ({
    name: "GetPolicy",
    method: "GET",
    path: "/policies/:policyIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPolicyInput.mapFields(
        FxStruct_pick(["policyIdentifier"]),
      ),
    },
    input: Schemas_GetPolicyInput,
    output: Schemas_GetPolicyResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const getRuleOperation = () =>
  ({
    name: "GetRule",
    method: "GET",
    path: "/rules/:ruleIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRuleInput.mapFields(FxStruct_pick(["ruleIdentifier"])),
    },
    input: Schemas_GetRuleInput,
    output: Schemas_GetRuleResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const getScopeOperation = () =>
  ({
    name: "GetScope",
    method: "GET",
    path: "/scopes/:scopeIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetScopeInput.mapFields(
        FxStruct_pick(["scopeIdentifier"]),
      ),
    },
    input: Schemas_GetScopeInput,
    output: Schemas_GetScopeResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const getTemplateOperation = () =>
  ({
    name: "GetTemplate",
    method: "GET",
    path: "/templates/:templateIdentifier",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetTemplateInput.mapFields(
        FxStruct_pick(["templateIdentifier"]),
      ),
    },
    input: Schemas_GetTemplateInput,
    output: Schemas_GetTemplateResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const listAdminAccountsOperation = () =>
  ({
    name: "ListAdminAccounts",
    method: "GET",
    path: "/admin-accounts",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListAdminAccountsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListAdminAccountsRequest,
    output: Schemas_ListAdminAccountsResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const listAggregateResourceSynchronizationStatusesOperation = () =>
  ({
    name: "ListAggregateResourceSynchronizationStatuses",
    method: "GET",
    path: "/aggregate-sync-statuses",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query:
        Schemas_ListAggregateResourceSynchronizationStatusesInput.mapFields(
          FxStruct_pick(["maxResults", "nextToken", "synchronizationStatus"]),
        ),
    },
    input: Schemas_ListAggregateResourceSynchronizationStatusesInput,
    output: Schemas_ListAggregateResourceSynchronizationStatusesResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const listDeploymentSnapshotsOperation = () =>
  ({
    name: "ListDeploymentSnapshots",
    method: "GET",
    path: "/deployments/:deploymentIdentifier/snapshots",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListDeploymentSnapshotsInput.mapFields(
        FxStruct_pick(["deploymentIdentifier"]),
      ),
      query: Schemas_ListDeploymentSnapshotsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListDeploymentSnapshotsInput,
    output: Schemas_ListDeploymentSnapshotsResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const listDeploymentsOperation = () =>
  ({
    name: "ListDeployments",
    method: "GET",
    path: "/deployments",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListDeploymentsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: Schemas_ListDeploymentsInput,
    output: Schemas_ListDeploymentsResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const listPoliciesOperation = () =>
  ({
    name: "ListPolicies",
    method: "GET",
    path: "/policies",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPoliciesInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: Schemas_ListPoliciesInput,
    output: Schemas_ListPoliciesResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const listPolicySnapshotsOperation = () =>
  ({
    name: "ListPolicySnapshots",
    method: "GET",
    path: "/policies/:policyIdentifier/snapshots",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListPolicySnapshotsInput.mapFields(
        FxStruct_pick(["policyIdentifier"]),
      ),
      query: Schemas_ListPolicySnapshotsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListPolicySnapshotsInput,
    output: Schemas_ListPolicySnapshotsResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const listResourceAssociationsOperation = () =>
  ({
    name: "ListResourceAssociations",
    method: "GET",
    path: "/resource-associations",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListResourceAssociationsInput.mapFields(
        FxStruct_pick(["resourceIdentifier", "maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListResourceAssociationsInput,
    output: Schemas_ListResourceAssociationsResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const listResourceSynchronizationStatusesOperation = () =>
  ({
    name: "ListResourceSynchronizationStatuses",
    method: "GET",
    path: "/resource-sync-statuses",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListResourceSynchronizationStatusesInput.mapFields(
        FxStruct_pick([
          "maxResults",
          "nextToken",
          "synchronizationStatus",
          "deploymentIdentifier",
        ]),
      ),
    },
    input: Schemas_ListResourceSynchronizationStatusesInput,
    output: Schemas_ListResourceSynchronizationStatusesResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const listRuleSnapshotsOperation = () =>
  ({
    name: "ListRuleSnapshots",
    method: "GET",
    path: "/rules/:ruleIdentifier/snapshots",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRuleSnapshotsInput.mapFields(
        FxStruct_pick(["ruleIdentifier"]),
      ),
      query: Schemas_ListRuleSnapshotsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListRuleSnapshotsInput,
    output: Schemas_ListRuleSnapshotsResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const listRulesOperation = () =>
  ({
    name: "ListRules",
    method: "GET",
    path: "/rules",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListRulesInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: Schemas_ListRulesInput,
    output: Schemas_ListRulesResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const listScopeSnapshotsOperation = () =>
  ({
    name: "ListScopeSnapshots",
    method: "GET",
    path: "/scopes/:scopeIdentifier/snapshots",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListScopeSnapshotsInput.mapFields(
        FxStruct_pick(["scopeIdentifier"]),
      ),
      query: Schemas_ListScopeSnapshotsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListScopeSnapshotsInput,
    output: Schemas_ListScopeSnapshotsResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const listScopesOperation = () =>
  ({
    name: "ListScopes",
    method: "GET",
    path: "/scopes",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListScopesInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: Schemas_ListScopesInput,
    output: Schemas_ListScopesResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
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
      params: Schemas_ListTagsForResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const listTemplateSnapshotsOperation = () =>
  ({
    name: "ListTemplateSnapshots",
    method: "GET",
    path: "/templates/:templateIdentifier/snapshots",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListTemplateSnapshotsInput.mapFields(
        FxStruct_pick(["templateIdentifier"]),
      ),
      query: Schemas_ListTemplateSnapshotsInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken"]),
      ),
    },
    input: Schemas_ListTemplateSnapshotsInput,
    output: Schemas_ListTemplateSnapshotsResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const listTemplatesOperation = () =>
  ({
    name: "ListTemplates",
    method: "GET",
    path: "/templates",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListTemplatesInput.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: Schemas_ListTemplatesInput,
    output: Schemas_ListTemplatesResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const putAdminAccountOperation = () =>
  ({
    name: "PutAdminAccount",
    method: "PUT",
    path: "/admin-account",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_PutAdminAccountRequest.mapFields(
        FxStruct_pick(["accountId", "adminScope", "priority"]),
      ),
    },
    input: Schemas_PutAdminAccountRequest,
    output: Schemas_PutAdminAccountResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorServiceUnavailableException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorTagPolicyViolationException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/:resourceArn",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceInput.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(204),
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorTagPolicyViolationException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const updateDeploymentOperation = () =>
  ({
    name: "UpdateDeployment",
    method: "PATCH",
    path: "/deployments/:deploymentIdentifier",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateDeploymentInput.mapFields(
        FxStruct_pick(["deploymentIdentifier"]),
      ),
      payload: Schemas_UpdateDeploymentInput.mapFields(
        FxStruct_pick([
          "deploymentConfiguration",
          "updateToken",
          "isPublished",
          "clientToken",
          "deploymentDescription",
          "associatedPolicyList",
          "associatedScopeList",
        ]),
      ),
    },
    input: Schemas_UpdateDeploymentInput,
    output: Schemas_UpdateDeploymentResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const updatePolicyOperation = () =>
  ({
    name: "UpdatePolicy",
    method: "PATCH",
    path: "/policies/:policyIdentifier",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdatePolicyInput.mapFields(
        FxStruct_pick(["policyIdentifier"]),
      ),
      payload: Schemas_UpdatePolicyInput.mapFields(
        FxStruct_pick([
          "policyDescription",
          "updateToken",
          "associatedTemplateAndRuleList",
          "isPublished",
          "clientToken",
          "priority",
          "policyConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdatePolicyInput,
    output: Schemas_UpdatePolicyResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const updateRuleOperation = () =>
  ({
    name: "UpdateRule",
    method: "PATCH",
    path: "/rules/:ruleIdentifier",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateRuleInput.mapFields(
        FxStruct_pick(["ruleIdentifier"]),
      ),
      payload: Schemas_UpdateRuleInput.mapFields(
        FxStruct_pick([
          "updateToken",
          "configuration",
          "isPublished",
          "clientToken",
          "ruleType",
          "ruleDescription",
        ]),
      ),
    },
    input: Schemas_UpdateRuleInput,
    output: Schemas_UpdateRuleResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const updateScopeOperation = () =>
  ({
    name: "UpdateScope",
    method: "PATCH",
    path: "/scopes/:scopeIdentifier",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateScopeInput.mapFields(
        FxStruct_pick(["scopeIdentifier"]),
      ),
      payload: Schemas_UpdateScopeInput.mapFields(
        FxStruct_pick([
          "updateToken",
          "isPublished",
          "clientToken",
          "scopeConfiguration",
          "scopeDescription",
        ]),
      ),
    },
    input: Schemas_UpdateScopeInput,
    output: Schemas_UpdateScopeResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const updateTemplateOperation = () =>
  ({
    name: "UpdateTemplate",
    method: "PATCH",
    path: "/templates/:templateIdentifier",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateTemplateInput.mapFields(
        FxStruct_pick(["templateIdentifier"]),
      ),
      payload: Schemas_UpdateTemplateInput.mapFields(
        FxStruct_pick([
          "updateToken",
          "isPublished",
          "clientToken",
          "templateDescription",
          "associatedRuleList",
        ]),
      ),
    },
    input: Schemas_UpdateTemplateInput,
    output: Schemas_UpdateTemplateResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

/** Creates a deployment. A deployment applies one or more policies to the accounts and resources selected by a scope. Use isPublished to create the deployment in published (ACTIVE) or draft (DRAFT) state. The response includes coverage information and any warnings about the deployment. */
export const makeCreateDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      createDeploymentOperation(),
    ),
  );

/** Creates a snapshot of the current published version of the specified deployment. */
export const makeCreateDeploymentSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      createDeploymentSnapshotOperation(),
    ),
  );

/** Creates a policy. A policy combines templates and rules with enforcement settings for a firewall type, such as AWS WAF or AWS Shield Advanced. Use isPublished to create the policy in published (ACTIVE) or draft (DRAFT) state. */
export const makeCreatePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(createPolicyOperation()),
  );

/** Creates a snapshot of the current published version of the specified policy. */
export const makeCreatePolicySnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      createPolicySnapshotOperation(),
    ),
  );

/** Creates a rule. A rule defines a network security configuration to enforce, such as an AWS WAF rule group or configuration data. Use isPublished to create the rule in published (ACTIVE) or draft (DRAFT) state. */
export const makeCreateRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(createRuleOperation()),
  );

/** Creates a snapshot of the current published version of the specified rule. A snapshot is an immutable, versioned copy that other resources can reference. */
export const makeCreateRuleSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      createRuleSnapshotOperation(),
    ),
  );

/** Creates a scope. A scope selects the accounts and resources that a deployment applies to. Use isPublished to create the scope in published (ACTIVE) or draft (DRAFT) state. */
export const makeCreateScope = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(createScopeOperation()),
  );

/** Creates a snapshot of the current published version of the specified scope. */
export const makeCreateScopeSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      createScopeSnapshotOperation(),
    ),
  );

/** Creates a template. A template groups one or more rules to simplify reuse across policies. You can also associate rules with a policy directly, without a template. Use isPublished to create the template in published (ACTIVE) or draft (DRAFT) state. */
export const makeCreateTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(createTemplateOperation()),
  );

/** Creates a snapshot of the current published version of the specified template. */
export const makeCreateTemplateSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      createTemplateSnapshotOperation(),
    ),
  );

/** Removes the specified AWS Network Security Manager administrator account. Success means AWS accepted the request. */
export const makeDeleteAdminAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      deleteAdminAccountOperation(),
    ),
  );

/** Deletes the specified deployment. Success means AWS accepted the request. */
export const makeDeleteDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      deleteDeploymentOperation(),
    ),
  );

/** Deletes the specified policy. Success means AWS accepted the request. */
export const makeDeletePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(deletePolicyOperation()),
  );

/** Deletes the specified rule. Success means AWS accepted the request. */
export const makeDeleteRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(deleteRuleOperation()),
  );

/** Deletes the specified scope. Success means AWS accepted the request. */
export const makeDeleteScope = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(deleteScopeOperation()),
  );

/** Deletes the specified template. Success means AWS accepted the request. */
export const makeDeleteTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(deleteTemplateOperation()),
  );

/** Generates a rule configuration from a natural-language description. Provide a prompt along with the rule's firewall type and rule type. The service returns a configuration that you can use when you create or update a rule. If you also provide an existing configuration, the service edits that configuration instead of generating a new one. */
export const makeGenerateRuleConfiguration = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      generateRuleConfigurationOperation(),
    ),
  );

/** Retrieves the details of the specified AWS Network Security Manager administrator account. */
export const makeGetAdminAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      getAdminAccountOperation(),
    ),
  );

/** Retrieves the details of the specified deployment, including coverage information and any warnings. */
export const makeGetDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(getDeploymentOperation()),
  );

/** Retrieves the details of the specified policy. */
export const makeGetPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(getPolicyOperation()),
  );

/** Retrieves the details of the specified rule. */
export const makeGetRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(getRuleOperation()),
  );

/** Retrieves the details of the specified scope. */
export const makeGetScope = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(getScopeOperation()),
  );

/** Retrieves the details of the specified template. */
export const makeGetTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(getTemplateOperation()),
  );

/** Lists the AWS Network Security Manager administrator accounts in the organization. This call returns one page. Use listAdminAccountsPages to read subsequent pages. */
export const makeListAdminAccounts = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listAdminAccountsOperation(),
    ),
  );

/** Lists the aggregated synchronization statuses of resources across the deployments in your administrator account. You can filter the results by synchronization status and page through them. This call returns one page. Use listAggregateResourceSynchronizationStatusesPages to read subsequent pages. */
export const makeListAggregateResourceSynchronizationStatuses = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listAggregateResourceSynchronizationStatusesOperation(),
    ),
  );

/** Lists the snapshots of the specified deployment. This call returns one page. Use listDeploymentSnapshotsPages to read subsequent pages. */
export const makeListDeploymentSnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listDeploymentSnapshotsOperation(),
    ),
  );

/** Lists the deployments in the account. You can filter the results by status and page through them using maxResults and nextToken. This call returns one page. Use listDeploymentsPages to read subsequent pages. */
export const makeListDeployments = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listDeploymentsOperation(),
    ),
  );

/** Lists the policies in the account. You can filter the results by status and page through them using maxResults and nextToken. This call returns one page. Use listPoliciesPages to read subsequent pages. */
export const makeListPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(listPoliciesOperation()),
  );

/** Lists the snapshots of the specified policy. This call returns one page. Use listPolicySnapshotsPages to read subsequent pages. */
export const makeListPolicySnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listPolicySnapshotsOperation(),
    ),
  );

/** Lists the resources associated with the specified resource. This call returns one page. Use listResourceAssociationsPages to read subsequent pages. */
export const makeListResourceAssociations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listResourceAssociationsOperation(),
    ),
  );

/** Lists the synchronization statuses of the resources covered by the specified deployment. You can filter the results by synchronization status and page through them. This call returns one page. Use listResourceSynchronizationStatusesPages to read subsequent pages. */
export const makeListResourceSynchronizationStatuses = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listResourceSynchronizationStatusesOperation(),
    ),
  );

/** Lists the snapshots of the specified rule. This call returns one page. Use listRuleSnapshotsPages to read subsequent pages. */
export const makeListRuleSnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listRuleSnapshotsOperation(),
    ),
  );

/** Lists the rules in the account. You can filter the results by status and page through them using maxResults and nextToken. This call returns one page. Use listRulesPages to read subsequent pages. */
export const makeListRules = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(listRulesOperation()),
  );

/** Lists the snapshots of the specified scope. This call returns one page. Use listScopeSnapshotsPages to read subsequent pages. */
export const makeListScopeSnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listScopeSnapshotsOperation(),
    ),
  );

/** Lists the scopes in the account. You can filter the results by status and page through them using maxResults and nextToken. This call returns one page. Use listScopesPages to read subsequent pages. */
export const makeListScopes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(listScopesOperation()),
  );

/** Lists the tags associated with the specified resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listTagsForResourceOperation(),
    ),
  );

/** Lists the snapshots of the specified template. This call returns one page. Use listTemplateSnapshotsPages to read subsequent pages. */
export const makeListTemplateSnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listTemplateSnapshotsOperation(),
    ),
  );

/** Lists the templates in the account. You can filter the results by status and page through them using maxResults and nextToken. This call returns one page. Use listTemplatesPages to read subsequent pages. */
export const makeListTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(listTemplatesOperation()),
  );

/** Sets the AWS account that serves as an AWS Network Security Manager administrator account, and optionally configures the scope of resources that the administrator can manage. */
export const makePutAdminAccount = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      putAdminAccountOperation(),
    ),
  );

/** Adds or overwrites the specified tags on the given resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(tagResourceOperation()),
  );

/** Removes the specified tags from the given resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(untagResourceOperation()),
  );

/** Updates the specified deployment. To prevent conflicting concurrent updates, provide the current updateToken. Use isPublished to publish the update or keep the deployment as a draft. */
export const makeUpdateDeployment = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      updateDeploymentOperation(),
    ),
  );

/** Updates the specified policy. To prevent conflicting concurrent updates, provide the current updateToken. Use isPublished to publish the update or keep the policy as a draft. */
export const makeUpdatePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(updatePolicyOperation()),
  );

/** Updates the specified rule. To prevent conflicting concurrent updates, provide the current updateToken. Use isPublished to publish the update or keep the rule as a draft. */
export const makeUpdateRule = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(updateRuleOperation()),
  );

/** Updates the specified scope. To prevent conflicting concurrent updates, provide the current updateToken. Use isPublished to publish the update or keep the scope as a draft. */
export const makeUpdateScope = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(updateScopeOperation()),
  );

/** Updates the specified template. To prevent conflicting concurrent updates, provide the current updateToken. Use isPublished to publish the update or keep the template as a draft. */
export const makeUpdateTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(updateTemplateOperation()),
  );

/** The makeNetworkSecurityManagerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeNetworkSecurityManagerClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(networkSecurityManagerService);
    const bindOperationPages = aws.bindOperationPages(
      networkSecurityManagerService,
    );
    const listAdminAccountsOperationDefinition = listAdminAccountsOperation();
    const listAggregateResourceSynchronizationStatusesOperationDefinition =
      listAggregateResourceSynchronizationStatusesOperation();
    const listDeploymentSnapshotsOperationDefinition =
      listDeploymentSnapshotsOperation();
    const listDeploymentsOperationDefinition = listDeploymentsOperation();
    const listPoliciesOperationDefinition = listPoliciesOperation();
    const listPolicySnapshotsOperationDefinition =
      listPolicySnapshotsOperation();
    const listResourceAssociationsOperationDefinition =
      listResourceAssociationsOperation();
    const listResourceSynchronizationStatusesOperationDefinition =
      listResourceSynchronizationStatusesOperation();
    const listRuleSnapshotsOperationDefinition = listRuleSnapshotsOperation();
    const listRulesOperationDefinition = listRulesOperation();
    const listScopeSnapshotsOperationDefinition = listScopeSnapshotsOperation();
    const listScopesOperationDefinition = listScopesOperation();
    const listTemplateSnapshotsOperationDefinition =
      listTemplateSnapshotsOperation();
    const listTemplatesOperationDefinition = listTemplatesOperation();
    return {
      /** Creates a deployment. A deployment applies one or more policies to the accounts and resources selected by a scope. Use isPublished to create the deployment in published (ACTIVE) or draft (DRAFT) state. The response includes coverage information and any warnings about the deployment. */
      createDeployment: bindOperation(createDeploymentOperation()),
      /** Creates a snapshot of the current published version of the specified deployment. */
      createDeploymentSnapshot: bindOperation(
        createDeploymentSnapshotOperation(),
      ),
      /** Creates a policy. A policy combines templates and rules with enforcement settings for a firewall type, such as AWS WAF or AWS Shield Advanced. Use isPublished to create the policy in published (ACTIVE) or draft (DRAFT) state. */
      createPolicy: bindOperation(createPolicyOperation()),
      /** Creates a snapshot of the current published version of the specified policy. */
      createPolicySnapshot: bindOperation(createPolicySnapshotOperation()),
      /** Creates a rule. A rule defines a network security configuration to enforce, such as an AWS WAF rule group or configuration data. Use isPublished to create the rule in published (ACTIVE) or draft (DRAFT) state. */
      createRule: bindOperation(createRuleOperation()),
      /** Creates a snapshot of the current published version of the specified rule. A snapshot is an immutable, versioned copy that other resources can reference. */
      createRuleSnapshot: bindOperation(createRuleSnapshotOperation()),
      /** Creates a scope. A scope selects the accounts and resources that a deployment applies to. Use isPublished to create the scope in published (ACTIVE) or draft (DRAFT) state. */
      createScope: bindOperation(createScopeOperation()),
      /** Creates a snapshot of the current published version of the specified scope. */
      createScopeSnapshot: bindOperation(createScopeSnapshotOperation()),
      /** Creates a template. A template groups one or more rules to simplify reuse across policies. You can also associate rules with a policy directly, without a template. Use isPublished to create the template in published (ACTIVE) or draft (DRAFT) state. */
      createTemplate: bindOperation(createTemplateOperation()),
      /** Creates a snapshot of the current published version of the specified template. */
      createTemplateSnapshot: bindOperation(createTemplateSnapshotOperation()),
      /** Removes the specified AWS Network Security Manager administrator account. Success means AWS accepted the request. */
      deleteAdminAccount: bindOperation(deleteAdminAccountOperation()),
      /** Deletes the specified deployment. Success means AWS accepted the request. */
      deleteDeployment: bindOperation(deleteDeploymentOperation()),
      /** Deletes the specified policy. Success means AWS accepted the request. */
      deletePolicy: bindOperation(deletePolicyOperation()),
      /** Deletes the specified rule. Success means AWS accepted the request. */
      deleteRule: bindOperation(deleteRuleOperation()),
      /** Deletes the specified scope. Success means AWS accepted the request. */
      deleteScope: bindOperation(deleteScopeOperation()),
      /** Deletes the specified template. Success means AWS accepted the request. */
      deleteTemplate: bindOperation(deleteTemplateOperation()),
      /** Generates a rule configuration from a natural-language description. Provide a prompt along with the rule's firewall type and rule type. The service returns a configuration that you can use when you create or update a rule. If you also provide an existing configuration, the service edits that configuration instead of generating a new one. */
      generateRuleConfiguration: bindOperation(
        generateRuleConfigurationOperation(),
      ),
      /** Retrieves the details of the specified AWS Network Security Manager administrator account. */
      getAdminAccount: bindOperation(getAdminAccountOperation()),
      /** Retrieves the details of the specified deployment, including coverage information and any warnings. */
      getDeployment: bindOperation(getDeploymentOperation()),
      /** Retrieves the details of the specified policy. */
      getPolicy: bindOperation(getPolicyOperation()),
      /** Retrieves the details of the specified rule. */
      getRule: bindOperation(getRuleOperation()),
      /** Retrieves the details of the specified scope. */
      getScope: bindOperation(getScopeOperation()),
      /** Retrieves the details of the specified template. */
      getTemplate: bindOperation(getTemplateOperation()),
      /** Lists the AWS Network Security Manager administrator accounts in the organization. This call returns one page. Use listAdminAccountsPages to read subsequent pages. */
      listAdminAccounts: bindOperation(listAdminAccountsOperationDefinition),
      /** Lists the aggregated synchronization statuses of resources across the deployments in your administrator account. You can filter the results by synchronization status and page through them. This call returns one page. Use listAggregateResourceSynchronizationStatusesPages to read subsequent pages. */
      listAggregateResourceSynchronizationStatuses: bindOperation(
        listAggregateResourceSynchronizationStatusesOperationDefinition,
      ),
      /** Lists the snapshots of the specified deployment. This call returns one page. Use listDeploymentSnapshotsPages to read subsequent pages. */
      listDeploymentSnapshots: bindOperation(
        listDeploymentSnapshotsOperationDefinition,
      ),
      /** Lists the deployments in the account. You can filter the results by status and page through them using maxResults and nextToken. This call returns one page. Use listDeploymentsPages to read subsequent pages. */
      listDeployments: bindOperation(listDeploymentsOperationDefinition),
      /** Lists the policies in the account. You can filter the results by status and page through them using maxResults and nextToken. This call returns one page. Use listPoliciesPages to read subsequent pages. */
      listPolicies: bindOperation(listPoliciesOperationDefinition),
      /** Lists the snapshots of the specified policy. This call returns one page. Use listPolicySnapshotsPages to read subsequent pages. */
      listPolicySnapshots: bindOperation(
        listPolicySnapshotsOperationDefinition,
      ),
      /** Lists the resources associated with the specified resource. This call returns one page. Use listResourceAssociationsPages to read subsequent pages. */
      listResourceAssociations: bindOperation(
        listResourceAssociationsOperationDefinition,
      ),
      /** Lists the synchronization statuses of the resources covered by the specified deployment. You can filter the results by synchronization status and page through them. This call returns one page. Use listResourceSynchronizationStatusesPages to read subsequent pages. */
      listResourceSynchronizationStatuses: bindOperation(
        listResourceSynchronizationStatusesOperationDefinition,
      ),
      /** Lists the snapshots of the specified rule. This call returns one page. Use listRuleSnapshotsPages to read subsequent pages. */
      listRuleSnapshots: bindOperation(listRuleSnapshotsOperationDefinition),
      /** Lists the rules in the account. You can filter the results by status and page through them using maxResults and nextToken. This call returns one page. Use listRulesPages to read subsequent pages. */
      listRules: bindOperation(listRulesOperationDefinition),
      /** Lists the snapshots of the specified scope. This call returns one page. Use listScopeSnapshotsPages to read subsequent pages. */
      listScopeSnapshots: bindOperation(listScopeSnapshotsOperationDefinition),
      /** Lists the scopes in the account. You can filter the results by status and page through them using maxResults and nextToken. This call returns one page. Use listScopesPages to read subsequent pages. */
      listScopes: bindOperation(listScopesOperationDefinition),
      /** Lists the tags associated with the specified resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Lists the snapshots of the specified template. This call returns one page. Use listTemplateSnapshotsPages to read subsequent pages. */
      listTemplateSnapshots: bindOperation(
        listTemplateSnapshotsOperationDefinition,
      ),
      /** Lists the templates in the account. You can filter the results by status and page through them using maxResults and nextToken. This call returns one page. Use listTemplatesPages to read subsequent pages. */
      listTemplates: bindOperation(listTemplatesOperationDefinition),
      /** Sets the AWS account that serves as an AWS Network Security Manager administrator account, and optionally configures the scope of resources that the administrator can manage. */
      putAdminAccount: bindOperation(putAdminAccountOperation()),
      /** Adds or overwrites the specified tags on the given resource. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the specified tags from the given resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the specified deployment. To prevent conflicting concurrent updates, provide the current updateToken. Use isPublished to publish the update or keep the deployment as a draft. */
      updateDeployment: bindOperation(updateDeploymentOperation()),
      /** Updates the specified policy. To prevent conflicting concurrent updates, provide the current updateToken. Use isPublished to publish the update or keep the policy as a draft. */
      updatePolicy: bindOperation(updatePolicyOperation()),
      /** Updates the specified rule. To prevent conflicting concurrent updates, provide the current updateToken. Use isPublished to publish the update or keep the rule as a draft. */
      updateRule: bindOperation(updateRuleOperation()),
      /** Updates the specified scope. To prevent conflicting concurrent updates, provide the current updateToken. Use isPublished to publish the update or keep the scope as a draft. */
      updateScope: bindOperation(updateScopeOperation()),
      /** Updates the specified template. To prevent conflicting concurrent updates, provide the current updateToken. Use isPublished to publish the update or keep the template as a draft. */
      updateTemplate: bindOperation(updateTemplateOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAdminAccountsPages: bindOperationPages(
        listAdminAccountsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAggregateResourceSynchronizationStatusesPages: bindOperationPages(
        listAggregateResourceSynchronizationStatusesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDeploymentSnapshotsPages: bindOperationPages(
        listDeploymentSnapshotsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDeploymentsPages: bindOperationPages(
        listDeploymentsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPoliciesPages: bindOperationPages(listPoliciesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPolicySnapshotsPages: bindOperationPages(
        listPolicySnapshotsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceAssociationsPages: bindOperationPages(
        listResourceAssociationsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listResourceSynchronizationStatusesPages: bindOperationPages(
        listResourceSynchronizationStatusesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRuleSnapshotsPages: bindOperationPages(
        listRuleSnapshotsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRulesPages: bindOperationPages(listRulesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listScopeSnapshotsPages: bindOperationPages(
        listScopeSnapshotsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listScopesPages: bindOperationPages(listScopesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTemplateSnapshotsPages: bindOperationPages(
        listTemplateSnapshotsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTemplatesPages: bindOperationPages(listTemplatesOperationDefinition),
    };
  },
);
