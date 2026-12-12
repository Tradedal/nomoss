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
  AssociateVolumeRequest as Schemas_AssociateVolumeRequest,
  ConflictException as Schemas_ConflictException,
  CreateVolumeRequest as Schemas_CreateVolumeRequest,
  CreateVolumeResponse as Schemas_CreateVolumeResponse,
  CreateWorkspaceInstanceRequest as Schemas_CreateWorkspaceInstanceRequest,
  CreateWorkspaceInstanceResponse as Schemas_CreateWorkspaceInstanceResponse,
  DeleteVolumeRequest as Schemas_DeleteVolumeRequest,
  DeleteWorkspaceInstanceRequest as Schemas_DeleteWorkspaceInstanceRequest,
  DisassociateVolumeRequest as Schemas_DisassociateVolumeRequest,
  GetWorkspaceInstanceRequest as Schemas_GetWorkspaceInstanceRequest,
  GetWorkspaceInstanceResponse as Schemas_GetWorkspaceInstanceResponse,
  InternalServerException as Schemas_InternalServerException,
  ListInstanceTypesRequest as Schemas_ListInstanceTypesRequest,
  ListInstanceTypesResponse as Schemas_ListInstanceTypesResponse,
  ListRegionsRequest as Schemas_ListRegionsRequest,
  ListRegionsResponse as Schemas_ListRegionsResponse,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  ListWorkspaceInstancesRequest as Schemas_ListWorkspaceInstancesRequest,
  ListWorkspaceInstancesResponse as Schemas_ListWorkspaceInstancesResponse,
  ModifyVolumeRequest as Schemas_ModifyVolumeRequest,
  ModifyVolumeResponse as Schemas_ModifyVolumeResponse,
  ResourceNotFoundException as Schemas_ResourceNotFoundException,
  ServiceQuotaExceededException as Schemas_ServiceQuotaExceededException,
  TagResourceRequest as Schemas_TagResourceRequest,
  ThrottlingException as Schemas_ThrottlingException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  ValidationException as Schemas_ValidationException,
  VolumeModificationRateExceededException as Schemas_VolumeModificationRateExceededException,
} from "./schemas.js";

export const workspacesInstancesService: AwsServiceDefinition = {
  service: "com.amazonaws.workspacesinstances#EUCMIFrontendAPIService",
  version: "2022-07-26",
  protocol: "awsJson1_0",
  signingName: "workspaces-instances",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workspaces-instances.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://workspaces-instances.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workspaces-instances.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workspaces-instances.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workspaces-instances.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workspaces-instances.{region}.api.amazonwebservices.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://workspaces-instances-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://workspaces-instances-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://workspaces-instances-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://workspaces-instances-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://workspaces-instances-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://workspaces-instances-fips.{region}.api.amazonwebservices.eu",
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

const workspacesInstancesErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: Schemas_ValidationException,
};

const workspacesInstancesErrorAccessDeniedException = {
  name: "AccessDeniedException",
  retryable: null,
  schema: Schemas_AccessDeniedException,
};

const workspacesInstancesErrorResourceNotFoundException = {
  name: "ResourceNotFoundException",
  retryable: null,
  schema: Schemas_ResourceNotFoundException,
};

const workspacesInstancesErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const workspacesInstancesErrorThrottlingException = {
  name: "ThrottlingException",
  retryable: {
    throttling: true,
  },
  schema: Schemas_ThrottlingException,
};

const workspacesInstancesErrorInternalServerException = {
  name: "InternalServerException",
  retryable: {},
  schema: Schemas_InternalServerException,
};

const workspacesInstancesErrorServiceQuotaExceededException = {
  name: "ServiceQuotaExceededException",
  retryable: null,
  schema: Schemas_ServiceQuotaExceededException,
};

const workspacesInstancesErrorVolumeModificationRateExceededException = {
  name: "VolumeModificationRateExceededException",
  retryable: null,
  schema: Schemas_VolumeModificationRateExceededException,
};

const associateVolumeOperation = () =>
  ({
    name: "AssociateVolume",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EUCMIFrontendAPIService.AssociateVolume",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_AssociateVolumeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_AssociateVolumeRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      workspacesInstancesErrorValidationException,
      workspacesInstancesErrorAccessDeniedException,
      workspacesInstancesErrorResourceNotFoundException,
      workspacesInstancesErrorConflictException,
      workspacesInstancesErrorThrottlingException,
      workspacesInstancesErrorInternalServerException,
    ],
  }) as const;

