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
  CreateDeploymentInput,
  CreateDeploymentResponseContent,
  CreateDeploymentSnapshotInput,
  CreateDeploymentSnapshotResponseContent,
  CreatePolicyInput,
  CreatePolicyResponseContent,
  CreatePolicySnapshotInput,
  CreatePolicySnapshotResponseContent,
  CreateRuleInput,
  CreateRuleResponseContent,
  CreateRuleSnapshotInput,
  CreateRuleSnapshotResponseContent,
  CreateScopeInput,
  CreateScopeResponseContent,
  CreateScopeSnapshotInput,
  CreateScopeSnapshotResponseContent,
  CreateTemplateInput,
  CreateTemplateResponseContent,
  CreateTemplateSnapshotInput,
  CreateTemplateSnapshotResponseContent,
  DeleteAdminAccountRequest,
  DeleteDeploymentInput,
  DeletePolicyInput,
  DeleteRuleInput,
  DeleteScopeInput,
  DeleteTemplateInput,
  GenerateRuleConfigurationRequest,
  GenerateRuleConfigurationResponseContent,
  GetAdminAccountRequest,
  GetAdminAccountResponseContent,
  GetDeploymentInput,
  GetDeploymentResponseContent,
  GetPolicyInput,
  GetPolicyResponseContent,
  GetRuleInput,
  GetRuleResponseContent,
  GetScopeInput,
  GetScopeResponseContent,
  GetTemplateInput,
  GetTemplateResponseContent,
  InternalServerException,
  ListAdminAccountsRequest,
  ListAdminAccountsResponseContent,
  ListAggregateResourceSynchronizationStatusesInput,
  ListAggregateResourceSynchronizationStatusesResponseContent,
  ListDeploymentSnapshotsInput,
  ListDeploymentSnapshotsResponseContent,
  ListDeploymentsInput,
  ListDeploymentsResponseContent,
  ListEntityCoveragesInput,
  ListEntityCoveragesResponseContent,
  ListPoliciesInput,
  ListPoliciesResponseContent,
  ListPolicySnapshotsInput,
  ListPolicySnapshotsResponseContent,
  ListProtectedResourceCoveragesInput,
  ListProtectedResourceCoveragesResponseContent,
  ListResourceAssociationsInput,
  ListResourceAssociationsResponseContent,
  ListResourceSynchronizationStatusesInput,
  ListResourceSynchronizationStatusesResponseContent,
  ListRuleSnapshotsInput,
  ListRuleSnapshotsResponseContent,
  ListRulesInput,
  ListRulesResponseContent,
  ListScopeSnapshotsInput,
  ListScopeSnapshotsResponseContent,
  ListScopesInput,
  ListScopesResponseContent,
  ListTagsForResourceInput,
  ListTagsForResourceResponseContent,
  ListTemplateSnapshotsInput,
  ListTemplateSnapshotsResponseContent,
  ListTemplatesInput,
  ListTemplatesResponseContent,
  PutAdminAccountRequest,
  PutAdminAccountResponseContent,
  ResourceNotFoundException,
  ServiceQuotaExceededException,
  ServiceUnavailableException,
  TagPolicyViolationException,
  TagResourceInput,
  ThrottlingException,
  UntagResourceInput,
  UpdateDeploymentInput,
  UpdateDeploymentResponseContent,
  UpdatePolicyInput,
  UpdatePolicyResponseContent,
  UpdateRuleInput,
  UpdateRuleResponseContent,
  UpdateScopeInput,
  UpdateScopeResponseContent,
  UpdateTemplateInput,
  UpdateTemplateResponseContent,
  ValidationException,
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
  schema: AccessDeniedException,
};

const networkSecurityManagerErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const networkSecurityManagerErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: InternalServerException,
};

const networkSecurityManagerErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: ServiceQuotaExceededException,
};

const networkSecurityManagerErrorServiceUnavailableException = {
  name: "ServiceUnavailableException",
  retryable: {},
  schema: ServiceUnavailableException,
};

