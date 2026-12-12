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
  CreateRegistryRecordRequest as Schemas_CreateRegistryRecordRequest,
  CreateRegistryRecordResponseContent as Schemas_CreateRegistryRecordResponseContent,
  CreateRegistryRequest as Schemas_CreateRegistryRequest,
  CreateRegistryResponseContent as Schemas_CreateRegistryResponseContent,
  DeleteRegistryRecordRequest as Schemas_DeleteRegistryRecordRequest,
  DeleteRegistryRequest as Schemas_DeleteRegistryRequest,
  DeleteRegistryResponseContent as Schemas_DeleteRegistryResponseContent,
  GetRegistryRecordRequest as Schemas_GetRegistryRecordRequest,
  GetRegistryRecordResponseContent as Schemas_GetRegistryRecordResponseContent,
  GetRegistryRequest as Schemas_GetRegistryRequest,
  GetRegistryResponseContent as Schemas_GetRegistryResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListRegistriesRequest as Schemas_ListRegistriesRequest,
  ListRegistriesResponseContent as Schemas_ListRegistriesResponseContent,
  ListRegistryRecordsRequest as Schemas_ListRegistryRecordsRequest,
  ListRegistryRecordsResponseContent as Schemas_ListRegistryRecordsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  SubmitRegistryRecordForApprovalRequest as Schemas_SubmitRegistryRecordForApprovalRequest,
  SubmitRegistryRecordForApprovalResponseContent as Schemas_SubmitRegistryRecordForApprovalResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateRegistryRecordRequest as Schemas_UpdateRegistryRecordRequest,
  UpdateRegistryRecordResponseContent as Schemas_UpdateRegistryRecordResponseContent,
  UpdateRegistryRecordStatusRequest as Schemas_UpdateRegistryRecordStatusRequest,
  UpdateRegistryRecordStatusResponseContent as Schemas_UpdateRegistryRecordStatusResponseContent,
  UpdateRegistryRequest as Schemas_UpdateRegistryRequest,
  UpdateRegistryResponseContent as Schemas_UpdateRegistryResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const agentRegistryControlService: AwsServiceDefinition = {
  service: "com.amazonaws.agentregistrycontrol#AgentRegistryControl",
  version: "2025-12-01",
  protocol: "restJson1",
  signingName: "agent-registry",
  routes: {
    standard: [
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
        url: "https://agent-registry-control.{region}.api.aws",
      },
    ],
    fips: [],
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

const agentRegistryControlErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const agentRegistryControlErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const agentRegistryControlErrorInternalServerException = {
  name: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const agentRegistryControlErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const agentRegistryControlErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: null,
  schema: Schemas_ThrottlingException,
};

const agentRegistryControlErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const agentRegistryControlErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const createRegistryOperation = () =>
  ({
    name: "CreateRegistry",
    method: "POST",
    path: "/registries",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      payload: Schemas_CreateRegistryRequest.mapFields(
        FxStruct_pick([
          "discoveryConfiguration",
          "customMetadataSchemaConfiguration",
          "clientToken",
          "autoDetectionConfiguration",
          "name",
          "description",
          "encryptionConfiguration",
          "approvalConfiguration",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateRegistryRequest,
    output: Schemas_CreateRegistryResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorServiceQuotaExceededException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const createRegistryRecordOperation = () =>
  ({
    name: "CreateRegistryRecord",
    method: "POST",
    path: "/registries/:registryId/records",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_CreateRegistryRecordRequest.mapFields(
        FxStruct_pick(["registryId"]),
      ),
      payload: Schemas_CreateRegistryRecordRequest.mapFields(
        FxStruct_pick([
          "descriptors",
          "recordVersion",
          "provenance",
          "displayName",
          "recordType",
          "clientToken",
          "name",
          "customMetadata",
          "description",
          "tags",
        ]),
      ),
    },
    input: Schemas_CreateRegistryRecordRequest,
    output: Schemas_CreateRegistryRecordResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorServiceQuotaExceededException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const deleteRegistryOperation = () =>
  ({
    name: "DeleteRegistry",
    method: "DELETE",
    path: "/registries/:registryId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_DeleteRegistryRequest.mapFields(
        FxStruct_pick(["registryId"]),
      ),
    },
    input: Schemas_DeleteRegistryRequest,
    output: Schemas_DeleteRegistryResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const deleteRegistryRecordOperation = () =>
  ({
    name: "DeleteRegistryRecord",
    method: "DELETE",
    path: "/registries/:registryId/records/:recordId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteRegistryRecordRequest.mapFields(
        FxStruct_pick(["recordId", "registryId"]),
      ),
    },
    input: Schemas_DeleteRegistryRecordRequest,
    output: HttpApiSchema_Empty(200),
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const getRegistryOperation = () =>
  ({
    name: "GetRegistry",
    method: "GET",
    path: "/registries/:registryId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRegistryRequest.mapFields(
        FxStruct_pick(["registryId"]),
      ),
    },
    input: Schemas_GetRegistryRequest,
    output: Schemas_GetRegistryResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const getRegistryRecordOperation = () =>
  ({
    name: "GetRegistryRecord",
    method: "GET",
    path: "/registries/:registryId/records/:recordId",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetRegistryRecordRequest.mapFields(
        FxStruct_pick(["recordId", "registryId"]),
      ),
    },
    input: Schemas_GetRegistryRecordRequest,
    output: Schemas_GetRegistryRecordResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const listRegistriesOperation = () =>
  ({
    name: "ListRegistries",
    method: "POST",
    path: "/registries-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ListRegistriesRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_ListRegistriesRequest,
    output: Schemas_ListRegistriesResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const listRegistryRecordsOperation = () =>
  ({
    name: "ListRegistryRecords",
    method: "POST",
    path: "/registries/:registryId/records-list",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_ListRegistryRecordsRequest.mapFields(
        FxStruct_pick(["registryId"]),
      ),
      payload: Schemas_ListRegistryRecordsRequest.mapFields(
        FxStruct_pick(["maxResults", "nextToken", "filters"]),
      ),
    },
    input: Schemas_ListRegistryRecordsRequest,
    output: Schemas_ListRegistryRecordsResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "GET",
    path: "/tags/{resourceArn+}",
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
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const submitRegistryRecordForApprovalOperation = () =>
  ({
    name: "SubmitRegistryRecordForApproval",
    method: "POST",
    path: "/registries/:registryId/records/:recordId/submit-for-approval",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_SubmitRegistryRecordForApprovalRequest.mapFields(
        FxStruct_pick(["recordId", "registryId"]),
      ),
    },
    input: Schemas_SubmitRegistryRecordForApprovalRequest,
    output: Schemas_SubmitRegistryRecordForApprovalResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/tags/{resourceArn+}",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_TagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      payload: Schemas_TagResourceRequest.mapFields(FxStruct_pick(["tags"])),
    },
    input: Schemas_TagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorServiceQuotaExceededException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "DELETE",
    path: "/tags/{resourceArn+}",
    rest: {
      status: 204,
    },
    requestFields: {
      params: Schemas_UntagResourceRequest.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
      query: Schemas_UntagResourceRequest.mapFields(FxStruct_pick(["tagKeys"])),
    },
    input: Schemas_UntagResourceRequest,
    output: HttpApiSchema_Empty(204),
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const updateRegistryOperation = () =>
  ({
    name: "UpdateRegistry",
    method: "PATCH",
    path: "/registries/:registryId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateRegistryRequest.mapFields(
        FxStruct_pick(["registryId"]),
      ),
      payload: Schemas_UpdateRegistryRequest.mapFields(
        FxStruct_pick([
          "discoveryConfiguration",
          "customMetadataSchemaConfiguration",
          "autoDetectionConfiguration",
          "name",
          "description",
          "approvalConfiguration",
        ]),
      ),
    },
    input: Schemas_UpdateRegistryRequest,
    output: Schemas_UpdateRegistryResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorServiceQuotaExceededException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const updateRegistryRecordOperation = () =>
  ({
    name: "UpdateRegistryRecord",
    method: "PATCH",
    path: "/registries/:registryId/records/:recordId",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateRegistryRecordRequest.mapFields(
        FxStruct_pick(["recordId", "registryId"]),
      ),
      payload: Schemas_UpdateRegistryRecordRequest.mapFields(
        FxStruct_pick([
          "descriptors",
          "recordVersion",
          "provenance",
          "triggerSynchronization",
          "displayName",
          "recordType",
          "name",
          "customMetadata",
          "description",
        ]),
      ),
    },
    input: Schemas_UpdateRegistryRecordRequest,
    output: Schemas_UpdateRegistryRecordResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

const updateRegistryRecordStatusOperation = () =>
  ({
    name: "UpdateRegistryRecordStatus",
    method: "PATCH",
    path: "/registries/:registryId/records/:recordId/status",
    rest: {
      status: 202,
    },
    requestFields: {
      params: Schemas_UpdateRegistryRecordStatusRequest.mapFields(
        FxStruct_pick(["recordId", "registryId"]),
      ),
      payload: Schemas_UpdateRegistryRecordStatusRequest.mapFields(
        FxStruct_pick(["statusReason", "status"]),
      ),
    },
    input: Schemas_UpdateRegistryRecordStatusRequest,
    output: Schemas_UpdateRegistryRecordStatusResponseContent,
    errors: [
      agentRegistryControlErrorAccessDeniedException,
      agentRegistryControlErrorConflictException,
      agentRegistryControlErrorInternalServerException,
      agentRegistryControlErrorResourceNotFoundException,
      agentRegistryControlErrorThrottlingException,
      agentRegistryControlErrorValidationException,
    ],
  }) as const;

/** Creates a new registry, a catalog that organizes registry records and defines their discovery authorization and record approval behavior. Creation is asynchronous: the registry begins in the CREATING status and becomes usable once it reaches READY. */
export const makeCreateRegistry = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(createRegistryOperation()),
  );

/** Creates a registry record within a registry. A registry record describes a discoverable resource, such as an MCP server, an agent, an agent skill, or a custom resource. Creation is asynchronous: the record is returned with the CREATING status while it is processed. */
export const makeCreateRegistryRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      createRegistryRecordOperation(),
    ),
  );

/** Deletes a registry. Deletion is asynchronous: the registry transitions to the DELETING status and is removed along with its registry records. */
export const makeDeleteRegistry = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(deleteRegistryOperation()),
  );

/** Deletes a registry record Success means AWS accepted the request. */
export const makeDeleteRegistryRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      deleteRegistryRecordOperation(),
    ),
  );

/** Gets a registry by identifier (ARN or ID) */
export const makeGetRegistry = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(getRegistryOperation()),
  );

/** Retrieves the details of a registry record */
export const makeGetRegistryRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      getRegistryRecordOperation(),
    ),
  );

/** Lists the registries in the caller's account and Region, with optional filtering by status and discovery authorizer type This call returns one page. Use listRegistriesPages to read subsequent pages. */
export const makeListRegistries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(listRegistriesOperation()),
  );

/** Lists the registry records within a registry, with optional filtering by name, status, and record type This call returns one page. Use listRegistryRecordsPages to read subsequent pages. */
export const makeListRegistryRecords = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      listRegistryRecordsOperation(),
    ),
  );

