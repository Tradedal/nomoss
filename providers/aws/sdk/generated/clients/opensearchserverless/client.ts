import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  BatchGetCollectionGroupRequest as Schemas_BatchGetCollectionGroupRequest,
  BatchGetCollectionGroupResponse as Schemas_BatchGetCollectionGroupResponse,
  BatchGetCollectionRequest as Schemas_BatchGetCollectionRequest,
  BatchGetCollectionResponse as Schemas_BatchGetCollectionResponse,
  BatchGetEffectiveLifecyclePolicyRequest as Schemas_BatchGetEffectiveLifecyclePolicyRequest,
  BatchGetEffectiveLifecyclePolicyResponse as Schemas_BatchGetEffectiveLifecyclePolicyResponse,
  BatchGetLifecyclePolicyRequest as Schemas_BatchGetLifecyclePolicyRequest,
  BatchGetLifecyclePolicyResponse as Schemas_BatchGetLifecyclePolicyResponse,
  BatchGetVpcEndpointRequest as Schemas_BatchGetVpcEndpointRequest,
  BatchGetVpcEndpointResponse as Schemas_BatchGetVpcEndpointResponse,
  CancelIngestionJobRequest as Schemas_CancelIngestionJobRequest,
  CancelIngestionJobResponse as Schemas_CancelIngestionJobResponse,
  ConflictException as Schemas_ConflictException,
  CreateAccessPolicyRequest as Schemas_CreateAccessPolicyRequest,
  CreateAccessPolicyResponse as Schemas_CreateAccessPolicyResponse,
  CreateCollectionGroupRequest as Schemas_CreateCollectionGroupRequest,
  CreateCollectionGroupResponse as Schemas_CreateCollectionGroupResponse,
  CreateCollectionRequest as Schemas_CreateCollectionRequest,
  CreateCollectionResponse as Schemas_CreateCollectionResponse,
  CreateIndexRequest as Schemas_CreateIndexRequest,
  CreateIngestionJobRequest as Schemas_CreateIngestionJobRequest,
  CreateIngestionJobResponse as Schemas_CreateIngestionJobResponse,
  CreateIngestionStreamRequest as Schemas_CreateIngestionStreamRequest,
  CreateIngestionStreamResponse as Schemas_CreateIngestionStreamResponse,
  CreateLifecyclePolicyRequest as Schemas_CreateLifecyclePolicyRequest,
  CreateLifecyclePolicyResponse as Schemas_CreateLifecyclePolicyResponse,
  CreateSecurityConfigRequest as Schemas_CreateSecurityConfigRequest,
  CreateSecurityConfigResponse as Schemas_CreateSecurityConfigResponse,
  CreateSecurityPolicyRequest as Schemas_CreateSecurityPolicyRequest,
  CreateSecurityPolicyResponse as Schemas_CreateSecurityPolicyResponse,
  CreateVpcEndpointRequest as Schemas_CreateVpcEndpointRequest,
  CreateVpcEndpointResponse as Schemas_CreateVpcEndpointResponse,
  DeleteAccessPolicyRequest as Schemas_DeleteAccessPolicyRequest,
  DeleteCollectionGroupRequest as Schemas_DeleteCollectionGroupRequest,
  DeleteCollectionRequest as Schemas_DeleteCollectionRequest,
  DeleteCollectionResponse as Schemas_DeleteCollectionResponse,
  DeleteIndexRequest as Schemas_DeleteIndexRequest,
  DeleteIngestionStreamRequest as Schemas_DeleteIngestionStreamRequest,
  DeleteIngestionStreamResponse as Schemas_DeleteIngestionStreamResponse,
  DeleteLifecyclePolicyRequest as Schemas_DeleteLifecyclePolicyRequest,
  DeleteSecurityConfigRequest as Schemas_DeleteSecurityConfigRequest,
  DeleteSecurityPolicyRequest as Schemas_DeleteSecurityPolicyRequest,
  DeleteVpcEndpointRequest as Schemas_DeleteVpcEndpointRequest,
  DeleteVpcEndpointResponse as Schemas_DeleteVpcEndpointResponse,
  GetAccessPolicyRequest as Schemas_GetAccessPolicyRequest,
  GetAccessPolicyResponse as Schemas_GetAccessPolicyResponse,
  GetAccountSettingsRequest as Schemas_GetAccountSettingsRequest,
  GetAccountSettingsResponse as Schemas_GetAccountSettingsResponse,
  GetIndexRequest as Schemas_GetIndexRequest,
  GetIndexResponse as Schemas_GetIndexResponse,
  GetIngestionJobRequest as Schemas_GetIngestionJobRequest,
  GetIngestionJobResponse as Schemas_GetIngestionJobResponse,
  GetIngestionStreamRequest as Schemas_GetIngestionStreamRequest,
  GetIngestionStreamResponse as Schemas_GetIngestionStreamResponse,
  GetPoliciesStatsRequest as Schemas_GetPoliciesStatsRequest,
  GetPoliciesStatsResponse as Schemas_GetPoliciesStatsResponse,
  GetSecurityConfigRequest as Schemas_GetSecurityConfigRequest,
  GetSecurityConfigResponse as Schemas_GetSecurityConfigResponse,
  GetSecurityPolicyRequest as Schemas_GetSecurityPolicyRequest,
  GetSecurityPolicyResponse as Schemas_GetSecurityPolicyResponse,
  InternalServerException as Schemas_InternalServerException,
  ListAccessPoliciesRequest as Schemas_ListAccessPoliciesRequest,
  ListAccessPoliciesResponse as Schemas_ListAccessPoliciesResponse,
  ListCollectionGroupsRequest as Schemas_ListCollectionGroupsRequest,
  ListCollectionGroupsResponse as Schemas_ListCollectionGroupsResponse,
  ListCollectionsRequest as Schemas_ListCollectionsRequest,
  ListCollectionsResponse as Schemas_ListCollectionsResponse,
  ListIngestionJobsRequest as Schemas_ListIngestionJobsRequest,
  ListIngestionJobsResponse as Schemas_ListIngestionJobsResponse,
  ListIngestionStreamsRequest as Schemas_ListIngestionStreamsRequest,
  ListIngestionStreamsResponse as Schemas_ListIngestionStreamsResponse,
  ListLifecyclePoliciesRequest as Schemas_ListLifecyclePoliciesRequest,
  ListLifecyclePoliciesResponse as Schemas_ListLifecyclePoliciesResponse,
  ListSecurityConfigsRequest as Schemas_ListSecurityConfigsRequest,
  ListSecurityConfigsResponse as Schemas_ListSecurityConfigsResponse,
  ListSecurityPoliciesRequest as Schemas_ListSecurityPoliciesRequest,
  ListSecurityPoliciesResponse as Schemas_ListSecurityPoliciesResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListVpcEndpointsRequest as Schemas_ListVpcEndpointsRequest,
  ListVpcEndpointsResponse as Schemas_ListVpcEndpointsResponse,
  OcuLimitExceededException as Schemas_OcuLimitExceededException,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateAccessPolicyRequest as Schemas_UpdateAccessPolicyRequest,
  UpdateAccessPolicyResponse as Schemas_UpdateAccessPolicyResponse,
  UpdateAccountSettingsRequest as Schemas_UpdateAccountSettingsRequest,
  UpdateAccountSettingsResponse as Schemas_UpdateAccountSettingsResponse,
  UpdateCollectionGroupRequest as Schemas_UpdateCollectionGroupRequest,
  UpdateCollectionGroupResponse as Schemas_UpdateCollectionGroupResponse,
  UpdateCollectionRequest as Schemas_UpdateCollectionRequest,
  UpdateCollectionResponse as Schemas_UpdateCollectionResponse,
  UpdateIndexRequest as Schemas_UpdateIndexRequest,
  UpdateLifecyclePolicyRequest as Schemas_UpdateLifecyclePolicyRequest,
  UpdateLifecyclePolicyResponse as Schemas_UpdateLifecyclePolicyResponse,
  UpdateSecurityConfigRequest as Schemas_UpdateSecurityConfigRequest,
  UpdateSecurityConfigResponse as Schemas_UpdateSecurityConfigResponse,
  UpdateSecurityPolicyRequest as Schemas_UpdateSecurityPolicyRequest,
  UpdateSecurityPolicyResponse as Schemas_UpdateSecurityPolicyResponse,
  UpdateVpcEndpointRequest as Schemas_UpdateVpcEndpointRequest,
  UpdateVpcEndpointResponse as Schemas_UpdateVpcEndpointResponse,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const openSearchServerlessService: AwsServiceDefinition = {
  service: "com.amazonaws.opensearchserverless#OpenSearchServerless",
  version: "2021-11-01",
  protocol: "awsJson1_0",
  signingName: "aoss",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://aoss.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://aoss.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://aoss.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://aoss.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://aoss.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://aoss.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://aoss-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://aoss-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://aoss-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://aoss-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://aoss-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://aoss-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://aoss.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://aoss.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://aoss.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://aoss.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://aoss.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://aoss.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://aoss-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://aoss-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://aoss-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://aoss-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://aoss-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://aoss-fips.{region}.api.amazonwebservices.eu",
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

const openSearchServerlessErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const openSearchServerlessErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const openSearchServerlessErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const openSearchServerlessErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const openSearchServerlessErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const openSearchServerlessErrorOcuLimitExceededException = {
  name: "OcuLimitExceededException",
  retryable: null,
  schema: Schemas_OcuLimitExceededException,
};

const batchGetCollectionOperation = () =>
  ({
    name: "BatchGetCollection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.BatchGetCollection",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_BatchGetCollectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_BatchGetCollectionRequest,
    output: Schemas_BatchGetCollectionResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const batchGetCollectionGroupOperation = () =>
  ({
    name: "BatchGetCollectionGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.BatchGetCollectionGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_BatchGetCollectionGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_BatchGetCollectionGroupRequest,
    output: Schemas_BatchGetCollectionGroupResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const batchGetEffectiveLifecyclePolicyOperation = () =>
  ({
    name: "BatchGetEffectiveLifecyclePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.BatchGetEffectiveLifecyclePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_BatchGetEffectiveLifecyclePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_BatchGetEffectiveLifecyclePolicyRequest,
    output: Schemas_BatchGetEffectiveLifecyclePolicyResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const batchGetLifecyclePolicyOperation = () =>
  ({
    name: "BatchGetLifecyclePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.BatchGetLifecyclePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_BatchGetLifecyclePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_BatchGetLifecyclePolicyRequest,
    output: Schemas_BatchGetLifecyclePolicyResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const batchGetVpcEndpointOperation = () =>
  ({
    name: "BatchGetVpcEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.BatchGetVpcEndpoint",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_BatchGetVpcEndpointRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_BatchGetVpcEndpointRequest,
    output: Schemas_BatchGetVpcEndpointResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const cancelIngestionJobOperation = () =>
  ({
    name: "CancelIngestionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.CancelIngestionJob",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CancelIngestionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CancelIngestionJobRequest,
    output: Schemas_CancelIngestionJobResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const createAccessPolicyOperation = () =>
  ({
    name: "CreateAccessPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.CreateAccessPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateAccessPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateAccessPolicyRequest,
    output: Schemas_CreateAccessPolicyResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorServiceQuotaExceededException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const createCollectionOperation = () =>
  ({
    name: "CreateCollection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.CreateCollection",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateCollectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateCollectionRequest,
    output: Schemas_CreateCollectionResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorOcuLimitExceededException,
      openSearchServerlessErrorServiceQuotaExceededException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const createCollectionGroupOperation = () =>
  ({
    name: "CreateCollectionGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.CreateCollectionGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateCollectionGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateCollectionGroupRequest,
    output: Schemas_CreateCollectionGroupResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorServiceQuotaExceededException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const createIndexOperation = () =>
  ({
    name: "CreateIndex",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.CreateIndex",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateIndexRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateIndexRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const createIngestionJobOperation = () =>
  ({
    name: "CreateIngestionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.CreateIngestionJob",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateIngestionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateIngestionJobRequest,
    output: Schemas_CreateIngestionJobResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorServiceQuotaExceededException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const createIngestionStreamOperation = () =>
  ({
    name: "CreateIngestionStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.CreateIngestionStream",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateIngestionStreamRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateIngestionStreamRequest,
    output: Schemas_CreateIngestionStreamResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorServiceQuotaExceededException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const createLifecyclePolicyOperation = () =>
  ({
    name: "CreateLifecyclePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.CreateLifecyclePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateLifecyclePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateLifecyclePolicyRequest,
    output: Schemas_CreateLifecyclePolicyResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorServiceQuotaExceededException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const createSecurityConfigOperation = () =>
  ({
    name: "CreateSecurityConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.CreateSecurityConfig",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateSecurityConfigRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateSecurityConfigRequest,
    output: Schemas_CreateSecurityConfigResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorServiceQuotaExceededException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const createSecurityPolicyOperation = () =>
  ({
    name: "CreateSecurityPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.CreateSecurityPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateSecurityPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateSecurityPolicyRequest,
    output: Schemas_CreateSecurityPolicyResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorServiceQuotaExceededException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const createVpcEndpointOperation = () =>
  ({
    name: "CreateVpcEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.CreateVpcEndpoint",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateVpcEndpointRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateVpcEndpointRequest,
    output: Schemas_CreateVpcEndpointResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorServiceQuotaExceededException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const deleteAccessPolicyOperation = () =>
  ({
    name: "DeleteAccessPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.DeleteAccessPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_DeleteAccessPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteAccessPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const deleteCollectionOperation = () =>
  ({
    name: "DeleteCollection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.DeleteCollection",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_DeleteCollectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteCollectionRequest,
    output: Schemas_DeleteCollectionResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const deleteCollectionGroupOperation = () =>
  ({
    name: "DeleteCollectionGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.DeleteCollectionGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_DeleteCollectionGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteCollectionGroupRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const deleteIndexOperation = () =>
  ({
    name: "DeleteIndex",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.DeleteIndex",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteIndexRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteIndexRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const deleteIngestionStreamOperation = () =>
  ({
    name: "DeleteIngestionStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.DeleteIngestionStream",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_DeleteIngestionStreamRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteIngestionStreamRequest,
    output: Schemas_DeleteIngestionStreamResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const deleteLifecyclePolicyOperation = () =>
  ({
    name: "DeleteLifecyclePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.DeleteLifecyclePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_DeleteLifecyclePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteLifecyclePolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const deleteSecurityConfigOperation = () =>
  ({
    name: "DeleteSecurityConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.DeleteSecurityConfig",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_DeleteSecurityConfigRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteSecurityConfigRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const deleteSecurityPolicyOperation = () =>
  ({
    name: "DeleteSecurityPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.DeleteSecurityPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_DeleteSecurityPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteSecurityPolicyRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const deleteVpcEndpointOperation = () =>
  ({
    name: "DeleteVpcEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.DeleteVpcEndpoint",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_DeleteVpcEndpointRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteVpcEndpointRequest,
    output: Schemas_DeleteVpcEndpointResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const getAccessPolicyOperation = () =>
  ({
    name: "GetAccessPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.GetAccessPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetAccessPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAccessPolicyRequest,
    output: Schemas_GetAccessPolicyResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const getAccountSettingsOperation = () =>
  ({
    name: "GetAccountSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.GetAccountSettings",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetAccountSettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetAccountSettingsRequest,
    output: Schemas_GetAccountSettingsResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const getIndexOperation = () =>
  ({
    name: "GetIndex",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.GetIndex",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetIndexRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetIndexRequest,
    output: Schemas_GetIndexResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const getIngestionJobOperation = () =>
  ({
    name: "GetIngestionJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.GetIngestionJob",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetIngestionJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetIngestionJobRequest,
    output: Schemas_GetIngestionJobResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const getIngestionStreamOperation = () =>
  ({
    name: "GetIngestionStream",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.GetIngestionStream",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetIngestionStreamRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetIngestionStreamRequest,
    output: Schemas_GetIngestionStreamResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const getPoliciesStatsOperation = () =>
  ({
    name: "GetPoliciesStats",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.GetPoliciesStats",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetPoliciesStatsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetPoliciesStatsRequest,
    output: Schemas_GetPoliciesStatsResponse,
    errors: [openSearchServerlessErrorInternalServerException],
  }) as const;

const getSecurityConfigOperation = () =>
  ({
    name: "GetSecurityConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.GetSecurityConfig",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetSecurityConfigRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetSecurityConfigRequest,
    output: Schemas_GetSecurityConfigResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const getSecurityPolicyOperation = () =>
  ({
    name: "GetSecurityPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.GetSecurityPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetSecurityPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetSecurityPolicyRequest,
    output: Schemas_GetSecurityPolicyResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const listAccessPoliciesOperation = () =>
  ({
    name: "ListAccessPolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.ListAccessPolicies",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListAccessPoliciesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListAccessPoliciesRequest,
    output: Schemas_ListAccessPoliciesResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const listCollectionGroupsOperation = () =>
  ({
    name: "ListCollectionGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.ListCollectionGroups",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListCollectionGroupsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListCollectionGroupsRequest,
    output: Schemas_ListCollectionGroupsResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const listCollectionsOperation = () =>
  ({
    name: "ListCollections",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.ListCollections",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListCollectionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListCollectionsRequest,
    output: Schemas_ListCollectionsResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const listIngestionJobsOperation = () =>
  ({
    name: "ListIngestionJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.ListIngestionJobs",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListIngestionJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListIngestionJobsRequest,
    output: Schemas_ListIngestionJobsResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const listIngestionStreamsOperation = () =>
  ({
    name: "ListIngestionStreams",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.ListIngestionStreams",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListIngestionStreamsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListIngestionStreamsRequest,
    output: Schemas_ListIngestionStreamsResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const listLifecyclePoliciesOperation = () =>
  ({
    name: "ListLifecyclePolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.ListLifecyclePolicies",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListLifecyclePoliciesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListLifecyclePoliciesRequest,
    output: Schemas_ListLifecyclePoliciesResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const listSecurityConfigsOperation = () =>
  ({
    name: "ListSecurityConfigs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.ListSecurityConfigs",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListSecurityConfigsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListSecurityConfigsRequest,
    output: Schemas_ListSecurityConfigsResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const listSecurityPoliciesOperation = () =>
  ({
    name: "ListSecurityPolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.ListSecurityPolicies",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListSecurityPoliciesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListSecurityPoliciesRequest,
    output: Schemas_ListSecurityPoliciesResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.ListTagsForResource",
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
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const listVpcEndpointsOperation = () =>
  ({
    name: "ListVpcEndpoints",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.ListVpcEndpoints",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListVpcEndpointsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListVpcEndpointsRequest,
    output: Schemas_ListVpcEndpointsResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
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
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorServiceQuotaExceededException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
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
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const updateAccessPolicyOperation = () =>
  ({
    name: "UpdateAccessPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.UpdateAccessPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_UpdateAccessPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateAccessPolicyRequest,
    output: Schemas_UpdateAccessPolicyResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const updateAccountSettingsOperation = () =>
  ({
    name: "UpdateAccountSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.UpdateAccountSettings",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateAccountSettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateAccountSettingsRequest,
    output: Schemas_UpdateAccountSettingsResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorServiceQuotaExceededException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const updateCollectionOperation = () =>
  ({
    name: "UpdateCollection",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.UpdateCollection",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_UpdateCollectionRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateCollectionRequest,
    output: Schemas_UpdateCollectionResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const updateCollectionGroupOperation = () =>
  ({
    name: "UpdateCollectionGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.UpdateCollectionGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_UpdateCollectionGroupRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateCollectionGroupRequest,
    output: Schemas_UpdateCollectionGroupResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorServiceQuotaExceededException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const updateIndexOperation = () =>
  ({
    name: "UpdateIndex",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.UpdateIndex",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateIndexRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateIndexRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const updateLifecyclePolicyOperation = () =>
  ({
    name: "UpdateLifecyclePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.UpdateLifecyclePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_UpdateLifecyclePolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateLifecyclePolicyRequest,
    output: Schemas_UpdateLifecyclePolicyResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorServiceQuotaExceededException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const updateSecurityConfigOperation = () =>
  ({
    name: "UpdateSecurityConfig",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.UpdateSecurityConfig",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_UpdateSecurityConfigRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateSecurityConfigRequest,
    output: Schemas_UpdateSecurityConfigResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const updateSecurityPolicyOperation = () =>
  ({
    name: "UpdateSecurityPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.UpdateSecurityPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_UpdateSecurityPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateSecurityPolicyRequest,
    output: Schemas_UpdateSecurityPolicyResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorServiceQuotaExceededException,
      openSearchServerlessErrorResourceNotFoundException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

const updateVpcEndpointOperation = () =>
  ({
    name: "UpdateVpcEndpoint",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "OpenSearchServerless.UpdateVpcEndpoint",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_UpdateVpcEndpointRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateVpcEndpointRequest,
    output: Schemas_UpdateVpcEndpointResponse,
    errors: [
      openSearchServerlessErrorValidationException,
      openSearchServerlessErrorConflictException,
      openSearchServerlessErrorInternalServerException,
    ],
  }) as const;

/** Returns attributes for one or more collections, including the collection endpoint, the OpenSearch Dashboards endpoint, and FIPS-compliant endpoints. For more information, see Creating and managing Amazon OpenSearch Serverless collections. */
export const makeBatchGetCollection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      batchGetCollectionOperation(),
    ),
  );

/** Returns attributes for one or more collection groups, including capacity limits and the number of collections in each group. For more information, see Creating and managing Amazon OpenSearch Serverless collections. */
export const makeBatchGetCollectionGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      batchGetCollectionGroupOperation(),
    ),
  );

/** Returns a list of successful and failed retrievals for the OpenSearch Serverless indexes. For more information, see Viewing data lifecycle policies. */
export const makeBatchGetEffectiveLifecyclePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      batchGetEffectiveLifecyclePolicyOperation(),
    ),
  );

/** Returns one or more configured OpenSearch Serverless lifecycle policies. For more information, see Viewing data lifecycle policies. */
export const makeBatchGetLifecyclePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      batchGetLifecyclePolicyOperation(),
    ),
  );

/** Returns attributes for one or more VPC endpoints associated with the current account. For more information, see Access Amazon OpenSearch Serverless using an interface endpoint. */
export const makeBatchGetVpcEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      batchGetVpcEndpointOperation(),
    ),
  );

/** Cancels an in-progress ingestion job. Documents that were already indexed before the cancellation remain in the index. */
export const makeCancelIngestionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      cancelIngestionJobOperation(),
    ),
  );

/** Creates a data access policy for OpenSearch Serverless. Access policies limit access to collections and the resources within them, and allow a user to access that data irrespective of the access mechanism or network source. For more information, see Data access control for Amazon OpenSearch Serverless. */
export const makeCreateAccessPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      createAccessPolicyOperation(),
    ),
  );

/** Creates a new OpenSearch Serverless collection. For more information, see Creating and managing Amazon OpenSearch Serverless collections. */
export const makeCreateCollection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(createCollectionOperation()),
  );

/** Creates a collection group within OpenSearch Serverless. Collection groups let you manage OpenSearch Compute Units (OCUs) at a group level, with multiple collections sharing the group's capacity limits. */
export const makeCreateCollectionGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      createCollectionGroupOperation(),
    ),
  );

/** Creates an index within an OpenSearch Serverless collection. Unlike other OpenSearch indexes, indexes created by this API are automatically configured to conduct automatic semantic enrichment ingestion and search. For more information, see About automatic semantic enrichment in the OpenSearch User Guide. Success means AWS accepted the request. */
export const makeCreateIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(createIndexOperation()),
  );

/** Creates an ingestion job that performs a one-time bulk ingestion of data from an Amazon S3 bucket into an index in an OpenSearch Serverless collection. An ingestion job scans the source bucket, indexes the documents it finds, and then completes. To continuously ingest new data as it arrives, use CreateIngestionStream instead. */
export const makeCreateIngestionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      createIngestionJobOperation(),
    ),
  );

/** Creates an ingestion stream that continuously ingests data from an Amazon S3 bucket into an index in an OpenSearch Serverless collection. An ingestion stream processes Amazon S3 event notifications delivered to an Amazon SQS queue and ingests new objects as they arrive. The stream continues to ingest data until you delete it. To perform a one-time bulk ingestion instead, use CreateIngestionJob. */
export const makeCreateIngestionStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      createIngestionStreamOperation(),
    ),
  );

/** Creates a lifecyle policy to be applied to OpenSearch Serverless indexes. Lifecycle policies define the number of days or hours to retain the data on an OpenSearch Serverless index. For more information, see Creating data lifecycle policies. */
export const makeCreateLifecyclePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      createLifecyclePolicyOperation(),
    ),
  );

/** Specifies a security configuration for OpenSearch Serverless. For more information, see SAML authentication for Amazon OpenSearch Serverless. */
export const makeCreateSecurityConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      createSecurityConfigOperation(),
    ),
  );

/** Creates a security policy to be used by one or more OpenSearch Serverless collections. Security policies provide access to a collection and its OpenSearch Dashboards endpoint from public networks or specific VPC endpoints. They also allow you to secure a collection with a KMS encryption key. For more information, see Network access for Amazon OpenSearch Serverless and Encryption at rest for Amazon OpenSearch Serverless. */
export const makeCreateSecurityPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      createSecurityPolicyOperation(),
    ),
  );

/** Creates an OpenSearch Serverless-managed interface VPC endpoint. For more information, see Access Amazon OpenSearch Serverless using an interface endpoint. */
export const makeCreateVpcEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      createVpcEndpointOperation(),
    ),
  );

/** Deletes an OpenSearch Serverless access policy. For more information, see Data access control for Amazon OpenSearch Serverless. Success means AWS accepted the request. */
export const makeDeleteAccessPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      deleteAccessPolicyOperation(),
    ),
  );

/** Deletes an OpenSearch Serverless collection. For more information, see Creating and managing Amazon OpenSearch Serverless collections. */
export const makeDeleteCollection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(deleteCollectionOperation()),
  );

/** Deletes a collection group. You can only delete empty collection groups that contain no collections. For more information, see Creating and managing Amazon OpenSearch Serverless collections. Success means AWS accepted the request. */
export const makeDeleteCollectionGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      deleteCollectionGroupOperation(),
    ),
  );

/** Deletes an index from an OpenSearch Serverless collection. Be aware that the index might be configured to conduct automatic semantic enrichment ingestion and search. For more information, see About automatic semantic enrichment. Success means AWS accepted the request. */
export const makeDeleteIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(deleteIndexOperation()),
  );

/** Deletes an ingestion stream. Documents that were already indexed by the stream remain in the index. */
export const makeDeleteIngestionStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      deleteIngestionStreamOperation(),
    ),
  );

/** Deletes an OpenSearch Serverless lifecycle policy. For more information, see Deleting data lifecycle policies. Success means AWS accepted the request. */
export const makeDeleteLifecyclePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      deleteLifecyclePolicyOperation(),
    ),
  );

/** Deletes a security configuration for OpenSearch Serverless. For more information, see SAML authentication for Amazon OpenSearch Serverless. Success means AWS accepted the request. */
export const makeDeleteSecurityConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      deleteSecurityConfigOperation(),
    ),
  );

/** Deletes an OpenSearch Serverless security policy. Success means AWS accepted the request. */
export const makeDeleteSecurityPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      deleteSecurityPolicyOperation(),
    ),
  );

/** Deletes an OpenSearch Serverless-managed interface endpoint. For more information, see Access Amazon OpenSearch Serverless using an interface endpoint. */
export const makeDeleteVpcEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      deleteVpcEndpointOperation(),
    ),
  );

/** Returns an OpenSearch Serverless access policy. For more information, see Data access control for Amazon OpenSearch Serverless. */
export const makeGetAccessPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(getAccessPolicyOperation()),
  );

/** Returns account-level settings related to OpenSearch Serverless. */
export const makeGetAccountSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      getAccountSettingsOperation(),
    ),
  );

/** Retrieves information about an index in an OpenSearch Serverless collection, including its schema definition. The index might be configured to conduct automatic semantic enrichment ingestion and search. For more information, see About automatic semantic enrichment. */
export const makeGetIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(getIndexOperation()),
  );

/** Returns information about an ingestion job, including its configuration, status, and processing state. */
export const makeGetIngestionJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(getIngestionJobOperation()),
  );

/** Returns information about an ingestion stream, including its configuration, status, and processing state. */
export const makeGetIngestionStream = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      getIngestionStreamOperation(),
    ),
  );

/** Returns statistical information about your OpenSearch Serverless access policies, security configurations, and security policies. */
export const makeGetPoliciesStats = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(getPoliciesStatsOperation()),
  );

/** Returns information about an OpenSearch Serverless security configuration. For more information, see SAML authentication for Amazon OpenSearch Serverless. */
export const makeGetSecurityConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      getSecurityConfigOperation(),
    ),
  );

/** Returns information about a configured OpenSearch Serverless security policy. For more information, see Network access for Amazon OpenSearch Serverless and Encryption at rest for Amazon OpenSearch Serverless. */
export const makeGetSecurityPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      getSecurityPolicyOperation(),
    ),
  );

/** Returns information about a list of OpenSearch Serverless access policies. This call returns one page. Use listAccessPoliciesPages to read subsequent pages. */
export const makeListAccessPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      listAccessPoliciesOperation(),
    ),
  );

/** Returns a list of collection groups. For more information, see Creating and managing Amazon OpenSearch Serverless collections. This call returns one page. Use listCollectionGroupsPages to read subsequent pages. */
export const makeListCollectionGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      listCollectionGroupsOperation(),
    ),
  );

/** Lists all OpenSearch Serverless collections. For more information, see Creating and managing Amazon OpenSearch Serverless collections. This call returns one page. Use listCollectionsPages to read subsequent pages. */
export const makeListCollections = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(listCollectionsOperation()),
  );

/** Returns a list of ingestion jobs in a collection. This call returns one page. Use listIngestionJobsPages to read subsequent pages. */
export const makeListIngestionJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      listIngestionJobsOperation(),
    ),
  );

/** Returns a list of ingestion streams in a collection. This call returns one page. Use listIngestionStreamsPages to read subsequent pages. */
export const makeListIngestionStreams = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      listIngestionStreamsOperation(),
    ),
  );

/** Returns a list of OpenSearch Serverless lifecycle policies. For more information, see Viewing data lifecycle policies. This call returns one page. Use listLifecyclePoliciesPages to read subsequent pages. */
export const makeListLifecyclePolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      listLifecyclePoliciesOperation(),
    ),
  );

/** Returns information about configured OpenSearch Serverless security configurations. For more information, see SAML authentication for Amazon OpenSearch Serverless. This call returns one page. Use listSecurityConfigsPages to read subsequent pages. */
export const makeListSecurityConfigs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      listSecurityConfigsOperation(),
    ),
  );

/** Returns information about configured OpenSearch Serverless security policies. This call returns one page. Use listSecurityPoliciesPages to read subsequent pages. */
export const makeListSecurityPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      listSecurityPoliciesOperation(),
    ),
  );

/** Returns the tags for an OpenSearch Serverless resource. For more information, see Tagging Amazon OpenSearch Serverless collections. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      listTagsForResourceOperation(),
    ),
  );

/** Returns the OpenSearch Serverless-managed interface VPC endpoints associated with the current account. For more information, see Access Amazon OpenSearch Serverless using an interface endpoint. This call returns one page. Use listVpcEndpointsPages to read subsequent pages. */
export const makeListVpcEndpoints = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(listVpcEndpointsOperation()),
  );

/** Associates tags with an OpenSearch Serverless resource. For more information, see Tagging Amazon OpenSearch Serverless collections. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(tagResourceOperation()),
  );

/** Removes a tag or set of tags from an OpenSearch Serverless resource. For more information, see Tagging Amazon OpenSearch Serverless collections. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(untagResourceOperation()),
  );

/** Updates an OpenSearch Serverless access policy. For more information, see Data access control for Amazon OpenSearch Serverless. */
export const makeUpdateAccessPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      updateAccessPolicyOperation(),
    ),
  );

/** Update the OpenSearch Serverless settings for the current Amazon Web Services account. For more information, see Managing capacity limits for Amazon OpenSearch Serverless. */
export const makeUpdateAccountSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      updateAccountSettingsOperation(),
    ),
  );

/** Updates an OpenSearch Serverless collection. */
export const makeUpdateCollection = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(updateCollectionOperation()),
  );

/** Updates the description and capacity limits of a collection group. */
export const makeUpdateCollectionGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      updateCollectionGroupOperation(),
    ),
  );

/** Updates an existing index in an OpenSearch Serverless collection. This operation allows you to modify the index schema, including adding new fields or changing field mappings. You can also enable automatic semantic enrichment ingestion and search. For more information, see About automatic semantic enrichment. Success means AWS accepted the request. */
export const makeUpdateIndex = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(updateIndexOperation()),
  );

/** Updates an OpenSearch Serverless access policy. For more information, see Updating data lifecycle policies. */
export const makeUpdateLifecyclePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      updateLifecyclePolicyOperation(),
    ),
  );

/** Updates a security configuration for OpenSearch Serverless. For more information, see SAML authentication for Amazon OpenSearch Serverless. */
export const makeUpdateSecurityConfig = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      updateSecurityConfigOperation(),
    ),
  );

/** Updates an OpenSearch Serverless security policy. For more information, see Network access for Amazon OpenSearch Serverless and Encryption at rest for Amazon OpenSearch Serverless. */
export const makeUpdateSecurityPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      updateSecurityPolicyOperation(),
    ),
  );

/** Updates an OpenSearch Serverless-managed interface endpoint. For more information, see Access Amazon OpenSearch Serverless using an interface endpoint. */
export const makeUpdateVpcEndpoint = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(openSearchServerlessService)(
      updateVpcEndpointOperation(),
    ),
  );

/** The makeOpenSearchServerlessClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeOpenSearchServerlessClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(openSearchServerlessService);
    const bindOperationPages = aws.bindOperationPages(
      openSearchServerlessService,
    );
    const listAccessPoliciesOperationDefinition = listAccessPoliciesOperation();
    const listCollectionGroupsOperationDefinition =
      listCollectionGroupsOperation();
    const listCollectionsOperationDefinition = listCollectionsOperation();
    const listIngestionJobsOperationDefinition = listIngestionJobsOperation();
    const listIngestionStreamsOperationDefinition =
      listIngestionStreamsOperation();
    const listLifecyclePoliciesOperationDefinition =
      listLifecyclePoliciesOperation();
    const listSecurityConfigsOperationDefinition =
      listSecurityConfigsOperation();
    const listSecurityPoliciesOperationDefinition =
      listSecurityPoliciesOperation();
    const listVpcEndpointsOperationDefinition = listVpcEndpointsOperation();
    return {
      /** Returns attributes for one or more collections, including the collection endpoint, the OpenSearch Dashboards endpoint, and FIPS-compliant endpoints. For more information, see Creating and managing Amazon OpenSearch Serverless collections. */
      batchGetCollection: bindOperation(batchGetCollectionOperation()),
      /** Returns attributes for one or more collection groups, including capacity limits and the number of collections in each group. For more information, see Creating and managing Amazon OpenSearch Serverless collections. */
      batchGetCollectionGroup: bindOperation(
        batchGetCollectionGroupOperation(),
      ),
      /** Returns a list of successful and failed retrievals for the OpenSearch Serverless indexes. For more information, see Viewing data lifecycle policies. */
      batchGetEffectiveLifecyclePolicy: bindOperation(
        batchGetEffectiveLifecyclePolicyOperation(),
      ),
      /** Returns one or more configured OpenSearch Serverless lifecycle policies. For more information, see Viewing data lifecycle policies. */
      batchGetLifecyclePolicy: bindOperation(
        batchGetLifecyclePolicyOperation(),
      ),
      /** Returns attributes for one or more VPC endpoints associated with the current account. For more information, see Access Amazon OpenSearch Serverless using an interface endpoint. */
      batchGetVpcEndpoint: bindOperation(batchGetVpcEndpointOperation()),
      /** Cancels an in-progress ingestion job. Documents that were already indexed before the cancellation remain in the index. */
      cancelIngestionJob: bindOperation(cancelIngestionJobOperation()),
      /** Creates a data access policy for OpenSearch Serverless. Access policies limit access to collections and the resources within them, and allow a user to access that data irrespective of the access mechanism or network source. For more information, see Data access control for Amazon OpenSearch Serverless. */
      createAccessPolicy: bindOperation(createAccessPolicyOperation()),
      /** Creates a new OpenSearch Serverless collection. For more information, see Creating and managing Amazon OpenSearch Serverless collections. */
      createCollection: bindOperation(createCollectionOperation()),
      /** Creates a collection group within OpenSearch Serverless. Collection groups let you manage OpenSearch Compute Units (OCUs) at a group level, with multiple collections sharing the group's capacity limits. */
      createCollectionGroup: bindOperation(createCollectionGroupOperation()),
      /** Creates an index within an OpenSearch Serverless collection. Unlike other OpenSearch indexes, indexes created by this API are automatically configured to conduct automatic semantic enrichment ingestion and search. For more information, see About automatic semantic enrichment in the OpenSearch User Guide. Success means AWS accepted the request. */
      createIndex: bindOperation(createIndexOperation()),
      /** Creates an ingestion job that performs a one-time bulk ingestion of data from an Amazon S3 bucket into an index in an OpenSearch Serverless collection. An ingestion job scans the source bucket, indexes the documents it finds, and then completes. To continuously ingest new data as it arrives, use CreateIngestionStream instead. */
      createIngestionJob: bindOperation(createIngestionJobOperation()),
      /** Creates an ingestion stream that continuously ingests data from an Amazon S3 bucket into an index in an OpenSearch Serverless collection. An ingestion stream processes Amazon S3 event notifications delivered to an Amazon SQS queue and ingests new objects as they arrive. The stream continues to ingest data until you delete it. To perform a one-time bulk ingestion instead, use CreateIngestionJob. */
      createIngestionStream: bindOperation(createIngestionStreamOperation()),
      /** Creates a lifecyle policy to be applied to OpenSearch Serverless indexes. Lifecycle policies define the number of days or hours to retain the data on an OpenSearch Serverless index. For more information, see Creating data lifecycle policies. */
      createLifecyclePolicy: bindOperation(createLifecyclePolicyOperation()),
      /** Specifies a security configuration for OpenSearch Serverless. For more information, see SAML authentication for Amazon OpenSearch Serverless. */
      createSecurityConfig: bindOperation(createSecurityConfigOperation()),
      /** Creates a security policy to be used by one or more OpenSearch Serverless collections. Security policies provide access to a collection and its OpenSearch Dashboards endpoint from public networks or specific VPC endpoints. They also allow you to secure a collection with a KMS encryption key. For more information, see Network access for Amazon OpenSearch Serverless and Encryption at rest for Amazon OpenSearch Serverless. */
      createSecurityPolicy: bindOperation(createSecurityPolicyOperation()),
      /** Creates an OpenSearch Serverless-managed interface VPC endpoint. For more information, see Access Amazon OpenSearch Serverless using an interface endpoint. */
      createVpcEndpoint: bindOperation(createVpcEndpointOperation()),
      /** Deletes an OpenSearch Serverless access policy. For more information, see Data access control for Amazon OpenSearch Serverless. Success means AWS accepted the request. */
      deleteAccessPolicy: bindOperation(deleteAccessPolicyOperation()),
      /** Deletes an OpenSearch Serverless collection. For more information, see Creating and managing Amazon OpenSearch Serverless collections. */
      deleteCollection: bindOperation(deleteCollectionOperation()),
      /** Deletes a collection group. You can only delete empty collection groups that contain no collections. For more information, see Creating and managing Amazon OpenSearch Serverless collections. Success means AWS accepted the request. */
      deleteCollectionGroup: bindOperation(deleteCollectionGroupOperation()),
      /** Deletes an index from an OpenSearch Serverless collection. Be aware that the index might be configured to conduct automatic semantic enrichment ingestion and search. For more information, see About automatic semantic enrichment. Success means AWS accepted the request. */
      deleteIndex: bindOperation(deleteIndexOperation()),
      /** Deletes an ingestion stream. Documents that were already indexed by the stream remain in the index. */
      deleteIngestionStream: bindOperation(deleteIngestionStreamOperation()),
      /** Deletes an OpenSearch Serverless lifecycle policy. For more information, see Deleting data lifecycle policies. Success means AWS accepted the request. */
      deleteLifecyclePolicy: bindOperation(deleteLifecyclePolicyOperation()),
      /** Deletes a security configuration for OpenSearch Serverless. For more information, see SAML authentication for Amazon OpenSearch Serverless. Success means AWS accepted the request. */
      deleteSecurityConfig: bindOperation(deleteSecurityConfigOperation()),
      /** Deletes an OpenSearch Serverless security policy. Success means AWS accepted the request. */
      deleteSecurityPolicy: bindOperation(deleteSecurityPolicyOperation()),
      /** Deletes an OpenSearch Serverless-managed interface endpoint. For more information, see Access Amazon OpenSearch Serverless using an interface endpoint. */
      deleteVpcEndpoint: bindOperation(deleteVpcEndpointOperation()),
      /** Returns an OpenSearch Serverless access policy. For more information, see Data access control for Amazon OpenSearch Serverless. */
      getAccessPolicy: bindOperation(getAccessPolicyOperation()),
      /** Returns account-level settings related to OpenSearch Serverless. */
      getAccountSettings: bindOperation(getAccountSettingsOperation()),
      /** Retrieves information about an index in an OpenSearch Serverless collection, including its schema definition. The index might be configured to conduct automatic semantic enrichment ingestion and search. For more information, see About automatic semantic enrichment. */
      getIndex: bindOperation(getIndexOperation()),
      /** Returns information about an ingestion job, including its configuration, status, and processing state. */
      getIngestionJob: bindOperation(getIngestionJobOperation()),
      /** Returns information about an ingestion stream, including its configuration, status, and processing state. */
      getIngestionStream: bindOperation(getIngestionStreamOperation()),
      /** Returns statistical information about your OpenSearch Serverless access policies, security configurations, and security policies. */
      getPoliciesStats: bindOperation(getPoliciesStatsOperation()),
      /** Returns information about an OpenSearch Serverless security configuration. For more information, see SAML authentication for Amazon OpenSearch Serverless. */
      getSecurityConfig: bindOperation(getSecurityConfigOperation()),
      /** Returns information about a configured OpenSearch Serverless security policy. For more information, see Network access for Amazon OpenSearch Serverless and Encryption at rest for Amazon OpenSearch Serverless. */
      getSecurityPolicy: bindOperation(getSecurityPolicyOperation()),
      /** Returns information about a list of OpenSearch Serverless access policies. This call returns one page. Use listAccessPoliciesPages to read subsequent pages. */
      listAccessPolicies: bindOperation(listAccessPoliciesOperationDefinition),
      /** Returns a list of collection groups. For more information, see Creating and managing Amazon OpenSearch Serverless collections. This call returns one page. Use listCollectionGroupsPages to read subsequent pages. */
      listCollectionGroups: bindOperation(
        listCollectionGroupsOperationDefinition,
      ),
      /** Lists all OpenSearch Serverless collections. For more information, see Creating and managing Amazon OpenSearch Serverless collections. This call returns one page. Use listCollectionsPages to read subsequent pages. */
      listCollections: bindOperation(listCollectionsOperationDefinition),
      /** Returns a list of ingestion jobs in a collection. This call returns one page. Use listIngestionJobsPages to read subsequent pages. */
      listIngestionJobs: bindOperation(listIngestionJobsOperationDefinition),
      /** Returns a list of ingestion streams in a collection. This call returns one page. Use listIngestionStreamsPages to read subsequent pages. */
      listIngestionStreams: bindOperation(
        listIngestionStreamsOperationDefinition,
      ),
      /** Returns a list of OpenSearch Serverless lifecycle policies. For more information, see Viewing data lifecycle policies. This call returns one page. Use listLifecyclePoliciesPages to read subsequent pages. */
      listLifecyclePolicies: bindOperation(
        listLifecyclePoliciesOperationDefinition,
      ),
      /** Returns information about configured OpenSearch Serverless security configurations. For more information, see SAML authentication for Amazon OpenSearch Serverless. This call returns one page. Use listSecurityConfigsPages to read subsequent pages. */
      listSecurityConfigs: bindOperation(
        listSecurityConfigsOperationDefinition,
      ),
      /** Returns information about configured OpenSearch Serverless security policies. This call returns one page. Use listSecurityPoliciesPages to read subsequent pages. */
      listSecurityPolicies: bindOperation(
        listSecurityPoliciesOperationDefinition,
      ),
      /** Returns the tags for an OpenSearch Serverless resource. For more information, see Tagging Amazon OpenSearch Serverless collections. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Returns the OpenSearch Serverless-managed interface VPC endpoints associated with the current account. For more information, see Access Amazon OpenSearch Serverless using an interface endpoint. This call returns one page. Use listVpcEndpointsPages to read subsequent pages. */
      listVpcEndpoints: bindOperation(listVpcEndpointsOperationDefinition),
      /** Associates tags with an OpenSearch Serverless resource. For more information, see Tagging Amazon OpenSearch Serverless collections. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes a tag or set of tags from an OpenSearch Serverless resource. For more information, see Tagging Amazon OpenSearch Serverless collections. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an OpenSearch Serverless access policy. For more information, see Data access control for Amazon OpenSearch Serverless. */
      updateAccessPolicy: bindOperation(updateAccessPolicyOperation()),
      /** Update the OpenSearch Serverless settings for the current Amazon Web Services account. For more information, see Managing capacity limits for Amazon OpenSearch Serverless. */
      updateAccountSettings: bindOperation(updateAccountSettingsOperation()),
      /** Updates an OpenSearch Serverless collection. */
      updateCollection: bindOperation(updateCollectionOperation()),
      /** Updates the description and capacity limits of a collection group. */
      updateCollectionGroup: bindOperation(updateCollectionGroupOperation()),
      /** Updates an existing index in an OpenSearch Serverless collection. This operation allows you to modify the index schema, including adding new fields or changing field mappings. You can also enable automatic semantic enrichment ingestion and search. For more information, see About automatic semantic enrichment. Success means AWS accepted the request. */
      updateIndex: bindOperation(updateIndexOperation()),
      /** Updates an OpenSearch Serverless access policy. For more information, see Updating data lifecycle policies. */
      updateLifecyclePolicy: bindOperation(updateLifecyclePolicyOperation()),
      /** Updates a security configuration for OpenSearch Serverless. For more information, see SAML authentication for Amazon OpenSearch Serverless. */
      updateSecurityConfig: bindOperation(updateSecurityConfigOperation()),
      /** Updates an OpenSearch Serverless security policy. For more information, see Network access for Amazon OpenSearch Serverless and Encryption at rest for Amazon OpenSearch Serverless. */
      updateSecurityPolicy: bindOperation(updateSecurityPolicyOperation()),
      /** Updates an OpenSearch Serverless-managed interface endpoint. For more information, see Access Amazon OpenSearch Serverless using an interface endpoint. */
      updateVpcEndpoint: bindOperation(updateVpcEndpointOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listAccessPoliciesPages: bindOperationPages(
        listAccessPoliciesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCollectionGroupsPages: bindOperationPages(
        listCollectionGroupsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCollectionsPages: bindOperationPages(
        listCollectionsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIngestionJobsPages: bindOperationPages(
        listIngestionJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIngestionStreamsPages: bindOperationPages(
        listIngestionStreamsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLifecyclePoliciesPages: bindOperationPages(
        listLifecyclePoliciesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSecurityConfigsPages: bindOperationPages(
        listSecurityConfigsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSecurityPoliciesPages: bindOperationPages(
        listSecurityPoliciesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listVpcEndpointsPages: bindOperationPages(
        listVpcEndpointsOperationDefinition,
      ),
    };
  },
);
