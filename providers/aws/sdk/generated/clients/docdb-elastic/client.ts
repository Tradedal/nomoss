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
  ApplyPendingMaintenanceActionInput as Schemas_ApplyPendingMaintenanceActionInput,
  ApplyPendingMaintenanceActionResponseContent as Schemas_ApplyPendingMaintenanceActionResponseContent,
  ConflictException as Schemas_ConflictException,
  CopyClusterSnapshotInput as Schemas_CopyClusterSnapshotInput,
  CopyClusterSnapshotResponseContent as Schemas_CopyClusterSnapshotResponseContent,
  CreateClusterInput as Schemas_CreateClusterInput,
  CreateClusterResponseContent as Schemas_CreateClusterResponseContent,
  CreateClusterSnapshotInput as Schemas_CreateClusterSnapshotInput,
  CreateClusterSnapshotResponseContent as Schemas_CreateClusterSnapshotResponseContent,
  DeleteClusterInput as Schemas_DeleteClusterInput,
  DeleteClusterResponseContent as Schemas_DeleteClusterResponseContent,
  DeleteClusterSnapshotInput as Schemas_DeleteClusterSnapshotInput,
  DeleteClusterSnapshotResponseContent as Schemas_DeleteClusterSnapshotResponseContent,
  GetClusterInput as Schemas_GetClusterInput,
  GetClusterResponseContent as Schemas_GetClusterResponseContent,
  GetClusterSnapshotInput as Schemas_GetClusterSnapshotInput,
  GetClusterSnapshotResponseContent as Schemas_GetClusterSnapshotResponseContent,
  GetPendingMaintenanceActionInput as Schemas_GetPendingMaintenanceActionInput,
  GetPendingMaintenanceActionResponseContent as Schemas_GetPendingMaintenanceActionResponseContent,
  InternalServerException as Schemas_InternalServerException,
  ListClusterSnapshotsInput as Schemas_ListClusterSnapshotsInput,
  ListClusterSnapshotsResponseContent as Schemas_ListClusterSnapshotsResponseContent,
  ListClustersInput as Schemas_ListClustersInput,
  ListClustersResponseContent as Schemas_ListClustersResponseContent,
  ListPendingMaintenanceActionsInput as Schemas_ListPendingMaintenanceActionsInput,
  ListPendingMaintenanceActionsResponseContent as Schemas_ListPendingMaintenanceActionsResponseContent,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponseContent as Schemas_ListTagsForResourceResponseContent,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  RestoreClusterFromSnapshotInput as Schemas_RestoreClusterFromSnapshotInput,
  RestoreClusterFromSnapshotResponseContent as Schemas_RestoreClusterFromSnapshotResponseContent,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  StartClusterInput as Schemas_StartClusterInput,
  StartClusterResponseContent as Schemas_StartClusterResponseContent,
  StopClusterInput as Schemas_StopClusterInput,
  StopClusterResponseContent as Schemas_StopClusterResponseContent,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UpdateClusterInput as Schemas_UpdateClusterInput,
  UpdateClusterResponseContent as Schemas_UpdateClusterResponseContent,
  ValidationException as Schemas_ValidationException,
} from "./schemas.js";

export const docDbElasticService: AwsServiceDefinition = {
  service: "com.amazonaws.docdbelastic#ChimeraDbLionfishServiceLambda",
  version: "2022-11-28",
  protocol: "restJson1",
  signingName: "docdb-elastic",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://docdb-elastic.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://docdb-elastic.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://docdb-elastic.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://docdb-elastic.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://docdb-elastic.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://docdb-elastic.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://docdb-elastic-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://docdb-elastic-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://docdb-elastic-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://docdb-elastic-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://docdb-elastic-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://docdb-elastic-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://docdb-elastic.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://docdb-elastic.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://docdb-elastic.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://docdb-elastic.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://docdb-elastic.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://docdb-elastic.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://docdb-elastic-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://docdb-elastic-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://docdb-elastic-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://docdb-elastic-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://docdb-elastic-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://docdb-elastic-fips.{region}.api.amazonwebservices.eu",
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

const docDbElasticErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const docDbElasticErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const docDbElasticErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const docDbElasticErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const docDbElasticErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {},
  schema: Schemas_ThrottlingException,
};

const docDbElasticErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const docDbElasticErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const applyPendingMaintenanceActionOperation = () =>
  ({
    name: "ApplyPendingMaintenanceAction",
    method: "POST",
    path: "/pending-action",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_ApplyPendingMaintenanceActionInput.mapFields(
        FxStruct_pick(["applyOn", "optInType", "resourceArn", "applyAction"]),
      ),
    },
    input: Schemas_ApplyPendingMaintenanceActionInput,
    output: Schemas_ApplyPendingMaintenanceActionResponseContent,
    errors: [
      docDbElasticErrorAccessDeniedException,
      docDbElasticErrorConflictException,
      docDbElasticErrorInternalServerException,
      docDbElasticErrorResourceNotFoundException,
      docDbElasticErrorThrottlingException,
      docDbElasticErrorValidationException,
    ],
  }) as const;

const copyClusterSnapshotOperation = () =>
  ({
    name: "CopyClusterSnapshot",
    method: "POST",
    path: "/cluster-snapshot/:snapshotArn/copy",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_CopyClusterSnapshotInput.mapFields(
        FxStruct_pick(["snapshotArn"]),
      ),
      payload: Schemas_CopyClusterSnapshotInput.mapFields(
        FxStruct_pick(["targetSnapshotName", "copyTags", "kmsKeyId", "tags"]),
      ),
    },
    input: Schemas_CopyClusterSnapshotInput,
    output: Schemas_CopyClusterSnapshotResponseContent,
    errors: [
      docDbElasticErrorAccessDeniedException,
      docDbElasticErrorConflictException,
      docDbElasticErrorInternalServerException,
      docDbElasticErrorResourceNotFoundException,
      docDbElasticErrorServiceQuotaExceededException,
      docDbElasticErrorThrottlingException,
      docDbElasticErrorValidationException,
    ],
  }) as const;

const createClusterOperation = () =>
  ({
    name: "CreateCluster",
    method: "POST",
    path: "/cluster",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateClusterInput.mapFields(
        FxStruct_pick([
          "adminUserPassword",
          "vpcSecurityGroupIds",
          "adminUserName",
          "clientToken",
          "preferredBackupWindow",
          "tags",
          "shardInstanceCount",
          "shardCapacity",
          "clusterName",
          "preferredMaintenanceWindow",
          "backupRetentionPeriod",
          "kmsKeyId",
          "authType",
          "shardCount",
          "subnetIds",
        ]),
      ),
    },
    input: Schemas_CreateClusterInput,
    output: Schemas_CreateClusterResponseContent,
    errors: [
      docDbElasticErrorAccessDeniedException,
      docDbElasticErrorConflictException,
      docDbElasticErrorInternalServerException,
      docDbElasticErrorServiceQuotaExceededException,
      docDbElasticErrorThrottlingException,
      docDbElasticErrorValidationException,
    ],
  }) as const;

const createClusterSnapshotOperation = () =>
  ({
    name: "CreateClusterSnapshot",
    method: "POST",
    path: "/cluster-snapshot",
    rest: {
      status: 200,
    },
    requestFields: {
      payload: Schemas_CreateClusterSnapshotInput.mapFields(
        FxStruct_pick(["clusterArn", "snapshotName", "tags"]),
      ),
    },
    input: Schemas_CreateClusterSnapshotInput,
    output: Schemas_CreateClusterSnapshotResponseContent,
    errors: [
      docDbElasticErrorAccessDeniedException,
      docDbElasticErrorConflictException,
      docDbElasticErrorInternalServerException,
      docDbElasticErrorResourceNotFoundException,
      docDbElasticErrorServiceQuotaExceededException,
      docDbElasticErrorThrottlingException,
      docDbElasticErrorValidationException,
    ],
  }) as const;