const createVolumeOperation = () =>
  ({
    name: "CreateVolume",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EUCMIFrontendAPIService.CreateVolume",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateVolumeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateVolumeRequest,
    output: Schemas_CreateVolumeResponse,
    errors: [
      workspacesInstancesErrorValidationException,
      workspacesInstancesErrorServiceQuotaExceededException,
      workspacesInstancesErrorAccessDeniedException,
      workspacesInstancesErrorConflictException,
      workspacesInstancesErrorThrottlingException,
      workspacesInstancesErrorInternalServerException,
    ],
  }) as const;

const createWorkspaceInstanceOperation = () =>
  ({
    name: "CreateWorkspaceInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EUCMIFrontendAPIService.CreateWorkspaceInstance",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_CreateWorkspaceInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_CreateWorkspaceInstanceRequest,
    output: Schemas_CreateWorkspaceInstanceResponse,
    errors: [
      workspacesInstancesErrorValidationException,
      workspacesInstancesErrorServiceQuotaExceededException,
      workspacesInstancesErrorAccessDeniedException,
      workspacesInstancesErrorConflictException,
      workspacesInstancesErrorThrottlingException,
      workspacesInstancesErrorInternalServerException,
    ],
  }) as const;

const deleteVolumeOperation = () =>
  ({
    name: "DeleteVolume",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EUCMIFrontendAPIService.DeleteVolume",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteVolumeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteVolumeRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      workspacesInstancesErrorValidationException,
      workspacesInstancesErrorAccessDeniedException,
      workspacesInstancesErrorResourceNotFoundException,
      workspacesInstancesErrorConflictException,
      workspacesInstancesErrorThrottlingException,
      workspacesInstancesErrorInternalServerException,
    ],
  }) as const;

const deleteWorkspaceInstanceOperation = () =>
  ({
    name: "DeleteWorkspaceInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EUCMIFrontendAPIService.DeleteWorkspaceInstance",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DeleteWorkspaceInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DeleteWorkspaceInstanceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      workspacesInstancesErrorValidationException,
      workspacesInstancesErrorAccessDeniedException,
      workspacesInstancesErrorResourceNotFoundException,
      workspacesInstancesErrorConflictException,
      workspacesInstancesErrorThrottlingException,
      workspacesInstancesErrorInternalServerException,
    ],
  }) as const;

const disassociateVolumeOperation = () =>
  ({
    name: "DisassociateVolume",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EUCMIFrontendAPIService.DisassociateVolume",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_DisassociateVolumeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_DisassociateVolumeRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.0"),
    errors: [
      workspacesInstancesErrorValidationException,
      workspacesInstancesErrorAccessDeniedException,
      workspacesInstancesErrorResourceNotFoundException,
      workspacesInstancesErrorConflictException,
      workspacesInstancesErrorThrottlingException,
      workspacesInstancesErrorInternalServerException,
    ],
  }) as const;

const getWorkspaceInstanceOperation = () =>
  ({
    name: "GetWorkspaceInstance",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EUCMIFrontendAPIService.GetWorkspaceInstance",
      "content-type": "application/x-amz-json-1.0",
    },
    requestFields: {
      payload: Schemas_GetWorkspaceInstanceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_GetWorkspaceInstanceRequest,
    output: Schemas_GetWorkspaceInstanceResponse,
    errors: [
      workspacesInstancesErrorValidationException,
      workspacesInstancesErrorAccessDeniedException,
      workspacesInstancesErrorResourceNotFoundException,
      workspacesInstancesErrorThrottlingException,
      workspacesInstancesErrorInternalServerException,
    ],
  }) as const;

const listInstanceTypesOperation = () =>
  ({
    name: "ListInstanceTypes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EUCMIFrontendAPIService.ListInstanceTypes",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListInstanceTypesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListInstanceTypesRequest,
    output: Schemas_ListInstanceTypesResponse,
    errors: [
      workspacesInstancesErrorValidationException,
      workspacesInstancesErrorAccessDeniedException,
      workspacesInstancesErrorThrottlingException,
      workspacesInstancesErrorInternalServerException,
    ],
  }) as const;

