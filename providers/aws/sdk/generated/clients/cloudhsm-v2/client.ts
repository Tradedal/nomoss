import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  CloudHsmAccessDeniedException,
  CloudHsmInternalFailureException,
  CloudHsmInvalidRequestException,
  CloudHsmResourceLimitExceededException,
  CloudHsmResourceNotFoundException,
  CloudHsmServiceException,
  CloudHsmTagException,
  CopyBackupToRegionRequest,
  CopyBackupToRegionResponse,
  CreateClusterRequest,
  CreateClusterResponse,
  CreateHsmRequest,
  CreateHsmResponse,
  DeleteBackupRequest,
  DeleteBackupResponse,
  DeleteClusterRequest,
  DeleteClusterResponse,
  DeleteHsmRequest,
  DeleteHsmResponse,
  DeleteResourcePolicyRequest,
  DeleteResourcePolicyResponse,
  DescribeBackupsRequest,
  DescribeBackupsResponse,
  DescribeClustersRequest,
  DescribeClustersResponse,
  GetResourcePolicyRequest,
  GetResourcePolicyResponse,
  InitializeClusterRequest,
  InitializeClusterResponse,
  ListTagsRequest,
  ListTagsResponse,
  ModifyBackupAttributesRequest,
  ModifyBackupAttributesResponse,
  ModifyClusterRequest,
  ModifyClusterResponse,
  PutResourcePolicyRequest,
  PutResourcePolicyResponse,
  RestoreBackupRequest,
  RestoreBackupResponse,
  TagResourceRequest,
  UntagResourceRequest,
} from "./schemas.js";

