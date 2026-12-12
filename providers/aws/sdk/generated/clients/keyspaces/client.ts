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
  ConflictException as Schemas_ConflictException,
  CreateKeyspaceRequest as Schemas_CreateKeyspaceRequest,
  CreateKeyspaceResponse as Schemas_CreateKeyspaceResponse,
  CreateTableRequest as Schemas_CreateTableRequest,
  CreateTableResponse as Schemas_CreateTableResponse,
  CreateTypeRequest as Schemas_CreateTypeRequest,
  CreateTypeResponse as Schemas_CreateTypeResponse,
  DeleteKeyspaceRequest as Schemas_DeleteKeyspaceRequest,
  DeleteTableRequest as Schemas_DeleteTableRequest,
  DeleteTypeRequest as Schemas_DeleteTypeRequest,
  DeleteTypeResponse as Schemas_DeleteTypeResponse,
  GetKeyspaceRequest as Schemas_GetKeyspaceRequest,
  GetKeyspaceResponse as Schemas_GetKeyspaceResponse,
  GetTableAutoScalingSettingsRequest as Schemas_GetTableAutoScalingSettingsRequest,
  GetTableAutoScalingSettingsResponse as Schemas_GetTableAutoScalingSettingsResponse,
  GetTableRequest as Schemas_GetTableRequest,
  GetTableResponse as Schemas_GetTableResponse,
  GetTypeRequest as Schemas_GetTypeRequest,
  GetTypeResponse as Schemas_GetTypeResponse,
  InternalServerException as Schemas_InternalServerException,
  ListKeyspacesRequest as Schemas_ListKeyspacesRequest,
  ListKeyspacesResponse as Schemas_ListKeyspacesResponse,
  ListTablesRequest as Schemas_ListTablesRequest,
  ListTablesResponse as Schemas_ListTablesResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListTypesRequest as Schemas_ListTypesRequest,
  ListTypesResponse as Schemas_ListTypesResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RestoreTableRequest as Schemas_RestoreTableRequest,
  RestoreTableResponse as Schemas_RestoreTableResponse,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateKeyspaceRequest as Schemas_UpdateKeyspaceRequest,
  UpdateKeyspaceResponse as Schemas_UpdateKeyspaceResponse,
  UpdateTableRequest as Schemas_UpdateTableRequest,
  UpdateTableResponse as Schemas_UpdateTableResponse,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const keyspacesService: AwsServiceDefinition = {
  service: "com.amazonaws.keyspaces#KeyspacesService",
  version: "2022-02-10",
  protocol: "awsJson1_0",
  signingName: "cassandra",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cassandra.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cassandra.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cassandra.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cassandra.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cassandra.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cassandra.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws"],
        url: "https://cassandra-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://cassandra.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cassandra-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cassandra-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cassandra-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cassandra-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cassandra-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cassandra.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cassandra.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cassandra.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cassandra.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cassandra.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cassandra.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cassandra-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cassandra-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cassandra-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cassandra-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cassandra-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cassandra-fips.{region}.api.amazonwebservices.eu",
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

const keyspacesErrorValidationException = {
  name: "ValidationException",
  code: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const keyspacesErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  code: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const keyspacesErrorAccessDeniedException = {
  name: "AccessDeniedException",
  code: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const keyspacesErrorConflictException = {
  name: "ConflictException",
  code: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const keyspacesErrorInternalServerException = {
  name: "InternalServerException",
  code: "InternalServerException",
  retryable: null,
  schema: Schemas_InternalServerException,
};

const keyspacesErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  code: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const createKeyspaceOperation = () =>
  ({
    name: "CreateKeyspace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesService.CreateKeyspace",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateKeyspaceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateKeyspaceRequest,
    output: Schemas_CreateKeyspaceResponse,
    errors: [
      keyspacesErrorValidationException,
      keyspacesErrorServiceQuotaExceededException,
      keyspacesErrorAccessDeniedException,
      keyspacesErrorConflictException,
      keyspacesErrorInternalServerException,
    ],
  }) as const;

const createTableOperation = () =>
  ({
    name: "CreateTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesService.CreateTable",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateTableRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateTableRequest,
    output: Schemas_CreateTableResponse,
    errors: [
      keyspacesErrorValidationException,
      keyspacesErrorServiceQuotaExceededException,
      keyspacesErrorAccessDeniedException,
      keyspacesErrorResourceNotFoundException,
      keyspacesErrorConflictException,
      keyspacesErrorInternalServerException,
    ],
  }) as const;

const createTypeOperation = () =>
  ({
    name: "CreateType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesService.CreateType",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateTypeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateTypeRequest,
    output: Schemas_CreateTypeResponse,
    errors: [
      keyspacesErrorValidationException,
      keyspacesErrorServiceQuotaExceededException,
      keyspacesErrorAccessDeniedException,
      keyspacesErrorResourceNotFoundException,
      keyspacesErrorConflictException,
      keyspacesErrorInternalServerException,
    ],
  }) as const;

const deleteKeyspaceOperation = () =>
  ({
    name: "DeleteKeyspace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesService.DeleteKeyspace",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteKeyspaceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteKeyspaceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      keyspacesErrorValidationException,
      keyspacesErrorServiceQuotaExceededException,
      keyspacesErrorAccessDeniedException,
      keyspacesErrorResourceNotFoundException,
      keyspacesErrorConflictException,
      keyspacesErrorInternalServerException,
    ],
  }) as const;

const deleteTableOperation = () =>
  ({
    name: "DeleteTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesService.DeleteTable",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteTableRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteTableRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      keyspacesErrorValidationException,
      keyspacesErrorServiceQuotaExceededException,
      keyspacesErrorAccessDeniedException,
      keyspacesErrorResourceNotFoundException,
      keyspacesErrorConflictException,
      keyspacesErrorInternalServerException,
    ],
  }) as const;

const deleteTypeOperation = () =>
  ({
    name: "DeleteType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesService.DeleteType",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteTypeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteTypeRequest,
    output: Schemas_DeleteTypeResponse,
    errors: [
      keyspacesErrorValidationException,
      keyspacesErrorServiceQuotaExceededException,
      keyspacesErrorAccessDeniedException,
      keyspacesErrorResourceNotFoundException,
      keyspacesErrorConflictException,
      keyspacesErrorInternalServerException,
    ],
  }) as const;

const getKeyspaceOperation = () =>
  ({
    name: "GetKeyspace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesService.GetKeyspace",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetKeyspaceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetKeyspaceRequest,
    output: Schemas_GetKeyspaceResponse,
    errors: [
      keyspacesErrorValidationException,
      keyspacesErrorServiceQuotaExceededException,
      keyspacesErrorAccessDeniedException,
      keyspacesErrorResourceNotFoundException,
      keyspacesErrorInternalServerException,
    ],
  }) as const;

const getTableOperation = () =>
  ({
    name: "GetTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesService.GetTable",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetTableRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetTableRequest,
    output: Schemas_GetTableResponse,
    errors: [
      keyspacesErrorValidationException,
      keyspacesErrorServiceQuotaExceededException,
      keyspacesErrorAccessDeniedException,
      keyspacesErrorResourceNotFoundException,
      keyspacesErrorInternalServerException,
    ],
  }) as const;

const getTableAutoScalingSettingsOperation = () =>
  ({
    name: "GetTableAutoScalingSettings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesService.GetTableAutoScalingSettings",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetTableAutoScalingSettingsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetTableAutoScalingSettingsRequest,
    output: Schemas_GetTableAutoScalingSettingsResponse,
    errors: [
      keyspacesErrorValidationException,
      keyspacesErrorServiceQuotaExceededException,
      keyspacesErrorAccessDeniedException,
      keyspacesErrorResourceNotFoundException,
      keyspacesErrorInternalServerException,
    ],
  }) as const;

const getTypeOperation = () =>
  ({
    name: "GetType",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesService.GetType",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetTypeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetTypeRequest,
    output: Schemas_GetTypeResponse,
    errors: [
      keyspacesErrorValidationException,
      keyspacesErrorServiceQuotaExceededException,
      keyspacesErrorAccessDeniedException,
      keyspacesErrorResourceNotFoundException,
      keyspacesErrorInternalServerException,
    ],
  }) as const;

const listKeyspacesOperation = () =>
  ({
    name: "ListKeyspaces",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesService.ListKeyspaces",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListKeyspacesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListKeyspacesRequest,
    output: Schemas_ListKeyspacesResponse,
    errors: [
      keyspacesErrorValidationException,
      keyspacesErrorServiceQuotaExceededException,
      keyspacesErrorAccessDeniedException,
      keyspacesErrorResourceNotFoundException,
      keyspacesErrorInternalServerException,
    ],
  }) as const;

const listTablesOperation = () =>
  ({
    name: "ListTables",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesService.ListTables",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListTablesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTablesRequest,
    output: Schemas_ListTablesResponse,
    errors: [
      keyspacesErrorValidationException,
      keyspacesErrorServiceQuotaExceededException,
      keyspacesErrorAccessDeniedException,
      keyspacesErrorResourceNotFoundException,
      keyspacesErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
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
      keyspacesErrorValidationException,
      keyspacesErrorServiceQuotaExceededException,
      keyspacesErrorAccessDeniedException,
      keyspacesErrorResourceNotFoundException,
      keyspacesErrorInternalServerException,
    ],
  }) as const;

const listTypesOperation = () =>
  ({
    name: "ListTypes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesService.ListTypes",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListTypesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListTypesRequest,
    output: Schemas_ListTypesResponse,
    errors: [
      keyspacesErrorValidationException,
      keyspacesErrorServiceQuotaExceededException,
      keyspacesErrorAccessDeniedException,
      keyspacesErrorResourceNotFoundException,
      keyspacesErrorInternalServerException,
    ],
  }) as const;

const restoreTableOperation = () =>
  ({
    name: "RestoreTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesService.RestoreTable",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RestoreTableRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RestoreTableRequest,
    output: Schemas_RestoreTableResponse,
    errors: [
      keyspacesErrorValidationException,
      keyspacesErrorServiceQuotaExceededException,
      keyspacesErrorAccessDeniedException,
      keyspacesErrorResourceNotFoundException,
      keyspacesErrorConflictException,
      keyspacesErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesService.TagResource",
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
      keyspacesErrorValidationException,
      keyspacesErrorServiceQuotaExceededException,
      keyspacesErrorAccessDeniedException,
      keyspacesErrorResourceNotFoundException,
      keyspacesErrorConflictException,
      keyspacesErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesService.UntagResource",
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
      keyspacesErrorValidationException,
      keyspacesErrorServiceQuotaExceededException,
      keyspacesErrorAccessDeniedException,
      keyspacesErrorResourceNotFoundException,
      keyspacesErrorConflictException,
      keyspacesErrorInternalServerException,
    ],
  }) as const;

const updateKeyspaceOperation = () =>
  ({
    name: "UpdateKeyspace",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesService.UpdateKeyspace",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateKeyspaceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateKeyspaceRequest,
    output: Schemas_UpdateKeyspaceResponse,
    errors: [
      keyspacesErrorValidationException,
      keyspacesErrorServiceQuotaExceededException,
      keyspacesErrorAccessDeniedException,
      keyspacesErrorResourceNotFoundException,
      keyspacesErrorConflictException,
      keyspacesErrorInternalServerException,
    ],
  }) as const;

const updateTableOperation = () =>
  ({
    name: "UpdateTable",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "KeyspacesService.UpdateTable",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateTableRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateTableRequest,
    output: Schemas_UpdateTableResponse,
    errors: [
      keyspacesErrorValidationException,
      keyspacesErrorServiceQuotaExceededException,
      keyspacesErrorAccessDeniedException,
      keyspacesErrorResourceNotFoundException,
      keyspacesErrorConflictException,
      keyspacesErrorInternalServerException,
    ],
  }) as const;

/** The CreateKeyspace operation adds a new keyspace to your account. In an Amazon Web Services account, keyspace names must be unique within each Region. */
export const makeCreateKeyspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesService)(createKeyspaceOperation()),
  );