const listRegionsOperation = () =>
  ({
    name: "ListRegions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EUCMIFrontendAPIService.ListRegions",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListRegionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListRegionsRequest,
    output: Schemas_ListRegionsResponse,
    errors: [
      workspacesInstancesErrorValidationException,
      workspacesInstancesErrorAccessDeniedException,
      workspacesInstancesErrorThrottlingException,
      workspacesInstancesErrorInternalServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EUCMIFrontendAPIService.ListTagsForResource",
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
      workspacesInstancesErrorValidationException,
      workspacesInstancesErrorAccessDeniedException,
      workspacesInstancesErrorResourceNotFoundException,
      workspacesInstancesErrorThrottlingException,
      workspacesInstancesErrorInternalServerException,
    ],
  }) as const;

const listWorkspaceInstancesOperation = () =>
  ({
    name: "ListWorkspaceInstances",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EUCMIFrontendAPIService.ListWorkspaceInstances",
      "content-type": "application/x-amz-json-1.0",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListWorkspaceInstancesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ListWorkspaceInstancesRequest,
    output: Schemas_ListWorkspaceInstancesResponse,
    errors: [
      workspacesInstancesErrorValidationException,
      workspacesInstancesErrorAccessDeniedException,
      workspacesInstancesErrorThrottlingException,
      workspacesInstancesErrorInternalServerException,
    ],
  }) as const;

const modifyVolumeOperation = () =>
  ({
    name: "ModifyVolume",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EUCMIFrontendAPIService.ModifyVolume",
      "content-type": "application/x-amz-json-1.0",
    },
    idempotencyTokens: ["ClientToken"],
    requestFields: {
      payload: Schemas_ModifyVolumeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.0",
        }),
      ),
    },
    input: Schemas_ModifyVolumeRequest,
    output: Schemas_ModifyVolumeResponse,
    errors: [
      workspacesInstancesErrorValidationException,
      workspacesInstancesErrorServiceQuotaExceededException,
      workspacesInstancesErrorAccessDeniedException,
      workspacesInstancesErrorResourceNotFoundException,
      workspacesInstancesErrorConflictException,
      workspacesInstancesErrorThrottlingException,
      workspacesInstancesErrorVolumeModificationRateExceededException,
      workspacesInstancesErrorInternalServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EUCMIFrontendAPIService.TagResource",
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
      workspacesInstancesErrorValidationException,
      workspacesInstancesErrorAccessDeniedException,
      workspacesInstancesErrorResourceNotFoundException,
      workspacesInstancesErrorThrottlingException,
      workspacesInstancesErrorInternalServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "EUCMIFrontendAPIService.UntagResource",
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
      workspacesInstancesErrorValidationException,
      workspacesInstancesErrorAccessDeniedException,
      workspacesInstancesErrorResourceNotFoundException,
      workspacesInstancesErrorThrottlingException,
      workspacesInstancesErrorInternalServerException,
    ],
  }) as const;

/** Attaches a volume to a WorkSpace Instance. Success means AWS accepted the request. */
export const makeAssociateVolume = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workspacesInstancesService)(associateVolumeOperation()),
  );

/** Creates a new volume for WorkSpace Instances. */
export const makeCreateVolume = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workspacesInstancesService)(createVolumeOperation()),
  );

/** Launches a new WorkSpace Instance with specified configuration parameters, enabling programmatic workspace deployment. */
export const makeCreateWorkspaceInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workspacesInstancesService)(
      createWorkspaceInstanceOperation(),
    ),
  );

/** Deletes a specified volume. Success means AWS accepted the request. */
export const makeDeleteVolume = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workspacesInstancesService)(deleteVolumeOperation()),
  );

/** Deletes the specified WorkSpace Success means AWS accepted the request. */
export const makeDeleteWorkspaceInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workspacesInstancesService)(
      deleteWorkspaceInstanceOperation(),
    ),
  );

/** Detaches a volume from a WorkSpace Instance. Success means AWS accepted the request. */
export const makeDisassociateVolume = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workspacesInstancesService)(
      disassociateVolumeOperation(),
    ),
  );

/** Retrieves detailed information about a specific WorkSpace Instance. */
export const makeGetWorkspaceInstance = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workspacesInstancesService)(
      getWorkspaceInstanceOperation(),
    ),
  );

/** Retrieves a list of instance types supported by Amazon WorkSpaces Instances, enabling precise workspace infrastructure configuration. This call returns one page. Use listInstanceTypesPages to read subsequent pages. */
export const makeListInstanceTypes = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workspacesInstancesService)(listInstanceTypesOperation()),
  );

