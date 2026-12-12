import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  CancelClusterRequest as Schemas_CancelClusterRequest,
  CancelJobRequest as Schemas_CancelJobRequest,
  ClusterLimitExceededException as Schemas_ClusterLimitExceededException,
  ConflictException as Schemas_ConflictException,
  CreateAddressRequest as Schemas_CreateAddressRequest,
  CreateAddressResult as Schemas_CreateAddressResult,
  CreateClusterRequest as Schemas_CreateClusterRequest,
  CreateClusterResult as Schemas_CreateClusterResult,
  CreateJobRequest as Schemas_CreateJobRequest,
  CreateJobResult as Schemas_CreateJobResult,
  CreateLongTermPricingRequest as Schemas_CreateLongTermPricingRequest,
  CreateLongTermPricingResult as Schemas_CreateLongTermPricingResult,
  CreateReturnShippingLabelRequest as Schemas_CreateReturnShippingLabelRequest,
  CreateReturnShippingLabelResult as Schemas_CreateReturnShippingLabelResult,
  DescribeAddressesRequest as Schemas_DescribeAddressesRequest,
  DescribeAddressesResult as Schemas_DescribeAddressesResult,
  DescribeAddressRequest as Schemas_DescribeAddressRequest,
  DescribeAddressResult as Schemas_DescribeAddressResult,
  DescribeClusterRequest as Schemas_DescribeClusterRequest,
  DescribeClusterResult as Schemas_DescribeClusterResult,
  DescribeJobRequest as Schemas_DescribeJobRequest,
  DescribeJobResult as Schemas_DescribeJobResult,
  DescribeReturnShippingLabelRequest as Schemas_DescribeReturnShippingLabelRequest,
  DescribeReturnShippingLabelResult as Schemas_DescribeReturnShippingLabelResult,
  Ec2RequestFailedException as Schemas_Ec2RequestFailedException,
  GetJobManifestRequest as Schemas_GetJobManifestRequest,
  GetJobManifestResult as Schemas_GetJobManifestResult,
  GetJobUnlockCodeRequest as Schemas_GetJobUnlockCodeRequest,
  GetJobUnlockCodeResult as Schemas_GetJobUnlockCodeResult,
  GetSnowballUsageRequest as Schemas_GetSnowballUsageRequest,
  GetSnowballUsageResult as Schemas_GetSnowballUsageResult,
  GetSoftwareUpdatesRequest as Schemas_GetSoftwareUpdatesRequest,
  GetSoftwareUpdatesResult as Schemas_GetSoftwareUpdatesResult,
  InvalidAddressException as Schemas_InvalidAddressException,
  InvalidInputCombinationException as Schemas_InvalidInputCombinationException,
  InvalidJobStateException as Schemas_InvalidJobStateException,
  InvalidNextTokenException as Schemas_InvalidNextTokenException,
  InvalidResourceException as Schemas_InvalidResourceException,
  KMSRequestFailedException as Schemas_KMSRequestFailedException,
  ListClusterJobsRequest as Schemas_ListClusterJobsRequest,
  ListClusterJobsResult as Schemas_ListClusterJobsResult,
  ListClustersRequest as Schemas_ListClustersRequest,
  ListClustersResult as Schemas_ListClustersResult,
  ListCompatibleImagesRequest as Schemas_ListCompatibleImagesRequest,
  ListCompatibleImagesResult as Schemas_ListCompatibleImagesResult,
  ListJobsRequest as Schemas_ListJobsRequest,
  ListJobsResult as Schemas_ListJobsResult,
  ListLongTermPricingRequest as Schemas_ListLongTermPricingRequest,
  ListLongTermPricingResult as Schemas_ListLongTermPricingResult,
  ListPickupLocationsRequest as Schemas_ListPickupLocationsRequest,
  ListPickupLocationsResult as Schemas_ListPickupLocationsResult,
  ListServiceVersionsRequest as Schemas_ListServiceVersionsRequest,
  ListServiceVersionsResult as Schemas_ListServiceVersionsResult,
  ReturnShippingLabelAlreadyExistsException as Schemas_ReturnShippingLabelAlreadyExistsException,
  UnsupportedAddressException as Schemas_UnsupportedAddressException,
  UpdateClusterRequest as Schemas_UpdateClusterRequest,
  UpdateJobRequest as Schemas_UpdateJobRequest,
  UpdateJobShipmentStateRequest as Schemas_UpdateJobShipmentStateRequest,
  UpdateLongTermPricingRequest as Schemas_UpdateLongTermPricingRequest,
} from "./schemas.js";