/** The CreateTable operation adds a new table to the specified keyspace. Within a keyspace, table names must be unique. */
export const makeCreateTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesService)(createTableOperation()),
  );

/** The CreateType operation creates a new user-defined type in the specified keyspace. */
export const makeCreateType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesService)(createTypeOperation()),
  );

/** The DeleteKeyspace operation deletes a keyspace and all of its tables. Success means AWS accepted the request. */
export const makeDeleteKeyspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesService)(deleteKeyspaceOperation()),
  );

/** The DeleteTable operation deletes a table and all of its data. After a DeleteTable request is received, the specified table is in the DELETING state until Amazon Keyspaces completes the deletion. If the table is in the ACTIVE state, you can delete it. If a table is either in the CREATING or UPDATING states, then Amazon Keyspaces returns a ResourceInUseException. If the specified table does not exist, Amazon Keyspaces returns a ResourceNotFoundException. If the table is already in the DELETING state, no error is returned. Success means AWS accepted the request. */
export const makeDeleteTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesService)(deleteTableOperation()),
  );

/** The DeleteType operation deletes a user-defined type (UDT). You can only delete a type that is not used in a table or another UDT. */
export const makeDeleteType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesService)(deleteTypeOperation()),
  );

/** Returns the name of the specified keyspace, the Amazon Resource Name (ARN), the replication strategy, the Amazon Web Services Regions of a multi-Region keyspace, and the status of newly added Regions after an UpdateKeyspace operation. */
export const makeGetKeyspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesService)(getKeyspaceOperation()),
  );