export const cloudHsmv2Service: AwsServiceDefinition = {
  service: "com.amazonaws.cloudhsmv2#BaldrApiService",
  version: "2017-04-28",
  protocol: "awsJson1_1",
  signingName: "cloudhsm",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudhsmv2.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudhsmv2.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudhsmv2.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudhsmv2.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudhsmv2.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudhsmv2.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudhsmv2-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudhsmv2-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudhsmv2-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudhsmv2-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudhsmv2-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudhsmv2-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudhsmv2.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudhsmv2.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudhsmv2.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudhsmv2.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudhsmv2.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudhsmv2.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://cloudhsmv2-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://cloudhsmv2-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://cloudhsmv2-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://cloudhsmv2-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://cloudhsmv2-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://cloudhsmv2-fips.{region}.api.amazonwebservices.eu",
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

const cloudHsmv2ErrorCloudHsmAccessDeniedException = {
  name: "CloudHsmAccessDeniedException",
  retryable: null,
  schema: CloudHsmAccessDeniedException,
};

const cloudHsmv2ErrorCloudHsmInvalidRequestException = {
  name: "CloudHsmInvalidRequestException",
  retryable: null,
  schema: CloudHsmInvalidRequestException,
};

const cloudHsmv2ErrorCloudHsmResourceNotFoundException = {
  name: "CloudHsmResourceNotFoundException",
  retryable: null,
  schema: CloudHsmResourceNotFoundException,
};

const cloudHsmv2ErrorCloudHsmServiceException = {
  name: "CloudHsmServiceException",
  retryable: null,
  schema: CloudHsmServiceException,
};

const cloudHsmv2ErrorCloudHsmTagException = {
  name: "CloudHsmTagException",
  retryable: null,
  schema: CloudHsmTagException,
};

const cloudHsmv2ErrorCloudHsmInternalFailureException = {
  name: "CloudHsmInternalFailureException",
  retryable: null,
  schema: CloudHsmInternalFailureException,
};

const cloudHsmv2ErrorCloudHsmResourceLimitExceededException = {
  name: "CloudHsmResourceLimitExceededException",
  retryable: null,
  schema: CloudHsmResourceLimitExceededException,
};

const copyBackupToRegionOperation = () =>
  ({
    name: "CopyBackupToRegion",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BaldrApiService.CopyBackupToRegion",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CopyBackupToRegionRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CopyBackupToRegionRequest,
    output: CopyBackupToRegionResponse,
    errors: [
      cloudHsmv2ErrorCloudHsmAccessDeniedException,
      cloudHsmv2ErrorCloudHsmInvalidRequestException,
      cloudHsmv2ErrorCloudHsmResourceNotFoundException,
      cloudHsmv2ErrorCloudHsmServiceException,
      cloudHsmv2ErrorCloudHsmTagException,
      cloudHsmv2ErrorCloudHsmInternalFailureException,
    ],
  }) as const;

const createClusterOperation = () =>
  ({
    name: "CreateCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BaldrApiService.CreateCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateClusterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateClusterRequest,
    output: CreateClusterResponse,
    errors: [
      cloudHsmv2ErrorCloudHsmAccessDeniedException,
      cloudHsmv2ErrorCloudHsmInvalidRequestException,
      cloudHsmv2ErrorCloudHsmResourceNotFoundException,
      cloudHsmv2ErrorCloudHsmServiceException,
      cloudHsmv2ErrorCloudHsmTagException,
      cloudHsmv2ErrorCloudHsmInternalFailureException,
    ],
  }) as const;

const createHsmOperation = () =>
  ({
    name: "CreateHsm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BaldrApiService.CreateHsm",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreateHsmRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateHsmRequest,
    output: CreateHsmResponse,
    errors: [
      cloudHsmv2ErrorCloudHsmAccessDeniedException,
      cloudHsmv2ErrorCloudHsmInvalidRequestException,
      cloudHsmv2ErrorCloudHsmResourceNotFoundException,
      cloudHsmv2ErrorCloudHsmServiceException,
      cloudHsmv2ErrorCloudHsmInternalFailureException,
    ],
  }) as const;

const deleteBackupOperation = () =>
  ({
    name: "DeleteBackup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BaldrApiService.DeleteBackup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteBackupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteBackupRequest,
    output: DeleteBackupResponse,
    errors: [
      cloudHsmv2ErrorCloudHsmAccessDeniedException,
      cloudHsmv2ErrorCloudHsmInvalidRequestException,
      cloudHsmv2ErrorCloudHsmResourceNotFoundException,
      cloudHsmv2ErrorCloudHsmServiceException,
      cloudHsmv2ErrorCloudHsmInternalFailureException,
    ],
  }) as const;

const deleteClusterOperation = () =>
  ({
    name: "DeleteCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BaldrApiService.DeleteCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteClusterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteClusterRequest,
    output: DeleteClusterResponse,
    errors: [
      cloudHsmv2ErrorCloudHsmAccessDeniedException,
      cloudHsmv2ErrorCloudHsmInvalidRequestException,
      cloudHsmv2ErrorCloudHsmResourceNotFoundException,
      cloudHsmv2ErrorCloudHsmServiceException,
      cloudHsmv2ErrorCloudHsmTagException,
      cloudHsmv2ErrorCloudHsmInternalFailureException,
    ],
  }) as const;

const deleteHsmOperation = () =>
  ({
    name: "DeleteHsm",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BaldrApiService.DeleteHsm",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteHsmRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteHsmRequest,
    output: DeleteHsmResponse,
    errors: [
      cloudHsmv2ErrorCloudHsmAccessDeniedException,
      cloudHsmv2ErrorCloudHsmInvalidRequestException,
      cloudHsmv2ErrorCloudHsmResourceNotFoundException,
      cloudHsmv2ErrorCloudHsmServiceException,
      cloudHsmv2ErrorCloudHsmInternalFailureException,
    ],
  }) as const;

const deleteResourcePolicyOperation = () =>
  ({
    name: "DeleteResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BaldrApiService.DeleteResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeleteResourcePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteResourcePolicyRequest,
    output: DeleteResourcePolicyResponse,
    errors: [
      cloudHsmv2ErrorCloudHsmAccessDeniedException,
      cloudHsmv2ErrorCloudHsmInvalidRequestException,
      cloudHsmv2ErrorCloudHsmResourceNotFoundException,
      cloudHsmv2ErrorCloudHsmServiceException,
      cloudHsmv2ErrorCloudHsmInternalFailureException,
    ],
  }) as const;

const describeBackupsOperation = () =>
  ({
    name: "DescribeBackups",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BaldrApiService.DescribeBackups",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeBackupsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeBackupsRequest,
    output: DescribeBackupsResponse,
    errors: [
      cloudHsmv2ErrorCloudHsmAccessDeniedException,
      cloudHsmv2ErrorCloudHsmInvalidRequestException,
      cloudHsmv2ErrorCloudHsmResourceNotFoundException,
      cloudHsmv2ErrorCloudHsmServiceException,
      cloudHsmv2ErrorCloudHsmTagException,
      cloudHsmv2ErrorCloudHsmInternalFailureException,
    ],
  }) as const;

const describeClustersOperation = () =>
  ({
    name: "DescribeClusters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BaldrApiService.DescribeClusters",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: DescribeClustersRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeClustersRequest,
    output: DescribeClustersResponse,
    errors: [
      cloudHsmv2ErrorCloudHsmAccessDeniedException,
      cloudHsmv2ErrorCloudHsmInvalidRequestException,
      cloudHsmv2ErrorCloudHsmServiceException,
      cloudHsmv2ErrorCloudHsmTagException,
      cloudHsmv2ErrorCloudHsmInternalFailureException,
    ],
  }) as const;

const getResourcePolicyOperation = () =>
  ({
    name: "GetResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BaldrApiService.GetResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetResourcePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetResourcePolicyRequest,
    output: GetResourcePolicyResponse,
    errors: [
      cloudHsmv2ErrorCloudHsmAccessDeniedException,
      cloudHsmv2ErrorCloudHsmInvalidRequestException,
      cloudHsmv2ErrorCloudHsmResourceNotFoundException,
      cloudHsmv2ErrorCloudHsmServiceException,
      cloudHsmv2ErrorCloudHsmInternalFailureException,
    ],
  }) as const;

const initializeClusterOperation = () =>
  ({
    name: "InitializeCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BaldrApiService.InitializeCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: InitializeClusterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: InitializeClusterRequest,
    output: InitializeClusterResponse,
    errors: [
      cloudHsmv2ErrorCloudHsmAccessDeniedException,
      cloudHsmv2ErrorCloudHsmInvalidRequestException,
      cloudHsmv2ErrorCloudHsmResourceNotFoundException,
      cloudHsmv2ErrorCloudHsmServiceException,
      cloudHsmv2ErrorCloudHsmInternalFailureException,
    ],
  }) as const;

const listTagsOperation = () =>
  ({
    name: "ListTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BaldrApiService.ListTags",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: ListTagsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsRequest,
    output: ListTagsResponse,
    errors: [
      cloudHsmv2ErrorCloudHsmAccessDeniedException,
      cloudHsmv2ErrorCloudHsmInvalidRequestException,
      cloudHsmv2ErrorCloudHsmResourceNotFoundException,
      cloudHsmv2ErrorCloudHsmServiceException,
      cloudHsmv2ErrorCloudHsmTagException,
      cloudHsmv2ErrorCloudHsmInternalFailureException,
    ],
  }) as const;

const modifyBackupAttributesOperation = () =>
  ({
    name: "ModifyBackupAttributes",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BaldrApiService.ModifyBackupAttributes",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ModifyBackupAttributesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ModifyBackupAttributesRequest,
    output: ModifyBackupAttributesResponse,
    errors: [
      cloudHsmv2ErrorCloudHsmAccessDeniedException,
      cloudHsmv2ErrorCloudHsmInvalidRequestException,
      cloudHsmv2ErrorCloudHsmResourceNotFoundException,
      cloudHsmv2ErrorCloudHsmServiceException,
      cloudHsmv2ErrorCloudHsmInternalFailureException,
    ],
  }) as const;

const modifyClusterOperation = () =>
  ({
    name: "ModifyCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BaldrApiService.ModifyCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: ModifyClusterRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ModifyClusterRequest,
    output: ModifyClusterResponse,
    errors: [
      cloudHsmv2ErrorCloudHsmAccessDeniedException,
      cloudHsmv2ErrorCloudHsmInvalidRequestException,
      cloudHsmv2ErrorCloudHsmResourceNotFoundException,
      cloudHsmv2ErrorCloudHsmServiceException,
      cloudHsmv2ErrorCloudHsmInternalFailureException,
    ],
  }) as const;

const putResourcePolicyOperation = () =>
  ({
    name: "PutResourcePolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BaldrApiService.PutResourcePolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutResourcePolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutResourcePolicyRequest,
    output: PutResourcePolicyResponse,
    errors: [
      cloudHsmv2ErrorCloudHsmAccessDeniedException,
      cloudHsmv2ErrorCloudHsmInvalidRequestException,
      cloudHsmv2ErrorCloudHsmResourceNotFoundException,
      cloudHsmv2ErrorCloudHsmServiceException,
      cloudHsmv2ErrorCloudHsmInternalFailureException,
    ],
  }) as const;

const restoreBackupOperation = () =>
  ({
    name: "RestoreBackup",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BaldrApiService.RestoreBackup",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: RestoreBackupRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: RestoreBackupRequest,
    output: RestoreBackupResponse,
    errors: [
      cloudHsmv2ErrorCloudHsmAccessDeniedException,
      cloudHsmv2ErrorCloudHsmInvalidRequestException,
      cloudHsmv2ErrorCloudHsmResourceNotFoundException,
      cloudHsmv2ErrorCloudHsmServiceException,
      cloudHsmv2ErrorCloudHsmInternalFailureException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BaldrApiService.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cloudHsmv2ErrorCloudHsmAccessDeniedException,
      cloudHsmv2ErrorCloudHsmInvalidRequestException,
      cloudHsmv2ErrorCloudHsmResourceLimitExceededException,
      cloudHsmv2ErrorCloudHsmResourceNotFoundException,
      cloudHsmv2ErrorCloudHsmServiceException,
      cloudHsmv2ErrorCloudHsmTagException,
      cloudHsmv2ErrorCloudHsmInternalFailureException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "BaldrApiService.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      cloudHsmv2ErrorCloudHsmAccessDeniedException,
      cloudHsmv2ErrorCloudHsmInvalidRequestException,
      cloudHsmv2ErrorCloudHsmResourceNotFoundException,
      cloudHsmv2ErrorCloudHsmServiceException,
      cloudHsmv2ErrorCloudHsmTagException,
      cloudHsmv2ErrorCloudHsmInternalFailureException,
    ],
  }) as const;

/** Copy an CloudHSM cluster backup to a different region. */
export const makeCopyBackupToRegion = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudHsmv2Service)(copyBackupToRegionOperation()),
  );