const deleteClusterOperation = () =>
  ({
    name: "DeleteCluster",
    method: "DELETE",
    path: "/cluster/:clusterArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteClusterInput.mapFields(
        FxStruct_pick(["clusterArn"]),
      ),
    },
    input: Schemas_DeleteClusterInput,
    output: Schemas_DeleteClusterResponseContent,
    errors: [
      docDbElasticErrorAccessDeniedException,
      docDbElasticErrorConflictException,
      docDbElasticErrorInternalServerException,
      docDbElasticErrorResourceNotFoundException,
      docDbElasticErrorThrottlingException,
      docDbElasticErrorValidationException,
    ],
  }) as const;

const deleteClusterSnapshotOperation = () =>
  ({
    name: "DeleteClusterSnapshot",
    method: "DELETE",
    path: "/cluster-snapshot/:snapshotArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_DeleteClusterSnapshotInput.mapFields(
        FxStruct_pick(["snapshotArn"]),
      ),
    },
    input: Schemas_DeleteClusterSnapshotInput,
    output: Schemas_DeleteClusterSnapshotResponseContent,
    errors: [
      docDbElasticErrorAccessDeniedException,
      docDbElasticErrorConflictException,
      docDbElasticErrorInternalServerException,
      docDbElasticErrorResourceNotFoundException,
      docDbElasticErrorThrottlingException,
      docDbElasticErrorValidationException,
    ],
  }) as const;

const getClusterOperation = () =>
  ({
    name: "GetCluster",
    method: "GET",
    path: "/cluster/:clusterArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetClusterInput.mapFields(FxStruct_pick(["clusterArn"])),
    },
    input: Schemas_GetClusterInput,
    output: Schemas_GetClusterResponseContent,
    errors: [
      docDbElasticErrorAccessDeniedException,
      docDbElasticErrorInternalServerException,
      docDbElasticErrorResourceNotFoundException,
      docDbElasticErrorThrottlingException,
      docDbElasticErrorValidationException,
    ],
  }) as const;

const getClusterSnapshotOperation = () =>
  ({
    name: "GetClusterSnapshot",
    method: "GET",
    path: "/cluster-snapshot/:snapshotArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetClusterSnapshotInput.mapFields(
        FxStruct_pick(["snapshotArn"]),
      ),
    },
    input: Schemas_GetClusterSnapshotInput,
    output: Schemas_GetClusterSnapshotResponseContent,
    errors: [
      docDbElasticErrorAccessDeniedException,
      docDbElasticErrorInternalServerException,
      docDbElasticErrorResourceNotFoundException,
      docDbElasticErrorThrottlingException,
      docDbElasticErrorValidationException,
    ],
  }) as const;

const getPendingMaintenanceActionOperation = () =>
  ({
    name: "GetPendingMaintenanceAction",
    method: "GET",
    path: "/pending-action/:resourceArn",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_GetPendingMaintenanceActionInput.mapFields(
        FxStruct_pick(["resourceArn"]),
      ),
    },
    input: Schemas_GetPendingMaintenanceActionInput,
    output: Schemas_GetPendingMaintenanceActionResponseContent,
    errors: [
      docDbElasticErrorAccessDeniedException,
      docDbElasticErrorConflictException,
      docDbElasticErrorInternalServerException,
      docDbElasticErrorResourceNotFoundException,
      docDbElasticErrorThrottlingException,
      docDbElasticErrorValidationException,
    ],
  }) as const;

const listClusterSnapshotsOperation = () =>
  ({
    name: "ListClusterSnapshots",
    method: "GET",
    path: "/cluster-snapshots",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListClusterSnapshotsInput.mapFields(
        FxStruct_pick([
          "clusterArn",
          "snapshotType",
          "nextToken",
          "maxResults",
        ]),
      ),
    },
    input: Schemas_ListClusterSnapshotsInput,
    output: Schemas_ListClusterSnapshotsResponseContent,
    errors: [
      docDbElasticErrorAccessDeniedException,
      docDbElasticErrorInternalServerException,
      docDbElasticErrorThrottlingException,
      docDbElasticErrorValidationException,
    ],
  }) as const;

