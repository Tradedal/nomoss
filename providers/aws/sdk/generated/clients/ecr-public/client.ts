import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map as FxEffect_map } from "effect/Effect";
import { asJson as HttpApiSchema_asJson } from "effect/http-api/HttpApiSchema";
import {
  BatchCheckLayerAvailabilityRequest as Schemas_BatchCheckLayerAvailabilityRequest,
  BatchCheckLayerAvailabilityResponse as Schemas_BatchCheckLayerAvailabilityResponse,
  BatchDeleteImageRequest as Schemas_BatchDeleteImageRequest,
  BatchDeleteImageResponse as Schemas_BatchDeleteImageResponse,
  CompleteLayerUploadRequest as Schemas_CompleteLayerUploadRequest,
  CompleteLayerUploadResponse as Schemas_CompleteLayerUploadResponse,
  CreateRepositoryRequest as Schemas_CreateRepositoryRequest,
  CreateRepositoryResponse as Schemas_CreateRepositoryResponse,
  DeleteRepositoryPolicyRequest as Schemas_DeleteRepositoryPolicyRequest,
  DeleteRepositoryPolicyResponse as Schemas_DeleteRepositoryPolicyResponse,
  DeleteRepositoryRequest as Schemas_DeleteRepositoryRequest,
  DeleteRepositoryResponse as Schemas_DeleteRepositoryResponse,
  DescribeImagesRequest as Schemas_DescribeImagesRequest,
  DescribeImagesResponse as Schemas_DescribeImagesResponse,
  DescribeImageTagsRequest as Schemas_DescribeImageTagsRequest,
  DescribeImageTagsResponse as Schemas_DescribeImageTagsResponse,
  DescribeRegistriesRequest as Schemas_DescribeRegistriesRequest,
  DescribeRegistriesResponse as Schemas_DescribeRegistriesResponse,
  DescribeRepositoriesRequest as Schemas_DescribeRepositoriesRequest,
  DescribeRepositoriesResponse as Schemas_DescribeRepositoriesResponse,
  EmptyUploadException as Schemas_EmptyUploadException,
  GetAuthorizationTokenRequest as Schemas_GetAuthorizationTokenRequest,
  GetAuthorizationTokenResponse as Schemas_GetAuthorizationTokenResponse,
  GetRegistryCatalogDataRequest as Schemas_GetRegistryCatalogDataRequest,
  GetRegistryCatalogDataResponse as Schemas_GetRegistryCatalogDataResponse,
  GetRepositoryCatalogDataRequest as Schemas_GetRepositoryCatalogDataRequest,
  GetRepositoryCatalogDataResponse as Schemas_GetRepositoryCatalogDataResponse,
  GetRepositoryPolicyRequest as Schemas_GetRepositoryPolicyRequest,
  GetRepositoryPolicyResponse as Schemas_GetRepositoryPolicyResponse,
  ImageAlreadyExistsException as Schemas_ImageAlreadyExistsException,
  ImageDigestDoesNotMatchException as Schemas_ImageDigestDoesNotMatchException,
  ImageNotFoundException as Schemas_ImageNotFoundException,
  ImageTagAlreadyExistsException as Schemas_ImageTagAlreadyExistsException,
  InitiateLayerUploadRequest as Schemas_InitiateLayerUploadRequest,
  InitiateLayerUploadResponse as Schemas_InitiateLayerUploadResponse,
  InvalidLayerException as Schemas_InvalidLayerException,
  InvalidLayerPartException as Schemas_InvalidLayerPartException,
  InvalidParameterException as Schemas_InvalidParameterException,
  InvalidTagParameterException as Schemas_InvalidTagParameterException,
  LayerAlreadyExistsException as Schemas_LayerAlreadyExistsException,
  LayerPartTooSmallException as Schemas_LayerPartTooSmallException,
  LayersNotFoundException as Schemas_LayersNotFoundException,
  LimitExceededException as Schemas_LimitExceededException,
  ListTagsForResourceRequest as Schemas_ListTagsForResourceRequest,
  ListTagsForResourceResponse as Schemas_ListTagsForResourceResponse,
  PutImageRequest as Schemas_PutImageRequest,
  PutImageResponse as Schemas_PutImageResponse,
  PutRegistryCatalogDataRequest as Schemas_PutRegistryCatalogDataRequest,
  PutRegistryCatalogDataResponse as Schemas_PutRegistryCatalogDataResponse,
  PutRepositoryCatalogDataRequest as Schemas_PutRepositoryCatalogDataRequest,
  PutRepositoryCatalogDataResponse as Schemas_PutRepositoryCatalogDataResponse,
  ReferencedImagesNotFoundException as Schemas_ReferencedImagesNotFoundException,
  RegistryNotFoundException as Schemas_RegistryNotFoundException,
  RepositoryAlreadyExistsException as Schemas_RepositoryAlreadyExistsException,
  RepositoryCatalogDataNotFoundException as Schemas_RepositoryCatalogDataNotFoundException,
  RepositoryNotEmptyException as Schemas_RepositoryNotEmptyException,
  RepositoryNotFoundException as Schemas_RepositoryNotFoundException,
  RepositoryPolicyNotFoundException as Schemas_RepositoryPolicyNotFoundException,
  ServerException as Schemas_ServerException,
  SetRepositoryPolicyRequest as Schemas_SetRepositoryPolicyRequest,
  SetRepositoryPolicyResponse as Schemas_SetRepositoryPolicyResponse,
  TagResourceRequest as Schemas_TagResourceRequest,
  TooManyTagsException as Schemas_TooManyTagsException,
  UnsupportedCommandException as Schemas_UnsupportedCommandException,
  UntagResourceRequest as Schemas_UntagResourceRequest,
  UploadLayerPartRequest as Schemas_UploadLayerPartRequest,
  UploadLayerPartResponse as Schemas_UploadLayerPartResponse,
  UploadNotFoundException as Schemas_UploadNotFoundException,
} from "./schemas.js";