export const snowballService: AwsServiceDefinition = {
  service: "com.amazonaws.snowball#AWSIESnowballJobManagementService",
  version: "2016-06-30",
  protocol: "awsJson1_1",
  signingName: "snowball",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://snowball.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://snowball.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://snowball.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://snowball.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://snowball.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://snowball.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://snowball-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://snowball-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://snowball-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://snowball-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://snowball-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://snowball-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://snowball.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://snowball.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://snowball.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://snowball.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://snowball.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://snowball.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://snowball-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://snowball-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://snowball-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://snowball-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://snowball-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://snowball-fips.{region}.api.amazonwebservices.eu",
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

const snowballErrorInvalidJobStateException = {
  name: "InvalidJobStateException",
  retryable: null,
  schema: Schemas_InvalidJobStateException,
};

const snowballErrorInvalidResourceException = {
  name: "InvalidResourceException",
  retryable: null,
  schema: Schemas_InvalidResourceException,
};

const snowballErrorKMSRequestFailedException = {
  name: "KMSRequestFailedException",
  retryable: null,
  schema: Schemas_KMSRequestFailedException,
};

const snowballErrorInvalidAddressException = {
  name: "InvalidAddressException",
  retryable: null,
  schema: Schemas_InvalidAddressException,
};

const snowballErrorUnsupportedAddressException = {
  name: "UnsupportedAddressException",
  retryable: null,
  schema: Schemas_UnsupportedAddressException,
};

const snowballErrorEc2RequestFailedException = {
  name: "Ec2RequestFailedException",
  retryable: null,
  schema: Schemas_Ec2RequestFailedException,
};

const snowballErrorInvalidInputCombinationException = {
  name: "InvalidInputCombinationException",
  retryable: null,
  schema: Schemas_InvalidInputCombinationException,
};

const snowballErrorClusterLimitExceededException = {
  name: "ClusterLimitExceededException",
  retryable: null,
  schema: Schemas_ClusterLimitExceededException,
};

const snowballErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: Schemas_ConflictException,
};

const snowballErrorReturnShippingLabelAlreadyExistsException = {
  name: "ReturnShippingLabelAlreadyExistsException",
  retryable: null,
  schema: Schemas_ReturnShippingLabelAlreadyExistsException,
};

const snowballErrorInvalidNextTokenException = {
  name: "InvalidNextTokenException",
  retryable: null,
  schema: Schemas_InvalidNextTokenException,
};

const cancelClusterOperation = () =>
  ({
    name: "CancelCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.CancelCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CancelClusterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CancelClusterRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      snowballErrorInvalidJobStateException,
      snowballErrorInvalidResourceException,
      snowballErrorKMSRequestFailedException,
    ],
  }) as const;

const cancelJobOperation = () =>
  ({
    name: "CancelJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.CancelJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CancelJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CancelJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      snowballErrorInvalidJobStateException,
      snowballErrorInvalidResourceException,
      snowballErrorKMSRequestFailedException,
    ],
  }) as const;

const createAddressOperation = () =>
  ({
    name: "CreateAddress",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.CreateAddress",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateAddressRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateAddressRequest,
    output: Schemas_CreateAddressResult,
    errors: [
      snowballErrorInvalidAddressException,
      snowballErrorUnsupportedAddressException,
    ],
  }) as const;