/** Creates a new CloudHSM cluster. */
export const makeCreateCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudHsmv2Service)(createClusterOperation()),
  );

/** Creates a new hardware security module (HSM) in the specified CloudHSM cluster. */
export const makeCreateHsm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudHsmv2Service)(createHsmOperation()),
  );

/** Deletes a specified CloudHSM backup. A backup can be restored up to 7 days after the DeleteBackup request is made. For more information on restoring a backup, see RestoreBackup. */
export const makeDeleteBackup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudHsmv2Service)(deleteBackupOperation()),
  );

/** Deletes the specified CloudHSM cluster. Before you can delete a cluster, you must delete all HSMs in the cluster. To see if the cluster contains any HSMs, use DescribeClusters. To delete an HSM, use DeleteHsm. */
export const makeDeleteCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudHsmv2Service)(deleteClusterOperation()),
  );

/** Deletes the specified HSM. To specify an HSM, you can use its identifier (ID), the IP address of the HSM's elastic network interface (ENI), or the ID of the HSM's ENI. You need to specify only one of these values. To find these values, use DescribeClusters. */
export const makeDeleteHsm = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudHsmv2Service)(deleteHsmOperation()),
  );

/** Deletes an CloudHSM resource policy. Deleting a resource policy will result in the resource being unshared and removed from any RAM resource shares. Deleting the resource policy attached to a backup will not impact any clusters created from that backup. */
export const makeDeleteResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudHsmv2Service)(deleteResourcePolicyOperation()),
  );