const networkSecurityManagerErrorTagPolicyViolationException = {
  name: "TagPolicyViolationException",
  retryable: null,
  schema: TagPolicyViolationException,
};

const networkSecurityManagerErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: ThrottlingException,
};

const networkSecurityManagerErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const networkSecurityManagerErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: ResourceNotFoundException,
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
      payload: CreateDeploymentInput.mapFields(
        pick([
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
    input: CreateDeploymentInput,
    output: CreateDeploymentResponseContent,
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
      params: CreateDeploymentSnapshotInput.mapFields(
        pick(["deploymentIdentifier"]),
      ),
      payload: CreateDeploymentSnapshotInput.mapFields(
        pick(["clientToken", "tags"]),
      ),
    },
    input: CreateDeploymentSnapshotInput,
    output: CreateDeploymentSnapshotResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorTagPolicyViolationException,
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
      payload: CreatePolicyInput.mapFields(
        pick([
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
    input: CreatePolicyInput,
    output: CreatePolicyResponseContent,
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
      params: CreatePolicySnapshotInput.mapFields(pick(["policyIdentifier"])),
      payload: CreatePolicySnapshotInput.mapFields(
        pick(["clientToken", "tags"]),
      ),
    },
    input: CreatePolicySnapshotInput,
    output: CreatePolicySnapshotResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorTagPolicyViolationException,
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
      payload: CreateRuleInput.mapFields(
        pick([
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
    input: CreateRuleInput,
    output: CreateRuleResponseContent,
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
      params: CreateRuleSnapshotInput.mapFields(pick(["ruleIdentifier"])),
      payload: CreateRuleSnapshotInput.mapFields(pick(["clientToken", "tags"])),
    },
    input: CreateRuleSnapshotInput,
    output: CreateRuleSnapshotResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorTagPolicyViolationException,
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
      payload: CreateScopeInput.mapFields(
        pick([
          "specializedScopeType",
          "clientToken",
          "isPublished",
          "scopeName",
          "scopeConfiguration",
          "scopeDescription",
          "tags",
        ]),
      ),
    },
    input: CreateScopeInput,
    output: CreateScopeResponseContent,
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
      params: CreateScopeSnapshotInput.mapFields(pick(["scopeIdentifier"])),
      payload: CreateScopeSnapshotInput.mapFields(
        pick(["clientToken", "tags"]),
      ),
    },
    input: CreateScopeSnapshotInput,
    output: CreateScopeSnapshotResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorTagPolicyViolationException,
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
      payload: CreateTemplateInput.mapFields(
        pick([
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
    input: CreateTemplateInput,
    output: CreateTemplateResponseContent,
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
      params: CreateTemplateSnapshotInput.mapFields(
        pick(["templateIdentifier"]),
      ),
      payload: CreateTemplateSnapshotInput.mapFields(
        pick(["clientToken", "tags"]),
      ),
    },
    input: CreateTemplateSnapshotInput,
    output: CreateTemplateSnapshotResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorConflictException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorServiceQuotaExceededException,
      networkSecurityManagerErrorTagPolicyViolationException,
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
      params: DeleteAdminAccountRequest.mapFields(pick(["accountId"])),
    },
    input: DeleteAdminAccountRequest,
    output: Empty(204),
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
      params: DeleteDeploymentInput.mapFields(pick(["deploymentIdentifier"])),
    },
    input: DeleteDeploymentInput,
    output: Empty(204),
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
      params: DeletePolicyInput.mapFields(pick(["policyIdentifier"])),
    },
    input: DeletePolicyInput,
    output: Empty(204),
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
      params: DeleteRuleInput.mapFields(pick(["ruleIdentifier"])),
    },
    input: DeleteRuleInput,
    output: Empty(204),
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
      params: DeleteScopeInput.mapFields(pick(["scopeIdentifier"])),
    },
    input: DeleteScopeInput,
    output: Empty(204),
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
      params: DeleteTemplateInput.mapFields(pick(["templateIdentifier"])),
    },
    input: DeleteTemplateInput,
    output: Empty(204),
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
      payload: GenerateRuleConfigurationRequest.mapFields(
        pick([
          "clientToken",
          "ruleFirewallType",
          "ruleType",
          "currentConfiguration",
          "prompt",
          "wafConfigDataType",
        ]),
      ),
    },
    input: GenerateRuleConfigurationRequest,
    output: GenerateRuleConfigurationResponseContent,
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
      params: GetAdminAccountRequest.mapFields(pick(["accountId"])),
    },
    input: GetAdminAccountRequest,
    output: GetAdminAccountResponseContent,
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
      params: GetDeploymentInput.mapFields(pick(["deploymentIdentifier"])),
    },
    input: GetDeploymentInput,
    output: GetDeploymentResponseContent,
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
      params: GetPolicyInput.mapFields(pick(["policyIdentifier"])),
    },
    input: GetPolicyInput,
    output: GetPolicyResponseContent,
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
      params: GetRuleInput.mapFields(pick(["ruleIdentifier"])),
    },
    input: GetRuleInput,
    output: GetRuleResponseContent,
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
      params: GetScopeInput.mapFields(pick(["scopeIdentifier"])),
    },
    input: GetScopeInput,
    output: GetScopeResponseContent,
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
      params: GetTemplateInput.mapFields(pick(["templateIdentifier"])),
    },
    input: GetTemplateInput,
    output: GetTemplateResponseContent,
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
      query: ListAdminAccountsRequest.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListAdminAccountsRequest,
    output: ListAdminAccountsResponseContent,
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
      query: ListAggregateResourceSynchronizationStatusesInput.mapFields(
        pick(["maxResults", "nextToken", "synchronizationStatus"]),
      ),
    },
    input: ListAggregateResourceSynchronizationStatusesInput,
    output: ListAggregateResourceSynchronizationStatusesResponseContent,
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
      params: ListDeploymentSnapshotsInput.mapFields(
        pick(["deploymentIdentifier"]),
      ),
      query: ListDeploymentSnapshotsInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListDeploymentSnapshotsInput,
    output: ListDeploymentSnapshotsResponseContent,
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
      query: ListDeploymentsInput.mapFields(
        pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: ListDeploymentsInput,
    output: ListDeploymentsResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const listEntityCoveragesOperation = () =>
  ({
    name: "ListEntityCoverages",
    method: "GET",
    path: "/resource-coverage/entities",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListEntityCoveragesInput.mapFields(
        pick([
          "entityArn",
          "maxResults",
          "nextToken",
          "resourceOwnerAccountId",
        ]),
      ),
    },
    input: ListEntityCoveragesInput,
    output: ListEntityCoveragesResponseContent,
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
      query: ListPoliciesInput.mapFields(
        pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: ListPoliciesInput,
    output: ListPoliciesResponseContent,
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
      params: ListPolicySnapshotsInput.mapFields(pick(["policyIdentifier"])),
      query: ListPolicySnapshotsInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListPolicySnapshotsInput,
    output: ListPolicySnapshotsResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
      networkSecurityManagerErrorResourceNotFoundException,
      networkSecurityManagerErrorThrottlingException,
      networkSecurityManagerErrorValidationException,
    ],
  }) as const;