export const ecrPublicService: AwsServiceDefinition = {
  service: "com.amazonaws.ecrpublic#SpencerFrontendService",
  version: "2020-10-30",
  protocol: "awsJson1_1",
  signingName: "ecr-public",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.ecr-public.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.ecr-public.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.ecr-public.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.ecr-public.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.ecr-public.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.ecr-public.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.ecr-public-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.ecr-public-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.ecr-public-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.ecr-public-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.ecr-public-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.ecr-public-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws"],
        url: "https://ecr-public.{region}.api.aws",
      },
      {
        locations: ["aws-us-gov"],
        url: "https://api.ecr-public.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.ecr-public.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.ecr-public.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.ecr-public.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.ecr-public.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.ecr-public.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.ecr-public-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.ecr-public-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.ecr-public-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.ecr-public-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.ecr-public-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.ecr-public-fips.{region}.api.amazonwebservices.eu",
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

const ecrPublicErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: Schemas_InvalidParameterException,
};

const ecrPublicErrorRegistryNotFoundException = {
  name: "RegistryNotFoundException",
  retryable: null,
  schema: Schemas_RegistryNotFoundException,
};

const ecrPublicErrorRepositoryNotFoundException = {
  name: "RepositoryNotFoundException",
  retryable: null,
  schema: Schemas_RepositoryNotFoundException,
};

const ecrPublicErrorUnsupportedCommandException = {
  name: "UnsupportedCommandException",
  retryable: null,
  schema: Schemas_UnsupportedCommandException,
};

const ecrPublicErrorServerException = {
  name: "ServerException",
  retryable: null,
  schema: Schemas_ServerException,
};

const ecrPublicErrorEmptyUploadException = {
  name: "EmptyUploadException",
  retryable: null,
  schema: Schemas_EmptyUploadException,
};