/** Gets information about backups of CloudHSM clusters. Lists either the backups you own or the backups shared with you when the Shared parameter is true. This call returns one page. Use describeBackupsPages to read subsequent pages. */
export const makeDescribeBackups = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudHsmv2Service)(describeBackupsOperation()),
  );

/** Gets information about CloudHSM clusters. This call returns one page. Use describeClustersPages to read subsequent pages. */
export const makeDescribeClusters = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudHsmv2Service)(describeClustersOperation()),
  );

/** Retrieves the resource policy document attached to a given resource. */
export const makeGetResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudHsmv2Service)(getResourcePolicyOperation()),
  );

/** Claims an CloudHSM cluster by submitting the cluster certificate issued by your issuing certificate authority (CA) and the CA's root certificate. Before you can claim a cluster, you must sign the cluster's certificate signing request (CSR) with your issuing CA. To get the cluster's CSR, use DescribeClusters. */
export const makeInitializeCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudHsmv2Service)(initializeClusterOperation()),
  );

/** Gets a list of tags for the specified CloudHSM cluster. This call returns one page. Use listTagsPages to read subsequent pages. */
export const makeListTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudHsmv2Service)(listTagsOperation()),
  );

/** Modifies attributes for CloudHSM backup. */
export const makeModifyBackupAttributes = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudHsmv2Service)(modifyBackupAttributesOperation()),
  );

/** Modifies CloudHSM cluster. */
export const makeModifyCluster = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudHsmv2Service)(modifyClusterOperation()),
  );

/** Creates or updates an CloudHSM resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your CloudHSM resources. The following resources support CloudHSM resource policies: */
export const makePutResourcePolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudHsmv2Service)(putResourcePolicyOperation()),
  );