const createClusterOperation = () =>
  ({
    name: "CreateCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.CreateCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateClusterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateClusterRequest,
    output: Schemas_CreateClusterResult,
    errors: [
      snowballErrorEc2RequestFailedException,
      snowballErrorInvalidInputCombinationException,
      snowballErrorInvalidResourceException,
      snowballErrorKMSRequestFailedException,
    ],
  }) as const;

const createJobOperation = () =>
  ({
    name: "CreateJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.CreateJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateJobRequest,
    output: Schemas_CreateJobResult,
    errors: [
      snowballErrorClusterLimitExceededException,
      snowballErrorEc2RequestFailedException,
      snowballErrorInvalidInputCombinationException,
      snowballErrorInvalidResourceException,
      snowballErrorKMSRequestFailedException,
    ],
  }) as const;

const createLongTermPricingOperation = () =>
  ({
    name: "CreateLongTermPricing",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.CreateLongTermPricing",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateLongTermPricingRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateLongTermPricingRequest,
    output: Schemas_CreateLongTermPricingResult,
    errors: [snowballErrorInvalidResourceException],
  }) as const;

const createReturnShippingLabelOperation = () =>
  ({
    name: "CreateReturnShippingLabel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSIESnowballJobManagementService.CreateReturnShippingLabel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateReturnShippingLabelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateReturnShippingLabelRequest,
    output: Schemas_CreateReturnShippingLabelResult,
    errors: [
      snowballErrorConflictException,
      snowballErrorInvalidInputCombinationException,
      snowballErrorInvalidJobStateException,
      snowballErrorInvalidResourceException,
      snowballErrorReturnShippingLabelAlreadyExistsException,
    ],
  }) as const;

const describeAddressOperation = () =>
  ({
    name: "DescribeAddress",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.DescribeAddress",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeAddressRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAddressRequest,
    output: Schemas_DescribeAddressResult,
    errors: [snowballErrorInvalidResourceException],
  }) as const;

const describeAddressesOperation = () =>
  ({
    name: "DescribeAddresses",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.DescribeAddresses",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_DescribeAddressesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeAddressesRequest,
    output: Schemas_DescribeAddressesResult,
    errors: [
      snowballErrorInvalidNextTokenException,
      snowballErrorInvalidResourceException,
    ],
  }) as const;

const describeClusterOperation = () =>
  ({
    name: "DescribeCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.DescribeCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeClusterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeClusterRequest,
    output: Schemas_DescribeClusterResult,
    errors: [snowballErrorInvalidResourceException],
  }) as const;

const describeJobOperation = () =>
  ({
    name: "DescribeJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.DescribeJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeJobRequest,
    output: Schemas_DescribeJobResult,
    errors: [snowballErrorInvalidResourceException],
  }) as const;

const describeReturnShippingLabelOperation = () =>
  ({
    name: "DescribeReturnShippingLabel",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSIESnowballJobManagementService.DescribeReturnShippingLabel",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DescribeReturnShippingLabelRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeReturnShippingLabelRequest,
    output: Schemas_DescribeReturnShippingLabelResult,
    errors: [
      snowballErrorConflictException,
      snowballErrorInvalidJobStateException,
      snowballErrorInvalidResourceException,
    ],
  }) as const;

const getJobManifestOperation = () =>
  ({
    name: "GetJobManifest",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.GetJobManifest",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetJobManifestRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetJobManifestRequest,
    output: Schemas_GetJobManifestResult,
    errors: [
      snowballErrorInvalidJobStateException,
      snowballErrorInvalidResourceException,
    ],
  }) as const;

const getJobUnlockCodeOperation = () =>
  ({
    name: "GetJobUnlockCode",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.GetJobUnlockCode",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetJobUnlockCodeRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetJobUnlockCodeRequest,
    output: Schemas_GetJobUnlockCodeResult,
    errors: [
      snowballErrorInvalidJobStateException,
      snowballErrorInvalidResourceException,
    ],
  }) as const;