const ecrPublicErrorInvalidLayerException = {
  name: "InvalidLayerException",
  retryable: null,
  schema: Schemas_InvalidLayerException,
};

const ecrPublicErrorLayerAlreadyExistsException = {
  name: "LayerAlreadyExistsException",
  retryable: null,
  schema: Schemas_LayerAlreadyExistsException,
};

const ecrPublicErrorLayerPartTooSmallException = {
  name: "LayerPartTooSmallException",
  retryable: null,
  schema: Schemas_LayerPartTooSmallException,
};

const ecrPublicErrorUploadNotFoundException = {
  name: "UploadNotFoundException",
  retryable: null,
  schema: Schemas_UploadNotFoundException,
};

const ecrPublicErrorInvalidTagParameterException = {
  name: "InvalidTagParameterException",
  retryable: null,
  schema: Schemas_InvalidTagParameterException,
};

const ecrPublicErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: Schemas_LimitExceededException,
};

const ecrPublicErrorRepositoryAlreadyExistsException = {
  name: "RepositoryAlreadyExistsException",
  retryable: null,
  schema: Schemas_RepositoryAlreadyExistsException,
};

const ecrPublicErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: Schemas_TooManyTagsException,
};

const ecrPublicErrorRepositoryNotEmptyException = {
  name: "RepositoryNotEmptyException",
  retryable: null,
  schema: Schemas_RepositoryNotEmptyException,
};

const ecrPublicErrorRepositoryPolicyNotFoundException = {
  name: "RepositoryPolicyNotFoundException",
  retryable: null,
  schema: Schemas_RepositoryPolicyNotFoundException,
};

const ecrPublicErrorImageNotFoundException = {
  name: "ImageNotFoundException",
  retryable: null,
  schema: Schemas_ImageNotFoundException,
};

const ecrPublicErrorRepositoryCatalogDataNotFoundException = {
  name: "RepositoryCatalogDataNotFoundException",
  retryable: null,
  schema: Schemas_RepositoryCatalogDataNotFoundException,
};

const ecrPublicErrorImageAlreadyExistsException = {
  name: "ImageAlreadyExistsException",
  retryable: null,
  schema: Schemas_ImageAlreadyExistsException,
};

const ecrPublicErrorImageDigestDoesNotMatchException = {
  name: "ImageDigestDoesNotMatchException",
  retryable: null,
  schema: Schemas_ImageDigestDoesNotMatchException,
};

const ecrPublicErrorImageTagAlreadyExistsException = {
  name: "ImageTagAlreadyExistsException",
  retryable: null,
  schema: Schemas_ImageTagAlreadyExistsException,
};

const ecrPublicErrorLayersNotFoundException = {
  name: "LayersNotFoundException",
  retryable: null,
  schema: Schemas_LayersNotFoundException,
};

const ecrPublicErrorReferencedImagesNotFoundException = {
  name: "ReferencedImagesNotFoundException",
  retryable: null,
  schema: Schemas_ReferencedImagesNotFoundException,
};

const ecrPublicErrorInvalidLayerPartException = {
  name: "InvalidLayerPartException",
  retryable: null,
  schema: Schemas_InvalidLayerPartException,
};