const listClustersOperation = () =>
  ({
    name: "ListClusters",
    method: "GET",
    path: "/clusters",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListClustersInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListClustersInput,
    output: Schemas_ListClustersResponseContent,
    errors: [
      docDbElasticErrorAccessDeniedException,
      docDbElasticErrorInternalServerException,
      docDbElasticErrorThrottlingException,
      docDbElasticErrorValidationException,
    ],
  }) as const;

const listPendingMaintenanceActionsOperation = () =>
  ({
    name: "ListPendingMaintenanceActions",
    method: "GET",
    path: "/pending-actions",
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    rest: {
      status: 200,
    },
    requestFields: {
      query: Schemas_ListPendingMaintenanceActionsInput.mapFields(
        FxStruct_pick(["nextToken", "maxResults"]),
      ),
    },
    input: Schemas_ListPendingMaintenanceActionsInput,
    output: Schemas_ListPendingMaintenanceActionsResponseContent,
    errors: [
      docDbElasticErrorAccessDeniedException,
      docDbElasticErrorInternalServerException,
      docDbElasticErrorThrottlingException,
      docDbElasticErrorValidationException,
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
      docDbElasticErrorInternalServerException,
      docDbElasticErrorResourceNotFoundException,
      docDbElasticErrorThrottlingException,
      docDbElasticErrorValidationException,
    ],
  }) as const;

const restoreClusterFromSnapshotOperation = () =>
  ({
    name: "RestoreClusterFromSnapshot",
    method: "POST",
    path: "/cluster-snapshot/:snapshotArn/restore",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_RestoreClusterFromSnapshotInput.mapFields(
        FxStruct_pick(["snapshotArn"]),
      ),
      payload: Schemas_RestoreClusterFromSnapshotInput.mapFields(
        FxStruct_pick([
          "vpcSecurityGroupIds",
          "shardCapacity",
          "clusterName",
          "kmsKeyId",
          "subnetIds",
          "tags",
          "shardInstanceCount",
        ]),
      ),
    },
    input: Schemas_RestoreClusterFromSnapshotInput,
    output: Schemas_RestoreClusterFromSnapshotResponseContent,
    errors: [
      docDbElasticErrorAccessDeniedException,
      docDbElasticErrorConflictException,
      docDbElasticErrorInternalServerException,
      docDbElasticErrorResourceNotFoundException,
      docDbElasticErrorServiceQuotaExceededException,
      docDbElasticErrorThrottlingException,
      docDbElasticErrorValidationException,
    ],
  }) as const;

const startClusterOperation = () =>
  ({
    name: "StartCluster",
    method: "POST",
    path: "/cluster/:clusterArn/start",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StartClusterInput.mapFields(
        FxStruct_pick(["clusterArn"]),
      ),
    },
    input: Schemas_StartClusterInput,
    output: Schemas_StartClusterResponseContent,
    errors: [
      docDbElasticErrorAccessDeniedException,
      docDbElasticErrorInternalServerException,
      docDbElasticErrorResourceNotFoundException,
      docDbElasticErrorThrottlingException,
      docDbElasticErrorValidationException,
    ],
  }) as const;

const stopClusterOperation = () =>
  ({
    name: "StopCluster",
    method: "POST",
    path: "/cluster/:clusterArn/stop",
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_StopClusterInput.mapFields(FxStruct_pick(["clusterArn"])),
    },
    input: Schemas_StopClusterInput,
    output: Schemas_StopClusterResponseContent,
    errors: [
      docDbElasticErrorAccessDeniedException,
      docDbElasticErrorInternalServerException,
      docDbElasticErrorResourceNotFoundException,
      docDbElasticErrorThrottlingException,
      docDbElasticErrorValidationException,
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
      docDbElasticErrorInternalServerException,
      docDbElasticErrorResourceNotFoundException,
      docDbElasticErrorThrottlingException,
      docDbElasticErrorValidationException,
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
      docDbElasticErrorInternalServerException,
      docDbElasticErrorResourceNotFoundException,
      docDbElasticErrorThrottlingException,
      docDbElasticErrorValidationException,
    ],
  }) as const;