const getSnowballUsageOperation = () =>
  ({
    name: "GetSnowballUsage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.GetSnowballUsage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetSnowballUsageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetSnowballUsageRequest,
    output: Schemas_GetSnowballUsageResult,
    errors: [],
  }) as const;

const getSoftwareUpdatesOperation = () =>
  ({
    name: "GetSoftwareUpdates",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.GetSoftwareUpdates",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetSoftwareUpdatesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetSoftwareUpdatesRequest,
    output: Schemas_GetSoftwareUpdatesResult,
    errors: [
      snowballErrorInvalidJobStateException,
      snowballErrorInvalidResourceException,
    ],
  }) as const;

const listClusterJobsOperation = () =>
  ({
    name: "ListClusterJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.ListClusterJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListClusterJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListClusterJobsRequest,
    output: Schemas_ListClusterJobsResult,
    errors: [
      snowballErrorInvalidNextTokenException,
      snowballErrorInvalidResourceException,
    ],
  }) as const;

const listClustersOperation = () =>
  ({
    name: "ListClusters",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.ListClusters",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListClustersRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListClustersRequest,
    output: Schemas_ListClustersResult,
    errors: [snowballErrorInvalidNextTokenException],
  }) as const;

const listCompatibleImagesOperation = () =>
  ({
    name: "ListCompatibleImages",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.ListCompatibleImages",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListCompatibleImagesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListCompatibleImagesRequest,
    output: Schemas_ListCompatibleImagesResult,
    errors: [
      snowballErrorEc2RequestFailedException,
      snowballErrorInvalidNextTokenException,
    ],
  }) as const;

const listJobsOperation = () =>
  ({
    name: "ListJobs",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.ListJobs",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListJobsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListJobsRequest,
    output: Schemas_ListJobsResult,
    errors: [snowballErrorInvalidNextTokenException],
  }) as const;

const listLongTermPricingOperation = () =>
  ({
    name: "ListLongTermPricing",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.ListLongTermPricing",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListLongTermPricingRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListLongTermPricingRequest,
    output: Schemas_ListLongTermPricingResult,
    errors: [
      snowballErrorInvalidNextTokenException,
      snowballErrorInvalidResourceException,
    ],
  }) as const;

const listPickupLocationsOperation = () =>
  ({
    name: "ListPickupLocations",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.ListPickupLocations",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "NextToken",
      outputToken: "NextToken",
    },
    requestFields: {
      payload: Schemas_ListPickupLocationsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListPickupLocationsRequest,
    output: Schemas_ListPickupLocationsResult,
    errors: [snowballErrorInvalidResourceException],
  }) as const;

const listServiceVersionsOperation = () =>
  ({
    name: "ListServiceVersions",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.ListServiceVersions",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListServiceVersionsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListServiceVersionsRequest,
    output: Schemas_ListServiceVersionsResult,
    errors: [
      snowballErrorInvalidNextTokenException,
      snowballErrorInvalidResourceException,
    ],
  }) as const;

const updateClusterOperation = () =>
  ({
    name: "UpdateCluster",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.UpdateCluster",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateClusterRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateClusterRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      snowballErrorEc2RequestFailedException,
      snowballErrorInvalidInputCombinationException,
      snowballErrorInvalidJobStateException,
      snowballErrorInvalidResourceException,
      snowballErrorKMSRequestFailedException,
    ],
  }) as const;

const updateJobOperation = () =>
  ({
    name: "UpdateJob",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.UpdateJob",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateJobRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateJobRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      snowballErrorClusterLimitExceededException,
      snowballErrorEc2RequestFailedException,
      snowballErrorInvalidInputCombinationException,
      snowballErrorInvalidJobStateException,
      snowballErrorInvalidResourceException,
      snowballErrorKMSRequestFailedException,
    ],
  }) as const;