const listProtectedResourceCoveragesOperation = () =>
  ({
    name: "ListProtectedResourceCoverages",
    method: "GET",
    path: "/resource-coverage/protected-resources",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: ListProtectedResourceCoveragesInput.mapFields(
        pick(["entityType", "maxResults", "nextToken", "resourceArn"]),
      ),
    },
    input: ListProtectedResourceCoveragesInput,
    output: ListProtectedResourceCoveragesResponseContent,
    errors: [
      networkSecurityManagerErrorAccessDeniedException,
      networkSecurityManagerErrorInternalServerException,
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
      query: ListResourceAssociationsInput.mapFields(
        pick(["resourceIdentifier", "maxResults", "nextToken"]),
      ),
    },
    input: ListResourceAssociationsInput,
    output: ListResourceAssociationsResponseContent,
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
      query: ListResourceSynchronizationStatusesInput.mapFields(
        pick([
          "maxResults",
          "nextToken",
          "synchronizationStatus",
          "deploymentIdentifier",
        ]),
      ),
    },
    input: ListResourceSynchronizationStatusesInput,
    output: ListResourceSynchronizationStatusesResponseContent,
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
      params: ListRuleSnapshotsInput.mapFields(pick(["ruleIdentifier"])),
      query: ListRuleSnapshotsInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListRuleSnapshotsInput,
    output: ListRuleSnapshotsResponseContent,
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
      query: ListRulesInput.mapFields(
        pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: ListRulesInput,
    output: ListRulesResponseContent,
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
      params: ListScopeSnapshotsInput.mapFields(pick(["scopeIdentifier"])),
      query: ListScopeSnapshotsInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListScopeSnapshotsInput,
    output: ListScopeSnapshotsResponseContent,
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
      query: ListScopesInput.mapFields(
        pick(["maxResults", "nextToken", "status"]),
      ),
    },
    input: ListScopesInput,
    output: ListScopesResponseContent,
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
      params: ListTagsForResourceInput.mapFields(pick(["resourceArn"])),
    },
    input: ListTagsForResourceInput,
    output: ListTagsForResourceResponseContent,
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
      params: ListTemplateSnapshotsInput.mapFields(
        pick(["templateIdentifier"]),
      ),
      query: ListTemplateSnapshotsInput.mapFields(
        pick(["maxResults", "nextToken"]),
      ),
    },
    input: ListTemplateSnapshotsInput,
    output: ListTemplateSnapshotsResponseContent,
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
      query: ListTemplatesInput.mapFields(
        pick(["maxResults", "nextToken", "templateOwner", "status"]),
      ),
    },
    input: ListTemplatesInput,
    output: ListTemplatesResponseContent,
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
      payload: PutAdminAccountRequest.mapFields(
        pick(["accountId", "adminScope", "priority"]),
      ),
    },
    input: PutAdminAccountRequest,
    output: PutAdminAccountResponseContent,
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
      params: TagResourceInput.mapFields(pick(["resourceArn"])),
      payload: TagResourceInput.mapFields(pick(["tags"])),
    },
    input: TagResourceInput,
    output: Empty(204),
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
      params: UntagResourceInput.mapFields(pick(["resourceArn"])),
      query: UntagResourceInput.mapFields(pick(["tagKeys"])),
    },
    input: UntagResourceInput,
    output: Empty(204),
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
      params: UpdateDeploymentInput.mapFields(pick(["deploymentIdentifier"])),
      payload: UpdateDeploymentInput.mapFields(
        pick([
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
    input: UpdateDeploymentInput,
    output: UpdateDeploymentResponseContent,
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
      params: UpdatePolicyInput.mapFields(pick(["policyIdentifier"])),
      payload: UpdatePolicyInput.mapFields(
        pick([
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
    input: UpdatePolicyInput,
    output: UpdatePolicyResponseContent,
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
      params: UpdateRuleInput.mapFields(pick(["ruleIdentifier"])),
      payload: UpdateRuleInput.mapFields(
        pick([
          "updateToken",
          "configuration",
          "isPublished",
          "clientToken",
          "ruleType",
          "ruleDescription",
        ]),
      ),
    },
    input: UpdateRuleInput,
    output: UpdateRuleResponseContent,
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
      params: UpdateScopeInput.mapFields(pick(["scopeIdentifier"])),
      payload: UpdateScopeInput.mapFields(
        pick([
          "updateToken",
          "isPublished",
          "clientToken",
          "scopeConfiguration",
          "scopeDescription",
        ]),
      ),
    },
    input: UpdateScopeInput,
    output: UpdateScopeResponseContent,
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
      params: UpdateTemplateInput.mapFields(pick(["templateIdentifier"])),
      payload: UpdateTemplateInput.mapFields(
        pick([
          "updateToken",
          "isPublished",
          "clientToken",
          "templateDescription",
          "associatedRuleList",
        ]),
      ),
    },
    input: UpdateTemplateInput,
    output: UpdateTemplateResponseContent,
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
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      createDeploymentOperation(),
    ),
  );

/** Creates a snapshot of the current published version of the specified deployment. */
export const makeCreateDeploymentSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      createDeploymentSnapshotOperation(),
    ),
  );