/** Retrieves a list of AWS regions supported by Amazon WorkSpaces Instances, enabling region discovery for workspace deployments. This call returns one page. Use listRegionsPages to read subsequent pages. */
export const makeListRegions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workspacesInstancesService)(listRegionsOperation()),
  );

/** Retrieves tags for a WorkSpace Instance. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workspacesInstancesService)(
      listTagsForResourceOperation(),
    ),
  );

/** Retrieves a collection of WorkSpaces Instances based on specified filters. This call returns one page. Use listWorkspaceInstancesPages to read subsequent pages. */
export const makeListWorkspaceInstances = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workspacesInstancesService)(
      listWorkspaceInstancesOperation(),
    ),
  );

/** Modifies the size, volume type, IOPS (input/output operations per second), or throughput of a volume. When you modify a volume, you must specify at least one of these parameters. You can modify a volume only after any previous modification for that volume has finished. */
export const makeModifyVolume = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workspacesInstancesService)(modifyVolumeOperation()),
  );

/** Adds tags to a WorkSpace Instance. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workspacesInstancesService)(tagResourceOperation()),
  );

/** Removes tags from a WorkSpace Instance. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(workspacesInstancesService)(untagResourceOperation()),
  );

/** The makeWorkspacesInstancesClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeWorkspacesInstancesClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(workspacesInstancesService);
    const bindOperationPages = aws.bindOperationPages(
      workspacesInstancesService,
    );
    const listInstanceTypesOperationDefinition = listInstanceTypesOperation();
    const listRegionsOperationDefinition = listRegionsOperation();
    const listWorkspaceInstancesOperationDefinition =
      listWorkspaceInstancesOperation();
    return {
      /** Attaches a volume to a WorkSpace Instance. Success means AWS accepted the request. */
      associateVolume: bindOperation(associateVolumeOperation()),
      /** Creates a new volume for WorkSpace Instances. */
      createVolume: bindOperation(createVolumeOperation()),
      /** Launches a new WorkSpace Instance with specified configuration parameters, enabling programmatic workspace deployment. */
      createWorkspaceInstance: bindOperation(
        createWorkspaceInstanceOperation(),
      ),
      /** Deletes a specified volume. Success means AWS accepted the request. */
      deleteVolume: bindOperation(deleteVolumeOperation()),
      /** Deletes the specified WorkSpace Success means AWS accepted the request. */
      deleteWorkspaceInstance: bindOperation(
        deleteWorkspaceInstanceOperation(),
      ),
      /** Detaches a volume from a WorkSpace Instance. Success means AWS accepted the request. */
      disassociateVolume: bindOperation(disassociateVolumeOperation()),
      /** Retrieves detailed information about a specific WorkSpace Instance. */
      getWorkspaceInstance: bindOperation(getWorkspaceInstanceOperation()),
      /** Retrieves a list of instance types supported by Amazon WorkSpaces Instances, enabling precise workspace infrastructure configuration. This call returns one page. Use listInstanceTypesPages to read subsequent pages. */
      listInstanceTypes: bindOperation(listInstanceTypesOperationDefinition),
      /** Retrieves a list of AWS regions supported by Amazon WorkSpaces Instances, enabling region discovery for workspace deployments. This call returns one page. Use listRegionsPages to read subsequent pages. */
      listRegions: bindOperation(listRegionsOperationDefinition),
      /** Retrieves tags for a WorkSpace Instance. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Retrieves a collection of WorkSpaces Instances based on specified filters. This call returns one page. Use listWorkspaceInstancesPages to read subsequent pages. */
      listWorkspaceInstances: bindOperation(
        listWorkspaceInstancesOperationDefinition,
      ),
      /** Modifies the size, volume type, IOPS (input/output operations per second), or throughput of a volume. When you modify a volume, you must specify at least one of these parameters. You can modify a volume only after any previous modification for that volume has finished. */
      modifyVolume: bindOperation(modifyVolumeOperation()),
      /** Adds tags to a WorkSpace Instance. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Removes tags from a WorkSpace Instance. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listInstanceTypesPages: bindOperationPages(
        listInstanceTypesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listRegionsPages: bindOperationPages(listRegionsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listWorkspaceInstancesPages: bindOperationPages(
        listWorkspaceInstancesOperationDefinition,
      ),
    };
  },
);