/** Returns information about the table, including the table's name and current status, the keyspace name, configuration settings, and metadata. */
export const makeGetTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesService)(getTableOperation()),
  );

/** Returns auto scaling related settings of the specified table in JSON format. If the table is a multi-Region table, the Amazon Web Services Region specific auto scaling settings of the table are included. */
export const makeGetTableAutoScalingSettings = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesService)(getTableAutoScalingSettingsOperation()),
  );

/** The GetType operation returns information about the type, for example the field definitions, the timestamp when the type was last modified, the level of nesting, the status, and details about if the type is used in other types and tables. */
export const makeGetType = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesService)(getTypeOperation()),
  );

/** The ListKeyspaces operation returns a list of keyspaces. This call returns one page. Use listKeyspacesPages to read subsequent pages. */
export const makeListKeyspaces = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesService)(listKeyspacesOperation()),
  );

/** The ListTables operation returns a list of tables for a specified keyspace. This call returns one page. Use listTablesPages to read subsequent pages. */
export const makeListTables = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesService)(listTablesOperation()),
  );

/** Returns a list of all tags associated with the specified Amazon Keyspaces resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesService)(listTagsForResourceOperation()),
  );

/** The ListTypes operation returns a list of types for a specified keyspace. This call returns one page. Use listTypesPages to read subsequent pages. */
export const makeListTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesService)(listTypesOperation()),
  );