/** Creates a policy. A policy combines templates and rules with enforcement settings for a firewall type, such as AWS WAF or AWS Shield Advanced. Use isPublished to create the policy in published (ACTIVE) or draft (DRAFT) state. */
export const makeCreatePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(createPolicyOperation()),
  );

/** Creates a snapshot of the current published version of the specified policy. */
export const makeCreatePolicySnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      createPolicySnapshotOperation(),
    ),
  );

/** Creates a rule. A rule defines a network security configuration to enforce, such as an AWS WAF rule group or configuration data. Use isPublished to create the rule in published (ACTIVE) or draft (DRAFT) state. */
export const makeCreateRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(createRuleOperation()),
  );

/** Creates a snapshot of the current published version of the specified rule. A snapshot is an immutable, versioned copy that other resources can reference. */
export const makeCreateRuleSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      createRuleSnapshotOperation(),
    ),
  );

/** Creates a scope. A scope selects the accounts and resources that a deployment applies to. Use isPublished to create the scope in published (ACTIVE) or draft (DRAFT) state. */
export const makeCreateScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(createScopeOperation()),
  );

/** Creates a snapshot of the current published version of the specified scope. */
export const makeCreateScopeSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      createScopeSnapshotOperation(),
    ),
  );

/** Creates a template. A template groups one or more rules to simplify reuse across policies. You can also associate rules with a policy directly, without a template. Use isPublished to create the template in published (ACTIVE) or draft (DRAFT) state. */
export const makeCreateTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(createTemplateOperation()),
  );