const updateJobShipmentStateOperation = () =>
  ({
    name: "UpdateJobShipmentState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target":
        "AWSIESnowballJobManagementService.UpdateJobShipmentState",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateJobShipmentStateRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateJobShipmentStateRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      snowballErrorInvalidJobStateException,
      snowballErrorInvalidResourceException,
    ],
  }) as const;

const updateLongTermPricingOperation = () =>
  ({
    name: "UpdateLongTermPricing",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "AWSIESnowballJobManagementService.UpdateLongTermPricing",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UpdateLongTermPricingRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UpdateLongTermPricingRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [snowballErrorInvalidResourceException],
  }) as const;

/** Cancels a cluster job. You can only cancel a cluster job while it's in the AwaitingQuorum status. You'll have at least an hour after creating a cluster job to cancel it. Success means AWS accepted the request. */
export const makeCancelCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(cancelClusterOperation()),
  );

/** Cancels the specified job. You can only cancel a job before its JobState value changes to PreparingAppliance. Requesting the ListJobs or DescribeJob action returns a job's JobState as part of the response element data returned. Success means AWS accepted the request. */
export const makeCancelJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(cancelJobOperation()),
  );

/** Creates an address for a Snow device to be shipped to. In most regions, addresses are validated at the time of creation. The address you provide must be located within the serviceable area of your region. If the address is invalid or unsupported, then an exception is thrown. If providing an address as a JSON file through the cli-input-json option, include the full file path. For example, --cli-input-json file://create-address.json. */
export const makeCreateAddress = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(createAddressOperation()),
  );

/** Creates an empty cluster. Each cluster supports five nodes. You use the CreateJob action separately to create the jobs for each of these nodes. The cluster does not ship until these five node jobs have been created. */
export const makeCreateCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(createClusterOperation()),
  );

/** Creates a job to import or export data between Amazon S3 and your on-premises data center. Your Amazon Web Services account must have the right trust policies and permissions in place to create a job for a Snow device. If you're creating a job for a node in a cluster, you only need to provide the clusterId value; the other job attributes are inherited from the cluster. */
export const makeCreateJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(createJobOperation()),
  );

/** Creates a job with the long-term usage option for a device. The long-term usage is a 1-year or 3-year long-term pricing type for the device. You are billed upfront, and Amazon Web Services provides discounts for long-term pricing. */
export const makeCreateLongTermPricing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(createLongTermPricingOperation()),
  );

/** Creates a shipping label that will be used to return the Snow device to Amazon Web Services. */
export const makeCreateReturnShippingLabel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(createReturnShippingLabelOperation()),
  );

/** Takes an AddressId and returns specific details about that address in the form of an Address object. */
export const makeDescribeAddress = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(describeAddressOperation()),
  );

/** Returns a specified number of ADDRESS objects. Calling this API in one of the US regions will return addresses from the list of all addresses associated with this account in all US regions. This call returns one page. Use describeAddressesPages to read subsequent pages. */
export const makeDescribeAddresses = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(describeAddressesOperation()),
  );

/** Returns information about a specific cluster including shipping information, cluster status, and other important metadata. */
export const makeDescribeCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(describeClusterOperation()),
  );

/** Returns information about a specific job including shipping information, job status, and other important metadata. */
export const makeDescribeJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(describeJobOperation()),
  );

/** Information on the shipping label of a Snow device that is being returned to Amazon Web Services. */
export const makeDescribeReturnShippingLabel = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(describeReturnShippingLabelOperation()),
  );

/** Returns a link to an Amazon S3 presigned URL for the manifest file associated with the specified JobId value. You can access the manifest file for up to 60 minutes after this request has been made. To access the manifest file after 60 minutes have passed, you'll have to make another call to the GetJobManifest action. */
export const makeGetJobManifest = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(getJobManifestOperation()),
  );

/** Returns the UnlockCode code value for the specified job. A particular UnlockCode value can be accessed for up to 360 days after the associated job has been created. */
export const makeGetJobUnlockCode = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(getJobUnlockCodeOperation()),
  );

