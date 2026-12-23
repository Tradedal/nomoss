import {
  awsHttpApiClient as AwsClient,
  awsHttpOperationClient as AwsOperationClient,
} from "@nomoss/aws-sdk-core/http-client";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws-sdk-core/json-codecs";
import type { AwsServiceDefinition } from "@nomoss/aws-sdk-core/model";
import { map } from "effect/Effect";
import { asJson } from "effect/http-api/HttpApiSchema";
import {
  AssociateRepositoriesRequest,
  AssociateRepositoriesResponse,
  AssociationAlreadyExistsException,
  AssociationNotFoundException,
  BatchCheckLayerAvailabilityRequest,
  BatchCheckLayerAvailabilityResponse,
  BatchDeleteImageRequest,
  BatchDeleteImageResponse,
  CompleteLayerUploadRequest,
  CompleteLayerUploadResponse,
  ConflictException,
  CreatePremiumRepositoryRequest,
  CreatePremiumRepositoryResponse,
  CreateRepositoryRequest,
  CreateRepositoryResponse,
  DeletePremiumRepositoryPolicyRequest,
  DeletePremiumRepositoryPolicyResponse,
  DeletePremiumRepositoryRequest,
  DeletePremiumRepositoryResponse,
  DeleteRepositoryPolicyRequest,
  DeleteRepositoryPolicyResponse,
  DeleteRepositoryRequest,
  DeleteRepositoryResponse,
  DeletionNotAllowedException,
  DescribeEntitledImagesRequest,
  DescribeEntitledImagesResponse,
  DescribeEntitledImageTagsRequest,
  DescribeEntitledImageTagsResponse,
  DescribeEntitledRepositoriesRequest,
  DescribeEntitledRepositoriesResponse,
  DescribeImageScanFindingsRequest,
  DescribeImageScanFindingsResponse,
  DescribeImagesRequest,
  DescribeImagesResponse,
  DescribeImageTagsRequest,
  DescribeImageTagsResponse,
  DescribePremiumRepositoriesRequest,
  DescribePremiumRepositoriesResponse,
  DescribeRegistriesRequest,
  DescribeRegistriesResponse,
  DescribeRepositoriesRequest,
  DescribeRepositoriesResponse,
  DisassociateRepositoriesRequest,
  DisassociateRepositoriesResponse,
  EmptyUploadException,
  EntitlementNotFoundException,
  GetAuthorizationTokenRequest,
  GetAuthorizationTokenResponse,
  GetDownloadUrlForPublisherReportRequest,
  GetDownloadUrlForPublisherReportResponse,
  GetPremiumRepositoryCatalogDataRequest,
  GetPremiumRepositoryCatalogDataResponse,
  GetPremiumRepositoryPolicyRequest,
  GetPremiumRepositoryPolicyResponse,
  GetRegistryCatalogDataRequest,
  GetRegistryCatalogDataResponse,
  GetRepositoryCatalogDataRequest,
  GetRepositoryCatalogDataResponse,
  GetRepositoryPolicyRequest,
  GetRepositoryPolicyResponse,
  ImageAlreadyExistsException,
  ImageDigestDoesNotMatchException,
  ImageNotFoundException,
  ImageTagAlreadyExistsException,
  InitiateLayerUploadRequest,
  InitiateLayerUploadResponse,
  InvalidLayerException,
  InvalidLayerPartException,
  InvalidParameterException,
  InvalidTagParameterException,
  LayerAlreadyExistsException,
  LayerPartTooSmallException,
  LayersNotFoundException,
  LimitExceededException,
  ListPublisherReportsRequest,
  ListPublisherReportsResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  PublisherReportNotFoundException,
  PutImageRequest,
  PutImageResponse,
  PutPremiumRepositoryCatalogDataRequest,
  PutPremiumRepositoryCatalogDataResponse,
  PutPremiumRepositoryProductsRequest,
  PutPremiumRepositoryProductsResponse,
  PutRegistryCatalogDataRequest,
  PutRegistryCatalogDataResponse,
  PutRepositoryCatalogDataRequest,
  PutRepositoryCatalogDataResponse,
  ReferencedImagesNotFoundException,
  RegistryNotFoundException,
  RepositoryAlreadyExistsException,
  RepositoryCatalogDataNotFoundException,
  RepositoryNotEmptyException,
  RepositoryNotFoundException,
  RepositoryPolicyNotFoundException,
  ScanNotFoundException,
  ServerException,
  SetImageStatusRequest,
  SetImageStatusResponse,
  SetPremiumRepositoryPolicyRequest,
  SetPremiumRepositoryPolicyResponse,
  SetRepositoryPolicyRequest,
  SetRepositoryPolicyResponse,
  SetRepositoryStateRequest,
  SetRepositoryStateResponse,
  TagResourceRequest,
  TooManyTagsException,
  UnsupportedCommandException,
  UntagResourceRequest,
  UploadLayerPartRequest,
  UploadLayerPartResponse,
  UploadNotFoundException,
  ValidationException,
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

const ecrPublicErrorAssociationAlreadyExistsException = {
  name: "AssociationAlreadyExistsException",
  retryable: null,
  schema: AssociationAlreadyExistsException,
};

const ecrPublicErrorInvalidParameterException = {
  name: "InvalidParameterException",
  retryable: null,
  schema: InvalidParameterException,
};

const ecrPublicErrorLimitExceededException = {
  name: "LimitExceededException",
  retryable: null,
  schema: LimitExceededException,
};

const ecrPublicErrorRepositoryNotFoundException = {
  name: "RepositoryNotFoundException",
  retryable: null,
  schema: RepositoryNotFoundException,
};

const ecrPublicErrorUnsupportedCommandException = {
  name: "UnsupportedCommandException",
  retryable: null,
  schema: UnsupportedCommandException,
};

const ecrPublicErrorServerException = {
  name: "ServerException",
  retryable: null,
  schema: ServerException,
};

const ecrPublicErrorRegistryNotFoundException = {
  name: "RegistryNotFoundException",
  retryable: null,
  schema: RegistryNotFoundException,
};

const ecrPublicErrorDeletionNotAllowedException = {
  name: "DeletionNotAllowedException",
  retryable: null,
  schema: DeletionNotAllowedException,
};

const ecrPublicErrorEmptyUploadException = {
  name: "EmptyUploadException",
  retryable: null,
  schema: EmptyUploadException,
};

const ecrPublicErrorInvalidLayerException = {
  name: "InvalidLayerException",
  retryable: null,
  schema: InvalidLayerException,
};

const ecrPublicErrorLayerAlreadyExistsException = {
  name: "LayerAlreadyExistsException",
  retryable: null,
  schema: LayerAlreadyExistsException,
};

const ecrPublicErrorLayerPartTooSmallException = {
  name: "LayerPartTooSmallException",
  retryable: null,
  schema: LayerPartTooSmallException,
};

const ecrPublicErrorUploadNotFoundException = {
  name: "UploadNotFoundException",
  retryable: null,
  schema: UploadNotFoundException,
};

const ecrPublicErrorInvalidTagParameterException = {
  name: "InvalidTagParameterException",
  retryable: null,
  schema: InvalidTagParameterException,
};

const ecrPublicErrorRepositoryAlreadyExistsException = {
  name: "RepositoryAlreadyExistsException",
  retryable: null,
  schema: RepositoryAlreadyExistsException,
};

const ecrPublicErrorTooManyTagsException = {
  name: "TooManyTagsException",
  retryable: null,
  schema: TooManyTagsException,
};

const ecrPublicErrorValidationException = {
  name: "ValidationException",
  retryable: null,
  schema: ValidationException,
};

const ecrPublicErrorRepositoryNotEmptyException = {
  name: "RepositoryNotEmptyException",
  retryable: null,
  schema: RepositoryNotEmptyException,
};

const ecrPublicErrorRepositoryPolicyNotFoundException = {
  name: "RepositoryPolicyNotFoundException",
  retryable: null,
  schema: RepositoryPolicyNotFoundException,
};

const ecrPublicErrorEntitlementNotFoundException = {
  name: "EntitlementNotFoundException",
  retryable: null,
  schema: EntitlementNotFoundException,
};

const ecrPublicErrorImageNotFoundException = {
  name: "ImageNotFoundException",
  retryable: null,
  schema: ImageNotFoundException,
};

const ecrPublicErrorScanNotFoundException = {
  name: "ScanNotFoundException",
  retryable: null,
  schema: ScanNotFoundException,
};

const ecrPublicErrorAssociationNotFoundException = {
  name: "AssociationNotFoundException",
  retryable: null,
  schema: AssociationNotFoundException,
};

const ecrPublicErrorPublisherReportNotFoundException = {
  name: "PublisherReportNotFoundException",
  retryable: null,
  schema: PublisherReportNotFoundException,
};

const ecrPublicErrorRepositoryCatalogDataNotFoundException = {
  name: "RepositoryCatalogDataNotFoundException",
  retryable: null,
  schema: RepositoryCatalogDataNotFoundException,
};

const ecrPublicErrorConflictException = {
  name: "ConflictException",
  retryable: null,
  schema: ConflictException,
};

const ecrPublicErrorImageAlreadyExistsException = {
  name: "ImageAlreadyExistsException",
  retryable: null,
  schema: ImageAlreadyExistsException,
};

const ecrPublicErrorImageDigestDoesNotMatchException = {
  name: "ImageDigestDoesNotMatchException",
  retryable: null,
  schema: ImageDigestDoesNotMatchException,
};

const ecrPublicErrorImageTagAlreadyExistsException = {
  name: "ImageTagAlreadyExistsException",
  retryable: null,
  schema: ImageTagAlreadyExistsException,
};

const ecrPublicErrorLayersNotFoundException = {
  name: "LayersNotFoundException",
  retryable: null,
  schema: LayersNotFoundException,
};

const ecrPublicErrorReferencedImagesNotFoundException = {
  name: "ReferencedImagesNotFoundException",
  retryable: null,
  schema: ReferencedImagesNotFoundException,
};

const ecrPublicErrorInvalidLayerPartException = {
  name: "InvalidLayerPartException",
  retryable: null,
  schema: InvalidLayerPartException,
};

const associateRepositoriesOperation = () =>
  ({
    name: "AssociateRepositories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.AssociateRepositories",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: AssociateRepositoriesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: AssociateRepositoriesRequest,
    output: AssociateRepositoriesResponse,
    errors: [
      ecrPublicErrorAssociationAlreadyExistsException,
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorLimitExceededException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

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
      payload: BatchCheckLayerAvailabilityRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchCheckLayerAvailabilityRequest,
    output: BatchCheckLayerAvailabilityResponse,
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
      payload: BatchDeleteImageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: BatchDeleteImageRequest,
    output: BatchDeleteImageResponse,
    errors: [
      ecrPublicErrorDeletionNotAllowedException,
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
      payload: CompleteLayerUploadRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CompleteLayerUploadRequest,
    output: CompleteLayerUploadResponse,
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

const createPremiumRepositoryOperation = () =>
  ({
    name: "CreatePremiumRepository",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.CreatePremiumRepository",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: CreatePremiumRepositoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreatePremiumRepositoryRequest,
    output: CreatePremiumRepositoryResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorInvalidTagParameterException,
      ecrPublicErrorLimitExceededException,
      ecrPublicErrorRepositoryAlreadyExistsException,
      ecrPublicErrorTooManyTagsException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorValidationException,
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
      payload: CreateRepositoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: CreateRepositoryRequest,
    output: CreateRepositoryResponse,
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

const deletePremiumRepositoryOperation = () =>
  ({
    name: "DeletePremiumRepository",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.DeletePremiumRepository",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeletePremiumRepositoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeletePremiumRepositoryRequest,
    output: DeletePremiumRepositoryResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorLimitExceededException,
      ecrPublicErrorRepositoryNotEmptyException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const deletePremiumRepositoryPolicyOperation = () =>
  ({
    name: "DeletePremiumRepositoryPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.DeletePremiumRepositoryPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DeletePremiumRepositoryPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeletePremiumRepositoryPolicyRequest,
    output: DeletePremiumRepositoryPolicyResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorLimitExceededException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorRepositoryPolicyNotFoundException,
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
      payload: DeleteRepositoryRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteRepositoryRequest,
    output: DeleteRepositoryResponse,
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
      payload: DeleteRepositoryPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DeleteRepositoryPolicyRequest,
    output: DeleteRepositoryPolicyResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorRepositoryPolicyNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const describeEntitledImageTagsOperation = () =>
  ({
    name: "DescribeEntitledImageTags",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.DescribeEntitledImageTags",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: DescribeEntitledImageTagsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEntitledImageTagsRequest,
    output: DescribeEntitledImageTagsResponse,
    errors: [
      ecrPublicErrorEntitlementNotFoundException,
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorLimitExceededException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const describeEntitledImagesOperation = () =>
  ({
    name: "DescribeEntitledImages",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.DescribeEntitledImages",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: DescribeEntitledImagesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEntitledImagesRequest,
    output: DescribeEntitledImagesResponse,
    errors: [
      ecrPublicErrorEntitlementNotFoundException,
      ecrPublicErrorImageNotFoundException,
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorLimitExceededException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const describeEntitledRepositoriesOperation = () =>
  ({
    name: "DescribeEntitledRepositories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.DescribeEntitledRepositories",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: DescribeEntitledRepositoriesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeEntitledRepositoriesRequest,
    output: DescribeEntitledRepositoriesResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorLimitExceededException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const describeImageScanFindingsOperation = () =>
  ({
    name: "DescribeImageScanFindings",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.DescribeImageScanFindings",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: DescribeImageScanFindingsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeImageScanFindingsRequest,
    output: DescribeImageScanFindingsResponse,
    errors: [
      ecrPublicErrorImageNotFoundException,
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorScanNotFoundException,
      ecrPublicErrorValidationException,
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
      payload: DescribeImageTagsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeImageTagsRequest,
    output: DescribeImageTagsResponse,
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
      payload: DescribeImagesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeImagesRequest,
    output: DescribeImagesResponse,
    errors: [
      ecrPublicErrorImageNotFoundException,
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const describePremiumRepositoriesOperation = () =>
  ({
    name: "DescribePremiumRepositories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.DescribePremiumRepositories",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: DescribePremiumRepositoriesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribePremiumRepositoriesRequest,
    output: DescribePremiumRepositoriesResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorLimitExceededException,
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
      payload: DescribeRegistriesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeRegistriesRequest,
    output: DescribeRegistriesResponse,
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
      payload: DescribeRepositoriesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DescribeRepositoriesRequest,
    output: DescribeRepositoriesResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const disassociateRepositoriesOperation = () =>
  ({
    name: "DisassociateRepositories",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.DisassociateRepositories",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: DisassociateRepositoriesRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: DisassociateRepositoriesRequest,
    output: DisassociateRepositoriesResponse,
    errors: [
      ecrPublicErrorAssociationNotFoundException,
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorLimitExceededException,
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
      payload: GetAuthorizationTokenRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetAuthorizationTokenRequest,
    output: GetAuthorizationTokenResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const getDownloadUrlForPublisherReportOperation = () =>
  ({
    name: "GetDownloadUrlForPublisherReport",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.GetDownloadUrlForPublisherReport",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetDownloadUrlForPublisherReportRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetDownloadUrlForPublisherReportRequest,
    output: GetDownloadUrlForPublisherReportResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorLimitExceededException,
      ecrPublicErrorPublisherReportNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const getPremiumRepositoryCatalogDataOperation = () =>
  ({
    name: "GetPremiumRepositoryCatalogData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.GetPremiumRepositoryCatalogData",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetPremiumRepositoryCatalogDataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetPremiumRepositoryCatalogDataRequest,
    output: GetPremiumRepositoryCatalogDataResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorLimitExceededException,
      ecrPublicErrorRepositoryCatalogDataNotFoundException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const getPremiumRepositoryPolicyOperation = () =>
  ({
    name: "GetPremiumRepositoryPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.GetPremiumRepositoryPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: GetPremiumRepositoryPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetPremiumRepositoryPolicyRequest,
    output: GetPremiumRepositoryPolicyResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorLimitExceededException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorRepositoryPolicyNotFoundException,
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
      payload: GetRegistryCatalogDataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRegistryCatalogDataRequest,
    output: GetRegistryCatalogDataResponse,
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
      payload: GetRepositoryCatalogDataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRepositoryCatalogDataRequest,
    output: GetRepositoryCatalogDataResponse,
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
      payload: GetRepositoryPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: GetRepositoryPolicyRequest,
    output: GetRepositoryPolicyResponse,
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
      payload: InitiateLayerUploadRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: InitiateLayerUploadRequest,
    output: InitiateLayerUploadResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRegistryNotFoundException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const listPublisherReportsOperation = () =>
  ({
    name: "ListPublisherReports",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.ListPublisherReports",
      "content-type": "application/x-amz-json-1.1",
    },
    pagination: {
      inputToken: "nextToken",
      outputToken: "nextToken",
    },
    requestFields: {
      payload: ListPublisherReportsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListPublisherReportsRequest,
    output: ListPublisherReportsResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorLimitExceededException,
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
      payload: ListTagsForResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: ListTagsForResourceRequest,
    output: ListTagsForResourceResponse,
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
      payload: PutImageRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutImageRequest,
    output: PutImageResponse,
    errors: [
      ecrPublicErrorConflictException,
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
      ecrPublicErrorValidationException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const putPremiumRepositoryCatalogDataOperation = () =>
  ({
    name: "PutPremiumRepositoryCatalogData",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.PutPremiumRepositoryCatalogData",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutPremiumRepositoryCatalogDataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutPremiumRepositoryCatalogDataRequest,
    output: PutPremiumRepositoryCatalogDataResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorLimitExceededException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const putPremiumRepositoryProductsOperation = () =>
  ({
    name: "PutPremiumRepositoryProducts",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.PutPremiumRepositoryProducts",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: PutPremiumRepositoryProductsRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutPremiumRepositoryProductsRequest,
    output: PutPremiumRepositoryProductsResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorLimitExceededException,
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
      payload: PutRegistryCatalogDataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutRegistryCatalogDataRequest,
    output: PutRegistryCatalogDataResponse,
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
      payload: PutRepositoryCatalogDataRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: PutRepositoryCatalogDataRequest,
    output: PutRepositoryCatalogDataResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const setImageStatusOperation = () =>
  ({
    name: "SetImageStatus",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.SetImageStatus",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: SetImageStatusRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SetImageStatusRequest,
    output: SetImageStatusResponse,
    errors: [
      ecrPublicErrorConflictException,
      ecrPublicErrorImageNotFoundException,
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorValidationException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const setPremiumRepositoryPolicyOperation = () =>
  ({
    name: "SetPremiumRepositoryPolicy",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.SetPremiumRepositoryPolicy",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: SetPremiumRepositoryPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SetPremiumRepositoryPolicyRequest,
    output: SetPremiumRepositoryPolicyResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorLimitExceededException,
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
      payload: SetRepositoryPolicyRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SetRepositoryPolicyRequest,
    output: SetRepositoryPolicyResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorRepositoryNotFoundException,
      ecrPublicErrorUnsupportedCommandException,
      ecrPublicErrorServerException,
    ],
  }) as const;

const setRepositoryStateOperation = () =>
  ({
    name: "SetRepositoryState",
    method: "POST",
    path: "/",
    headers: {
      "x-amz-target": "SpencerFrontendService.SetRepositoryState",
      "content-type": "application/x-amz-json-1.1",
    },
    requestFields: {
      payload: SetRepositoryStateRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: SetRepositoryStateRequest,
    output: SetRepositoryStateResponse,
    errors: [
      ecrPublicErrorInvalidParameterException,
      ecrPublicErrorLimitExceededException,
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
      payload: TagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: TagResourceRequest,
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
      payload: UntagResourceRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UntagResourceRequest,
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
      payload: UploadLayerPartRequest.pipe(
        asJson({
          contentType: "application/x-amz-json-1.1",
        }),
      ),
    },
    input: UploadLayerPartRequest,
    output: UploadLayerPartResponse,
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

/** Associates a repository with another repository of a different type in the same public registry, so that the Amazon ECR Public Gallery shows them side by side. One repository must be FREE and the other must be PREMIUM. Both repositories must already exist, and each repository can have at most one associated repository. */
export const makeAssociateRepositories = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(associateRepositoriesOperation()),
  );

/** Checks the availability of one or more image layers that are within a repository in a public registry. When an image is pushed to a repository, each image layer is checked to verify if it has been uploaded before. If it has been uploaded, then the image layer is skipped. */
export const makeBatchCheckLayerAvailability = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(batchCheckLayerAvailabilityOperation()),
  );

/** Deletes a list of specified images that are within a repository in a public registry. Images are specified with either an imageTag or imageDigest. */
export const makeBatchDeleteImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(batchDeleteImageOperation()),
  );

/** Informs Amazon ECR that the image layer upload is complete for a specified public registry, repository name, and upload ID. You can optionally provide a sha256 digest of the image layer for data validation purposes. */
export const makeCompleteLayerUpload = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(completeLayerUploadOperation()),
  );

/** Creates a premium repository in a public registry for paid content that's sold through Amazon Web Services Marketplace. Your registry must be verified and have an approved custom registry alias; otherwise, the request fails with ValidationException. The repository starts in the DRAFT state, and you make it available with SetRepositoryState. */
export const makeCreatePremiumRepository = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(createPremiumRepositoryOperation()),
  );

/** Creates a repository in a public registry. For more information, see Public repositories in the Amazon Elastic Container Registry Public User Guide. */
export const makeCreateRepository = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(createRepositoryOperation()),
  );

/** Deletes a premium repository in a public registry. The repository must be empty before you can delete it. While the repository is in the DRAFT state, you can remove images with BatchDeleteImage; after it leaves the DRAFT state, deprecate images with SetImageStatus. */
export const makeDeletePremiumRepository = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(deletePremiumRepositoryOperation()),
  );

/** Deletes the repository policy that's associated with the specified premium repository. */
export const makeDeletePremiumRepositoryPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(
      deletePremiumRepositoryPolicyOperation(),
    ),
  );

/** Deletes a repository in a public registry. If the repository contains images, you must either manually delete all images in the repository or use the force option. This option deletes all images on your behalf before deleting the repository. */
export const makeDeleteRepository = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(deleteRepositoryOperation()),
  );

/** Deletes the repository policy that's associated with the specified repository. */
export const makeDeleteRepositoryPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(deleteRepositoryPolicyOperation()),
  );

/** Returns the image tag details for a premium repository that you're entitled to through an Amazon Web Services Marketplace purchase. This call returns one page. Use describeEntitledImageTagsPages to read subsequent pages. */
export const makeDescribeEntitledImageTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(describeEntitledImageTagsOperation()),
  );

/** Returns metadata about the images in a premium repository that you're entitled to through an Amazon Web Services Marketplace purchase. This call returns one page. Use describeEntitledImagesPages to read subsequent pages. */
export const makeDescribeEntitledImages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(describeEntitledImagesOperation()),
  );

/** Returns the premium repositories that you're entitled to through your active Amazon Web Services Marketplace purchases. Amazon ECR looks up your purchases by calling the Amazon Web Services Marketplace SearchAgreements operation on your behalf, so you need permission for the aws-marketplace:SearchAgreements action in addition to ecr-public:DescribeEntitledRepositories. This call returns one page. Use describeEntitledRepositoriesPages to read subsequent pages. */
export const makeDescribeEntitledRepositories = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(
      describeEntitledRepositoriesOperation(),
    ),
  );

/** Returns the scan status and vulnerability findings for an image in a premium repository. Images in premium repositories are scanned automatically when they're pushed, and are rescanned as new vulnerabilities are published. Image scanning isn't currently supported for free repositories. This call returns one page. Use describeImageScanFindingsPages to read subsequent pages. */
export const makeDescribeImageScanFindings = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(describeImageScanFindingsOperation()),
  );

/** Returns the image tag details for a repository in a public registry. This call returns one page. Use describeImageTagsPages to read subsequent pages. */
export const makeDescribeImageTags = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(describeImageTagsOperation()),
  );

/** Returns metadata that's related to the images in a repository in a public registry. This call returns one page. Use describeImagesPages to read subsequent pages. */
export const makeDescribeImages = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(describeImagesOperation()),
  );

/** Describes the premium repositories in a public registry, including their Amazon Web Services Marketplace products, associated repositories, and state. Repositories in the DRAFT, AVAILABLE, and HIDDEN states are returned. This call returns one page. Use describePremiumRepositoriesPages to read subsequent pages. */
export const makeDescribePremiumRepositories = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(describePremiumRepositoriesOperation()),
  );

/** Returns details for a public registry. This call returns one page. Use describeRegistriesPages to read subsequent pages. */
export const makeDescribeRegistries = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(describeRegistriesOperation()),
  );

/** Describes repositories that are in a public registry. This call returns one page. Use describeRepositoriesPages to read subsequent pages. */
export const makeDescribeRepositories = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(describeRepositoriesOperation()),
  );

/** Removes the association between two repositories in a public registry. One repository must be FREE and the other must be PREMIUM. */
export const makeDisassociateRepositories = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(disassociateRepositoriesOperation()),
  );

/** Retrieves an authorization token. An authorization token represents your IAM authentication credentials. You can use it to access any Amazon ECR registry that your IAM principal has access to. The authorization token is valid for 12 hours. This API requires the ecr-public:GetAuthorizationToken and sts:GetServiceBearerToken permissions. */
export const makeGetAuthorizationToken = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(getAuthorizationTokenOperation()),
  );

/** Returns a URL that you can use to download a publisher report as a compressed CSV file. You can download only reports for your own account. Use ListPublisherReports to get the report IDs. */
export const makeGetDownloadUrlForPublisherReport = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(
      getDownloadUrlForPublisherReportOperation(),
    ),
  );

/** Retrieves the catalog data that's associated with a premium repository. */
export const makeGetPremiumRepositoryCatalogData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(
      getPremiumRepositoryCatalogDataOperation(),
    ),
  );

/** Retrieves the repository policy for the specified premium repository. */
export const makeGetPremiumRepositoryPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(getPremiumRepositoryPolicyOperation()),
  );

/** Retrieves catalog metadata for a public registry. */
export const makeGetRegistryCatalogData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(getRegistryCatalogDataOperation()),
  );

/** Retrieve catalog metadata for a repository in a public registry. This metadata is displayed publicly in the Amazon ECR Public Gallery. */
export const makeGetRepositoryCatalogData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(getRepositoryCatalogDataOperation()),
  );

/** Retrieves the repository policy for the specified repository. */
export const makeGetRepositoryPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(getRepositoryPolicyOperation()),
  );

/** Notifies Amazon ECR that you intend to upload an image layer. */
export const makeInitiateLayerUpload = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(initiateLayerUploadOperation()),
  );

/** Lists the publisher reports for your public registry that were created in the last 365 days. Each report is a compressed CSV file. Reports include images in your premium repositories and in free repositories that are associated with a premium repository. This call returns one page. Use listPublisherReportsPages to read subsequent pages. */
export const makeListPublisherReports = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(listPublisherReportsOperation()),
  );

/** List the tags for an Amazon ECR Public resource. */
export const makeListTagsForResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(listTagsForResourceOperation()),
  );

/** Creates or updates the image manifest and tags that are associated with an image. */
export const makePutImage = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(putImageOperation()),
  );

/** Updates the catalog data for a premium repository. Fields that you include replace the stored values, and fields that you leave out aren't changed. A premium repository is listed in the Amazon ECR Public Gallery when it's AVAILABLE and at least one of its Amazon Web Services Marketplace products is public. */
export const makePutPremiumRepositoryCatalogData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(
      putPremiumRepositoryCatalogDataOperation(),
    ),
  );

/** Replaces the list of Amazon Web Services Marketplace products for a premium repository. You must specify the full list of products, from one to five. To add a product, include it with the existing products. */
export const makePutPremiumRepositoryProducts = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(
      putPremiumRepositoryProductsOperation(),
    ),
  );

/** Create or update the catalog data for a public registry. */
export const makePutRegistryCatalogData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(putRegistryCatalogDataOperation()),
  );

/** Creates or updates the catalog data for a repository in a public registry. */
export const makePutRepositoryCatalogData = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(putRepositoryCatalogDataOperation()),
  );

/** Sets the status of an image in a premium repository to ACTIVE or DEPRECATED. When you deprecate an image, Amazon ECR deletes it after the deprecation period ends. You can't use this operation while the repository is in the DRAFT state. */
export const makeSetImageStatus = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(setImageStatusOperation()),
  );

/** Applies a repository policy to the specified premium repository to control access permissions. For more information, see Amazon ECR repository policies in the Amazon Elastic Container Registry Public User Guide. */
export const makeSetPremiumRepositoryPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(setPremiumRepositoryPolicyOperation()),
  );

/** Applies a repository policy to the specified public repository to control access permissions. For more information, see Amazon ECR repository policies in the Amazon Elastic Container Registry Public User Guide. */
export const makeSetRepositoryPolicy = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(setRepositoryPolicyOperation()),
  );

/** Sets the state of a premium repository. Use the state to control whether the repository is shown in the Amazon ECR Public Gallery. A premium repository is listed in the Amazon ECR Public Gallery when it's AVAILABLE and at least one of its Amazon Web Services Marketplace products is public. */
export const makeSetRepositoryState = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(setRepositoryStateOperation()),
  );

/** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags associated with that resource are also deleted. Success means AWS accepted the request. */
export const makeTagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(tagResourceOperation()),
  );

/** Deletes specified tags from a resource. Success means AWS accepted the request. */
export const makeUntagResource = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(untagResourceOperation()),
  );

/** Uploads an image layer part to Amazon ECR. */
export const makeUploadLayerPart = () =>
  map(AwsOperationClient, (aws) =>
    aws.bindOperation(ecrPublicService)(uploadLayerPartOperation()),
  );

/** The makeECRPublicClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeECRPublicClient = /* @__PURE__ */ map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ecrPublicService);
  const bindOperationPages = aws.bindOperationPages(ecrPublicService);
  const describeEntitledImageTagsOperationDefinition =
    describeEntitledImageTagsOperation();
  const describeEntitledImagesOperationDefinition =
    describeEntitledImagesOperation();
  const describeEntitledRepositoriesOperationDefinition =
    describeEntitledRepositoriesOperation();
  const describeImageScanFindingsOperationDefinition =
    describeImageScanFindingsOperation();
  const describeImageTagsOperationDefinition = describeImageTagsOperation();
  const describeImagesOperationDefinition = describeImagesOperation();
  const describePremiumRepositoriesOperationDefinition =
    describePremiumRepositoriesOperation();
  const describeRegistriesOperationDefinition = describeRegistriesOperation();
  const describeRepositoriesOperationDefinition =
    describeRepositoriesOperation();
  const listPublisherReportsOperationDefinition =
    listPublisherReportsOperation();
  return {
    /** Associates a repository with another repository of a different type in the same public registry, so that the Amazon ECR Public Gallery shows them side by side. One repository must be FREE and the other must be PREMIUM. Both repositories must already exist, and each repository can have at most one associated repository. */
    associateRepositories: bindOperation(associateRepositoriesOperation()),
    /** Checks the availability of one or more image layers that are within a repository in a public registry. When an image is pushed to a repository, each image layer is checked to verify if it has been uploaded before. If it has been uploaded, then the image layer is skipped. */
    batchCheckLayerAvailability: bindOperation(
      batchCheckLayerAvailabilityOperation(),
    ),
    /** Deletes a list of specified images that are within a repository in a public registry. Images are specified with either an imageTag or imageDigest. */
    batchDeleteImage: bindOperation(batchDeleteImageOperation()),
    /** Informs Amazon ECR that the image layer upload is complete for a specified public registry, repository name, and upload ID. You can optionally provide a sha256 digest of the image layer for data validation purposes. */
    completeLayerUpload: bindOperation(completeLayerUploadOperation()),
    /** Creates a premium repository in a public registry for paid content that's sold through Amazon Web Services Marketplace. Your registry must be verified and have an approved custom registry alias; otherwise, the request fails with ValidationException. The repository starts in the DRAFT state, and you make it available with SetRepositoryState. */
    createPremiumRepository: bindOperation(createPremiumRepositoryOperation()),
    /** Creates a repository in a public registry. For more information, see Public repositories in the Amazon Elastic Container Registry Public User Guide. */
    createRepository: bindOperation(createRepositoryOperation()),
    /** Deletes a premium repository in a public registry. The repository must be empty before you can delete it. While the repository is in the DRAFT state, you can remove images with BatchDeleteImage; after it leaves the DRAFT state, deprecate images with SetImageStatus. */
    deletePremiumRepository: bindOperation(deletePremiumRepositoryOperation()),
    /** Deletes the repository policy that's associated with the specified premium repository. */
    deletePremiumRepositoryPolicy: bindOperation(
      deletePremiumRepositoryPolicyOperation(),
    ),
    /** Deletes a repository in a public registry. If the repository contains images, you must either manually delete all images in the repository or use the force option. This option deletes all images on your behalf before deleting the repository. */
    deleteRepository: bindOperation(deleteRepositoryOperation()),
    /** Deletes the repository policy that's associated with the specified repository. */
    deleteRepositoryPolicy: bindOperation(deleteRepositoryPolicyOperation()),
    /** Returns the image tag details for a premium repository that you're entitled to through an Amazon Web Services Marketplace purchase. This call returns one page. Use describeEntitledImageTagsPages to read subsequent pages. */
    describeEntitledImageTags: bindOperation(
      describeEntitledImageTagsOperationDefinition,
    ),
    /** Returns metadata about the images in a premium repository that you're entitled to through an Amazon Web Services Marketplace purchase. This call returns one page. Use describeEntitledImagesPages to read subsequent pages. */
    describeEntitledImages: bindOperation(
      describeEntitledImagesOperationDefinition,
    ),
    /** Returns the premium repositories that you're entitled to through your active Amazon Web Services Marketplace purchases. Amazon ECR looks up your purchases by calling the Amazon Web Services Marketplace SearchAgreements operation on your behalf, so you need permission for the aws-marketplace:SearchAgreements action in addition to ecr-public:DescribeEntitledRepositories. This call returns one page. Use describeEntitledRepositoriesPages to read subsequent pages. */
    describeEntitledRepositories: bindOperation(
      describeEntitledRepositoriesOperationDefinition,
    ),
    /** Returns the scan status and vulnerability findings for an image in a premium repository. Images in premium repositories are scanned automatically when they're pushed, and are rescanned as new vulnerabilities are published. Image scanning isn't currently supported for free repositories. This call returns one page. Use describeImageScanFindingsPages to read subsequent pages. */
    describeImageScanFindings: bindOperation(
      describeImageScanFindingsOperationDefinition,
    ),
    /** Returns the image tag details for a repository in a public registry. This call returns one page. Use describeImageTagsPages to read subsequent pages. */
    describeImageTags: bindOperation(describeImageTagsOperationDefinition),
    /** Returns metadata that's related to the images in a repository in a public registry. This call returns one page. Use describeImagesPages to read subsequent pages. */
    describeImages: bindOperation(describeImagesOperationDefinition),
    /** Describes the premium repositories in a public registry, including their Amazon Web Services Marketplace products, associated repositories, and state. Repositories in the DRAFT, AVAILABLE, and HIDDEN states are returned. This call returns one page. Use describePremiumRepositoriesPages to read subsequent pages. */
    describePremiumRepositories: bindOperation(
      describePremiumRepositoriesOperationDefinition,
    ),
    /** Returns details for a public registry. This call returns one page. Use describeRegistriesPages to read subsequent pages. */
    describeRegistries: bindOperation(describeRegistriesOperationDefinition),
    /** Describes repositories that are in a public registry. This call returns one page. Use describeRepositoriesPages to read subsequent pages. */
    describeRepositories: bindOperation(
      describeRepositoriesOperationDefinition,
    ),
    /** Removes the association between two repositories in a public registry. One repository must be FREE and the other must be PREMIUM. */
    disassociateRepositories: bindOperation(
      disassociateRepositoriesOperation(),
    ),
    /** Retrieves an authorization token. An authorization token represents your IAM authentication credentials. You can use it to access any Amazon ECR registry that your IAM principal has access to. The authorization token is valid for 12 hours. This API requires the ecr-public:GetAuthorizationToken and sts:GetServiceBearerToken permissions. */
    getAuthorizationToken: bindOperation(getAuthorizationTokenOperation()),
    /** Returns a URL that you can use to download a publisher report as a compressed CSV file. You can download only reports for your own account. Use ListPublisherReports to get the report IDs. */
    getDownloadUrlForPublisherReport: bindOperation(
      getDownloadUrlForPublisherReportOperation(),
    ),
    /** Retrieves the catalog data that's associated with a premium repository. */
    getPremiumRepositoryCatalogData: bindOperation(
      getPremiumRepositoryCatalogDataOperation(),
    ),
    /** Retrieves the repository policy for the specified premium repository. */
    getPremiumRepositoryPolicy: bindOperation(
      getPremiumRepositoryPolicyOperation(),
    ),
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
    /** Lists the publisher reports for your public registry that were created in the last 365 days. Each report is a compressed CSV file. Reports include images in your premium repositories and in free repositories that are associated with a premium repository. This call returns one page. Use listPublisherReportsPages to read subsequent pages. */
    listPublisherReports: bindOperation(
      listPublisherReportsOperationDefinition,
    ),
    /** List the tags for an Amazon ECR Public resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation()),
    /** Creates or updates the image manifest and tags that are associated with an image. */
    putImage: bindOperation(putImageOperation()),
    /** Updates the catalog data for a premium repository. Fields that you include replace the stored values, and fields that you leave out aren't changed. A premium repository is listed in the Amazon ECR Public Gallery when it's AVAILABLE and at least one of its Amazon Web Services Marketplace products is public. */
    putPremiumRepositoryCatalogData: bindOperation(
      putPremiumRepositoryCatalogDataOperation(),
    ),
    /** Replaces the list of Amazon Web Services Marketplace products for a premium repository. You must specify the full list of products, from one to five. To add a product, include it with the existing products. */
    putPremiumRepositoryProducts: bindOperation(
      putPremiumRepositoryProductsOperation(),
    ),
    /** Create or update the catalog data for a public registry. */
    putRegistryCatalogData: bindOperation(putRegistryCatalogDataOperation()),
    /** Creates or updates the catalog data for a repository in a public registry. */
    putRepositoryCatalogData: bindOperation(
      putRepositoryCatalogDataOperation(),
    ),
    /** Sets the status of an image in a premium repository to ACTIVE or DEPRECATED. When you deprecate an image, Amazon ECR deletes it after the deprecation period ends. You can't use this operation while the repository is in the DRAFT state. */
    setImageStatus: bindOperation(setImageStatusOperation()),
    /** Applies a repository policy to the specified premium repository to control access permissions. For more information, see Amazon ECR repository policies in the Amazon Elastic Container Registry Public User Guide. */
    setPremiumRepositoryPolicy: bindOperation(
      setPremiumRepositoryPolicyOperation(),
    ),
    /** Applies a repository policy to the specified public repository to control access permissions. For more information, see Amazon ECR repository policies in the Amazon Elastic Container Registry Public User Guide. */
    setRepositoryPolicy: bindOperation(setRepositoryPolicyOperation()),
    /** Sets the state of a premium repository. Use the state to control whether the repository is shown in the Amazon ECR Public Gallery. A premium repository is listed in the Amazon ECR Public Gallery when it's AVAILABLE and at least one of its Amazon Web Services Marketplace products is public. */
    setRepositoryState: bindOperation(setRepositoryStateOperation()),
    /** Associates the specified tags to a resource with the specified resourceArn. If existing tags on a resource aren't specified in the request parameters, they aren't changed. When a resource is deleted, the tags associated with that resource are also deleted. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation()),
    /** Deletes specified tags from a resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation()),
    /** Uploads an image layer part to Amazon ECR. */
    uploadLayerPart: bindOperation(uploadLayerPartOperation()),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEntitledImageTagsPages: bindOperationPages(
      describeEntitledImageTagsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEntitledImagesPages: bindOperationPages(
      describeEntitledImagesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeEntitledRepositoriesPages: bindOperationPages(
      describeEntitledRepositoriesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeImageScanFindingsPages: bindOperationPages(
      describeImageScanFindingsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeImageTagsPages: bindOperationPages(
      describeImageTagsOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeImagesPages: bindOperationPages(describeImagesOperationDefinition),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describePremiumRepositoriesPages: bindOperationPages(
      describePremiumRepositoriesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeRegistriesPages: bindOperationPages(
      describeRegistriesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeRepositoriesPages: bindOperationPages(
      describeRepositoriesOperationDefinition,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listPublisherReportsPages: bindOperationPages(
      listPublisherReportsOperationDefinition,
    ),
  };
});
