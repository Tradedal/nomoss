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
  BatchGetPolicyInput as Schemas_BatchGetPolicyInput,
  BatchGetPolicyOutput as Schemas_BatchGetPolicyOutput,
  BatchIsAuthorizedInput as Schemas_BatchIsAuthorizedInput,
  BatchIsAuthorizedOutput as Schemas_BatchIsAuthorizedOutput,
  BatchIsAuthorizedWithTokenInput as Schemas_BatchIsAuthorizedWithTokenInput,
  BatchIsAuthorizedWithTokenOutput as Schemas_BatchIsAuthorizedWithTokenOutput,
  ConflictException as Schemas_ConflictException,
  CreateIdentitySourceInput as Schemas_CreateIdentitySourceInput,
  CreateIdentitySourceOutput as Schemas_CreateIdentitySourceOutput,
  CreatePolicyInput as Schemas_CreatePolicyInput,
  CreatePolicyOutput as Schemas_CreatePolicyOutput,
  CreatePolicyStoreAliasInput as Schemas_CreatePolicyStoreAliasInput,
  CreatePolicyStoreAliasOutput as Schemas_CreatePolicyStoreAliasOutput,
  CreatePolicyStoreInput as Schemas_CreatePolicyStoreInput,
  CreatePolicyStoreOutput as Schemas_CreatePolicyStoreOutput,
  CreatePolicyTemplateInput as Schemas_CreatePolicyTemplateInput,
  CreatePolicyTemplateOutput as Schemas_CreatePolicyTemplateOutput,
  DeleteIdentitySourceInput as Schemas_DeleteIdentitySourceInput,
  DeletePolicyInput as Schemas_DeletePolicyInput,
  DeletePolicyStoreAliasInput as Schemas_DeletePolicyStoreAliasInput,
  DeletePolicyStoreInput as Schemas_DeletePolicyStoreInput,
  DeletePolicyTemplateInput as Schemas_DeletePolicyTemplateInput,
  GetIdentitySourceInput as Schemas_GetIdentitySourceInput,
  GetIdentitySourceOutput as Schemas_GetIdentitySourceOutput,
  GetPolicyInput as Schemas_GetPolicyInput,
  GetPolicyOutput as Schemas_GetPolicyOutput,
  GetPolicyStoreAliasInput as Schemas_GetPolicyStoreAliasInput,
  GetPolicyStoreAliasOutput as Schemas_GetPolicyStoreAliasOutput,
  GetPolicyStoreInput as Schemas_GetPolicyStoreInput,
  GetPolicyStoreOutput as Schemas_GetPolicyStoreOutput,
  GetPolicyTemplateInput as Schemas_GetPolicyTemplateInput,
  GetPolicyTemplateOutput as Schemas_GetPolicyTemplateOutput,
  GetSchemaInput as Schemas_GetSchemaInput,
  GetSchemaOutput as Schemas_GetSchemaOutput,
  InternalServerException as Schemas_InternalServerException,
  InvalidStateException as Schemas_InvalidStateException,
  IsAuthorizedInput as Schemas_IsAuthorizedInput,
  IsAuthorizedOutput as Schemas_IsAuthorizedOutput,
  IsAuthorizedWithTokenInput as Schemas_IsAuthorizedWithTokenInput,
  IsAuthorizedWithTokenOutput as Schemas_IsAuthorizedWithTokenOutput,
  ListIdentitySourcesInput as Schemas_ListIdentitySourcesInput,
  ListIdentitySourcesOutput as Schemas_ListIdentitySourcesOutput,
  ListPoliciesInput as Schemas_ListPoliciesInput,
  ListPoliciesOutput as Schemas_ListPoliciesOutput,
  ListPolicyStoreAliasesInput as Schemas_ListPolicyStoreAliasesInput,
  ListPolicyStoreAliasesOutput as Schemas_ListPolicyStoreAliasesOutput,
  ListPolicyStoresInput as Schemas_ListPolicyStoresInput,
  ListPolicyStoresOutput as Schemas_ListPolicyStoresOutput,
  ListPolicyTemplatesInput as Schemas_ListPolicyTemplatesInput,
  ListPolicyTemplatesOutput as Schemas_ListPolicyTemplatesOutput,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceOutput as Schemas_ListTagsForResourceOutput,
  PutSchemaInput as Schemas_PutSchemaInput,
  PutSchemaOutput as Schemas_PutSchemaOutput,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  TooManyTagsException as Schemas_TooManyTagsException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateIdentitySourceInput as Schemas_UpdateIdentitySourceInput,
  UpdateIdentitySourceOutput as Schemas_UpdateIdentitySourceOutput,
  UpdatePolicyInput as Schemas_UpdatePolicyInput,
  UpdatePolicyOutput as Schemas_UpdatePolicyOutput,
  UpdatePolicyStoreInput as Schemas_UpdatePolicyStoreInput,
  UpdatePolicyStoreOutput as Schemas_UpdatePolicyStoreOutput,
  UpdatePolicyTemplateInput as Schemas_UpdatePolicyTemplateInput,
  UpdatePolicyTemplateOutput as Schemas_UpdatePolicyTemplateOutput,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const verifiedPermissionsService: AwsServiceDefinition = {
  service: "com.amazonaws.verifiedpermissions#VerifiedPermissions",
  version: "2021-12-01",
  protocol: "awsJson1_0",
  signingName: "verifiedpermissions",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://verifiedpermissions.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://verifiedpermissions.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://verifiedpermissions.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://verifiedpermissions.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://verifiedpermissions.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://verifiedpermissions.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://verifiedpermissions-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://verifiedpermissions-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://verifiedpermissions-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://verifiedpermissions-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://verifiedpermissions-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://verifiedpermissions-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://verifiedpermissions.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://verifiedpermissions.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://verifiedpermissions.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://verifiedpermissions.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://verifiedpermissions.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://verifiedpermissions.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://verifiedpermissions-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://verifiedpermissions-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://verifiedpermissions-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://verifiedpermissions-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://verifiedpermissions-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://verifiedpermissions-fips.{region}.api.amazonwebservices.eu",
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

const verifiedPermissionsErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const verifiedPermissionsErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const verifiedPermissionsErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const verifiedPermissionsErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const verifiedPermissionsErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const verifiedPermissionsErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const verifiedPermissionsErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const verifiedPermissionsErrorInvalidStateException = {
  name: "InvalidStateException",
  retryable: null,
  schema: Schemas_InvalidStateException,
};

const verifiedPermissionsErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const batchGetPolicyOperation = () =>
  ({
    name: "BatchGetPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.BatchGetPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_BatchGetPolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_BatchGetPolicyInput,
    output: Schemas_BatchGetPolicyOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const batchIsAuthorizedOperation = () =>
  ({
    name: "BatchIsAuthorized",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.BatchIsAuthorized",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_BatchIsAuthorizedInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_BatchIsAuthorizedInput,
    output: Schemas_BatchIsAuthorizedOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const batchIsAuthorizedWithTokenOperation = () =>
  ({
    name: "BatchIsAuthorizedWithToken",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.BatchIsAuthorizedWithToken",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_BatchIsAuthorizedWithTokenInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_BatchIsAuthorizedWithTokenInput,
    output: Schemas_BatchIsAuthorizedWithTokenOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const createIdentitySourceOperation = () =>
  ({
    name: "CreateIdentitySource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.CreateIdentitySource",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreateIdentitySourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateIdentitySourceInput,
    output: Schemas_CreateIdentitySourceOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorServiceQuotaExceededException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorConflictException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const createPolicyOperation = () =>
  ({
    name: "CreatePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.CreatePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreatePolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreatePolicyInput,
    output: Schemas_CreatePolicyOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorServiceQuotaExceededException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorConflictException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const createPolicyStoreOperation = () =>
  ({
    name: "CreatePolicyStore",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.CreatePolicyStore",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreatePolicyStoreInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreatePolicyStoreInput,
    output: Schemas_CreatePolicyStoreOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorServiceQuotaExceededException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorConflictException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const createPolicyStoreAliasOperation = () =>
  ({
    name: "CreatePolicyStoreAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.CreatePolicyStoreAlias",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreatePolicyStoreAliasInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreatePolicyStoreAliasInput,
    output: Schemas_CreatePolicyStoreAliasOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorServiceQuotaExceededException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorConflictException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const createPolicyTemplateOperation = () =>
  ({
    name: "CreatePolicyTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.CreatePolicyTemplate",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["clientToken"],
    requestFields: {
      payload: Schemas_CreatePolicyTemplateInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreatePolicyTemplateInput,
    output: Schemas_CreatePolicyTemplateOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorServiceQuotaExceededException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorConflictException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const deleteIdentitySourceOperation = () =>
  ({
    name: "DeleteIdentitySource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.DeleteIdentitySource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteIdentitySourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteIdentitySourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorConflictException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const deletePolicyOperation = () =>
  ({
    name: "DeletePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.DeletePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeletePolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeletePolicyInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorConflictException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const deletePolicyStoreOperation = () =>
  ({
    name: "DeletePolicyStore",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.DeletePolicyStore",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeletePolicyStoreInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeletePolicyStoreInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorInvalidStateException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const deletePolicyStoreAliasOperation = () =>
  ({
    name: "DeletePolicyStoreAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.DeletePolicyStoreAlias",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeletePolicyStoreAliasInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeletePolicyStoreAliasInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorInvalidStateException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const deletePolicyTemplateOperation = () =>
  ({
    name: "DeletePolicyTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.DeletePolicyTemplate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeletePolicyTemplateInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeletePolicyTemplateInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorConflictException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const getIdentitySourceOperation = () =>
  ({
    name: "GetIdentitySource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.GetIdentitySource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetIdentitySourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetIdentitySourceInput,
    output: Schemas_GetIdentitySourceOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const getPolicyOperation = () =>
  ({
    name: "GetPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.GetPolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetPolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetPolicyInput,
    output: Schemas_GetPolicyOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const getPolicyStoreOperation = () =>
  ({
    name: "GetPolicyStore",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.GetPolicyStore",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetPolicyStoreInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetPolicyStoreInput,
    output: Schemas_GetPolicyStoreOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const getPolicyStoreAliasOperation = () =>
  ({
    name: "GetPolicyStoreAlias",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.GetPolicyStoreAlias",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetPolicyStoreAliasInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetPolicyStoreAliasInput,
    output: Schemas_GetPolicyStoreAliasOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const getPolicyTemplateOperation = () =>
  ({
    name: "GetPolicyTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.GetPolicyTemplate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetPolicyTemplateInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetPolicyTemplateInput,
    output: Schemas_GetPolicyTemplateOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const getSchemaOperation = () =>
  ({
    name: "GetSchema",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.GetSchema",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetSchemaInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetSchemaInput,
    output: Schemas_GetSchemaOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const isAuthorizedOperation = () =>
  ({
    name: "IsAuthorized",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.IsAuthorized",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_IsAuthorizedInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_IsAuthorizedInput,
    output: Schemas_IsAuthorizedOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const isAuthorizedWithTokenOperation = () =>
  ({
    name: "IsAuthorizedWithToken",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.IsAuthorizedWithToken",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_IsAuthorizedWithTokenInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_IsAuthorizedWithTokenInput,
    output: Schemas_IsAuthorizedWithTokenOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const listIdentitySourcesOperation = () =>
  ({
    name: "ListIdentitySources",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.ListIdentitySources",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListIdentitySourcesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListIdentitySourcesInput,
    output: Schemas_ListIdentitySourcesOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const listPoliciesOperation = () =>
  ({
    name: "ListPolicies",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.ListPolicies",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListPoliciesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListPoliciesInput,
    output: Schemas_ListPoliciesOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const listPolicyStoreAliasesOperation = () =>
  ({
    name: "ListPolicyStoreAliases",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.ListPolicyStoreAliases",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListPolicyStoreAliasesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListPolicyStoreAliasesInput,
    output: Schemas_ListPolicyStoreAliasesOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const listPolicyStoresOperation = () =>
  ({
    name: "ListPolicyStores",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.ListPolicyStores",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListPolicyStoresInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListPolicyStoresInput,
    output: Schemas_ListPolicyStoresOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const listPolicyTemplatesOperation = () =>
  ({
    name: "ListPolicyTemplates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.ListPolicyTemplates",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListPolicyTemplatesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListPolicyTemplatesInput,
    output: Schemas_ListPolicyTemplatesOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceInput,
    output: Schemas_ListTagsForResourceOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const putSchemaOperation = () =>
  ({
    name: "PutSchema",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.PutSchema",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_PutSchemaInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_PutSchemaInput,
    output: Schemas_PutSchemaOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorServiceQuotaExceededException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorConflictException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.TagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_TagResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_TagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      verifiedPermissionsErrorTooManyTagsException,
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.UntagResource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UntagResourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UntagResourceInput,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const updateIdentitySourceOperation = () =>
  ({
    name: "UpdateIdentitySource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.UpdateIdentitySource",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateIdentitySourceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateIdentitySourceInput,
    output: Schemas_UpdateIdentitySourceOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorConflictException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const updatePolicyOperation = () =>
  ({
    name: "UpdatePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.UpdatePolicy",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdatePolicyInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdatePolicyInput,
    output: Schemas_UpdatePolicyOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorServiceQuotaExceededException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorConflictException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const updatePolicyStoreOperation = () =>
  ({
    name: "UpdatePolicyStore",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.UpdatePolicyStore",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdatePolicyStoreInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdatePolicyStoreInput,
    output: Schemas_UpdatePolicyStoreOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorConflictException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

const updatePolicyTemplateOperation = () =>
  ({
    name: "UpdatePolicyTemplate",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "VerifiedPermissions.UpdatePolicyTemplate",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdatePolicyTemplateInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdatePolicyTemplateInput,
    output: Schemas_UpdatePolicyTemplateOutput,
    errors: [
      verifiedPermissionsErrorValidationException,
      verifiedPermissionsErrorAccessDeniedException,
      verifiedPermissionsErrorResourceNotFoundException,
      verifiedPermissionsErrorConflictException,
      verifiedPermissionsErrorThrottlingException,
      verifiedPermissionsErrorInternalServerException,
    ],
  }) as const;

/** Retrieves information about a group (batch) of policies. */
export const makeBatchGetPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(batchGetPolicyOperation()),
  );

/** Makes a series of decisions about multiple authorization requests for one principal or resource. Each request contains the equivalent content of an IsAuthorized request: principal, action, resource, and context. Either the principal or the resource parameter must be identical across all requests. For example, Verified Permissions won't evaluate a pair of requests where bob views photo1 and alice views photo2. Authorization of bob to view photo1 and photo2, or bob and alice to view photo1, are valid batches. */
export const makeBatchIsAuthorized = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(batchIsAuthorizedOperation()),
  );

/** Makes a series of decisions about multiple authorization requests for one token. The principal in this request comes from an external identity source in the form of an identity or access token, formatted as a JSON web token (JWT). The information in the parameters can also define additional context that Verified Permissions can include in the evaluations. */
export const makeBatchIsAuthorizedWithToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(
      batchIsAuthorizedWithTokenOperation(),
    ),
  );

/** Adds an identity source to a policy store–an Amazon Cognito user pool or OpenID Connect (OIDC) identity provider (IdP). */
export const makeCreateIdentitySource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(
      createIdentitySourceOperation(),
    ),
  );

/** Creates a Cedar policy and saves it in the specified policy store. You can create either a static policy or a policy linked to a policy template. */
export const makeCreatePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(createPolicyOperation()),
  );

/** Creates a policy store. A policy store is a container for policy resources. */
export const makeCreatePolicyStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(createPolicyStoreOperation()),
  );

/** Creates a policy store alias for the specified policy store. A policy store alias is an alternative identifier that you can use to reference a policy store in API operations. */
export const makeCreatePolicyStoreAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(
      createPolicyStoreAliasOperation(),
    ),
  );

/** Creates a policy template. A template can use placeholders for the principal and resource. A template must be instantiated into a policy by associating it with specific principals and resources to use for the placeholders. That instantiated policy can then be considered in authorization decisions. The instantiated policy works identically to any other policy, except that it is dynamically linked to the template. If the template changes, then any policies that are linked to that template are immediately updated as well. */
export const makeCreatePolicyTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(
      createPolicyTemplateOperation(),
    ),
  );

/** Deletes an identity source that references an identity provider (IdP) such as Amazon Cognito. After you delete the identity source, you can no longer use tokens for identities from that identity source to represent principals in authorization queries made using IsAuthorizedWithToken. operations. Success means AWS accepted the request. */
export const makeDeleteIdentitySource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(
      deleteIdentitySourceOperation(),
    ),
  );

/** Deletes the specified policy from the policy store. Success means AWS accepted the request. */
export const makeDeletePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(deletePolicyOperation()),
  );

/** Deletes the specified policy store. Success means AWS accepted the request. */
export const makeDeletePolicyStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(deletePolicyStoreOperation()),
  );

/** Deletes the specified policy store alias. Success means AWS accepted the request. */
export const makeDeletePolicyStoreAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(
      deletePolicyStoreAliasOperation(),
    ),
  );

/** Deletes the specified policy template from the policy store. Success means AWS accepted the request. */
export const makeDeletePolicyTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(
      deletePolicyTemplateOperation(),
    ),
  );

/** Retrieves the details about the specified identity source. */
export const makeGetIdentitySource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(getIdentitySourceOperation()),
  );

/** Retrieves information about the specified policy. */
export const makeGetPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(getPolicyOperation()),
  );

/** Retrieves details about a policy store. */
export const makeGetPolicyStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(getPolicyStoreOperation()),
  );

/** Retrieves details about the specified policy store alias. */
export const makeGetPolicyStoreAlias = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(
      getPolicyStoreAliasOperation(),
    ),
  );

/** Retrieve the details for the specified policy template in the specified policy store. */
export const makeGetPolicyTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(getPolicyTemplateOperation()),
  );

/** Retrieve the details for the specified schema in the specified policy store. */
export const makeGetSchema = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(getSchemaOperation()),
  );

/** Makes an authorization decision about a service request described in the parameters. The information in the parameters can also define additional context that Verified Permissions can include in the evaluation. The request is evaluated against all matching policies in the specified policy store. The result of the decision is either Allow or Deny, along with a list of the policies that resulted in the decision. */
export const makeIsAuthorized = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(isAuthorizedOperation()),
  );

/** Makes an authorization decision about a service request described in the parameters. The principal in this request comes from an external identity source in the form of an identity token formatted as a JSON web token (JWT). The information in the parameters can also define additional context that Verified Permissions can include in the evaluation. The request is evaluated against all matching policies in the specified policy store. The result of the decision is either Allow or Deny, along with a list of the policies that resulted in the decision. */
export const makeIsAuthorizedWithToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(
      isAuthorizedWithTokenOperation(),
    ),
  );

/** Returns a paginated list of all of the identity sources defined in the specified policy store. This call returns one page. Use listIdentitySourcesPages to read subsequent pages. */
export const makeListIdentitySources = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(
      listIdentitySourcesOperation(),
    ),
  );

/** Returns a paginated list of all policies stored in the specified policy store. This call returns one page. Use listPoliciesPages to read subsequent pages. */
export const makeListPolicies = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(listPoliciesOperation()),
  );

/** Returns a paginated list of all policy store aliases in the calling Amazon Web Services account. This call returns one page. Use listPolicyStoreAliasesPages to read subsequent pages. */
export const makeListPolicyStoreAliases = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(
      listPolicyStoreAliasesOperation(),
    ),
  );

/** Returns a paginated list of all policy stores in the calling Amazon Web Services account. This call returns one page. Use listPolicyStoresPages to read subsequent pages. */
export const makeListPolicyStores = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(listPolicyStoresOperation()),
  );

/** Returns a paginated list of all policy templates in the specified policy store. This call returns one page. Use listPolicyTemplatesPages to read subsequent pages. */
export const makeListPolicyTemplates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(
      listPolicyTemplatesOperation(),
    ),
  );

/** Returns the tags associated with the specified Amazon Verified Permissions resource. In Verified Permissions, policy stores can be tagged. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(
      listTagsForResourceOperation(),
    ),
  );

/** Creates or updates the policy schema in the specified policy store. The schema is used to validate any Cedar policies and policy templates submitted to the policy store. Any changes to the schema validate only policies and templates submitted after the schema change. Existing policies and templates are not re-evaluated against the changed schema. If you later update a policy, then it is evaluated against the new schema at that time. */
export const makePutSchema = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(putSchemaOperation()),
  );

/** Assigns one or more tags (key-value pairs) to the specified Amazon Verified Permissions resource. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. In Verified Permissions, policy stores can be tagged. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified Amazon Verified Permissions resource. In Verified Permissions, policy stores can be tagged. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(untagResourceOperation()),
  );

/** Updates the specified identity source to use a new identity provider (IdP), or to change the mapping of identities from the IdP to a different principal entity type. */
export const makeUpdateIdentitySource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(
      updateIdentitySourceOperation(),
    ),
  );

/** Modifies a Cedar static policy in the specified policy store. You can change only certain elements of the UpdatePolicyDefinition parameter. You can directly update only static policies. To change a template-linked policy, you must update the template instead, using UpdatePolicyTemplate. */
export const makeUpdatePolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(updatePolicyOperation()),
  );

/** Modifies the validation setting for a policy store. */
export const makeUpdatePolicyStore = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(updatePolicyStoreOperation()),
  );

/** Updates the specified policy template. You can update only the description and the some elements of the policyBody. */
export const makeUpdatePolicyTemplate = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(verifiedPermissionsService)(
      updatePolicyTemplateOperation(),
    ),
  );

/** The makeVerifiedPermissionsClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeVerifiedPermissionsClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(verifiedPermissionsService);
    const bindOperationPages = aws.bindOperationPages(
      verifiedPermissionsService,
    );
    const listIdentitySourcesOperationDefinition =
      listIdentitySourcesOperation();
    const listPoliciesOperationDefinition = listPoliciesOperation();
    const listPolicyStoreAliasesOperationDefinition =
      listPolicyStoreAliasesOperation();
    const listPolicyStoresOperationDefinition = listPolicyStoresOperation();
    const listPolicyTemplatesOperationDefinition =
      listPolicyTemplatesOperation();
    return {
      /** Retrieves information about a group (batch) of policies. */
      batchGetPolicy: bindOperation(batchGetPolicyOperation()),
      /** Makes a series of decisions about multiple authorization requests for one principal or resource. Each request contains the equivalent content of an IsAuthorized request: principal, action, resource, and context. Either the principal or the resource parameter must be identical across all requests. For example, Verified Permissions won't evaluate a pair of requests where bob views photo1 and alice views photo2. Authorization of bob to view photo1 and photo2, or bob and alice to view photo1, are valid batches. */
      batchIsAuthorized: bindOperation(batchIsAuthorizedOperation()),
      /** Makes a series of decisions about multiple authorization requests for one token. The principal in this request comes from an external identity source in the form of an identity or access token, formatted as a JSON web token (JWT). The information in the parameters can also define additional context that Verified Permissions can include in the evaluations. */
      batchIsAuthorizedWithToken: bindOperation(
        batchIsAuthorizedWithTokenOperation(),
      ),
      /** Adds an identity source to a policy store–an Amazon Cognito user pool or OpenID Connect (OIDC) identity provider (IdP). */
      createIdentitySource: bindOperation(createIdentitySourceOperation()),
      /** Creates a Cedar policy and saves it in the specified policy store. You can create either a static policy or a policy linked to a policy template. */
      createPolicy: bindOperation(createPolicyOperation()),
      /** Creates a policy store. A policy store is a container for policy resources. */
      createPolicyStore: bindOperation(createPolicyStoreOperation()),
      /** Creates a policy store alias for the specified policy store. A policy store alias is an alternative identifier that you can use to reference a policy store in API operations. */
      createPolicyStoreAlias: bindOperation(createPolicyStoreAliasOperation()),
      /** Creates a policy template. A template can use placeholders for the principal and resource. A template must be instantiated into a policy by associating it with specific principals and resources to use for the placeholders. That instantiated policy can then be considered in authorization decisions. The instantiated policy works identically to any other policy, except that it is dynamically linked to the template. If the template changes, then any policies that are linked to that template are immediately updated as well. */
      createPolicyTemplate: bindOperation(createPolicyTemplateOperation()),
      /** Deletes an identity source that references an identity provider (IdP) such as Amazon Cognito. After you delete the identity source, you can no longer use tokens for identities from that identity source to represent principals in authorization queries made using IsAuthorizedWithToken. operations. Success means AWS accepted the request. */
      deleteIdentitySource: bindOperation(deleteIdentitySourceOperation()),
      /** Deletes the specified policy from the policy store. Success means AWS accepted the request. */
      deletePolicy: bindOperation(deletePolicyOperation()),
      /** Deletes the specified policy store. Success means AWS accepted the request. */
      deletePolicyStore: bindOperation(deletePolicyStoreOperation()),
      /** Deletes the specified policy store alias. Success means AWS accepted the request. */
      deletePolicyStoreAlias: bindOperation(deletePolicyStoreAliasOperation()),
      /** Deletes the specified policy template from the policy store. Success means AWS accepted the request. */
      deletePolicyTemplate: bindOperation(deletePolicyTemplateOperation()),
      /** Retrieves the details about the specified identity source. */
      getIdentitySource: bindOperation(getIdentitySourceOperation()),
      /** Retrieves information about the specified policy. */
      getPolicy: bindOperation(getPolicyOperation()),
      /** Retrieves details about a policy store. */
      getPolicyStore: bindOperation(getPolicyStoreOperation()),
      /** Retrieves details about the specified policy store alias. */
      getPolicyStoreAlias: bindOperation(getPolicyStoreAliasOperation()),
      /** Retrieve the details for the specified policy template in the specified policy store. */
      getPolicyTemplate: bindOperation(getPolicyTemplateOperation()),
      /** Retrieve the details for the specified schema in the specified policy store. */
      getSchema: bindOperation(getSchemaOperation()),
      /** Makes an authorization decision about a service request described in the parameters. The information in the parameters can also define additional context that Verified Permissions can include in the evaluation. The request is evaluated against all matching policies in the specified policy store. The result of the decision is either Allow or Deny, along with a list of the policies that resulted in the decision. */
      isAuthorized: bindOperation(isAuthorizedOperation()),
      /** Makes an authorization decision about a service request described in the parameters. The principal in this request comes from an external identity source in the form of an identity token formatted as a JSON web token (JWT). The information in the parameters can also define additional context that Verified Permissions can include in the evaluation. The request is evaluated against all matching policies in the specified policy store. The result of the decision is either Allow or Deny, along with a list of the policies that resulted in the decision. */
      isAuthorizedWithToken: bindOperation(isAuthorizedWithTokenOperation()),
      /** Returns a paginated list of all of the identity sources defined in the specified policy store. This call returns one page. Use listIdentitySourcesPages to read subsequent pages. */
      listIdentitySources: bindOperation(
        listIdentitySourcesOperationDefinition,
      ),
      /** Returns a paginated list of all policies stored in the specified policy store. This call returns one page. Use listPoliciesPages to read subsequent pages. */
      listPolicies: bindOperation(listPoliciesOperationDefinition),
      /** Returns a paginated list of all policy store aliases in the calling Amazon Web Services account. This call returns one page. Use listPolicyStoreAliasesPages to read subsequent pages. */
      listPolicyStoreAliases: bindOperation(
        listPolicyStoreAliasesOperationDefinition,
      ),
      /** Returns a paginated list of all policy stores in the calling Amazon Web Services account. This call returns one page. Use listPolicyStoresPages to read subsequent pages. */
      listPolicyStores: bindOperation(listPolicyStoresOperationDefinition),
      /** Returns a paginated list of all policy templates in the specified policy store. This call returns one page. Use listPolicyTemplatesPages to read subsequent pages. */
      listPolicyTemplates: bindOperation(
        listPolicyTemplatesOperationDefinition,
      ),
      /** Returns the tags associated with the specified Amazon Verified Permissions resource. In Verified Permissions, policy stores can be tagged. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Creates or updates the policy schema in the specified policy store. The schema is used to validate any Cedar policies and policy templates submitted to the policy store. Any changes to the schema validate only policies and templates submitted after the schema change. Existing policies and templates are not re-evaluated against the changed schema. If you later update a policy, then it is evaluated against the new schema at that time. */
      putSchema: bindOperation(putSchemaOperation()),
      /** Assigns one or more tags (key-value pairs) to the specified Amazon Verified Permissions resource. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. In Verified Permissions, policy stores can be tagged. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from the specified Amazon Verified Permissions resource. In Verified Permissions, policy stores can be tagged. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates the specified identity source to use a new identity provider (IdP), or to change the mapping of identities from the IdP to a different principal entity type. */
      updateIdentitySource: bindOperation(updateIdentitySourceOperation()),
      /** Modifies a Cedar static policy in the specified policy store. You can change only certain elements of the UpdatePolicyDefinition parameter. You can directly update only static policies. To change a template-linked policy, you must update the template instead, using UpdatePolicyTemplate. */
      updatePolicy: bindOperation(updatePolicyOperation()),
      /** Modifies the validation setting for a policy store. */
      updatePolicyStore: bindOperation(updatePolicyStoreOperation()),
      /** Updates the specified policy template. You can update only the description and the some elements of the policyBody. */
      updatePolicyTemplate: bindOperation(updatePolicyTemplateOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIdentitySourcesPages: bindOperationPages(
        listIdentitySourcesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPoliciesPages: bindOperationPages(listPoliciesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPolicyStoreAliasesPages: bindOperationPages(
        listPolicyStoreAliasesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPolicyStoresPages: bindOperationPages(
        listPolicyStoresOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPolicyTemplatesPages: bindOperationPages(
        listPolicyTemplatesOperationDefinition,
      ),
    };
  },
);