/** Returns information about the Snow Family service limit for your account, and also the number of Snow devices your account has in use. */
export const makeGetSnowballUsage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(getSnowballUsageOperation()),
  );

/** Returns an Amazon S3 presigned URL for an update file associated with a specified JobId. */
export const makeGetSoftwareUpdates = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(getSoftwareUpdatesOperation()),
  );

/** Returns an array of JobListEntry objects of the specified length. Each JobListEntry object is for a job in the specified cluster and contains a job's state, a job's ID, and other information. This call returns one page. Use listClusterJobsPages to read subsequent pages. */
export const makeListClusterJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(listClusterJobsOperation()),
  );

/** Returns an array of ClusterListEntry objects of the specified length. Each ClusterListEntry object contains a cluster's state, a cluster's ID, and other important status information. This call returns one page. Use listClustersPages to read subsequent pages. */
export const makeListClusters = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(listClustersOperation()),
  );

/** This action returns a list of the different Amazon EC2-compatible Amazon Machine Images (AMIs) that are owned by your Amazon Web Services accountthat would be supported for use on a Snow device. Currently, supported AMIs are based on the Amazon Linux-2, Ubuntu 20.04 LTS - Focal, or Ubuntu 22.04 LTS - Jammy images, available on the Amazon Web Services Marketplace. Ubuntu 16.04 LTS - Xenial (HVM) images are no longer supported in the Market, but still supported for use on devices through Amazon EC2 VM Import/Export and running locally in AMIs. This call returns one page. Use listCompatibleImagesPages to read subsequent pages. */
export const makeListCompatibleImages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(listCompatibleImagesOperation()),
  );

/** Returns an array of JobListEntry objects of the specified length. Each JobListEntry object contains a job's state, a job's ID, and a value that indicates whether the job is a job part, in the case of export jobs. Calling this API action in one of the US regions will return jobs from the list of all jobs associated with this account in all US regions. This call returns one page. Use listJobsPages to read subsequent pages. */
export const makeListJobs = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(listJobsOperation()),
  );

/** Lists all long-term pricing types. This call returns one page. Use listLongTermPricingPages to read subsequent pages. */
export const makeListLongTermPricing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(listLongTermPricingOperation()),
  );

/** A list of locations from which the customer can choose to pickup a device. This call returns one page. Use listPickupLocationsPages to read subsequent pages. */
export const makeListPickupLocations = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(listPickupLocationsOperation()),
  );

/** Lists all supported versions for Snow on-device services. Returns an array of ServiceVersion object containing the supported versions for a particular service. */
export const makeListServiceVersions = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(listServiceVersionsOperation()),
  );

/** While a cluster's ClusterState value is in the AwaitingQuorum state, you can update some of the information associated with a cluster. Once the cluster changes to a different job state, usually 60 minutes after the cluster being created, this action is no longer available. Success means AWS accepted the request. */
export const makeUpdateCluster = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(updateClusterOperation()),
  );

/** While a job's JobState value is New, you can update some of the information associated with a job. Once the job changes to a different job state, usually within 60 minutes of the job being created, this action is no longer available. Success means AWS accepted the request. */
export const makeUpdateJob = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(updateJobOperation()),
  );

/** Updates the state when a shipment state changes to a different state. Success means AWS accepted the request. */
export const makeUpdateJobShipmentState = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(updateJobShipmentStateOperation()),
  );

/** Updates the long-term pricing type. Success means AWS accepted the request. */
export const makeUpdateLongTermPricing = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(snowballService)(updateLongTermPricingOperation()),
  );