const updateClusterOperation = () =>
  ({
    name: "UpdateCluster",
    method: "PUT",
    path: "/cluster/:clusterArn",
    idempotencyTokens: ["clientToken"],
    rest: {
      status: 200,
    },
    requestFields: {
      params: Schemas_UpdateClusterInput.mapFields(
        FxStruct_pick(["clusterArn"]),
      ),
      payload: Schemas_UpdateClusterInput.mapFields(
        FxStruct_pick([
          "vpcSecurityGroupIds",
          "adminUserPassword",
          "shardCapacity",
          "clientToken",
          "preferredMaintenanceWindow",
          "backupRetentionPeriod",
          "authType",
          "shardCount",
          "preferredBackupWindow",
          "subnetIds",
          "shardInstanceCount",
        ]),
      ),
    },
    input: Schemas_UpdateClusterInput,
    output: Schemas_UpdateClusterResponseContent,
    errors: [
      docDbElasticErrorAccessDeniedException,
      docDbElasticErrorConflictException,
      docDbElasticErrorInternalServerException,
      docDbElasticErrorResourceNotFoundException,
      docDbElasticErrorThrottlingException,
      docDbElasticErrorValidationException,
    ],
  }) as const;

/** The type of pending maintenance action to be applied to the resource. */
export const makeApplyPendingMaintenanceAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbElasticService)(
      applyPendingMaintenanceActionOperation(),
    ),
  );

/** Copies a snapshot of an elastic cluster. */
export const makeCopyClusterSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbElasticService)(copyClusterSnapshotOperation()),
  );

/** Creates a new Amazon DocumentDB elastic cluster and returns its cluster structure. */
export const makeCreateCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbElasticService)(createClusterOperation()),
  );

/** Creates a snapshot of an elastic cluster. */
export const makeCreateClusterSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbElasticService)(createClusterSnapshotOperation()),
  );

/** Delete an elastic cluster. */
export const makeDeleteCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbElasticService)(deleteClusterOperation()),
  );

/** Delete an elastic cluster snapshot. */
export const makeDeleteClusterSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbElasticService)(deleteClusterSnapshotOperation()),
  );

/** Returns information about a specific elastic cluster. */
export const makeGetCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbElasticService)(getClusterOperation()),
  );

/** Returns information about a specific elastic cluster snapshot */
export const makeGetClusterSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbElasticService)(getClusterSnapshotOperation()),
  );

/** Retrieves all maintenance actions that are pending. */
export const makeGetPendingMaintenanceAction = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbElasticService)(
      getPendingMaintenanceActionOperation(),
    ),
  );

/** Returns information about snapshots for a specified elastic cluster. This call returns one page. Use listClusterSnapshotsPages to read subsequent pages. */
export const makeListClusterSnapshots = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbElasticService)(listClusterSnapshotsOperation()),
  );

/** Returns information about provisioned Amazon DocumentDB elastic clusters. This call returns one page. Use listClustersPages to read subsequent pages. */
export const makeListClusters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbElasticService)(listClustersOperation()),
  );

/** Retrieves a list of all maintenance actions that are pending. This call returns one page. Use listPendingMaintenanceActionsPages to read subsequent pages. */
export const makeListPendingMaintenanceActions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbElasticService)(
      listPendingMaintenanceActionsOperation(),
    ),
  );

/** Lists all tags on a elastic cluster resource */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbElasticService)(listTagsForResourceOperation()),
  );

/** Restores an elastic cluster from a snapshot. */
export const makeRestoreClusterFromSnapshot = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbElasticService)(
      restoreClusterFromSnapshotOperation(),
    ),
  );

/** Restarts the stopped elastic cluster that is specified by clusterARN. */
export const makeStartCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbElasticService)(startClusterOperation()),
  );