/** Restores a specified CloudHSM backup that is in the PENDING_DELETION state. For more information on deleting a backup, see DeleteBackup. */
export const makeRestoreBackup = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudHsmv2Service)(restoreBackupOperation()),
  );

/** Adds or overwrites one or more tags for the specified CloudHSM cluster. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudHsmv2Service)(tagResourceOperation()),
  );

/** Removes the specified tag or tags from the specified CloudHSM cluster. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(cloudHsmv2Service)(untagResourceOperation()),
  );

/** The makeCloudHSMV2Client Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeCloudHSMV2Client = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(cloudHsmv2Service);
  const bindOperationPages = aws.bindOperationPages(cloudHsmv2Service);
  const describeBackupsOperationDefinition = describeBackupsOperation();
  const describeClustersOperationDefinition = describeClustersOperation();
  const listTagsOperationDefinition = listTagsOperation();
  return {
    /** Copy an CloudHSM cluster backup to a different region. */
    copyBackupToRegion: bindOperation(copyBackupToRegionOperation()),
    /** Creates a new CloudHSM cluster. */
    createCluster: bindOperation(createClusterOperation()),
    /** Creates a new hardware security module (HSM) in the specified CloudHSM cluster. */
    createHsm: bindOperation(createHsmOperation()),
    /** Deletes a specified CloudHSM backup. A backup can be restored up to 7 days after the DeleteBackup request is made. For more information on restoring a backup, see RestoreBackup. */
    deleteBackup: bindOperation(deleteBackupOperation()),
    /** Deletes the specified CloudHSM cluster. Before you can delete a cluster, you must delete all HSMs in the cluster. To see if the cluster contains any HSMs, use DescribeClusters. To delete an HSM, use DeleteHsm. */
    deleteCluster: bindOperation(deleteClusterOperation()),
    /** Deletes the specified HSM. To specify an HSM, you can use its identifier (ID), the IP address of the HSM's elastic network interface (ENI), or the ID of the HSM's ENI. You need to specify only one of these values. To find these values, use DescribeClusters. */
    deleteHsm: bindOperation(deleteHsmOperation()),
    /** Deletes an CloudHSM resource policy. Deleting a resource policy will result in the resource being unshared and removed from any RAM resource shares. Deleting the resource policy attached to a backup will not impact any clusters created from that backup. */
    deleteResourcePolicy: bindOperation(deleteResourcePolicyOperation()),
    /** Gets information about backups of CloudHSM clusters. Lists either the backups you own or the backups shared with you when the Shared parameter is true. This call returns one page. Use describeBackupsPages to read subsequent pages. */
    describeBackups: bindOperation(describeBackupsOperationDefinition),
    /** Gets information about CloudHSM clusters. This call returns one page. Use describeClustersPages to read subsequent pages. */
    describeClusters: bindOperation(describeClustersOperationDefinition),
    /** Retrieves the resource policy document attached to a given resource. */
    getResourcePolicy: bindOperation(getResourcePolicyOperation()),
    /** Claims an CloudHSM cluster by submitting the cluster certificate issued by your issuing certificate authority (CA) and the CA's root certificate. Before you can claim a cluster, you must sign the cluster's certificate signing request (CSR) with your issuing CA. To get the cluster's CSR, use DescribeClusters. */
    initializeCluster: bindOperation(initializeClusterOperation()),
    /** Gets a list of tags for the specified CloudHSM cluster. This call returns one page. Use listTagsPages to read subsequent pages. */
    listTags: bindOperation(listTagsOperationDefinition),
    /** Modifies attributes for CloudHSM backup. */
    modifyBackupAttributes: bindOperation(modifyBackupAttributesOperation()),
    /** Modifies CloudHSM cluster. */
    modifyCluster: bindOperation(modifyClusterOperation()),
    /** Creates or updates an CloudHSM resource policy. A resource policy helps you to define the IAM entity (for example, an Amazon Web Services account) that can manage your CloudHSM resources. The following resources support CloudHSM resource policies: */
    putResourcePolicy: bindOperation(putResourcePolicyOperation()),
    /** Restores a specified CloudHSM backup that is in the PENDING_DELETION state. For more information on deleting a backup, see DeleteBackup. */
    restoreBackup: bindOperation(restoreBackupOperation()),
    /** Adds or overwrites one or more tags for the specified CloudHSM cluster. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Removes the specified tag or tags from the specified CloudHSM cluster. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeBackupsPages: bindOperationPages(
      describeBackupsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeClustersPages: bindOperationPages(
      describeClustersOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listTagsPages: bindOperationPages(listTagsOperationDefinition),
  };
});
