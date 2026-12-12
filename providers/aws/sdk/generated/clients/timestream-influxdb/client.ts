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
  CreateDbBackupInput as Schemas_CreateDbBackupInput,
  CreateDbBackupOutput as Schemas_CreateDbBackupOutput,
  CreateDbClusterInput as Schemas_CreateDbClusterInput,
  CreateDbClusterOutput as Schemas_CreateDbClusterOutput,
  CreateDbInstanceInput as Schemas_CreateDbInstanceInput,
  CreateDbInstanceOutput as Schemas_CreateDbInstanceOutput,
  CreateDbParameterGroupInput as Schemas_CreateDbParameterGroupInput,
  CreateDbParameterGroupOutput as Schemas_CreateDbParameterGroupOutput,
  DeleteDbBackupInput as Schemas_DeleteDbBackupInput,
  DeleteDbBackupOutput as Schemas_DeleteDbBackupOutput,
  DeleteDbClusterInput as Schemas_DeleteDbClusterInput,
  DeleteDbClusterOutput as Schemas_DeleteDbClusterOutput,
  DeleteDbInstanceInput as Schemas_DeleteDbInstanceInput,
  DeleteDbInstanceOutput as Schemas_DeleteDbInstanceOutput,
  GetDbBackupInput as Schemas_GetDbBackupInput,
  GetDbBackupOutput as Schemas_GetDbBackupOutput,
  GetDbClusterInput as Schemas_GetDbClusterInput,
  GetDbClusterOutput as Schemas_GetDbClusterOutput,
  GetDbInstanceInput as Schemas_GetDbInstanceInput,
  GetDbInstanceOutput as Schemas_GetDbInstanceOutput,
  GetDbParameterGroupInput as Schemas_GetDbParameterGroupInput,
  GetDbParameterGroupOutput as Schemas_GetDbParameterGroupOutput,
  InternalServerException as Schemas_InternalServerException,
  ListDbBackupsInput as Schemas_ListDbBackupsInput,
  ListDbBackupsOutput as Schemas_ListDbBackupsOutput,
  ListDbClustersInput as Schemas_ListDbClustersInput,
  ListDbClustersOutput as Schemas_ListDbClustersOutput,
  ListDbInstancesForClusterInput as Schemas_ListDbInstancesForClusterInput,
  ListDbInstancesForClusterOutput as Schemas_ListDbInstancesForClusterOutput,
  ListDbInstancesInput as Schemas_ListDbInstancesInput,
  ListDbInstancesOutput as Schemas_ListDbInstancesOutput,
  ListDbParameterGroupsInput as Schemas_ListDbParameterGroupsInput,
  ListDbParameterGroupsOutput as Schemas_ListDbParameterGroupsOutput,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  RebootDbClusterInput as Schemas_RebootDbClusterInput,
  RebootDbClusterOutput as Schemas_RebootDbClusterOutput,
  RebootDbInstanceInput as Schemas_RebootDbInstanceInput,
  RebootDbInstanceOutput as Schemas_RebootDbInstanceOutput,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RestoreFromDbBackupInput as Schemas_RestoreFromDbBackupInput,
  RestoreFromDbBackupOutput as Schemas_RestoreFromDbBackupOutput,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateDbClusterInput as Schemas_UpdateDbClusterInput,
  UpdateDbClusterOutput as Schemas_UpdateDbClusterOutput,
  UpdateDbInstanceInput as Schemas_UpdateDbInstanceInput,
  UpdateDbInstanceOutput as Schemas_UpdateDbInstanceOutput,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const timestreamInfluxDbService: AwsServiceDefinition = {
  service: "com.amazonaws.timestreaminfluxdb#AmazonTimestreamInfluxDB",
  version: "2023-01-27",
  protocol: "awsJson1_0",
  signingName: "timestream-influxdb",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://timestream-influxdb.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://timestream-influxdb.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://timestream-influxdb.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://timestream-influxdb.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://timestream-influxdb.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://timestream-influxdb.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://timestream-influxdb-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://timestream-influxdb-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://timestream-influxdb-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://timestream-influxdb-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://timestream-influxdb-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://timestream-influxdb-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://timestream-influxdb.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://timestream-influxdb.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://timestream-influxdb.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://timestream-influxdb.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://timestream-influxdb.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://timestream-influxdb.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://timestream-influxdb-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://timestream-influxdb-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://timestream-influxdb-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://timestream-influxdb-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://timestream-influxdb-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://timestream-influxdb-fips.{region}.api.amazonwebservices.eu",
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

const timestreamInfluxDbErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const timestreamInfluxDbErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const timestreamInfluxDbErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const timestreamInfluxDbErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const timestreamInfluxDbErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const timestreamInfluxDbErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const timestreamInfluxDbErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const createDbBackupOperation = () =>
  ({
    name: "CreateDbBackup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.CreateDbBackup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateDbBackupInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateDbBackupInput,
    output: Schemas_CreateDbBackupOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorServiceQuotaExceededException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorConflictException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

const createDbClusterOperation = () =>
  ({
    name: "CreateDbCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.CreateDbCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateDbClusterInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateDbClusterInput,
    output: Schemas_CreateDbClusterOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorServiceQuotaExceededException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorConflictException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

const createDbInstanceOperation = () =>
  ({
    name: "CreateDbInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.CreateDbInstance",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateDbInstanceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateDbInstanceInput,
    output: Schemas_CreateDbInstanceOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorServiceQuotaExceededException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorConflictException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

const createDbParameterGroupOperation = () =>
  ({
    name: "CreateDbParameterGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.CreateDbParameterGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_CreateDbParameterGroupInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateDbParameterGroupInput,
    output: Schemas_CreateDbParameterGroupOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorServiceQuotaExceededException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorConflictException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

const deleteDbBackupOperation = () =>
  ({
    name: "DeleteDbBackup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.DeleteDbBackup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteDbBackupInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteDbBackupInput,
    output: Schemas_DeleteDbBackupOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorConflictException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

const deleteDbClusterOperation = () =>
  ({
    name: "DeleteDbCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.DeleteDbCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteDbClusterInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteDbClusterInput,
    output: Schemas_DeleteDbClusterOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorConflictException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

const deleteDbInstanceOperation = () =>
  ({
    name: "DeleteDbInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.DeleteDbInstance",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteDbInstanceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteDbInstanceInput,
    output: Schemas_DeleteDbInstanceOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorConflictException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

const getDbBackupOperation = () =>
  ({
    name: "GetDbBackup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.GetDbBackup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetDbBackupInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetDbBackupInput,
    output: Schemas_GetDbBackupOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

const getDbClusterOperation = () =>
  ({
    name: "GetDbCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.GetDbCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetDbClusterInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetDbClusterInput,
    output: Schemas_GetDbClusterOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

const getDbInstanceOperation = () =>
  ({
    name: "GetDbInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.GetDbInstance",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetDbInstanceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetDbInstanceInput,
    output: Schemas_GetDbInstanceOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

const getDbParameterGroupOperation = () =>
  ({
    name: "GetDbParameterGroup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.GetDbParameterGroup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetDbParameterGroupInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetDbParameterGroupInput,
    output: Schemas_GetDbParameterGroupOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

const listDbBackupsOperation = () =>
  ({
    name: "ListDbBackups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.ListDbBackups",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListDbBackupsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDbBackupsInput,
    output: Schemas_ListDbBackupsOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

const listDbClustersOperation = () =>
  ({
    name: "ListDbClusters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.ListDbClusters",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListDbClustersInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDbClustersInput,
    output: Schemas_ListDbClustersOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

const listDbInstancesOperation = () =>
  ({
    name: "ListDbInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.ListDbInstances",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListDbInstancesInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDbInstancesInput,
    output: Schemas_ListDbInstancesOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

const listDbInstancesForClusterOperation = () =>
  ({
    name: "ListDbInstancesForCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.ListDbInstancesForCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListDbInstancesForClusterInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDbInstancesForClusterInput,
    output: Schemas_ListDbInstancesForClusterOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

const listDbParameterGroupsOperation = () =>
  ({
    name: "ListDbParameterGroups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.ListDbParameterGroups",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_ListDbParameterGroupsInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListDbParameterGroupsInput,
    output: Schemas_ListDbParameterGroupsOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.ListTagsForResource",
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
    errors: [timestreamInfluxDbErrorResourceNotFoundException],
  }) as const;

const rebootDbClusterOperation = () =>
  ({
    name: "RebootDbCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.RebootDbCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RebootDbClusterInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RebootDbClusterInput,
    output: Schemas_RebootDbClusterOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorConflictException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

const rebootDbInstanceOperation = () =>
  ({
    name: "RebootDbInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.RebootDbInstance",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RebootDbInstanceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RebootDbInstanceInput,
    output: Schemas_RebootDbInstanceOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorConflictException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

const restoreFromDbBackupOperation = () =>
  ({
    name: "RestoreFromDbBackup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.RestoreFromDbBackup",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_RestoreFromDbBackupInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_RestoreFromDbBackupInput,
    output: Schemas_RestoreFromDbBackupOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorServiceQuotaExceededException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorConflictException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.TagResource",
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
      timestreamInfluxDbErrorServiceQuotaExceededException,
      timestreamInfluxDbErrorResourceNotFoundException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.UntagResource",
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
    errors: [timestreamInfluxDbErrorResourceNotFoundException],
  }) as const;

const updateDbClusterOperation = () =>
  ({
    name: "UpdateDbCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.UpdateDbCluster",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateDbClusterInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateDbClusterInput,
    output: Schemas_UpdateDbClusterOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorConflictException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

const updateDbInstanceOperation = () =>
  ({
    name: "UpdateDbInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AmazonTimestreamInfluxDB.UpdateDbInstance",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_UpdateDbInstanceInput.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_UpdateDbInstanceInput,
    output: Schemas_UpdateDbInstanceOutput,
    errors: [
      timestreamInfluxDbErrorValidationException,
      timestreamInfluxDbErrorAccessDeniedException,
      timestreamInfluxDbErrorResourceNotFoundException,
      timestreamInfluxDbErrorConflictException,
      timestreamInfluxDbErrorThrottlingException,
      timestreamInfluxDbErrorInternalServerException,
    ],
  }) as const;

/** Creates a new on-demand backup of a Timestream for InfluxDB resource. */
export const makeCreateDbBackup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(createDbBackupOperation()),
  );

/** Creates a new Timestream for InfluxDB cluster. */
export const makeCreateDbCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(createDbClusterOperation()),
  );

/** Creates a new Timestream for InfluxDB DB instance. */
export const makeCreateDbInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(createDbInstanceOperation()),
  );

/** Creates a new Timestream for InfluxDB DB parameter group to associate with DB instances. */
export const makeCreateDbParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(
      createDbParameterGroupOperation(),
    ),
  );

/** Deletes a Timestream for InfluxDB backup. */
export const makeDeleteDbBackup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(deleteDbBackupOperation()),
  );

/** Deletes a Timestream for InfluxDB cluster. */
export const makeDeleteDbCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(deleteDbClusterOperation()),
  );

/** Deletes a Timestream for InfluxDB DB instance. */
export const makeDeleteDbInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(deleteDbInstanceOperation()),
  );

/** Returns information about a specific Timestream for InfluxDB backup. */
export const makeGetDbBackup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(getDbBackupOperation()),
  );

/** Retrieves information about a Timestream for InfluxDB cluster. */
export const makeGetDbCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(getDbClusterOperation()),
  );

/** Returns a Timestream for InfluxDB DB instance. */
export const makeGetDbInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(getDbInstanceOperation()),
  );

/** Returns a Timestream for InfluxDB DB parameter group. */
export const makeGetDbParameterGroup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(
      getDbParameterGroupOperation(),
    ),
  );

/** Returns a list of Timestream for InfluxDB backups. This call returns one page. Use listDbBackupsPages to read subsequent pages. */
export const makeListDbBackups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(listDbBackupsOperation()),
  );

/** Returns a list of Timestream for InfluxDB DB clusters. This call returns one page. Use listDbClustersPages to read subsequent pages. */
export const makeListDbClusters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(listDbClustersOperation()),
  );

/** Returns a list of Timestream for InfluxDB DB instances. This call returns one page. Use listDbInstancesPages to read subsequent pages. */
export const makeListDbInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(listDbInstancesOperation()),
  );

/** Returns a list of Timestream for InfluxDB clusters. This call returns one page. Use listDbInstancesForClusterPages to read subsequent pages. */
export const makeListDbInstancesForCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(
      listDbInstancesForClusterOperation(),
    ),
  );

/** Returns a list of Timestream for InfluxDB DB parameter groups. This call returns one page. Use listDbParameterGroupsPages to read subsequent pages. */
export const makeListDbParameterGroups = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(
      listDbParameterGroupsOperation(),
    ),
  );

/** A list of tags applied to the resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(
      listTagsForResourceOperation(),
    ),
  );

/** Reboots a Timestream for InfluxDB cluster. */
export const makeRebootDbCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(rebootDbClusterOperation()),
  );

/** Reboots a Timestream for InfluxDB instance. */
export const makeRebootDbInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(rebootDbInstanceOperation()),
  );

/** Restores a Timestream for InfluxDB resource from a backup. By default, a new resource is created. You can optionally restore to the same resource using the REPLACE_EXISTING restore mode. */
export const makeRestoreFromDbBackup = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(
      restoreFromDbBackupOperation(),
    ),
  );

/** Tags are composed of a Key/Value pairs. You can use tags to categorize and track your Timestream for InfluxDB resources. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(tagResourceOperation()),
  );

/** Removes the tag from the specified resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(untagResourceOperation()),
  );

/** Updates a Timestream for InfluxDB cluster. */
export const makeUpdateDbCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(updateDbClusterOperation()),
  );

/** Updates a Timestream for InfluxDB DB instance. */
export const makeUpdateDbInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(timestreamInfluxDbService)(updateDbInstanceOperation()),
  );

/** The makeTimestreamInfluxDBClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeTimestreamInfluxDBClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(timestreamInfluxDbService);
    const bindOperationPages = aws.bindOperationPages(
      timestreamInfluxDbService,
    );
    const listDbBackupsOperationDefinition = listDbBackupsOperation();
    const listDbClustersOperationDefinition = listDbClustersOperation();
    const listDbInstancesOperationDefinition = listDbInstancesOperation();
    const listDbInstancesForClusterOperationDefinition =
      listDbInstancesForClusterOperation();
    const listDbParameterGroupsOperationDefinition =
      listDbParameterGroupsOperation();
    return {
      /** Creates a new on-demand backup of a Timestream for InfluxDB resource. */
      createDbBackup: bindOperation(createDbBackupOperation()),
      /** Creates a new Timestream for InfluxDB cluster. */
      createDbCluster: bindOperation(createDbClusterOperation()),
      /** Creates a new Timestream for InfluxDB DB instance. */
      createDbInstance: bindOperation(createDbInstanceOperation()),
      /** Creates a new Timestream for InfluxDB DB parameter group to associate with DB instances. */
      createDbParameterGroup: bindOperation(createDbParameterGroupOperation()),
      /** Deletes a Timestream for InfluxDB backup. */
      deleteDbBackup: bindOperation(deleteDbBackupOperation()),
      /** Deletes a Timestream for InfluxDB cluster. */
      deleteDbCluster: bindOperation(deleteDbClusterOperation()),
      /** Deletes a Timestream for InfluxDB DB instance. */
      deleteDbInstance: bindOperation(deleteDbInstanceOperation()),
      /** Returns information about a specific Timestream for InfluxDB backup. */
      getDbBackup: bindOperation(getDbBackupOperation()),
      /** Retrieves information about a Timestream for InfluxDB cluster. */
      getDbCluster: bindOperation(getDbClusterOperation()),
      /** Returns a Timestream for InfluxDB DB instance. */
      getDbInstance: bindOperation(getDbInstanceOperation()),
      /** Returns a Timestream for InfluxDB DB parameter group. */
      getDbParameterGroup: bindOperation(getDbParameterGroupOperation()),
      /** Returns a list of Timestream for InfluxDB backups. This call returns one page. Use listDbBackupsPages to read subsequent pages. */
      listDbBackups: bindOperation(listDbBackupsOperationDefinition),
      /** Returns a list of Timestream for InfluxDB DB clusters. This call returns one page. Use listDbClustersPages to read subsequent pages. */
      listDbClusters: bindOperation(listDbClustersOperationDefinition),
      /** Returns a list of Timestream for InfluxDB DB instances. This call returns one page. Use listDbInstancesPages to read subsequent pages. */
      listDbInstances: bindOperation(listDbInstancesOperationDefinition),
      /** Returns a list of Timestream for InfluxDB clusters. This call returns one page. Use listDbInstancesForClusterPages to read subsequent pages. */
      listDbInstancesForCluster: bindOperation(
        listDbInstancesForClusterOperationDefinition,
      ),
      /** Returns a list of Timestream for InfluxDB DB parameter groups. This call returns one page. Use listDbParameterGroupsPages to read subsequent pages. */
      listDbParameterGroups: bindOperation(
        listDbParameterGroupsOperationDefinition,
      ),
      /** A list of tags applied to the resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Reboots a Timestream for InfluxDB cluster. */
      rebootDbCluster: bindOperation(rebootDbClusterOperation()),
      /** Reboots a Timestream for InfluxDB instance. */
      rebootDbInstance: bindOperation(rebootDbInstanceOperation()),
      /** Restores a Timestream for InfluxDB resource from a backup. By default, a new resource is created. You can optionally restore to the same resource using the REPLACE_EXISTING restore mode. */
      restoreFromDbBackup: bindOperation(restoreFromDbBackupOperation()),
      /** Tags are composed of a Key/Value pairs. You can use tags to categorize and track your Timestream for InfluxDB resources. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes the tag from the specified resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Updates a Timestream for InfluxDB cluster. */
      updateDbCluster: bindOperation(updateDbClusterOperation()),
      /** Updates a Timestream for InfluxDB DB instance. */
      updateDbInstance: bindOperation(updateDbInstanceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDbBackupsPages: bindOperationPages(listDbBackupsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDbClustersPages: bindOperationPages(
        listDbClustersOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDbInstancesPages: bindOperationPages(
        listDbInstancesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDbInstancesForClusterPages: bindOperationPages(
        listDbInstancesForClusterOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listDbParameterGroupsPages: bindOperationPages(
        listDbParameterGroupsOperationDefinition,
      ),
    };
  },
);