/** The makeSnowballClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeSnowballClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(snowballService);
    const bindOperationPages = aws.bindOperationPages(snowballService);
    const describeAddressesOperationDefinition = describeAddressesOperation();
    const listClusterJobsOperationDefinition = listClusterJobsOperation();
    const listClustersOperationDefinition = listClustersOperation();
    const listCompatibleImagesOperationDefinition =
      listCompatibleImagesOperation();
    const listJobsOperationDefinition = listJobsOperation();
    const listLongTermPricingOperationDefinition =
      listLongTermPricingOperation();
    const listPickupLocationsOperationDefinition =
      listPickupLocationsOperation();
    return {
      /** Cancels a cluster job. You can only cancel a cluster job while it's in the AwaitingQuorum status. You'll have at least an hour after creating a cluster job to cancel it. Success means AWS accepted the request. */
      cancelCluster: bindOperation(cancelClusterOperation()),
      /** Cancels the specified job. You can only cancel a job before its JobState value changes to PreparingAppliance. Requesting the ListJobs or DescribeJob action returns a job's JobState as part of the response element data returned. Success means AWS accepted the request. */
      cancelJob: bindOperation(cancelJobOperation()),
      /** Creates an address for a Snow device to be shipped to. In most regions, addresses are validated at the time of creation. The address you provide must be located within the serviceable area of your region. If the address is invalid or unsupported, then an exception is thrown. If providing an address as a JSON file through the cli-input-json option, include the full file path. For example, --cli-input-json file://create-address.json. */
      createAddress: bindOperation(createAddressOperation()),
      /** Creates an empty cluster. Each cluster supports five nodes. You use the CreateJob action separately to create the jobs for each of these nodes. The cluster does not ship until these five node jobs have been created. */
      createCluster: bindOperation(createClusterOperation()),
      /** Creates a job to import or export data between Amazon S3 and your on-premises data center. Your Amazon Web Services account must have the right trust policies and permissions in place to create a job for a Snow device. If you're creating a job for a node in a cluster, you only need to provide the clusterId value; the other job attributes are inherited from the cluster. */
      createJob: bindOperation(createJobOperation()),
      /** Creates a job with the long-term usage option for a device. The long-term usage is a 1-year or 3-year long-term pricing type for the device. You are billed upfront, and Amazon Web Services provides discounts for long-term pricing. */
      createLongTermPricing: bindOperation(createLongTermPricingOperation()),
      /** Creates a shipping label that will be used to return the Snow device to Amazon Web Services. */
      createReturnShippingLabel: bindOperation(
        createReturnShippingLabelOperation(),
      ),
      /** Takes an AddressId and returns specific details about that address in the form of an Address object. */
      describeAddress: bindOperation(describeAddressOperation()),
      /** Returns a specified number of ADDRESS objects. Calling this API in one of the US regions will return addresses from the list of all addresses associated with this account in all US regions. This call returns one page. Use describeAddressesPages to read subsequent pages. */
      describeAddresses: bindOperation(describeAddressesOperationDefinition),
      /** Returns information about a specific cluster including shipping information, cluster status, and other important metadata. */
      describeCluster: bindOperation(describeClusterOperation()),
      /** Returns information about a specific job including shipping information, job status, and other important metadata. */
      describeJob: bindOperation(describeJobOperation()),
      /** Information on the shipping label of a Snow device that is being returned to Amazon Web Services. */
      describeReturnShippingLabel: bindOperation(
        describeReturnShippingLabelOperation(),
      ),
      /** Returns a link to an Amazon S3 presigned URL for the manifest file associated with the specified JobId value. You can access the manifest file for up to 60 minutes after this request has been made. To access the manifest file after 60 minutes have passed, you'll have to make another call to the GetJobManifest action. */
      getJobManifest: bindOperation(getJobManifestOperation()),
      /** Returns the UnlockCode code value for the specified job. A particular UnlockCode value can be accessed for up to 360 days after the associated job has been created. */
      getJobUnlockCode: bindOperation(getJobUnlockCodeOperation()),
      /** Returns information about the Snow Family service limit for your account, and also the number of Snow devices your account has in use. */
      getSnowballUsage: bindOperation(getSnowballUsageOperation()),
      /** Returns an Amazon S3 presigned URL for an update file associated with a specified JobId. */
      getSoftwareUpdates: bindOperation(getSoftwareUpdatesOperation()),
      /** Returns an array of JobListEntry objects of the specified length. Each JobListEntry object is for a job in the specified cluster and contains a job's state, a job's ID, and other information. This call returns one page. Use listClusterJobsPages to read subsequent pages. */
      listClusterJobs: bindOperation(listClusterJobsOperationDefinition),
      /** Returns an array of ClusterListEntry objects of the specified length. Each ClusterListEntry object contains a cluster's state, a cluster's ID, and other important status information. This call returns one page. Use listClustersPages to read subsequent pages. */
      listClusters: bindOperation(listClustersOperationDefinition),
      /** This action returns a list of the different Amazon EC2-compatible Amazon Machine Images (AMIs) that are owned by your Amazon Web Services accountthat would be supported for use on a Snow device. Currently, supported AMIs are based on the Amazon Linux-2, Ubuntu 20.04 LTS - Focal, or Ubuntu 22.04 LTS - Jammy images, available on the Amazon Web Services Marketplace. Ubuntu 16.04 LTS - Xenial (HVM) images are no longer supported in the Market, but still supported for use on devices through Amazon EC2 VM Import/Export and running locally in AMIs. This call returns one page. Use listCompatibleImagesPages to read subsequent pages. */
      listCompatibleImages: bindOperation(
        listCompatibleImagesOperationDefinition,
      ),
      /** Returns an array of JobListEntry objects of the specified length. Each JobListEntry object contains a job's state, a job's ID, and a value that indicates whether the job is a job part, in the case of export jobs. Calling this API action in one of the US regions will return jobs from the list of all jobs associated with this account in all US regions. This call returns one page. Use listJobsPages to read subsequent pages. */
      listJobs: bindOperation(listJobsOperationDefinition),
      /** Lists all long-term pricing types. This call returns one page. Use listLongTermPricingPages to read subsequent pages. */
      listLongTermPricing: bindOperation(
        listLongTermPricingOperationDefinition,
      ),
      /** A list of locations from which the customer can choose to pickup a device. This call returns one page. Use listPickupLocationsPages to read subsequent pages. */
      listPickupLocations: bindOperation(
        listPickupLocationsOperationDefinition,
      ),
      /** Lists all supported versions for Snow on-device services. Returns an array of ServiceVersion object containing the supported versions for a particular service. */
      listServiceVersions: bindOperation(listServiceVersionsOperation()),
      /** While a cluster's ClusterState value is in the AwaitingQuorum state, you can update some of the information associated with a cluster. Once the cluster changes to a different job state, usually 60 minutes after the cluster being created, this action is no longer available. Success means AWS accepted the request. */
      updateCluster: bindOperation(updateClusterOperation()),
      /** While a job's JobState value is New, you can update some of the information associated with a job. Once the job changes to a different job state, usually within 60 minutes of the job being created, this action is no longer available. Success means AWS accepted the request. */
      updateJob: bindOperation(updateJobOperation()),
      /** Updates the state when a shipment state changes to a different state. Success means AWS accepted the request. */
      updateJobShipmentState: bindOperation(updateJobShipmentStateOperation()),
      /** Updates the long-term pricing type. Success means AWS accepted the request. */
      updateLongTermPricing: bindOperation(updateLongTermPricingOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeAddressesPages: bindOperationPages(
        describeAddressesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listClusterJobsPages: bindOperationPages(
        listClusterJobsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listClustersPages: bindOperationPages(listClustersOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listCompatibleImagesPages: bindOperationPages(
        listCompatibleImagesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listJobsPages: bindOperationPages(listJobsOperationDefinition),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listLongTermPricingPages: bindOperationPages(
        listLongTermPricingOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      listPickupLocationsPages: bindOperationPages(
        listPickupLocationsOperationDefinition,
      ),
    };
  },
);
