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
  AddPolicyStatementInput as Schemas_AddPolicyStatementInput,
  AddPolicyStatementResponseContent as Schemas_AddPolicyStatementResponseContent,
  BatchDeleteUniqueIdInput as Schemas_BatchDeleteUniqueIdInput,
  BatchDeleteUniqueIdResponseContent as Schemas_BatchDeleteUniqueIdResponseContent,
  ConflictException as Schemas_ConflictException,
  CreateIdMappingWorkflowInput as Schemas_CreateIdMappingWorkflowInput,
  CreateIdMappingWorkflowResponseContent as Schemas_CreateIdMappingWorkflowResponseContent,
  CreateIdNamespaceInput as Schemas_CreateIdNamespaceInput,
  CreateIdNamespaceResponseContent as Schemas_CreateIdNamespaceResponseContent,
  CreateMatchingWorkflowInput as Schemas_CreateMatchingWorkflowInput,
  CreateMatchingWorkflowResponseContent as Schemas_CreateMatchingWorkflowResponseContent,
  CreateSchemaMappingInput as Schemas_CreateSchemaMappingInput,
  CreateSchemaMappingResponseContent as Schemas_CreateSchemaMappingResponseContent,
  DeleteIdMappingWorkflowInput as Schemas_DeleteIdMappingWorkflowInput,
  DeleteIdMappingWorkflowResponseContent as Schemas_DeleteIdMappingWorkflowResponseContent,
  DeleteIdNamespaceInput as Schemas_DeleteIdNamespaceInput,
  DeleteIdNamespaceResponseContent as Schemas_DeleteIdNamespaceResponseContent,
  DeleteMatchingWorkflowInput as Schemas_DeleteMatchingWorkflowInput,
  DeleteMatchingWorkflowResponseContent as Schemas_DeleteMatchingWorkflowResponseContent,
  DeletePolicyStatementInput as Schemas_DeletePolicyStatementInput,
  DeletePolicyStatementResponseContent as Schemas_DeletePolicyStatementResponseContent,
  DeleteSchemaMappingInput as Schemas_DeleteSchemaMappingInput,
  DeleteSchemaMappingResponseContent as Schemas_DeleteSchemaMappingResponseContent,
  ExceedsLimitException as Schemas_ExceedsLimitException,
  GenerateMatchIdInput as Schemas_GenerateMatchIdInput,
  GenerateMatchIdResponseContent as Schemas_GenerateMatchIdResponseContent,
  GetIdMappingJobInput as Schemas_GetIdMappingJobInput,
  GetIdMappingJobResponseContent as Schemas_GetIdMappingJobResponseContent,
  GetIdMappingWorkflowInput as Schemas_GetIdMappingWorkflowInput,
  GetIdMappingWorkflowResponseContent as Schemas_GetIdMappingWorkflowResponseContent,
  GetIdNamespaceInput as Schemas_GetIdNamespaceInput,
  GetIdNamespaceResponseContent as Schemas_GetIdNamespaceResponseContent,
  GetMatchIdInput as Schemas_GetMatchIdInput,
  GetMatchIdResponseContent as Schemas_GetMatchIdResponseContent,
  GetMatchingJobInput as Schemas_GetMatchingJobInput,
  GetMatchingJobResponseContent as Schemas_GetMatchingJobResponseContent,
  GetMatchingWorkflowInput as Schemas_GetMatchingWorkflowInput,
  GetMatchingWorkflowResponseContent as Schemas_GetMatchingWorkflowResponseContent,
  GetPolicyInput as Schemas_GetPolicyInput,
  GetPolicyResponseContent as Schemas_GetPolicyResponseContent,
  GetProviderServiceInput as Schemas_GetProviderServiceInput,
  GetProviderServiceResponseContent as Schemas_GetProviderServiceResponseContent,
  GetSchemaMappingInput as Schemas_GetSchemaMappingInput,
  GetSchemaMappingResponseContent as Schemas_GetSchemaMappingResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListIdMappingJobsInput as Schemas_ListIdMappingJobsInput,
  ListIdMappingJobsResponseContent as Schemas_ListIdMappingJobsResponseContent,
  ListIdMappingWorkflowsInput as Schemas_ListIdMappingWorkflowsInput,
  ListIdMappingWorkflowsResponseContent as Schemas_ListIdMappingWorkflowsResponseContent,
  ListIdNamespacesInput as Schemas_ListIdNamespacesInput,
  ListIdNamespacesResponseContent as Schemas_ListIdNamespacesResponseContent,
  ListMatchingJobsInput as Schemas_ListMatchingJobsInput,
  ListMatchingJobsResponseContent as Schemas_ListMatchingJobsResponseContent,
  ListMatchingWorkflowsInput as Schemas_ListMatchingWorkflowsInput,
  ListMatchingWorkflowsResponseContent as Schemas_ListMatchingWorkflowsResponseContent,
  ListProviderServicesInput as Schemas_ListProviderServicesInput,
  ListProviderServicesResponseContent as Schemas_ListProviderServicesResponseContent,
  ListSchemaMappingsInput as Schemas_ListSchemaMappingsInput,
  ListSchemaMappingsResponseContent as Schemas_ListSchemaMappingsResponseContent,
  ListTagsForResourceInput as Schemas_ListTagsForResourceInput,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  PutPolicyInput as Schemas_PutPolicyInput,
  PutPolicyResponseContent as Schemas_PutPolicyResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  StartIdMappingJobInput as Schemas_StartIdMappingJobInput,
  StartIdMappingJobResponseContent as Schemas_StartIdMappingJobResponseContent,
  StartMatchingJobInput as Schemas_StartMatchingJobInput,
  StartMatchingJobResponseContent as Schemas_StartMatchingJobResponseContent,
  TagResourceInput as Schemas_TagResourceInput,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceInput as Schemas_UntagResourceInput,
  UpdateIdMappingWorkflowInput as Schemas_UpdateIdMappingWorkflowInput,
  UpdateIdMappingWorkflowResponseContent as Schemas_UpdateIdMappingWorkflowResponseContent,
  UpdateIdNamespaceInput as Schemas_UpdateIdNamespaceInput,
  UpdateIdNamespaceResponseContent as Schemas_UpdateIdNamespaceResponseContent,
  UpdateMatchingWorkflowInput as Schemas_UpdateMatchingWorkflowInput,
  UpdateMatchingWorkflowResponseContent as Schemas_UpdateMatchingWorkflowResponseContent,
  UpdateSchemaMappingInput as Schemas_UpdateSchemaMappingInput,
  UpdateSchemaMappingResponseContent as Schemas_UpdateSchemaMappingResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const entityResolutionService: AwsServiceDefinition = {
  service: "com.amazonaws.entityresolution#AWSVeniceService",
  version: "2018-05-10",
  protocol: "restJson1",
  signingName: "entityresolution",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://entityresolution.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://entityresolution.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://entityresolution.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://entityresolution.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://entityresolution.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://entityresolution.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://entityresolution-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://entityresolution-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://entityresolution-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://entityresolution-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://entityresolution-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://entityresolution-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://entityresolution.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://entityresolution.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://entityresolution.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://entityresolution.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://entityresolution.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://entityresolution.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://entityresolution-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://entityresolution-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://entityresolution-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://entityresolution-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://entityresolution-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://entityresolution-fips.{region}.api.amazonwebservices.eu",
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

const entityResolutionErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const entityResolutionErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const entityResolutionErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const entityResolutionErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const entityResolutionErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const entityResolutionErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const entityResolutionErrorExceedsLimitException = {
  name: "ExceedsLimitException",
  retryable: null,
  schema: Schemas_ExceedsLimitException,
};

const addPolicyStatementOperation = () =>
  ({
    name: "AddPolicyStatement",
    method: "POST",
    path: "/policies/:arn/:statementId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_AddPolicyStatementInput.mapFields(
        FxStruct_pick(["statementId", "arn"]),
      ),
      payload: Schemas_AddPolicyStatementInput.mapFields(
        FxStruct_pick(["principal", "condition", "effect", "action"]),
      ),
    },
    input: Schemas_AddPolicyStatementInput,
    output: Schemas_AddPolicyStatementResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorConflictException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const batchDeleteUniqueIdOperation = () =>
  ({
    name: "BatchDeleteUniqueId",
    method: "DELETE",
    path: "/matchingworkflows/:workflowName/uniqueids",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_BatchDeleteUniqueIdInput.mapFields(
        FxStruct_pick(["workflowName"]),
      ),
      headers: Schemas_BatchDeleteUniqueIdInput.mapFields(
        FxStruct_pick(["inputSource", "uniqueIds"]),
      ),
    },
    input: Schemas_BatchDeleteUniqueIdInput,
    output: Schemas_BatchDeleteUniqueIdResponseContent,
    errors: [
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const createIdMappingWorkflowOperation = () =>
  ({
    name: "CreateIdMappingWorkflow",
    method: "POST",
    path: "/idmappingworkflows",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateIdMappingWorkflowInput.mapFields(
        FxStruct_pick([
          "incrementalRunConfig",
          "roleArn",
          "description",
          "inputSourceConfig",
          "idMappingTechniques",
          "workflowName",
          "outputSourceConfig",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateIdMappingWorkflowInput,
    output: Schemas_CreateIdMappingWorkflowResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorConflictException,
      entityResolutionErrorExceedsLimitException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const createIdNamespaceOperation = () =>
  ({
    name: "CreateIdNamespace",
    method: "POST",
    path: "/idnamespaces",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateIdNamespaceInput.mapFields(
        FxStruct_pick([
          "idNamespaceName",
          "roleArn",
          "description",
          "inputSourceConfig",
          "type",
          "idMappingWorkflowProperties",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateIdNamespaceInput,
    output: Schemas_CreateIdNamespaceResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorConflictException,
      entityResolutionErrorExceedsLimitException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const createMatchingWorkflowOperation = () =>
  ({
    name: "CreateMatchingWorkflow",
    method: "POST",
    path: "/matchingworkflows",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateMatchingWorkflowInput.mapFields(
        FxStruct_pick([
          "resolutionTechniques",
          "incrementalRunConfig",
          "roleArn",
          "description",
          "inputSourceConfig",
          "workflowName",
          "outputSourceConfig",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateMatchingWorkflowInput,
    output: Schemas_CreateMatchingWorkflowResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorConflictException,
      entityResolutionErrorExceedsLimitException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const createSchemaMappingOperation = () =>
  ({
    name: "CreateSchemaMapping",
    method: "POST",
    path: "/schemas",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateSchemaMappingInput.mapFields(
        FxStruct_pick([
          "mappedInputFields",
          "description",
          "schemaName",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateSchemaMappingInput,
    output: Schemas_CreateSchemaMappingResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorConflictException,
      entityResolutionErrorExceedsLimitException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const deleteIdMappingWorkflowOperation = () =>
  ({
    name: "DeleteIdMappingWorkflow",
    method: "DELETE",
    path: "/idmappingworkflows/:workflowName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteIdMappingWorkflowInput.mapFields(
        FxStruct_pick(["workflowName"]),
      ),
    },
    input: Schemas_DeleteIdMappingWorkflowInput,
    output: Schemas_DeleteIdMappingWorkflowResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorConflictException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const deleteIdNamespaceOperation = () =>
  ({
    name: "DeleteIdNamespace",
    method: "DELETE",
    path: "/idnamespaces/:idNamespaceName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteIdNamespaceInput.mapFields(
        FxStruct_pick(["idNamespaceName"]),
      ),
    },
    input: Schemas_DeleteIdNamespaceInput,
    output: Schemas_DeleteIdNamespaceResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const deleteMatchingWorkflowOperation = () =>
  ({
    name: "DeleteMatchingWorkflow",
    method: "DELETE",
    path: "/matchingworkflows/:workflowName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteMatchingWorkflowInput.mapFields(
        FxStruct_pick(["workflowName"]),
      ),
    },
    input: Schemas_DeleteMatchingWorkflowInput,
    output: Schemas_DeleteMatchingWorkflowResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorConflictException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const deletePolicyStatementOperation = () =>
  ({
    name: "DeletePolicyStatement",
    method: "DELETE",
    path: "/policies/:arn/:statementId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeletePolicyStatementInput.mapFields(
        FxStruct_pick(["statementId", "arn"]),
      ),
    },
    input: Schemas_DeletePolicyStatementInput,
    output: Schemas_DeletePolicyStatementResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorConflictException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const deleteSchemaMappingOperation = () =>
  ({
    name: "DeleteSchemaMapping",
    method: "DELETE",
    path: "/schemas/:schemaName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteSchemaMappingInput.mapFields(
        FxStruct_pick(["schemaName"]),
      ),
    },
    input: Schemas_DeleteSchemaMappingInput,
    output: Schemas_DeleteSchemaMappingResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorConflictException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const generateMatchIdOperation = () =>
  ({
    name: "GenerateMatchId",
    method: "POST",
    path: "/matchingworkflows/:workflowName/generateMatches",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GenerateMatchIdInput.mapFields(
        FxStruct_pick(["workflowName"]),
      ),
      payload: Schemas_GenerateMatchIdInput.mapFields(
        FxStruct_pick(["processingType", "records"]),
      ),
    },
    input: Schemas_GenerateMatchIdInput,
    output: Schemas_GenerateMatchIdResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const getIdMappingJobOperation = () =>
  ({
    name: "GetIdMappingJob",
    method: "GET",
    path: "/idmappingworkflows/:workflowName/jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetIdMappingJobInput.mapFields(
        FxStruct_pick(["jobId", "workflowName"]),
      ),
    },
    input: Schemas_GetIdMappingJobInput,
    output: Schemas_GetIdMappingJobResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const getIdMappingWorkflowOperation = () =>
  ({
    name: "GetIdMappingWorkflow",
    method: "GET",
    path: "/idmappingworkflows/:workflowName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetIdMappingWorkflowInput.mapFields(
        FxStruct_pick(["workflowName"]),
      ),
    },
    input: Schemas_GetIdMappingWorkflowInput,
    output: Schemas_GetIdMappingWorkflowResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const getIdNamespaceOperation = () =>
  ({
    name: "GetIdNamespace",
    method: "GET",
    path: "/idnamespaces/:idNamespaceName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetIdNamespaceInput.mapFields(
        FxStruct_pick(["idNamespaceName"]),
      ),
    },
    input: Schemas_GetIdNamespaceInput,
    output: Schemas_GetIdNamespaceResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const getMatchIdOperation = () =>
  ({
    name: "GetMatchId",
    method: "POST",
    path: "/matchingworkflows/:workflowName/matches",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMatchIdInput.mapFields(
        FxStruct_pick(["workflowName"]),
      ),
      payload: Schemas_GetMatchIdInput.mapFields(
        FxStruct_pick(["record", "applyNormalization"]),
      ),
    },
    input: Schemas_GetMatchIdInput,
    output: Schemas_GetMatchIdResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const getMatchingJobOperation = () =>
  ({
    name: "GetMatchingJob",
    method: "GET",
    path: "/matchingworkflows/:workflowName/jobs/:jobId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMatchingJobInput.mapFields(
        FxStruct_pick(["jobId", "workflowName"]),
      ),
    },
    input: Schemas_GetMatchingJobInput,
    output: Schemas_GetMatchingJobResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const getMatchingWorkflowOperation = () =>
  ({
    name: "GetMatchingWorkflow",
    method: "GET",
    path: "/matchingworkflows/:workflowName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetMatchingWorkflowInput.mapFields(
        FxStruct_pick(["workflowName"]),
      ),
    },
    input: Schemas_GetMatchingWorkflowInput,
    output: Schemas_GetMatchingWorkflowResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const getPolicyOperation = () =>
  ({
    name: "GetPolicy",
    method: "GET",
    path: "/policies/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPolicyInput.mapFields(FxStruct_pick(["arn"])),
    },
    input: Schemas_GetPolicyInput,
    output: Schemas_GetPolicyResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const getProviderServiceOperation = () =>
  ({
    name: "GetProviderService",
    method: "GET",
    path: "/providerservices/:providerName/:providerServiceName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetProviderServiceInput.mapFields(
        FxStruct_pick(["providerServiceName", "providerName"]),
      ),
    },
    input: Schemas_GetProviderServiceInput,
    output: Schemas_GetProviderServiceResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const getSchemaMappingOperation = () =>
  ({
    name: "GetSchemaMapping",
    method: "GET",
    path: "/schemas/:schemaName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetSchemaMappingInput.mapFields(
        FxStruct_pick(["schemaName"]),
      ),
    },
    input: Schemas_GetSchemaMappingInput,
    output: Schemas_GetSchemaMappingResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const listIdMappingJobsOperation = () =>
  ({
    name: "ListIdMappingJobs",
    method: "GET",
    path: "/idmappingworkflows/:workflowName/jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListIdMappingJobsInput.mapFields(
        FxStruct_pick(["workflowName"]),
      ),
      query: Schemas_ListIdMappingJobsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListIdMappingJobsInput,
    output: Schemas_ListIdMappingJobsResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const listIdMappingWorkflowsOperation = () =>
  ({
    name: "ListIdMappingWorkflows",
    method: "GET",
    path: "/idmappingworkflows",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListIdMappingWorkflowsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListIdMappingWorkflowsInput,
    output: Schemas_ListIdMappingWorkflowsResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const listIdNamespacesOperation = () =>
  ({
    name: "ListIdNamespaces",
    method: "GET",
    path: "/idnamespaces",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListIdNamespacesInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListIdNamespacesInput,
    output: Schemas_ListIdNamespacesResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const listMatchingJobsOperation = () =>
  ({
    name: "ListMatchingJobs",
    method: "GET",
    path: "/matchingworkflows/:workflowName/jobs",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListMatchingJobsInput.mapFields(
        FxStruct_pick(["workflowName"]),
      ),
      query: Schemas_ListMatchingJobsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListMatchingJobsInput,
    output: Schemas_ListMatchingJobsResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const listMatchingWorkflowsOperation = () =>
  ({
    name: "ListMatchingWorkflows",
    method: "GET",
    path: "/matchingworkflows",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListMatchingWorkflowsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListMatchingWorkflowsInput,
    output: Schemas_ListMatchingWorkflowsResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const listProviderServicesOperation = () =>
  ({
    name: "ListProviderServices",
    method: "GET",
    path: "/providerservices",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListProviderServicesInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults", "providerName"]),
      ),
    },
    input: Schemas_ListProviderServicesInput,
    output: Schemas_ListProviderServicesResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const listSchemaMappingsOperation = () =>
  ({
    name: "ListSchemaMappings",
    method: "GET",
    path: "/schemas",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListSchemaMappingsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListSchemaMappingsInput,
    output: Schemas_ListSchemaMappingsResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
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
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const putPolicyOperation = () =>
  ({
    name: "PutPolicy",
    method: "PUT",
    path: "/policies/:arn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_PutPolicyInput.mapFields(FxStruct_pick(["arn"])),
      payload: Schemas_PutPolicyInput.mapFields(
        FxStruct_pick(["token", "policy"]),
      ),
    },
    input: Schemas_PutPolicyInput,
    output: Schemas_PutPolicyResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorConflictException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const startIdMappingJobOperation = () =>
  ({
    name: "StartIdMappingJob",
    method: "POST",
    path: "/idmappingworkflows/:workflowName/jobs",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartIdMappingJobInput.mapFields(
        FxStruct_pick(["workflowName"]),
      ),
      payload: Schemas_StartIdMappingJobInput.mapFields(
        FxStruct_pick(["jobType", "outputSourceConfig"]),
      ),
    },
    input: Schemas_StartIdMappingJobInput,
    output: Schemas_StartIdMappingJobResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorConflictException,
      entityResolutionErrorExceedsLimitException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const startMatchingJobOperation = () =>
  ({
    name: "StartMatchingJob",
    method: "POST",
    path: "/matchingworkflows/:workflowName/jobs",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartMatchingJobInput.mapFields(
        FxStruct_pick(["workflowName"]),
      ),
    },
    input: Schemas_StartMatchingJobInput,
    output: Schemas_StartMatchingJobResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorConflictException,
      entityResolutionErrorExceedsLimitException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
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
      params: Schemas_TagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceInput.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorValidationException,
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
      params: Schemas_UntagResourceInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceInput.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceInput,
    output: HttpApiSchema_Empty(200),
    errors: [
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
    ],
  }) as const;

const updateIdMappingWorkflowOperation = () =>
  ({
    name: "UpdateIdMappingWorkflow",
    method: "PUT",
    path: "/idmappingworkflows/:workflowName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateIdMappingWorkflowInput.mapFields(
        FxStruct_pick(["workflowName"]),
      ),
      payload: Schemas_UpdateIdMappingWorkflowInput.mapFields(
        FxStruct_pick([
          "incrementalRunConfig",
          "roleArn",
          "description",
          "inputSourceConfig",
          "idMappingTechniques",
          "outputSourceConfig",
        ]),
      ),
    },
    input: Schemas_UpdateIdMappingWorkflowInput,
    output: Schemas_UpdateIdMappingWorkflowResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const updateIdNamespaceOperation = () =>
  ({
    name: "UpdateIdNamespace",
    method: "PUT",
    path: "/idnamespaces/:idNamespaceName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateIdNamespaceInput.mapFields(
        FxStruct_pick(["idNamespaceName"]),
      ),
      payload: Schemas_UpdateIdNamespaceInput.mapFields(
        FxStruct_pick([
          "roleArn",
          "description",
          "inputSourceConfig",
          "idMappingWorkflowProperties",
        ]),
      ),
    },
    input: Schemas_UpdateIdNamespaceInput,
    output: Schemas_UpdateIdNamespaceResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const updateMatchingWorkflowOperation = () =>
  ({
    name: "UpdateMatchingWorkflow",
    method: "PUT",
    path: "/matchingworkflows/:workflowName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateMatchingWorkflowInput.mapFields(
        FxStruct_pick(["workflowName"]),
      ),
      payload: Schemas_UpdateMatchingWorkflowInput.mapFields(
        FxStruct_pick([
          "resolutionTechniques",
          "incrementalRunConfig",
          "roleArn",
          "description",
          "inputSourceConfig",
          "outputSourceConfig",
        ]),
      ),
    },
    input: Schemas_UpdateMatchingWorkflowInput,
    output: Schemas_UpdateMatchingWorkflowResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

const updateSchemaMappingOperation = () =>
  ({
    name: "UpdateSchemaMapping",
    method: "PUT",
    path: "/schemas/:schemaName",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateSchemaMappingInput.mapFields(
        FxStruct_pick(["schemaName"]),
      ),
      payload: Schemas_UpdateSchemaMappingInput.mapFields(
        FxStruct_pick(["mappedInputFields", "description"]),
      ),
    },
    input: Schemas_UpdateSchemaMappingInput,
    output: Schemas_UpdateSchemaMappingResponseContent,
    errors: [
      entityResolutionErrorAccessDeniedException,
      entityResolutionErrorConflictException,
      entityResolutionErrorInternalServerException,
      entityResolutionErrorResourceNotFoundException,
      entityResolutionErrorThrottlingException,
      entityResolutionErrorValidationException,
    ],
  }) as const;

/** Adds a policy statement object. To retrieve a list of existing policy statements, use the GetPolicy API. */
export const makeAddPolicyStatement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(addPolicyStatementOperation()),
  );

/** Deletes multiple unique IDs in a matching workflow. */
export const makeBatchDeleteUniqueId = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(batchDeleteUniqueIdOperation()),
  );

/** Creates an IdMappingWorkflow object which stores the configuration of the data processing job to be run. Each IdMappingWorkflow must have a unique workflow name. To modify an existing workflow, use the UpdateIdMappingWorkflow API. */
export const makeCreateIdMappingWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(
      createIdMappingWorkflowOperation(),
    ),
  );

/** Creates an ID namespace object which will help customers provide metadata explaining their dataset and how to use it. Each ID namespace must have a unique name. To modify an existing ID namespace, use the UpdateIdNamespace API. */
export const makeCreateIdNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(createIdNamespaceOperation()),
  );

/** Creates a matching workflow that defines the configuration for a data processing job. The workflow name must be unique. To modify an existing workflow, use UpdateMatchingWorkflow. */
export const makeCreateMatchingWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(
      createMatchingWorkflowOperation(),
    ),
  );

/** Creates a schema mapping, which defines the schema of the input customer records table. The SchemaMapping also provides Entity Resolution with some metadata about the table, such as the attribute types of the columns and which columns to match on. */
export const makeCreateSchemaMapping = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(createSchemaMappingOperation()),
  );

/** Deletes the IdMappingWorkflow with a given name. This operation returns a ResourceNotFoundException if a workflow with the given name does not exist. */
export const makeDeleteIdMappingWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(
      deleteIdMappingWorkflowOperation(),
    ),
  );

/** Deletes the IdNamespace with a given name. This operation returns a ResourceNotFoundException if an ID namespace with the given name does not exist. */
export const makeDeleteIdNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(deleteIdNamespaceOperation()),
  );

/** Deletes the MatchingWorkflow with a given name. This operation returns a ResourceNotFoundException if a workflow with the given name does not exist. */
export const makeDeleteMatchingWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(
      deleteMatchingWorkflowOperation(),
    ),
  );

/** Deletes the policy statement. */
export const makeDeletePolicyStatement = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(
      deletePolicyStatementOperation(),
    ),
  );

/** Deletes the SchemaMapping with a given name. This operation returns a ResourceNotFoundException if a schema with the given name does not exist. This operation will fail if there is a MatchingWorkflow object that references the SchemaMapping in the workflow's InputSourceConfig. */
export const makeDeleteSchemaMapping = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(deleteSchemaMappingOperation()),
  );

/** Generates or retrieves Match IDs for records using a rule-based matching workflow. When you call this operation, it processes your records against the workflow's matching rules to identify potential matches. For existing records, it retrieves their Match IDs and associated rules. For records without matches, it generates new Match IDs. The operation saves results to Amazon S3. */
export const makeGenerateMatchId = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(generateMatchIdOperation()),
  );

/** Returns the status, metrics, and errors (if there are any) that are associated with a job. */
export const makeGetIdMappingJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(getIdMappingJobOperation()),
  );

/** Returns the IdMappingWorkflow with a given name, if it exists. */
export const makeGetIdMappingWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(getIdMappingWorkflowOperation()),
  );

/** Returns the IdNamespace with a given name, if it exists. */
export const makeGetIdNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(getIdNamespaceOperation()),
  );

/** Returns the corresponding Match ID of a customer record if the record has been processed in a rule-based matching workflow. */
export const makeGetMatchId = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(getMatchIdOperation()),
  );

/** Returns the status, metrics, and errors (if there are any) that are associated with a job. */
export const makeGetMatchingJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(getMatchingJobOperation()),
  );

/** Returns the MatchingWorkflow with a given name, if it exists. */
export const makeGetMatchingWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(getMatchingWorkflowOperation()),
  );

/** Returns the resource-based policy. */
export const makeGetPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(getPolicyOperation()),
  );

/** Returns the ProviderService of a given name. */
export const makeGetProviderService = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(getProviderServiceOperation()),
  );

/** Returns the SchemaMapping of a given name. */
export const makeGetSchemaMapping = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(getSchemaMappingOperation()),
  );

/** Lists all ID mapping jobs for a given workflow. This call returns one page. Use listIdMappingJobsPages to read subsequent pages. */
export const makeListIdMappingJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(listIdMappingJobsOperation()),
  );

/** Returns a list of all the IdMappingWorkflows that have been created for an Amazon Web Services account. This call returns one page. Use listIdMappingWorkflowsPages to read subsequent pages. */
export const makeListIdMappingWorkflows = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(
      listIdMappingWorkflowsOperation(),
    ),
  );

/** Returns a list of all ID namespaces. This call returns one page. Use listIdNamespacesPages to read subsequent pages. */
export const makeListIdNamespaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(listIdNamespacesOperation()),
  );

/** Lists all jobs for a given workflow. This call returns one page. Use listMatchingJobsPages to read subsequent pages. */
export const makeListMatchingJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(listMatchingJobsOperation()),
  );

/** Returns a list of all the MatchingWorkflows that have been created for an Amazon Web Services account. This call returns one page. Use listMatchingWorkflowsPages to read subsequent pages. */
export const makeListMatchingWorkflows = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(
      listMatchingWorkflowsOperation(),
    ),
  );

/** Returns a list of all the ProviderServices that are available in this Amazon Web Services Region. This call returns one page. Use listProviderServicesPages to read subsequent pages. */
export const makeListProviderServices = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(listProviderServicesOperation()),
  );

/** Returns a list of all the SchemaMappings that have been created for an Amazon Web Services account. This call returns one page. Use listSchemaMappingsPages to read subsequent pages. */
export const makeListSchemaMappings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(listSchemaMappingsOperation()),
  );

/** Displays the tags associated with an Entity Resolution resource. In Entity Resolution, SchemaMapping, and MatchingWorkflow can be tagged. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(listTagsForResourceOperation()),
  );

/** Updates the resource-based policy. */
export const makePutPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(putPolicyOperation()),
  );

/** Starts the IdMappingJob of a workflow. The workflow must have previously been created using the CreateIdMappingWorkflow endpoint. */
export const makeStartIdMappingJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(startIdMappingJobOperation()),
  );

/** Starts the MatchingJob of a workflow. The workflow must have previously been created using the CreateMatchingWorkflow endpoint. */
export const makeStartMatchingJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(startMatchingJobOperation()),
  );

/** Assigns one or more tags (key-value pairs) to the specified Entity Resolution resource. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. In Entity Resolution, SchemaMapping and MatchingWorkflow can be tagged. Tags don't have any semantic meaning to Amazon Web Services and are interpreted strictly as strings of characters. You can use the TagResource action with a resource that already has tags. If you specify a new tag key, this tag is appended to the list of tags associated with the resource. If you specify a tag key that is already associated with the resource, the new tag value that you specify replaces the previous value for that tag. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified Entity Resolution resource. In Entity Resolution, SchemaMapping, and MatchingWorkflow can be tagged. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(untagResourceOperation()),
  );

/** Updates an existing IdMappingWorkflow. This method is identical to CreateIdMappingWorkflow, except it uses an HTTP PUT request instead of a POST request, and the IdMappingWorkflow must already exist for the method to succeed. */
export const makeUpdateIdMappingWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(
      updateIdMappingWorkflowOperation(),
    ),
  );

/** Updates an existing ID namespace. */
export const makeUpdateIdNamespace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(updateIdNamespaceOperation()),
  );

/** Updates an existing matching workflow. The workflow must already exist for this operation to succeed. */
export const makeUpdateMatchingWorkflow = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(
      updateMatchingWorkflowOperation(),
    ),
  );

/** Updates a schema mapping. */
export const makeUpdateSchemaMapping = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(entityResolutionService)(updateSchemaMappingOperation()),
  );

/** The makeEntityResolutionClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeEntityResolutionClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(entityResolutionService);
    const bindOperationPages = aws.bindOperationPages(entityResolutionService);
    const listIdMappingJobsOperationDefinition = listIdMappingJobsOperation();
    const listIdMappingWorkflowsOperationDefinition =
      listIdMappingWorkflowsOperation();
    const listIdNamespacesOperationDefinition = listIdNamespacesOperation();
    const listMatchingJobsOperationDefinition = listMatchingJobsOperation();
    const listMatchingWorkflowsOperationDefinition =
      listMatchingWorkflowsOperation();
    const listProviderServicesOperationDefinition =
      listProviderServicesOperation();
    const listSchemaMappingsOperationDefinition = listSchemaMappingsOperation();
    return {
      /** Adds a policy statement object. To retrieve a list of existing policy statements, use the GetPolicy API. */
      addPolicyStatement: bindOperation(addPolicyStatementOperation()),
      /** Deletes multiple unique IDs in a matching workflow. */
      batchDeleteUniqueId: bindOperation(batchDeleteUniqueIdOperation()),
      /** Creates an IdMappingWorkflow object which stores the configuration of the data processing job to be run. Each IdMappingWorkflow must have a unique workflow name. To modify an existing workflow, use the UpdateIdMappingWorkflow API. */
      createIdMappingWorkflow: bindOperation(
        createIdMappingWorkflowOperation(),
      ),
      /** Creates an ID namespace object which will help customers provide metadata explaining their dataset and how to use it. Each ID namespace must have a unique name. To modify an existing ID namespace, use the UpdateIdNamespace API. */
      createIdNamespace: bindOperation(createIdNamespaceOperation()),
      /** Creates a matching workflow that defines the configuration for a data processing job. The workflow name must be unique. To modify an existing workflow, use UpdateMatchingWorkflow. */
      createMatchingWorkflow: bindOperation(createMatchingWorkflowOperation()),
      /** Creates a schema mapping, which defines the schema of the input customer records table. The SchemaMapping also provides Entity Resolution with some metadata about the table, such as the attribute types of the columns and which columns to match on. */
      createSchemaMapping: bindOperation(createSchemaMappingOperation()),
      /** Deletes the IdMappingWorkflow with a given name. This operation returns a ResourceNotFoundException if a workflow with the given name does not exist. */
      deleteIdMappingWorkflow: bindOperation(
        deleteIdMappingWorkflowOperation(),
      ),
      /** Deletes the IdNamespace with a given name. This operation returns a ResourceNotFoundException if an ID namespace with the given name does not exist. */
      deleteIdNamespace: bindOperation(deleteIdNamespaceOperation()),
      /** Deletes the MatchingWorkflow with a given name. This operation returns a ResourceNotFoundException if a workflow with the given name does not exist. */
      deleteMatchingWorkflow: bindOperation(deleteMatchingWorkflowOperation()),
      /** Deletes the policy statement. */
      deletePolicyStatement: bindOperation(deletePolicyStatementOperation()),
      /** Deletes the SchemaMapping with a given name. This operation returns a ResourceNotFoundException if a schema with the given name does not exist. This operation will fail if there is a MatchingWorkflow object that references the SchemaMapping in the workflow's InputSourceConfig. */
      deleteSchemaMapping: bindOperation(deleteSchemaMappingOperation()),
      /** Generates or retrieves Match IDs for records using a rule-based matching workflow. When you call this operation, it processes your records against the workflow's matching rules to identify potential matches. For existing records, it retrieves their Match IDs and associated rules. For records without matches, it generates new Match IDs. The operation saves results to Amazon S3. */
      generateMatchId: bindOperation(generateMatchIdOperation()),
      /** Returns the status, metrics, and errors (if there are any) that are associated with a job. */
      getIdMappingJob: bindOperation(getIdMappingJobOperation()),
      /** Returns the IdMappingWorkflow with a given name, if it exists. */
      getIdMappingWorkflow: bindOperation(getIdMappingWorkflowOperation()),
      /** Returns the IdNamespace with a given name, if it exists. */
      getIdNamespace: bindOperation(getIdNamespaceOperation()),
      /** Returns the corresponding Match ID of a customer record if the record has been processed in a rule-based matching workflow. */
      getMatchId: bindOperation(getMatchIdOperation()),
      /** Returns the status, metrics, and errors (if there are any) that are associated with a job. */
      getMatchingJob: bindOperation(getMatchingJobOperation()),
      /** Returns the MatchingWorkflow with a given name, if it exists. */
      getMatchingWorkflow: bindOperation(getMatchingWorkflowOperation()),
      /** Returns the resource-based policy. */
      getPolicy: bindOperation(getPolicyOperation()),
      /** Returns the ProviderService of a given name. */
      getProviderService: bindOperation(getProviderServiceOperation()),
      /** Returns the SchemaMapping of a given name. */
      getSchemaMapping: bindOperation(getSchemaMappingOperation()),
      /** Lists all ID mapping jobs for a given workflow. This call returns one page. Use listIdMappingJobsPages to read subsequent pages. */
      listIdMappingJobs: bindOperation(listIdMappingJobsOperationDefinition),
      /** Returns a list of all the IdMappingWorkflows that have been created for an Amazon Web Services account. This call returns one page. Use listIdMappingWorkflowsPages to read subsequent pages. */
      listIdMappingWorkflows: bindOperation(
        listIdMappingWorkflowsOperationDefinition,
      ),
      /** Returns a list of all ID namespaces. This call returns one page. Use listIdNamespacesPages to read subsequent pages. */
      listIdNamespaces: bindOperation(listIdNamespacesOperationDefinition),
      /** Lists all jobs for a given workflow. This call returns one page. Use listMatchingJobsPages to read subsequent pages. */
      listMatchingJobs: bindOperation(listMatchingJobsOperationDefinition),
      /** Returns a list of all the MatchingWorkflows that have been created for an Amazon Web Services account. This call returns one page. Use listMatchingWorkflowsPages to read subsequent pages. */
      listMatchingWorkflows: bindOperation(
        listMatchingWorkflowsOperationDefinition,
      ),
      /** Returns a list of all the ProviderServices that are available in this Amazon Web Services Region. This call returns one page. Use listProviderServicesPages to read subsequent pages. */
      listProviderServices: bindOperation(
        listProviderServicesOperationDefinition,
      ),
      /** Returns a list of all the SchemaMappings that have been created for an Amazon Web Services account. This call returns one page. Use listSchemaMappingsPages to read subsequent pages. */
      listSchemaMappings: bindOperation(listSchemaMappingsOperationDefinition),
      /** Displays the tags associated with an Entity Resolution resource. In Entity Resolution, SchemaMapping, and MatchingWorkflow can be tagged. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Updates the resource-based policy. */
      putPolicy: bindOperation(putPolicyOperation()),
      /** Starts the IdMappingJob of a workflow. The workflow must have previously been created using the CreateIdMappingWorkflow endpoint. */
      startIdMappingJob: bindOperation(startIdMappingJobOperation()),
      /** Starts the MatchingJob of a workflow. The workflow must have previously been created using the CreateMatchingWorkflow endpoint. */
      startMatchingJob: bindOperation(startMatchingJobOperation()),
      /** Assigns one or more tags (key-value pairs) to the specified Entity Resolution resource. Tags can help you organize and categorize your resources. You can also use them to scope user permissions by granting a user permission to access or change only resources with certain tag values. In Entity Resolution, SchemaMapping and MatchingWorkflow can be tagged. Tags don't have any semantic meaning to Amazon Web Services and are interpreted strictly as strings of characters. You can use the TagResource action with a resource that already has tags. If you specify a new tag key, this tag is appended to the list of tags associated with the resource. If you specify a tag key that is already associated with the resource, the new tag value that you specify replaces the previous value for that tag. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from the specified Entity Resolution resource. In Entity Resolution, SchemaMapping, and MatchingWorkflow can be tagged. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing IdMappingWorkflow. This method is identical to CreateIdMappingWorkflow, except it uses an HTTP PUT request instead of a POST request, and the IdMappingWorkflow must already exist for the method to succeed. */
      updateIdMappingWorkflow: bindOperation(
        updateIdMappingWorkflowOperation(),
      ),
      /** Updates an existing ID namespace. */
      updateIdNamespace: bindOperation(updateIdNamespaceOperation()),
      /** Updates an existing matching workflow. The workflow must already exist for this operation to succeed. */
      updateMatchingWorkflow: bindOperation(updateMatchingWorkflowOperation()),
      /** Updates a schema mapping. */
      updateSchemaMapping: bindOperation(updateSchemaMappingOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIdMappingJobsPages: bindOperationPages(
        listIdMappingJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIdMappingWorkflowsPages: bindOperationPages(
        listIdMappingWorkflowsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listIdNamespacesPages: bindOperationPages(
        listIdNamespacesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMatchingJobsPages: bindOperationPages(
        listMatchingJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listMatchingWorkflowsPages: bindOperationPages(
        listMatchingWorkflowsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listProviderServicesPages: bindOperationPages(
        listProviderServicesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listSchemaMappingsPages: bindOperationPages(
        listSchemaMappingsOperationDefinition,
      ),
    };
  },
);