/** Lists the tags associated with the specified Amazon Web Services Agent Registry resource. Returns the current tag key-value pairs on the resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      listTagsForResourceOperation(),
    ),
  );

/** Submits a DRAFT registry record for approval, moving it into the registry's approval workflow. Depending on the registry's approval configuration, the record is either auto-approved or set to PENDING_APPROVAL for a curator to approve or reject. */
export const makeSubmitRegistryRecordForApproval = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      submitRegistryRecordForApprovalOperation(),
    ),
  );

/** Adds or overwrites one or more tags for the specified Amazon Web Services Agent Registry resource. Tags are key-value pairs that you can use to categorize and manage Amazon Web Services resources. If a tag with the same key already exists on the resource, the service replaces its value with the value you specify. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(tagResourceOperation()),
  );

/** Removes one or more tags from the specified Amazon Web Services Agent Registry resource. The operation removes only the tags whose keys you supply; other tags on the resource remain unchanged. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(untagResourceOperation()),
  );

/** Updates an existing registry. This operation uses PATCH semantics: specify only the fields you want to change, and omit the rest to leave them unchanged. Updates are applied asynchronously and the registry transitions to the UPDATING status while they are processed. */
export const makeUpdateRegistry = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(updateRegistryOperation()),
  );

/** Updates a registry record. The update is asynchronous: the record is returned with the UPDATING status while it is processed. Fields that use update wrappers follow PATCH semantics: omit the field to leave it unchanged. */
export const makeUpdateRegistryRecord = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      updateRegistryRecordOperation(),
    ),
  );