/** Restores the table to the specified point in time within the earliest_restorable_timestamp and the current time. For more information about restore points, see Time window for PITR continuous backups in the Amazon Keyspaces Developer Guide. */
export const makeRestoreTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesService)(restoreTableOperation()),
  );

/** Associates a set of tags with a Amazon Keyspaces resource. You can then activate these user-defined tags so that they appear on the Cost Management Console for cost allocation tracking. For more information, see Adding tags and labels to Amazon Keyspaces resources in the Amazon Keyspaces Developer Guide. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesService)(tagResourceOperation()),
  );

/** Removes the association of tags from a Amazon Keyspaces resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesService)(untagResourceOperation()),
  );

/** Adds a new Amazon Web Services Region to the keyspace. You can add a new Region to a keyspace that is either a single or a multi-Region keyspace. Amazon Keyspaces is going to replicate all tables in the keyspace to the new Region. To successfully replicate all tables to the new Region, they must use client-side timestamps for conflict resolution. To enable client-side timestamps, specify clientSideTimestamps.status = enabled when invoking the API. For more information about client-side timestamps, see Client-side timestamps in Amazon Keyspaces in the Amazon Keyspaces Developer Guide. */
export const makeUpdateKeyspace = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesService)(updateKeyspaceOperation()),
  );

/** Adds new columns to the table or updates one of the table's settings, for example capacity mode, auto scaling, encryption, point-in-time recovery, or ttl settings. Note that you can only update one specific table setting per update operation. */
export const makeUpdateTable = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(keyspacesService)(updateTableOperation()),
  );