/** Creates a snapshot of the current published version of the specified template. */
export const makeCreateTemplateSnapshot = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      createTemplateSnapshotOperation(),
    ),
  );

/** Removes the specified AWS Network Security Manager administrator account. Success means AWS accepted the request. */
export const makeDeleteAdminAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      deleteAdminAccountOperation(),
    ),
  );

/** Deletes the specified deployment. Success means AWS accepted the request. */
export const makeDeleteDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      deleteDeploymentOperation(),
    ),
  );

/** Deletes the specified policy. Success means AWS accepted the request. */
export const makeDeletePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(deletePolicyOperation()),
  );

/** Deletes the specified rule. Success means AWS accepted the request. */
export const makeDeleteRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(deleteRuleOperation()),
  );

/** Deletes the specified scope. Success means AWS accepted the request. */
export const makeDeleteScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(deleteScopeOperation()),
  );

/** Deletes the specified template. Success means AWS accepted the request. */
export const makeDeleteTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(deleteTemplateOperation()),
  );

/** Generates a rule configuration from a natural-language description. Provide a prompt along with the rule's firewall type and rule type. The service returns a configuration that you can use when you create or update a rule. If you also provide an existing configuration, the service edits that configuration instead of generating a new one. */
export const makeGenerateRuleConfiguration = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      generateRuleConfigurationOperation(),
    ),
  );

/** Retrieves the details of the specified AWS Network Security Manager administrator account. */
export const makeGetAdminAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      getAdminAccountOperation(),
    ),
  );

/** Retrieves the details of the specified deployment, including coverage information and any warnings. */
export const makeGetDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(getDeploymentOperation()),
  );

/** Retrieves the details of the specified policy. */
export const makeGetPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(getPolicyOperation()),
  );