/** Updates the status of a registry record as part of the registry's curation workflow, for example to approve or reject a record that is pending approval, or to deprecate an approved record so that it is no longer discoverable */
export const makeUpdateRegistryRecordStatus = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(agentRegistryControlService)(
      updateRegistryRecordStatusOperation(),
    ),
  );

/** The makeAgentRegistryControlClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeAgentRegistryControlClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(agentRegistryControlService);
    const bindOperationPages = aws.bindOperationPages(
      agentRegistryControlService,
    );
    const listRegistriesOperationDefinition = listRegistriesOperation();
    const listRegistryRecordsOperationDefinition =
      listRegistryRecordsOperation();
    return {
      /** Creates a new registry, a catalog that organizes registry records and defines their discovery authorization and record approval behavior. Creation is asynchronous: the registry begins in the CREATING status and becomes usable once it reaches READY. */
      createRegistry: bindOperation(createRegistryOperation()),
      /** Creates a registry record within a registry. A registry record describes a discoverable resource, such as an MCP server, an agent, an agent skill, or a custom resource. Creation is asynchronous: the record is returned with the CREATING status while it is processed. */
      createRegistryRecord: bindOperation(createRegistryRecordOperation()),
      /** Deletes a registry. Deletion is asynchronous: the registry transitions to the DELETING status and is removed along with its registry records. */
      deleteRegistry: bindOperation(deleteRegistryOperation()),
      /** Deletes a registry record Success means AWS accepted the request. */
      deleteRegistryRecord: bindOperation(deleteRegistryRecordOperation()),
      /** Gets a registry by identifier (ARN or ID) */
      getRegistry: bindOperation(getRegistryOperation()),
      /** Retrieves the details of a registry record */
      getRegistryRecord: bindOperation(getRegistryRecordOperation()),
      /** Lists the registries in the caller's account and Region, with optional filtering by status and discovery authorizer type This call returns one page. Use listRegistriesPages to read subsequent pages. */
      listRegistries: bindOperation(listRegistriesOperationDefinition),
      /** Lists the registry records within a registry, with optional filtering by name, status, and record type This call returns one page. Use listRegistryRecordsPages to read subsequent pages. */
      listRegistryRecords: bindOperation(
        listRegistryRecordsOperationDefinition,
      ),
      /** Lists the tags associated with the specified Amazon Web Services Agent Registry resource. Returns the current tag key-value pairs on the resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Submits a DRAFT registry record for approval, moving it into the registry's approval workflow. Depending on the registry's approval configuration, the record is either auto-approved or set to PENDING_APPROVAL for a curator to approve or reject. */
      submitRegistryRecordForApproval: bindOperation(
        submitRegistryRecordForApprovalOperation(),
      ),
      /** Adds or overwrites one or more tags for the specified Amazon Web Services Agent Registry resource. Tags are key-value pairs that you can use to categorize and manage Amazon Web Services resources. If a tag with the same key already exists on the resource, the service replaces its value with the value you specify. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes one or more tags from the specified Amazon Web Services Agent Registry resource. The operation removes only the tags whose keys you supply; other tags on the resource remain unchanged. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates an existing registry. This operation uses PATCH semantics: specify only the fields you want to change, and omit the rest to leave them unchanged. Updates are applied asynchronously and the registry transitions to the UPDATING status while they are processed. */
      updateRegistry: bindOperation(updateRegistryOperation()),
      /** Updates a registry record. The update is asynchronous: the record is returned with the UPDATING status while it is processed. Fields that use update wrappers follow PATCH semantics: omit the field to leave it unchanged. */
      updateRegistryRecord: bindOperation(updateRegistryRecordOperation()),
      /** Updates the status of a registry record as part of the registry's curation workflow, for example to approve or reject a record that is pending approval, or to deprecate an approved record so that it is no longer discoverable */
      updateRegistryRecordStatus: bindOperation(
        updateRegistryRecordStatusOperation(),
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRegistriesPages: bindOperationPages(
        listRegistriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRegistryRecordsPages: bindOperationPages(
        listRegistryRecordsOperationDefinition,
      ),
    };
  },
);