/** The makeKeyspacesClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeKeyspacesClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(keyspacesService);
    const bindOperationPages = aws.bindOperationPages(keyspacesService);
    const listKeyspacesOperationDefinition = listKeyspacesOperation();
    const listTablesOperationDefinition = listTablesOperation();
    const listTagsForResourceOperationDefinition =
      listTagsForResourceOperation();
    const listTypesOperationDefinition = listTypesOperation();
    return {
      /** The CreateKeyspace operation adds a new keyspace to your account. In an Amazon Web Services account, keyspace names must be unique within each Region. */
      createKeyspace: bindOperation(createKeyspaceOperation()),
      /** The CreateTable operation adds a new table to the specified keyspace. Within a keyspace, table names must be unique. */
      createTable: bindOperation(createTableOperation()),
      /** The CreateType operation creates a new user-defined type in the specified keyspace. */
      createType: bindOperation(createTypeOperation()),
      /** The DeleteKeyspace operation deletes a keyspace and all of its tables. Success means AWS accepted the request. */
      deleteKeyspace: bindOperation(deleteKeyspaceOperation()),
      /** The DeleteTable operation deletes a table and all of its data. After a DeleteTable request is received, the specified table is in the DELETING state until Amazon Keyspaces completes the deletion. If the table is in the ACTIVE state, you can delete it. If a table is either in the CREATING or UPDATING states, then Amazon Keyspaces returns a ResourceInUseException. If the specified table does not exist, Amazon Keyspaces returns a ResourceNotFoundException. If the table is already in the DELETING state, no error is returned. Success means AWS accepted the request. */
      deleteTable: bindOperation(deleteTableOperation()),
      /** The DeleteType operation deletes a user-defined type (UDT). You can only delete a type that is not used in a table or another UDT. */
      deleteType: bindOperation(deleteTypeOperation()),
      /** Returns the name of the specified keyspace, the Amazon Resource Name (ARN), the replication strategy, the Amazon Web Services Regions of a multi-Region keyspace, and the status of newly added Regions after an UpdateKeyspace operation. */
      getKeyspace: bindOperation(getKeyspaceOperation()),
      /** Returns information about the table, including the table's name and current status, the keyspace name, configuration settings, and metadata. */
      getTable: bindOperation(getTableOperation()),
      /** Returns auto scaling related settings of the specified table in JSON format. If the table is a multi-Region table, the Amazon Web Services Region specific auto scaling settings of the table are included. */
      getTableAutoScalingSettings: bindOperation(
        getTableAutoScalingSettingsOperation(),
      ),
      /** The GetType operation returns information about the type, for example the field definitions, the timestamp when the type was last modified, the level of nesting, the status, and details about if the type is used in other types and tables. */
      getType: bindOperation(getTypeOperation()),
      /** The ListKeyspaces operation returns a list of keyspaces. This call returns one page. Use listKeyspacesPages to read subsequent pages. */
      listKeyspaces: bindOperation(listKeyspacesOperationDefinition),
      /** The ListTables operation returns a list of tables for a specified keyspace. This call returns one page. Use listTablesPages to read subsequent pages. */
      listTables: bindOperation(listTablesOperationDefinition),
      /** Returns a list of all tags associated with the specified Amazon Keyspaces resource. This call returns one page. Use listTagsForResourcePages to read subsequent pages. */
      listTagsForResource: bindOperation(
        listTagsForResourceOperationDefinition,
      ),
      /** The ListTypes operation returns a list of types for a specified keyspace. This call returns one page. Use listTypesPages to read subsequent pages. */
      listTypes: bindOperation(listTypesOperationDefinition),
      /** Restores the table to the specified point in time within the earliest_restorable_timestamp and the current time. For more information about restore points, see Time window for PITR continuous backups in the Amazon Keyspaces Developer Guide. */
      restoreTable: bindOperation(restoreTableOperation()),
      /** Associates a set of tags with a Amazon Keyspaces resource. You can then activate these user-defined tags so that they appear on the Cost Management Console for cost allocation tracking. For more information, see Adding tags and labels to Amazon Keyspaces resources in the Amazon Keyspaces Developer Guide. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the association of tags from a Amazon Keyspaces resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Adds a new Amazon Web Services Region to the keyspace. You can add a new Region to a keyspace that is either a single or a multi-Region keyspace. Amazon Keyspaces is going to replicate all tables in the keyspace to the new Region. To successfully replicate all tables to the new Region, they must use client-side timestamps for conflict resolution. To enable client-side timestamps, specify clientSideTimestamps.status = enabled when invoking the API. For more information about client-side timestamps, see Client-side timestamps in Amazon Keyspaces in the Amazon Keyspaces Developer Guide. */
      updateKeyspace: bindOperation(updateKeyspaceOperation()),
      /** Adds new columns to the table or updates one of the table's settings, for example capacity mode, auto scaling, encryption, point-in-time recovery, or ttl settings. Note that you can only update one specific table setting per update operation. */
      updateTable: bindOperation(updateTableOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listKeyspacesPages: bindOperationPages(listKeyspacesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTablesPages: bindOperationPages(listTablesOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTagsForResourcePages: bindOperationPages(
        listTagsForResourceOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listTypesPages: bindOperationPages(listTypesOperationDefinition),
    };
  },
);