/** Retrieves the details of the specified rule. */
export const makeGetRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(getRuleOperation()),
  );

/** Retrieves the details of the specified scope. */
export const makeGetScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(getScopeOperation()),
  );

/** Retrieves the details of the specified template. */
export const makeGetTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(getTemplateOperation()),
  );

/** Lists the AWS Network Security Manager administrator accounts in the organization. This call returns one page. Use listAdminAccountsPages to read subsequent pages. */
export const makeListAdminAccounts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listAdminAccountsOperation(),
    ),
  );

/** Lists the aggregated synchronization statuses of resources across the deployments in your administrator account. You can filter the results by synchronization status and page through them. This call returns one page. Use listAggregateResourceSynchronizationStatusesPages to read subsequent pages. */
export const makeListAggregateResourceSynchronizationStatuses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listAggregateResourceSynchronizationStatusesOperation(),
    ),
  );

/** Lists the snapshots of the specified deployment. This call returns one page. Use listDeploymentSnapshotsPages to read subsequent pages. */
export const makeListDeploymentSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listDeploymentSnapshotsOperation(),
    ),
  );

/** Lists the deployments in the account. You can filter the results by status and page through them using maxResults and nextToken. This call returns one page. Use listDeploymentsPages to read subsequent pages. */
export const makeListDeployments = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listDeploymentsOperation(),
    ),
  );

/** Lists the protected resources that the specified Network Security Manager entity covers. You can filter the results to the resources owned by a single account and page through them. You must call this operation from the administrator account that owns the Network Security Manager entity. This call returns one page. Use listEntityCoveragesPages to read subsequent pages. */
export const makeListEntityCoverages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listEntityCoveragesOperation(),
    ),
  );

/** Lists the policies in the account. You can filter the results by status and page through them using maxResults and nextToken. This call returns one page. Use listPoliciesPages to read subsequent pages. */
export const makeListPolicies = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(listPoliciesOperation()),
  );

/** Lists the snapshots of the specified policy. This call returns one page. Use listPolicySnapshotsPages to read subsequent pages. */
export const makeListPolicySnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listPolicySnapshotsOperation(),
    ),
  );

/** Lists the AWS Network Security Manager entities that cover the specified protected resource. You can filter the results by entity type and page through them. You must own the resource. This call returns one page. Use listProtectedResourceCoveragesPages to read subsequent pages. */
export const makeListProtectedResourceCoverages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listProtectedResourceCoveragesOperation(),
    ),
  );

/** Lists the resources associated with the specified resource. This call returns one page. Use listResourceAssociationsPages to read subsequent pages. */
export const makeListResourceAssociations = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listResourceAssociationsOperation(),
    ),
  );

/** Lists the synchronization statuses of the resources covered by the specified deployment. You can filter the results by synchronization status and page through them. This call returns one page. Use listResourceSynchronizationStatusesPages to read subsequent pages. */
export const makeListResourceSynchronizationStatuses = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listResourceSynchronizationStatusesOperation(),
    ),
  );

/** Lists the snapshots of the specified rule. This call returns one page. Use listRuleSnapshotsPages to read subsequent pages. */
export const makeListRuleSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listRuleSnapshotsOperation(),
    ),
  );

/** Lists the rules in the account. You can filter the results by status and page through them using maxResults and nextToken. This call returns one page. Use listRulesPages to read subsequent pages. */
export const makeListRules = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(listRulesOperation()),
  );

/** Lists the snapshots of the specified scope. This call returns one page. Use listScopeSnapshotsPages to read subsequent pages. */
export const makeListScopeSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listScopeSnapshotsOperation(),
    ),
  );

/** Lists the scopes in the account. You can filter the results by status and page through them using maxResults and nextToken. This call returns one page. Use listScopesPages to read subsequent pages. */
export const makeListScopes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(listScopesOperation()),
  );