/** Stops the running elastic cluster that is specified by clusterArn. The elastic cluster must be in the available state. */
export const makeStopCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbElasticService)(stopClusterOperation()),
  );

/** Adds metadata tags to an elastic cluster resource Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbElasticService)(tagResourceOperation()),
  );

/** Removes metadata tags from an elastic cluster resource Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbElasticService)(untagResourceOperation()),
  );

/** Modifies an elastic cluster. This includes updating admin-username/password, upgrading the API version, and setting up a backup window and maintenance window */
export const makeUpdateCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(docDbElasticService)(updateClusterOperation()),
  );

/** The makeDocDBElasticClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeDocDBElasticClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(docDbElasticService);
    const bindOperationPages = aws.bindOperationPages(docDbElasticService);
    const listClusterSnapshotsOperationDefinition =
      listClusterSnapshotsOperation();
    const listClustersOperationDefinition = listClustersOperation();
    const listPendingMaintenanceActionsOperationDefinition =
      listPendingMaintenanceActionsOperation();
    return {
      /** The type of pending maintenance action to be applied to the resource. */
      applyPendingMaintenanceAction: bindOperation(
        applyPendingMaintenanceActionOperation(),
      ),
      /** Copies a snapshot of an elastic cluster. */
      copyClusterSnapshot: bindOperation(copyClusterSnapshotOperation()),
      /** Creates a new Amazon DocumentDB elastic cluster and returns its cluster structure. */
      createCluster: bindOperation(createClusterOperation()),
      /** Creates a snapshot of an elastic cluster. */
      createClusterSnapshot: bindOperation(createClusterSnapshotOperation()),
      /** Delete an elastic cluster. */
      deleteCluster: bindOperation(deleteClusterOperation()),
      /** Delete an elastic cluster snapshot. */
      deleteClusterSnapshot: bindOperation(deleteClusterSnapshotOperation()),
      /** Returns information about a specific elastic cluster. */
      getCluster: bindOperation(getClusterOperation()),
      /** Returns information about a specific elastic cluster snapshot */
      getClusterSnapshot: bindOperation(getClusterSnapshotOperation()),
      /** Retrieves all maintenance actions that are pending. */
      getPendingMaintenanceAction: bindOperation(
        getPendingMaintenanceActionOperation(),
      ),
      /** Returns information about snapshots for a specified elastic cluster. This call returns one page. Use listClusterSnapshotsPages to read subsequent pages. */
      listClusterSnapshots: bindOperation(
        listClusterSnapshotsOperationDefinition,
      ),
      /** Returns information about provisioned Amazon DocumentDB elastic clusters. This call returns one page. Use listClustersPages to read subsequent pages. */
      listClusters: bindOperation(listClustersOperationDefinition),
      /** Retrieves a list of all maintenance actions that are pending. This call returns one page. Use listPendingMaintenanceActionsPages to read subsequent pages. */
      listPendingMaintenanceActions: bindOperation(
        listPendingMaintenanceActionsOperationDefinition,
      ),
      /** Lists all tags on a elastic cluster resource */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Restores an elastic cluster from a snapshot. */
      restoreClusterFromSnapshot: bindOperation(
        restoreClusterFromSnapshotOperation(),
      ),
      /** Restarts the stopped elastic cluster that is specified by clusterARN. */
      startCluster: bindOperation(startClusterOperation()),
      /** Stops the running elastic cluster that is specified by clusterArn. The elastic cluster must be in the available state. */
      stopCluster: bindOperation(stopClusterOperation()),
      /** Adds metadata tags to an elastic cluster resource Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes metadata tags from an elastic cluster resource Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Modifies an elastic cluster. This includes updating admin-username/password, upgrading the API version, and setting up a backup window and maintenance window */
      updateCluster: bindOperation(updateClusterOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listClusterSnapshotsPages: bindOperationPages(
        listClusterSnapshotsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listClustersPages: bindOperationPages(listClustersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPendingMaintenanceActionsPages: bindOperationPages(
        listPendingMaintenanceActionsOperationDefinition,
      ),
    };
  },
);