const batchCheckLayerAvailabilityOperation = () =>
  ({
    name: "BatchCheckLayerAvailability",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.BatchCheckLayerAvailability",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchCheckLayerAvailabilityRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchCheckLayerAvailabilityRequest,
    output: Schemas_BatchCheckLayerAvailabilityResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRegistryNotFoundException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const batchDeleteImageOperation = () =>
  ({
    name: "BatchDeleteImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.BatchDeleteImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_BatchDeleteImageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_BatchDeleteImageRequest,
    output: Schemas_BatchDeleteImageResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const completeLayerUploadOperation = () =>
  ({
    name: "CompleteLayerUpload",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.CompleteLayerUpload",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CompleteLayerUploadRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CompleteLayerUploadRequest,
    output: Schemas_CompleteLayerUploadResponse,
    errors: [
      ecrPublicErrorEmptyUploadException,
      ecrPublicErrorInvalidLayerException,
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorLayerAlreadyExistsException,
      ecrPublicErrorLayerPartTooSmallException,
      ecrPublicErrorRegistryNotFoundException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorUploadNotFoundException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const createRepositoryOperation = () =>
  ({
    name: "CreateRepository",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.CreateRepository",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_CreateRepositoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_CreateRepositoryRequest,
    output: Schemas_CreateRepositoryResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorInvalidTagParameterException,
      ecrPublicErrorLimitExceededException,
      ecrPublicErrorRepositoryAlreadyExistsException,
      ecrPublicErrorTooManyTagsException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const deleteRepositoryOperation = () =>
  ({
    name: "DeleteRepository",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.DeleteRepository",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteRepositoryRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteRepositoryRequest,
    output: Schemas_DeleteRepositoryResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRepositoryNotEmptyException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const deleteRepositoryPolicyOperation = () =>
  ({
    name: "DeleteRepositoryPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.DeleteRepositoryPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_DeleteRepositoryPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DeleteRepositoryPolicyRequest,
    output: Schemas_DeleteRepositoryPolicyResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorRepositoryPolicyNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const describeImageTagsOperation = () =>
  ({
    name: "DescribeImageTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.DescribeImageTags",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeImageTagsRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeImageTagsRequest,
    output: Schemas_DescribeImageTagsResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const describeImagesOperation = () =>
  ({
    name: "DescribeImages",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.DescribeImages",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeImagesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeImagesRequest,
    output: Schemas_DescribeImagesResponse,
    errors: [
      ecrPublicErrorImageNotFoundException,
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const describeRegistriesOperation = () =>
  ({
    name: "DescribeRegistries",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.DescribeRegistries",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeRegistriesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeRegistriesRequest,
    output: Schemas_DescribeRegistriesResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const describeRepositoriesOperation = () =>
  ({
    name: "DescribeRepositories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.DescribeRepositories",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: Schemas_DescribeRepositoriesRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_DescribeRepositoriesRequest,
    output: Schemas_DescribeRepositoriesResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const getAuthorizationTokenOperation = () =>
  ({
    name: "GetAuthorizationToken",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.GetAuthorizationToken",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetAuthorizationTokenRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetAuthorizationTokenRequest,
    output: Schemas_GetAuthorizationTokenResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const getRegistryCatalogDataOperation = () =>
  ({
    name: "GetRegistryCatalogData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.GetRegistryCatalogData",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRegistryCatalogDataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRegistryCatalogDataRequest,
    output: Schemas_GetRegistryCatalogDataResponse,
    errors: [
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const getRepositoryCatalogDataOperation = () =>
  ({
    name: "GetRepositoryCatalogData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.GetRepositoryCatalogData",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRepositoryCatalogDataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRepositoryCatalogDataRequest,
    output: Schemas_GetRepositoryCatalogDataResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRepositoryCatalogDataNotFoundException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const getRepositoryPolicyOperation = () =>
  ({
    name: "GetRepositoryPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.GetRepositoryPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_GetRepositoryPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_GetRepositoryPolicyRequest,
    output: Schemas_GetRepositoryPolicyResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorRepositoryPolicyNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const initiateLayerUploadOperation = () =>
  ({
    name: "InitiateLayerUpload",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.InitiateLayerUpload",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_InitiateLayerUploadRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_InitiateLayerUploadRequest,
    output: Schemas_InitiateLayerUploadResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRegistryNotFoundException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const listTagsForResourceOperation = () =>
  ({
    name: "ListTagsForResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.ListTagsForResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_ListTagsForResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_ListTagsForResourceRequest,
    output: Schemas_ListTagsForResourceResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const putImageOperation = () =>
  ({
    name: "PutImage",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.PutImage",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutImageRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutImageRequest,
    output: Schemas_PutImageResponse,
    errors: [
      ecrPublicErrorImageAlreadyExistsException,
      ecrPublicErrorImageDigestDoesNotMatchException,
      ecrPublicErrorImageTagAlreadyExistsException,
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorLayersNotFoundException,
      ecrPublicErrorLimitExceededException,
      ecrPublicErrorReferencedImagesNotFoundException,
      ecrPublicErrorRegistryNotFoundException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const putRegistryCatalogDataOperation = () =>
  ({
    name: "PutRegistryCatalogData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.PutRegistryCatalogData",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutRegistryCatalogDataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutRegistryCatalogDataRequest,
    output: Schemas_PutRegistryCatalogDataResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const putRepositoryCatalogDataOperation = () =>
  ({
    name: "PutRepositoryCatalogData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.PutRepositoryCatalogData",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_PutRepositoryCatalogDataRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_PutRepositoryCatalogDataRequest,
    output: Schemas_PutRepositoryCatalogDataResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const setRepositoryPolicyOperation = () =>
  ({
    name: "SetRepositoryPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.SetRepositoryPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_SetRepositoryPolicyRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_SetRepositoryPolicyRequest,
    output: Schemas_SetRepositoryPolicyResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const tagResourceOperation = () =>
  ({
    name: "TagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.TagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_TagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_TagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorInvalidTagParameterException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorTooManyTagsException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const untagResourceOperation = () =>
  ({
    name: "UntagResource",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.UntagResource",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UntagResourceRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UntagResourceRequest,
    output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorInvalidTagParameterException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorTooManyTagsException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const uploadLayerPartOperation = () =>
  ({
    name: "UploadLayerPart",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.UploadLayerPart",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: Schemas_UploadLayerPartRequest.pipe(
        HttpApiSchema_asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: Schemas_UploadLayerPartRequest,
    output: Schemas_UploadLayerPartResponse,
    errors: [
      ecrPublicErrorInvalidLayerPartException,
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorLimitExceededException,
      ecrPublicErrorRegistryNotFoundException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorUploadNotFoundException,
      ecrPublicErrorServerException,
    ],
  }) as const;

/** Checks the availability of one or more image layers that are within a repository in a public registry. When an image is pushed to a repository, each image layer is checked to verify if it has been uploaded before. If it has been uploaded, then the image layer is skipped. */
export const makeBatchCheckLayerAvailability = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(batchCheckLayerAvailabilityOperation()),
  );

/** Deletes a list of specified images that are within a repository in a public registry. Images are specified with either an imageTag or imageDigest. */
export const makeBatchDeleteImage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(batchDeleteImageOperation()),
  );

/** Informs Amazon ECR that the image layer upload is complete for a specified public registry, repository name, and upload ID. You can optionally provide a sha256 digest of the image layer for data validation purposes. */
export const makeCompleteLayerUpload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(completeLayerUploadOperation()),
  );

/** Creates a repository in a public registry. For more information, see Amazon ECR repositories in the Amazon Elastic Container Registry User Guide. */
export const makeCreateRepository = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(createRepositoryOperation()),
  );

/** Deletes a repository in a public registry. If the repository contains images, you must either manually delete all images in the repository or use the force option. This option deletes all images on your behalf before deleting the repository. */
export const makeDeleteRepository = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(deleteRepositoryOperation()),
  );

/** Deletes the repository policy that's associated with the specified repository. */
export const makeDeleteRepositoryPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(deleteRepositoryPolicyOperation()),
  );

/** Returns the image tag details for a repository in a public registry. This call returns one page. Use describeImageTagsPages to read subsequent pages. */
export const makeDescribeImageTags = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(describeImageTagsOperation()),
  );

/** Returns metadata that's related to the images in a repository in a public registry. This call returns one page. Use describeImagesPages to read subsequent pages. */
export const makeDescribeImages = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(describeImagesOperation()),
  );

/** Returns details for a public registry. This call returns one page. Use describeRegistriesPages to read subsequent pages. */
export const makeDescribeRegistries = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(describeRegistriesOperation()),
  );

/** Describes repositories that are in a public registry. This call returns one page. Use describeRepositoriesPages to read subsequent pages. */
export const makeDescribeRepositories = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(describeRepositoriesOperation()),
  );

/** Retrieves an authorization token. An authorization token represents your IAM authentication credentials. You can use it to access any Amazon ECR registry that your IAM principal has access to. The authorization token is valid for 12 hours. This API requires the ecr-public:GetAuthorizationToken and sts:GetServiceBearerToken permissions. */
export const makeGetAuthorizationToken = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(getAuthorizationTokenOperation()),
  );

/** Retrieves catalog metadata for a public registry. */
export const makeGetRegistryCatalogData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(getRegistryCatalogDataOperation()),
  );

/** Retrieve catalog metadata for a repository in a public registry. This metadata is displayed publicly in the Amazon ECR Public Gallery. */
export const makeGetRepositoryCatalogData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(getRepositoryCatalogDataOperation()),
  );

/** Retrieves the repository policy for the specified repository. */
export const makeGetRepositoryPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(getRepositoryPolicyOperation()),
  );

/** Notifies Amazon ECR that you intend to upload an image layer. */
export const makeInitiateLayerUpload = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(initiateLayerUploadOperation()),
  );

/** List the tags for an Amazon ECR Public resource. */
export const makeListTagsForResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(listTagsForResourceOperation()),
  );

/** Creates or updates the image manifest and tags that are associated with an image. */
export const makePutImage = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(putImageOperation()),
  );

/** Create or update the catalog data for a public registry. */
export const makePutRegistryCatalogData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(putRegistryCatalogDataOperation()),
  );

/** Creates or updates the catalog data for a repository in a public registry. */
export const makePutRepositoryCatalogData = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(putRepositoryCatalogDataOperation()),
  );

/** Applies a repository policy to the specified public repository to control access permissions. For more information, see Amazon ECR Repository Policies in the Amazon Elastic Container Registry User Guide. */
export const makeSetRepositoryPolicy = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(setRepositoryPolicyOperation()),
  );

/** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags associated with that resource are also deleted. Success means AWS accepted the request. */
export const makeTagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(tagResourceOperation()),
  );

/** Deletes specified tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(untagResourceOperation()),
  );

/** Uploads an image layer part to Amazon ECR. */
export const makeUploadLayerPart = () =>
  FxEffect_map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(uploadLayerPartOperation()),
  );

/** The makeECRPublicClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeECRPublicClient = /* @__PURE__ */ FxEffect_map(
  AwsClient,
  (aws) => {
    const bindOperation = aws.bindOperation(ecrPublicService);
    const bindOperationPages = aws.bindOperationPages(ecrPublicService);
    const describeImageTagsOperationDefinition = describeImageTagsOperation();
    const describeImagesOperationDefinition = describeImagesOperation();
    const describeRegistriesOperationDefinition = describeRegistriesOperation();
    const describeRepositoriesOperationDefinition =
      describeRepositoriesOperation();
    return {
      /** Checks the availability of one or more image layers that are within a repository in a public registry. When an image is pushed to a repository, each image layer is checked to verify if it has been uploaded before. If it has been uploaded, then the image layer is skipped. */
      batchCheckLayerAvailability: bindOperation(
        batchCheckLayerAvailabilityOperation(),
      ),
      /** Deletes a list of specified images that are within a repository in a public registry. Images are specified with either an imageTag or imageDigest. */
      batchDeleteImage: bindOperation(batchDeleteImageOperation()),
      /** Informs Amazon ECR that the image layer upload is complete for a specified public registry, repository name, and upload ID. You can optionally provide a sha256 digest of the image layer for data validation purposes. */
      completeLayerUpload: bindOperation(completeLayerUploadOperation()),
      /** Creates a repository in a public registry. For more information, see Amazon ECR repositories in the Amazon Elastic Container Registry User Guide. */
      createRepository: bindOperation(createRepositoryOperation()),
      /** Deletes a repository in a public registry. If the repository contains images, you must either manually delete all images in the repository or use the force option. This option deletes all images on your behalf before deleting the repository. */
      deleteRepository: bindOperation(deleteRepositoryOperation()),
      /** Deletes the repository policy that's associated with the specified repository. */
      deleteRepositoryPolicy: bindOperation(deleteRepositoryPolicyOperation()),
      /** Returns the image tag details for a repository in a public registry. This call returns one page. Use describeImageTagsPages to read subsequent pages. */
      describeImageTags: bindOperation(describeImageTagsOperationDefinition),
      /** Returns metadata that's related to the images in a repository in a public registry. This call returns one page. Use describeImagesPages to read subsequent pages. */
      describeImages: bindOperation(describeImagesOperationDefinition),
      /** Returns details for a public registry. This call returns one page. Use describeRegistriesPages to read subsequent pages. */
      describeRegistries: bindOperation(describeRegistriesOperationDefinition),
      /** Describes repositories that are in a public registry. This call returns one page. Use describeRepositoriesPages to read subsequent pages. */
      describeRepositories: bindOperation(
        describeRepositoriesOperationDefinition,
      ),
      /** Retrieves an authorization token. An authorization token represents your IAM authentication credentials. You can use it to access any Amazon ECR registry that your IAM principal has access to. The authorization token is valid for 12 hours. This API requires the ecr-public:GetAuthorizationToken and sts:GetServiceBearerToken permissions. */
      getAuthorizationToken: bindOperation(getAuthorizationTokenOperation()),
      /** Retrieves catalog metadata for a public registry. */
      getRegistryCatalogData: bindOperation(getRegistryCatalogDataOperation()),
      /** Retrieve catalog metadata for a repository in a public registry. This metadata is displayed publicly in the Amazon ECR Public Gallery. */
      getRepositoryCatalogData: bindOperation(
        getRepositoryCatalogDataOperation(),
      ),
      /** Retrieves the repository policy for the specified repository. */
      getRepositoryPolicy: bindOperation(getRepositoryPolicyOperation()),
      /** Notifies Amazon ECR that you intend to upload an image layer. */
      initiateLayerUpload: bindOperation(initiateLayerUploadOperation()),
      /** List the tags for an Amazon ECR Public resource. */
      listTagsForResource: bindOperation(listTagsForResourceOperation()),
      /** Creates or updates the image manifest and tags that are associated with an image. */
      putImage: bindOperation(putImageOperation()),
      /** Create or update the catalog data for a public registry. */
      putRegistryCatalogData: bindOperation(putRegistryCatalogDataOperation()),
      /** Creates or updates the catalog data for a repository in a public registry. */
      putRepositoryCatalogData: bindOperation(
        putRepositoryCatalogDataOperation(),
      ),
      /** Applies a repository policy to the specified public repository to control access permissions. For more information, see Amazon ECR Repository Policies in the Amazon Elastic Container Registry User Guide. */
      setRepositoryPolicy: bindOperation(setRepositoryPolicyOperation()),
      /** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags associated with that resource are also deleted. Success means AWS accepted the request. */
      tagResource: bindOperation(tagResourceOperation()),
      /** Deletes specified tags from a resource. Success means AWS accepted the request. */
      untagResource: bindOperation(untagResourceOperation()),
      /** Uploads an image layer part to Amazon ECR. */
      uploadLayerPart: bindOperation(uploadLayerPartOperation()),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeImageTagsPages: bindOperationPages(
        describeImageTagsOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeImagesPages: bindOperationPages(
        describeImagesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeRegistriesPages: bindOperationPages(
        describeRegistriesOperationDefinition,
      ),
      /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
      describeRepositoriesPages: bindOperationPages(
        describeRepositoriesOperationDefinition,
      ),
    };
  },
);