/** Lists the tags associated with the specified resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listTagsForResourceOperation(),
    ),
  );

/** Lists the snapshots of the specified template. This call returns one page. Use listTemplateSnapshotsPages to read subsequent pages. */
export const makeListTemplateSnapshots = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      listTemplateSnapshotsOperation(),
    ),
  );

/** Lists the templates in the account. You can filter the results by status and page through them using maxResults and nextToken. This call returns one page. Use listTemplatesPages to read subsequent pages. */
export const makeListTemplates = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(listTemplatesOperation()),
  );

/** Sets the AWS account that serves as an AWS Network Security Manager administrator account, and optionally configures the scope of resources that the administrator can manage. */
export const makePutAdminAccount = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      putAdminAccountOperation(),
    ),
  );

/** Adds or overwrites the specified tags on the given resource. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(tagResourceOperation()),
  );

/** Removes the specified tags from the given resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(untagResourceOperation()),
  );

/** Updates the specified deployment. To prevent conflicting concurrent updates, provide the current updateToken. Use isPublished to publish the update or keep the deployment as a draft. */
export const makeUpdateDeployment = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(
      updateDeploymentOperation(),
    ),
  );

/** Updates the specified policy. To prevent conflicting concurrent updates, provide the current updateToken. Use isPublished to publish the update or keep the policy as a draft. */
export const makeUpdatePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(updatePolicyOperation()),
  );

/** Updates the specified rule. To prevent conflicting concurrent updates, provide the current updateToken. Use isPublished to publish the update or keep the rule as a draft. */
export const makeUpdateRule = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(updateRuleOperation()),
  );

/** Updates the specified scope. To prevent conflicting concurrent updates, provide the current updateToken. Use isPublished to publish the update or keep the scope as a draft. */
export const makeUpdateScope = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(updateScopeOperation()),
  );

/** Updates the specified template. To prevent conflicting concurrent updates, provide the current updateToken. Use isPublished to publish the update or keep the template as a draft. */
export const makeUpdateTemplate = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(networkSecurityManagerService)(updateTemplateOperation()),
  );

/** The makeNetworkSecurityManagerClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeNetworkSecurityManagerClient = /* @__PURE__ */ map(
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
    const listEntityCoveragesOperationDefinition =
      listEntityCoveragesOperation();
    const listPoliciesOperationDefinition = listPoliciesOperation();
    const listPolicySnapshotsOperationDefinition =
      listPolicySnapshotsOperation();
    const listProtectedResourceCoveragesOperationDefinition =
      listProtectedResourceCoveragesOperation();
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
      /** Lists the protected resources that the specified Network Security Manager entity covers. You can filter the results to the resources owned by a single account and page through them. You must call this operation from the administrator account that owns the Network Security Manager entity. This call returns one page. Use listEntityCoveragesPages to read subsequent pages. */
      listEntityCoverages: bindOperation(
        listEntityCoveragesOperationDefinition,
      ),
      /** Lists the policies in the account. You can filter the results by status and page through them using maxResults and nextToken. This call returns one page. Use listPoliciesPages to read subsequent pages. */
      listPolicies: bindOperation(listPoliciesOperationDefinition),
      /** Lists the snapshots of the specified policy. This call returns one page. Use listPolicySnapshotsPages to read subsequent pages. */
      listPolicySnapshots: bindOperation(
        listPolicySnapshotsOperationDefinition,
      ),
      /** Lists the AWS Network Security Manager entities that cover the specified protected resource. You can filter the results by entity type and page through them. You must own the resource. This call returns one page. Use listProtectedResourceCoveragesPages to read subsequent pages. */
      listProtectedResourceCoverages: bindOperation(
        listProtectedResourceCoveragesOperationDefinition,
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
      listEntityCoveragesPages: bindOperationPages(
        listEntityCoveragesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPoliciesPages: bindOperationPages(listPoliciesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPolicySnapshotsPages: bindOperationPages(
        listPolicySnapshotsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProtectedResourceCoveragesPages: bindOperationPages(
        listProtectedResourceCoveragesOperationDefinition,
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
