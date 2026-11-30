import { AwsClient } from "@nomoss/aws";
import { awsJsonRpcEmptyOutput } from "@nomoss/aws/http-operation";
import type { AwsServiceDefinition } from "@nomoss/aws/model";
import * as Fx from "effect";
import { HttpApiSchema } from "effect/http-api";
import {
  BatchCheckLayerAvailabilityRequest,
  BatchCheckLayerAvailabilityResponse,
  BatchDeleteImageRequest,
  BatchDeleteImageResponse,
  BatchGetImageRequest,
  BatchGetImageResponse,
  BatchGetRepositoryScanningConfigurationRequest,
  BatchGetRepositoryScanningConfigurationResponse,
  BlockedByOrganizationPolicyException,
  CompleteLayerUploadRequest,
  CompleteLayerUploadResponse,
  CreatePullThroughCacheRuleRequest,
  CreatePullThroughCacheRuleResponse,
  CreateRepositoryCreationTemplateRequest,
  CreateRepositoryCreationTemplateResponse,
  CreateRepositoryRequest,
  CreateRepositoryResponse,
  DeleteLifecyclePolicyRequest,
  DeleteLifecyclePolicyResponse,
  DeletePullThroughCacheRuleRequest,
  DeletePullThroughCacheRuleResponse,
  DeleteRegistryPolicyRequest,
  DeleteRegistryPolicyResponse,
  DeleteRepositoryCreationTemplateRequest,
  DeleteRepositoryCreationTemplateResponse,
  DeleteRepositoryPolicyRequest,
  DeleteRepositoryPolicyResponse,
  DeleteRepositoryRequest,
  DeleteRepositoryResponse,
  DeleteSigningConfigurationRequest,
  DeleteSigningConfigurationResponse,
  DeregisterPullTimeUpdateExclusionRequest,
  DeregisterPullTimeUpdateExclusionResponse,
  DescribeImageReplicationStatusRequest,
  DescribeImageReplicationStatusResponse,
  DescribeImageScanFindingsRequest,
  DescribeImageScanFindingsResponse,
  DescribeImageSigningStatusRequest,
  DescribeImageSigningStatusResponse,
  DescribeImagesRequest,
  DescribeImagesResponse,
  DescribePullThroughCacheRulesRequest,
  DescribePullThroughCacheRulesResponse,
  DescribeRegistryRequest,
  DescribeRegistryResponse,
  DescribeReplicationBackfillResultsRequest,
  DescribeReplicationBackfillResultsResponse,
  DescribeRepositoriesRequest,
  DescribeRepositoriesResponse,
  DescribeRepositoryCreationTemplatesRequest,
  DescribeRepositoryCreationTemplatesResponse,
  EmptyUploadException,
  ExclusionAlreadyExistsException,
  ExclusionNotFoundException,
  GetAccountSettingRequest,
  GetAccountSettingResponse,
  GetAuthorizationTokenRequest,
  GetAuthorizationTokenResponse,
  GetDownloadUrlForLayerRequest,
  GetDownloadUrlForLayerResponse,
  GetLifecyclePolicyPreviewRequest,
  GetLifecyclePolicyPreviewResponse,
  GetLifecyclePolicyRequest,
  GetLifecyclePolicyResponse,
  GetRegistryPolicyRequest,
  GetRegistryPolicyResponse,
  GetRegistryScanningConfigurationRequest,
  GetRegistryScanningConfigurationResponse,
  GetRepositoryPolicyRequest,
  GetRepositoryPolicyResponse,
  GetSigningConfigurationRequest,
  GetSigningConfigurationResponse,
  ImageAlreadyExistsException,
  ImageArchivedException,
  ImageDigestDoesNotMatchException,
  ImageNotFoundException,
  ImageStorageClassUpdateNotSupportedException,
  ImageTagAlreadyExistsException,
  InitiateLayerUploadRequest,
  InitiateLayerUploadResponse,
  InvalidLayerException,
  InvalidLayerPartException,
  InvalidParameterException,
  InvalidTagParameterException,
  KmsException,
  LayerAlreadyExistsException,
  LayerInaccessibleException,
  LayerPartTooSmallException,
  LayersNotFoundException,
  LifecyclePolicyNotFoundException,
  LifecyclePolicyPreviewInProgressException,
  LifecyclePolicyPreviewNotFoundException,
  LimitExceededException,
  ListImageReferrersRequest,
  ListImageReferrersResponse,
  ListImagesRequest,
  ListImagesResponse,
  ListPullTimeUpdateExclusionsRequest,
  ListPullTimeUpdateExclusionsResponse,
  ListReplicationBackfillsRequest,
  ListReplicationBackfillsResponse,
  ListTagsForResourceRequest,
  ListTagsForResourceResponse,
  PullThroughCacheRuleAlreadyExistsException,
  PullThroughCacheRuleNotFoundException,
  PutAccountSettingRequest,
  PutAccountSettingResponse,
  PutImageRequest,
  PutImageResponse,
  PutImageScanningConfigurationRequest,
  PutImageScanningConfigurationResponse,
  PutImageTagMutabilityRequest,
  PutImageTagMutabilityResponse,
  PutLifecyclePolicyRequest,
  PutLifecyclePolicyResponse,
  PutRegistryPolicyRequest,
  PutRegistryPolicyResponse,
  PutRegistryScanningConfigurationRequest,
  PutRegistryScanningConfigurationResponse,
  PutReplicationConfigurationRequest,
  PutReplicationConfigurationResponse,
  PutSigningConfigurationRequest,
  PutSigningConfigurationResponse,
  ReferencedImagesNotFoundException,
  RegisterPullTimeUpdateExclusionRequest,
  RegisterPullTimeUpdateExclusionResponse,
  RegistryPolicyNotFoundException,
  ReplicationBackfillInProgressException,
  ReplicationBackfillInvalidStatusException,
  ReplicationBackfillNotFoundException,
  RepositoryAlreadyExistsException,
  RepositoryNotEmptyException,
  RepositoryNotFoundException,
  RepositoryPolicyNotFoundException,
  ScanNotFoundException,
  SecretNotFoundException,
  ServerException,
  SetRepositoryPolicyRequest,
  SetRepositoryPolicyResponse,
  SigningConfigurationNotFoundException,
  StartImageScanRequest,
  StartImageScanResponse,
  StartLifecyclePolicyPreviewRequest,
  StartLifecyclePolicyPreviewResponse,
  StartReplicationBackfillRequest,
  StartReplicationBackfillResponse,
  StopReplicationBackfillRequest,
  StopReplicationBackfillResponse,
  TagResourceRequest,
  TemplateAlreadyExistsException,
  TemplateNotFoundException,
  TooManyTagsException,
  UnableToAccessSecretException,
  UnableToDecryptSecretValueException,
  UnableToGetUpstreamImageException,
  UnableToGetUpstreamLayerException,
  UnableToListUpstreamImageReferrersException,
  UnsupportedImageTypeException,
  UnsupportedUpstreamRegistryException,
  UntagResourceRequest,
  UpdateImageStorageClassRequest,
  UpdateImageStorageClassResponse,
  UpdatePullThroughCacheRuleRequest,
  UpdatePullThroughCacheRuleResponse,
  UpdateRepositoryCreationTemplateRequest,
  UpdateRepositoryCreationTemplateResponse,
  UploadLayerPartRequest,
  UploadLayerPartResponse,
  UploadNotFoundException,
  ValidatePullThroughCacheRuleRequest,
  ValidatePullThroughCacheRuleResponse,
  ValidationException,
} from "./schemas.js";

export const ecrService: AwsServiceDefinition = {
  service: "com.amazonaws.ecr#AmazonEC2ContainerRegistry_V20150921",
  version: "2015-09-21",
  protocol: "awsJson1_1",
  signingName: "ecr",
  routes: {
    standard: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.ecr.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.ecr.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.ecr.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.ecr.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.ecr.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.ecr.{region}.amazonaws.eu",
      },
    ],
    fips: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://api.ecr-fips.{region}.amazonaws.com",
      },
      {
        locations: ["aws-cn"],
        url: "https://api.ecr-fips.{region}.amazonaws.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://api.ecr-fips.{region}.c2s.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://api.ecr-fips.{region}.sc2s.sgov.gov",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://api.ecr-fips.{region}.csp.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://api.ecr-fips.{region}.amazonaws.eu",
      },
    ],
    dualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ecr.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ecr.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ecr.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ecr.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ecr.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ecr.{region}.api.amazonwebservices.eu",
      },
    ],
    fipsDualStack: [
      {
        locations: ["aws", "aws-us-gov"],
        url: "https://ecr-fips.{region}.api.aws",
      },
      {
        locations: ["aws-cn"],
        url: "https://ecr-fips.{region}.api.amazonwebservices.com.cn",
      },
      {
        locations: ["aws-iso"],
        url: "https://ecr-fips.{region}.api.aws.ic.gov",
      },
      {
        locations: ["aws-iso-b"],
        url: "https://ecr-fips.{region}.api.aws.scloud",
      },
      {
        locations: ["aws-iso-f"],
        url: "https://ecr-fips.{region}.api.aws.hci.ic.gov",
      },
      {
        locations: ["aws-eusc"],
        url: "https://ecr-fips.{region}.api.amazonwebservices.eu",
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

const ecrErrors = {
  InvalidParameterException: {
    name: "InvalidParameterException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidParameterException,
  },
  RepositoryNotFoundException: {
    name: "RepositoryNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: RepositoryNotFoundException,
  },
  ServerException: {
    name: "ServerException",
    fault: "server",
    httpStatus: 500,
    retryable: null,
    schema: ServerException,
  },
  LimitExceededException: {
    name: "LimitExceededException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LimitExceededException,
  },
  UnableToGetUpstreamImageException: {
    name: "UnableToGetUpstreamImageException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnableToGetUpstreamImageException,
  },
  ValidationException: {
    name: "ValidationException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ValidationException,
  },
  EmptyUploadException: {
    name: "EmptyUploadException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: EmptyUploadException,
  },
  InvalidLayerException: {
    name: "InvalidLayerException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidLayerException,
  },
  KmsException: {
    name: "KmsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: KmsException,
  },
  LayerAlreadyExistsException: {
    name: "LayerAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LayerAlreadyExistsException,
  },
  LayerPartTooSmallException: {
    name: "LayerPartTooSmallException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LayerPartTooSmallException,
  },
  UploadNotFoundException: {
    name: "UploadNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UploadNotFoundException,
  },
  PullThroughCacheRuleAlreadyExistsException: {
    name: "PullThroughCacheRuleAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PullThroughCacheRuleAlreadyExistsException,
  },
  SecretNotFoundException: {
    name: "SecretNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: SecretNotFoundException,
  },
  UnableToAccessSecretException: {
    name: "UnableToAccessSecretException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnableToAccessSecretException,
  },
  UnableToDecryptSecretValueException: {
    name: "UnableToDecryptSecretValueException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnableToDecryptSecretValueException,
  },
  UnsupportedUpstreamRegistryException: {
    name: "UnsupportedUpstreamRegistryException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnsupportedUpstreamRegistryException,
  },
  InvalidTagParameterException: {
    name: "InvalidTagParameterException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidTagParameterException,
  },
  RepositoryAlreadyExistsException: {
    name: "RepositoryAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: RepositoryAlreadyExistsException,
  },
  TooManyTagsException: {
    name: "TooManyTagsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TooManyTagsException,
  },
  TemplateAlreadyExistsException: {
    name: "TemplateAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TemplateAlreadyExistsException,
  },
  LifecyclePolicyNotFoundException: {
    name: "LifecyclePolicyNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LifecyclePolicyNotFoundException,
  },
  PullThroughCacheRuleNotFoundException: {
    name: "PullThroughCacheRuleNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: PullThroughCacheRuleNotFoundException,
  },
  RegistryPolicyNotFoundException: {
    name: "RegistryPolicyNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: RegistryPolicyNotFoundException,
  },
  RepositoryNotEmptyException: {
    name: "RepositoryNotEmptyException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: RepositoryNotEmptyException,
  },
  TemplateNotFoundException: {
    name: "TemplateNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: TemplateNotFoundException,
  },
  RepositoryPolicyNotFoundException: {
    name: "RepositoryPolicyNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: RepositoryPolicyNotFoundException,
  },
  SigningConfigurationNotFoundException: {
    name: "SigningConfigurationNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: SigningConfigurationNotFoundException,
  },
  ExclusionNotFoundException: {
    name: "ExclusionNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExclusionNotFoundException,
  },
  ImageNotFoundException: {
    name: "ImageNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ImageNotFoundException,
  },
  ScanNotFoundException: {
    name: "ScanNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ScanNotFoundException,
  },
  ReplicationBackfillNotFoundException: {
    name: "ReplicationBackfillNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ReplicationBackfillNotFoundException,
  },
  LayerInaccessibleException: {
    name: "LayerInaccessibleException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LayerInaccessibleException,
  },
  LayersNotFoundException: {
    name: "LayersNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LayersNotFoundException,
  },
  UnableToGetUpstreamLayerException: {
    name: "UnableToGetUpstreamLayerException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnableToGetUpstreamLayerException,
  },
  LifecyclePolicyPreviewNotFoundException: {
    name: "LifecyclePolicyPreviewNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LifecyclePolicyPreviewNotFoundException,
  },
  UnableToListUpstreamImageReferrersException: {
    name: "UnableToListUpstreamImageReferrersException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnableToListUpstreamImageReferrersException,
  },
  ImageAlreadyExistsException: {
    name: "ImageAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ImageAlreadyExistsException,
  },
  ImageDigestDoesNotMatchException: {
    name: "ImageDigestDoesNotMatchException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ImageDigestDoesNotMatchException,
  },
  ImageTagAlreadyExistsException: {
    name: "ImageTagAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ImageTagAlreadyExistsException,
  },
  ReferencedImagesNotFoundException: {
    name: "ReferencedImagesNotFoundException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ReferencedImagesNotFoundException,
  },
  BlockedByOrganizationPolicyException: {
    name: "BlockedByOrganizationPolicyException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: BlockedByOrganizationPolicyException,
  },
  ExclusionAlreadyExistsException: {
    name: "ExclusionAlreadyExistsException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ExclusionAlreadyExistsException,
  },
  ImageArchivedException: {
    name: "ImageArchivedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ImageArchivedException,
  },
  UnsupportedImageTypeException: {
    name: "UnsupportedImageTypeException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: UnsupportedImageTypeException,
  },
  LifecyclePolicyPreviewInProgressException: {
    name: "LifecyclePolicyPreviewInProgressException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: LifecyclePolicyPreviewInProgressException,
  },
  ReplicationBackfillInProgressException: {
    name: "ReplicationBackfillInProgressException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ReplicationBackfillInProgressException,
  },
  ReplicationBackfillInvalidStatusException: {
    name: "ReplicationBackfillInvalidStatusException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ReplicationBackfillInvalidStatusException,
  },
  ImageStorageClassUpdateNotSupportedException: {
    name: "ImageStorageClassUpdateNotSupportedException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: ImageStorageClassUpdateNotSupportedException,
  },
  InvalidLayerPartException: {
    name: "InvalidLayerPartException",
    fault: "client",
    httpStatus: 400,
    retryable: null,
    schema: InvalidLayerPartException,
  },
};

const batchCheckLayerAvailabilityOperation = {
  name: "BatchCheckLayerAvailability",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.BatchCheckLayerAvailability",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchCheckLayerAvailabilityRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchCheckLayerAvailabilityRequest,
  output: BatchCheckLayerAvailabilityResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ServerException,
  ],
} as const;

const batchDeleteImageOperation = {
  name: "BatchDeleteImage",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchDeleteImageRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchDeleteImageRequest,
  output: BatchDeleteImageResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ServerException,
  ],
} as const;

const batchGetImageOperation = {
  name: "BatchGetImage",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.BatchGetImage",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetImageRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchGetImageRequest,
  output: BatchGetImageResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.LimitExceededException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.UnableToGetUpstreamImageException,
    ecrErrors.ServerException,
  ],
} as const;

const batchGetRepositoryScanningConfigurationOperation = {
  name: "BatchGetRepositoryScanningConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.BatchGetRepositoryScanningConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: BatchGetRepositoryScanningConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: BatchGetRepositoryScanningConfigurationRequest,
  output: BatchGetRepositoryScanningConfigurationResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const completeLayerUploadOperation = {
  name: "CompleteLayerUpload",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CompleteLayerUploadRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CompleteLayerUploadRequest,
  output: CompleteLayerUploadResponse,
  errors: [
    ecrErrors.EmptyUploadException,
    ecrErrors.InvalidLayerException,
    ecrErrors.InvalidParameterException,
    ecrErrors.KmsException,
    ecrErrors.LayerAlreadyExistsException,
    ecrErrors.LayerPartTooSmallException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.UploadNotFoundException,
    ecrErrors.ServerException,
  ],
} as const;

const createPullThroughCacheRuleOperation = {
  name: "CreatePullThroughCacheRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreatePullThroughCacheRuleRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreatePullThroughCacheRuleRequest,
  output: CreatePullThroughCacheRuleResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.LimitExceededException,
    ecrErrors.PullThroughCacheRuleAlreadyExistsException,
    ecrErrors.SecretNotFoundException,
    ecrErrors.UnableToAccessSecretException,
    ecrErrors.UnableToDecryptSecretValueException,
    ecrErrors.UnsupportedUpstreamRegistryException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const createRepositoryOperation = {
  name: "CreateRepository",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.CreateRepository",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateRepositoryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateRepositoryRequest,
  output: CreateRepositoryResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.InvalidTagParameterException,
    ecrErrors.KmsException,
    ecrErrors.LimitExceededException,
    ecrErrors.RepositoryAlreadyExistsException,
    ecrErrors.TooManyTagsException,
    ecrErrors.ServerException,
  ],
} as const;

const createRepositoryCreationTemplateOperation = {
  name: "CreateRepositoryCreationTemplate",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.CreateRepositoryCreationTemplate",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: CreateRepositoryCreationTemplateRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: CreateRepositoryCreationTemplateRequest,
  output: CreateRepositoryCreationTemplateResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.LimitExceededException,
    ecrErrors.TemplateAlreadyExistsException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const deleteLifecyclePolicyOperation = {
  name: "DeleteLifecyclePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteLifecyclePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteLifecyclePolicyRequest,
  output: DeleteLifecyclePolicyResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.LifecyclePolicyNotFoundException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const deletePullThroughCacheRuleOperation = {
  name: "DeletePullThroughCacheRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeletePullThroughCacheRuleRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeletePullThroughCacheRuleRequest,
  output: DeletePullThroughCacheRuleResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.PullThroughCacheRuleNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const deleteRegistryPolicyOperation = {
  name: "DeleteRegistryPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.DeleteRegistryPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteRegistryPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteRegistryPolicyRequest,
  output: DeleteRegistryPolicyResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.RegistryPolicyNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const deleteRepositoryOperation = {
  name: "DeleteRepository",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.DeleteRepository",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteRepositoryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteRepositoryRequest,
  output: DeleteRepositoryResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.KmsException,
    ecrErrors.RepositoryNotEmptyException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ServerException,
  ],
} as const;

const deleteRepositoryCreationTemplateOperation = {
  name: "DeleteRepositoryCreationTemplate",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryCreationTemplate",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteRepositoryCreationTemplateRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteRepositoryCreationTemplateRequest,
  output: DeleteRepositoryCreationTemplateResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.TemplateNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const deleteRepositoryPolicyOperation = {
  name: "DeleteRepositoryPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteRepositoryPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteRepositoryPolicyRequest,
  output: DeleteRepositoryPolicyResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.RepositoryPolicyNotFoundException,
    ecrErrors.ServerException,
  ],
} as const;

const deleteSigningConfigurationOperation = {
  name: "DeleteSigningConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.DeleteSigningConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeleteSigningConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeleteSigningConfigurationRequest,
  output: DeleteSigningConfigurationResponse,
  errors: [
    ecrErrors.SigningConfigurationNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const deregisterPullTimeUpdateExclusionOperation = {
  name: "DeregisterPullTimeUpdateExclusion",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.DeregisterPullTimeUpdateExclusion",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DeregisterPullTimeUpdateExclusionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DeregisterPullTimeUpdateExclusionRequest,
  output: DeregisterPullTimeUpdateExclusionResponse,
  errors: [
    ecrErrors.ExclusionNotFoundException,
    ecrErrors.InvalidParameterException,
    ecrErrors.LimitExceededException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const describeImageReplicationStatusOperation = {
  name: "DescribeImageReplicationStatus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.DescribeImageReplicationStatus",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeImageReplicationStatusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeImageReplicationStatusRequest,
  output: DescribeImageReplicationStatusResponse,
  errors: [
    ecrErrors.ImageNotFoundException,
    ecrErrors.InvalidParameterException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const describeImageScanFindingsOperation = {
  name: "DescribeImageScanFindings",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.DescribeImageScanFindings",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: DescribeImageScanFindingsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeImageScanFindingsRequest,
  output: DescribeImageScanFindingsResponse,
  errors: [
    ecrErrors.ImageNotFoundException,
    ecrErrors.InvalidParameterException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ScanNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const describeImageSigningStatusOperation = {
  name: "DescribeImageSigningStatus",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.DescribeImageSigningStatus",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeImageSigningStatusRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeImageSigningStatusRequest,
  output: DescribeImageSigningStatusResponse,
  errors: [
    ecrErrors.ImageNotFoundException,
    ecrErrors.InvalidParameterException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const describeImagesOperation = {
  name: "DescribeImages",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.DescribeImages",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "imageDetails",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: DescribeImagesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeImagesRequest,
  output: DescribeImagesResponse,
  errors: [
    ecrErrors.ImageNotFoundException,
    ecrErrors.InvalidParameterException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ServerException,
  ],
} as const;

const describePullThroughCacheRulesOperation = {
  name: "DescribePullThroughCacheRules",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.DescribePullThroughCacheRules",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "pullThroughCacheRules",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: DescribePullThroughCacheRulesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribePullThroughCacheRulesRequest,
  output: DescribePullThroughCacheRulesResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.PullThroughCacheRuleNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const describeRegistryOperation = {
  name: "DescribeRegistry",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.DescribeRegistry",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: DescribeRegistryRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeRegistryRequest,
  output: DescribeRegistryResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const describeReplicationBackfillResultsOperation = {
  name: "DescribeReplicationBackfillResults",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.DescribeReplicationBackfillResults",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "results",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: DescribeReplicationBackfillResultsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeReplicationBackfillResultsRequest,
  output: DescribeReplicationBackfillResultsResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.ReplicationBackfillNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const describeRepositoriesOperation = {
  name: "DescribeRepositories",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.DescribeRepositories",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "repositories",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: DescribeRepositoriesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeRepositoriesRequest,
  output: DescribeRepositoriesResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ServerException,
  ],
} as const;

const describeRepositoryCreationTemplatesOperation = {
  name: "DescribeRepositoryCreationTemplates",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.DescribeRepositoryCreationTemplates",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "repositoryCreationTemplates",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: DescribeRepositoryCreationTemplatesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: DescribeRepositoryCreationTemplatesRequest,
  output: DescribeRepositoryCreationTemplatesResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const getAccountSettingOperation = {
  name: "GetAccountSetting",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.GetAccountSetting",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetAccountSettingRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetAccountSettingRequest,
  output: GetAccountSettingResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const getAuthorizationTokenOperation = {
  name: "GetAuthorizationToken",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.GetAuthorizationToken",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetAuthorizationTokenRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetAuthorizationTokenRequest,
  output: GetAuthorizationTokenResponse,
  errors: [ecrErrors.InvalidParameterException, ecrErrors.ServerException],
} as const;

const getDownloadUrlForLayerOperation = {
  name: "GetDownloadUrlForLayer",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetDownloadUrlForLayerRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetDownloadUrlForLayerRequest,
  output: GetDownloadUrlForLayerResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.LayerInaccessibleException,
    ecrErrors.LayersNotFoundException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.UnableToGetUpstreamLayerException,
    ecrErrors.ServerException,
  ],
} as const;

const getLifecyclePolicyOperation = {
  name: "GetLifecyclePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetLifecyclePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetLifecyclePolicyRequest,
  output: GetLifecyclePolicyResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.LifecyclePolicyNotFoundException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const getLifecyclePolicyPreviewOperation = {
  name: "GetLifecyclePolicyPreview",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicyPreview",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "previewResults",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: GetLifecyclePolicyPreviewRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetLifecyclePolicyPreviewRequest,
  output: GetLifecyclePolicyPreviewResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.LifecyclePolicyPreviewNotFoundException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const getRegistryPolicyOperation = {
  name: "GetRegistryPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.GetRegistryPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetRegistryPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetRegistryPolicyRequest,
  output: GetRegistryPolicyResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.RegistryPolicyNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const getRegistryScanningConfigurationOperation = {
  name: "GetRegistryScanningConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.GetRegistryScanningConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetRegistryScanningConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetRegistryScanningConfigurationRequest,
  output: GetRegistryScanningConfigurationResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const getRepositoryPolicyOperation = {
  name: "GetRepositoryPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetRepositoryPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetRepositoryPolicyRequest,
  output: GetRepositoryPolicyResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.RepositoryPolicyNotFoundException,
    ecrErrors.ServerException,
  ],
} as const;

const getSigningConfigurationOperation = {
  name: "GetSigningConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.GetSigningConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: GetSigningConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: GetSigningConfigurationRequest,
  output: GetSigningConfigurationResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.SigningConfigurationNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const initiateLayerUploadOperation = {
  name: "InitiateLayerUpload",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: InitiateLayerUploadRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: InitiateLayerUploadRequest,
  output: InitiateLayerUploadResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.KmsException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ServerException,
  ],
} as const;

const listImageReferrersOperation = {
  name: "ListImageReferrers",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.ListImageReferrers",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListImageReferrersRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListImageReferrersRequest,
  output: ListImageReferrersResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.UnableToListUpstreamImageReferrersException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const listImagesOperation = {
  name: "ListImages",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.ListImages",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "imageIds",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListImagesRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListImagesRequest,
  output: ListImagesResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ServerException,
  ],
} as const;

const listPullTimeUpdateExclusionsOperation = {
  name: "ListPullTimeUpdateExclusions",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.ListPullTimeUpdateExclusions",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListPullTimeUpdateExclusionsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListPullTimeUpdateExclusionsRequest,
  output: ListPullTimeUpdateExclusionsResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.LimitExceededException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const listReplicationBackfillsOperation = {
  name: "ListReplicationBackfills",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.ListReplicationBackfills",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {
    inputToken: "nextToken",
    outputToken: "nextToken",
    items: "backfills",
    pageSize: "maxResults",
  },
  requestFields: {
    payload: ListReplicationBackfillsRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListReplicationBackfillsRequest,
  output: ListReplicationBackfillsResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const listTagsForResourceOperation = {
  name: "ListTagsForResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.ListTagsForResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ListTagsForResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ListTagsForResourceRequest,
  output: ListTagsForResourceResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ServerException,
  ],
} as const;

const putAccountSettingOperation = {
  name: "PutAccountSetting",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.PutAccountSetting",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutAccountSettingRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutAccountSettingRequest,
  output: PutAccountSettingResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.LimitExceededException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const putImageOperation = {
  name: "PutImage",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.PutImage",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutImageRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutImageRequest,
  output: PutImageResponse,
  errors: [
    ecrErrors.ImageAlreadyExistsException,
    ecrErrors.ImageDigestDoesNotMatchException,
    ecrErrors.ImageTagAlreadyExistsException,
    ecrErrors.InvalidParameterException,
    ecrErrors.KmsException,
    ecrErrors.LayersNotFoundException,
    ecrErrors.LimitExceededException,
    ecrErrors.ReferencedImagesNotFoundException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ServerException,
  ],
} as const;

const putImageScanningConfigurationOperation = {
  name: "PutImageScanningConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.PutImageScanningConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutImageScanningConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutImageScanningConfigurationRequest,
  output: PutImageScanningConfigurationResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const putImageTagMutabilityOperation = {
  name: "PutImageTagMutability",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutImageTagMutabilityRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutImageTagMutabilityRequest,
  output: PutImageTagMutabilityResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ServerException,
  ],
} as const;

const putLifecyclePolicyOperation = {
  name: "PutLifecyclePolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutLifecyclePolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutLifecyclePolicyRequest,
  output: PutLifecyclePolicyResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const putRegistryPolicyOperation = {
  name: "PutRegistryPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.PutRegistryPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutRegistryPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutRegistryPolicyRequest,
  output: PutRegistryPolicyResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const putRegistryScanningConfigurationOperation = {
  name: "PutRegistryScanningConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.PutRegistryScanningConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutRegistryScanningConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutRegistryScanningConfigurationRequest,
  output: PutRegistryScanningConfigurationResponse,
  errors: [
    ecrErrors.BlockedByOrganizationPolicyException,
    ecrErrors.InvalidParameterException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const putReplicationConfigurationOperation = {
  name: "PutReplicationConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.PutReplicationConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutReplicationConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutReplicationConfigurationRequest,
  output: PutReplicationConfigurationResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const putSigningConfigurationOperation = {
  name: "PutSigningConfiguration",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.PutSigningConfiguration",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: PutSigningConfigurationRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: PutSigningConfigurationRequest,
  output: PutSigningConfigurationResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const registerPullTimeUpdateExclusionOperation = {
  name: "RegisterPullTimeUpdateExclusion",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.RegisterPullTimeUpdateExclusion",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: RegisterPullTimeUpdateExclusionRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: RegisterPullTimeUpdateExclusionRequest,
  output: RegisterPullTimeUpdateExclusionResponse,
  errors: [
    ecrErrors.ExclusionAlreadyExistsException,
    ecrErrors.InvalidParameterException,
    ecrErrors.LimitExceededException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const setRepositoryPolicyOperation = {
  name: "SetRepositoryPolicy",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.SetRepositoryPolicy",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: SetRepositoryPolicyRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: SetRepositoryPolicyRequest,
  output: SetRepositoryPolicyResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ServerException,
  ],
} as const;

const startImageScanOperation = {
  name: "StartImageScan",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.StartImageScan",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartImageScanRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartImageScanRequest,
  output: StartImageScanResponse,
  errors: [
    ecrErrors.ImageArchivedException,
    ecrErrors.ImageNotFoundException,
    ecrErrors.InvalidParameterException,
    ecrErrors.LimitExceededException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.UnsupportedImageTypeException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const startLifecyclePolicyPreviewOperation = {
  name: "StartLifecyclePolicyPreview",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartLifecyclePolicyPreviewRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartLifecyclePolicyPreviewRequest,
  output: StartLifecyclePolicyPreviewResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.LifecyclePolicyNotFoundException,
    ecrErrors.LifecyclePolicyPreviewInProgressException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const startReplicationBackfillOperation = {
  name: "StartReplicationBackfill",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.StartReplicationBackfill",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StartReplicationBackfillRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StartReplicationBackfillRequest,
  output: StartReplicationBackfillResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.LimitExceededException,
    ecrErrors.ReplicationBackfillInProgressException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const stopReplicationBackfillOperation = {
  name: "StopReplicationBackfill",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.StopReplicationBackfill",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: StopReplicationBackfillRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: StopReplicationBackfillRequest,
  output: StopReplicationBackfillResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.ReplicationBackfillInvalidStatusException,
    ecrErrors.ReplicationBackfillNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const tagResourceOperation = {
  name: "TagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.TagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: TagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: TagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.InvalidTagParameterException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.TooManyTagsException,
    ecrErrors.ServerException,
  ],
} as const;

const untagResourceOperation = {
  name: "UntagResource",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.UntagResource",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UntagResourceRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UntagResourceRequest,
  output: awsJsonRpcEmptyOutput("application/x-amz-json-1.1"),
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.InvalidTagParameterException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.TooManyTagsException,
    ecrErrors.ServerException,
  ],
} as const;

const updateImageStorageClassOperation = {
  name: "UpdateImageStorageClass",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.UpdateImageStorageClass",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateImageStorageClassRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateImageStorageClassRequest,
  output: UpdateImageStorageClassResponse,
  errors: [
    ecrErrors.ImageNotFoundException,
    ecrErrors.ImageStorageClassUpdateNotSupportedException,
    ecrErrors.InvalidParameterException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const updatePullThroughCacheRuleOperation = {
  name: "UpdatePullThroughCacheRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.UpdatePullThroughCacheRule",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdatePullThroughCacheRuleRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdatePullThroughCacheRuleRequest,
  output: UpdatePullThroughCacheRuleResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.PullThroughCacheRuleNotFoundException,
    ecrErrors.SecretNotFoundException,
    ecrErrors.UnableToAccessSecretException,
    ecrErrors.UnableToDecryptSecretValueException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const updateRepositoryCreationTemplateOperation = {
  name: "UpdateRepositoryCreationTemplate",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.UpdateRepositoryCreationTemplate",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UpdateRepositoryCreationTemplateRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UpdateRepositoryCreationTemplateRequest,
  output: UpdateRepositoryCreationTemplateResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.TemplateNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

const uploadLayerPartOperation = {
  name: "UploadLayerPart",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target": "AmazonEC2ContainerRegistry_V20150921.UploadLayerPart",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: UploadLayerPartRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: UploadLayerPartRequest,
  output: UploadLayerPartResponse,
  errors: [
    ecrErrors.InvalidLayerPartException,
    ecrErrors.InvalidParameterException,
    ecrErrors.KmsException,
    ecrErrors.LimitExceededException,
    ecrErrors.RepositoryNotFoundException,
    ecrErrors.UploadNotFoundException,
    ecrErrors.ServerException,
  ],
} as const;

const validatePullThroughCacheRuleOperation = {
  name: "ValidatePullThroughCacheRule",
  method: "POST",
  path: "/",
  headers: {
    "x-amz-target":
      "AmazonEC2ContainerRegistry_V20150921.ValidatePullThroughCacheRule",
    "content-type": "application/x-amz-json-1.1",
  },
  idempotencyTokens: [],
  pagination: {},
  requestFields: {
    payload: ValidatePullThroughCacheRuleRequest.pipe(
      HttpApiSchema.asJson({
        contentType: "application/x-amz-json-1.1",
      }),
    ),
  },
  input: ValidatePullThroughCacheRuleRequest,
  output: ValidatePullThroughCacheRuleResponse,
  errors: [
    ecrErrors.InvalidParameterException,
    ecrErrors.PullThroughCacheRuleNotFoundException,
    ecrErrors.ValidationException,
    ecrErrors.ServerException,
  ],
} as const;

/** The makeECRClient Effect binds calls to the AWS region and credentials configured in the caller's runtime. */
export const makeECRClient = Fx.Effect.map(AwsClient, (aws) => {
  const bindOperation = aws.bindOperation(ecrService);
  const bindOperationPages = aws.bindOperationPages(ecrService);
  return {
    /** Checks the availability of one or more image layers in a repository. */
    batchCheckLayerAvailability: bindOperation(
      batchCheckLayerAvailabilityOperation,
    ),
    /** Deletes a list of specified images within a repository. Images are specified with either an imageTag or imageDigest. */
    batchDeleteImage: bindOperation(batchDeleteImageOperation),
    /** Gets detailed information for an image. Images are specified with either an imageTag or imageDigest. */
    batchGetImage: bindOperation(batchGetImageOperation),
    /** Gets the scanning configuration for one or more repositories. */
    batchGetRepositoryScanningConfiguration: bindOperation(
      batchGetRepositoryScanningConfigurationOperation,
    ),
    /** Informs Amazon ECR that the image layer upload has completed for a specified registry, repository name, and upload ID. You can optionally provide a sha256 digest of the image layer for data validation purposes. */
    completeLayerUpload: bindOperation(completeLayerUploadOperation),
    /** Creates a pull through cache rule. A pull through cache rule provides a way to cache images from an upstream registry source in your Amazon ECR private registry. For more information, see Using pull through cache rules in the Amazon Elastic Container Registry User Guide. */
    createPullThroughCacheRule: bindOperation(
      createPullThroughCacheRuleOperation,
    ),
    /** Creates a repository. For more information, see Amazon ECR repositories in the Amazon Elastic Container Registry User Guide. */
    createRepository: bindOperation(createRepositoryOperation),
    /** Creates a repository creation template. This template is used to define the settings for repositories created by Amazon ECR on your behalf. For example, repositories created through pull through cache actions. For more information, see Private repository creation templates in the Amazon Elastic Container Registry User Guide. */
    createRepositoryCreationTemplate: bindOperation(
      createRepositoryCreationTemplateOperation,
    ),
    /** Deletes the lifecycle policy associated with the specified repository. */
    deleteLifecyclePolicy: bindOperation(deleteLifecyclePolicyOperation),
    /** Deletes a pull through cache rule. */
    deletePullThroughCacheRule: bindOperation(
      deletePullThroughCacheRuleOperation,
    ),
    /** Deletes the registry permissions policy. */
    deleteRegistryPolicy: bindOperation(deleteRegistryPolicyOperation),
    /** Deletes a repository. If the repository isn't empty, you must either delete the contents of the repository or use the force option to delete the repository and have Amazon ECR delete all of its contents on your behalf. */
    deleteRepository: bindOperation(deleteRepositoryOperation),
    /** Deletes a repository creation template. */
    deleteRepositoryCreationTemplate: bindOperation(
      deleteRepositoryCreationTemplateOperation,
    ),
    /** Deletes the repository policy associated with the specified repository. */
    deleteRepositoryPolicy: bindOperation(deleteRepositoryPolicyOperation),
    /** Deletes the registry's signing configuration. Images pushed after deletion of the signing configuration will no longer be automatically signed. */
    deleteSigningConfiguration: bindOperation(
      deleteSigningConfigurationOperation,
    ),
    /** Removes a principal from the pull time update exclusion list for a registry. Once removed, Amazon ECR will resume updating the pull time if the specified principal pulls an image. */
    deregisterPullTimeUpdateExclusion: bindOperation(
      deregisterPullTimeUpdateExclusionOperation,
    ),
    /** Returns the replication status for a specified image. */
    describeImageReplicationStatus: bindOperation(
      describeImageReplicationStatusOperation,
    ),
    /** Returns the scan findings for the specified image. This call returns one page. Use describeImageScanFindingsPages to read subsequent pages. */
    describeImageScanFindings: bindOperation(
      describeImageScanFindingsOperation,
    ),
    /** Returns the signing status for a specified image. If the image matched signing rules that reference different signing profiles, a status is returned for each profile. */
    describeImageSigningStatus: bindOperation(
      describeImageSigningStatusOperation,
    ),
    /** Returns metadata about the images in a repository. This call returns one page. Use describeImagesPages to read subsequent pages. */
    describeImages: bindOperation(describeImagesOperation),
    /** Returns the pull through cache rules for a registry. This call returns one page. Use describePullThroughCacheRulesPages to read subsequent pages. */
    describePullThroughCacheRules: bindOperation(
      describePullThroughCacheRulesOperation,
    ),
    /** Describes the settings for a registry. The replication configuration for a repository can be created or updated with the PutReplicationConfiguration API action. */
    describeRegistry: bindOperation(describeRegistryOperation),
    /** Returns the status, progress, and per-image results for a replication backfill. The backfill to describe is identified by the replicationBackfillId returned by the StartReplicationBackfill operation. This call returns one page. Use describeReplicationBackfillResultsPages to read subsequent pages. */
    describeReplicationBackfillResults: bindOperation(
      describeReplicationBackfillResultsOperation,
    ),
    /** Describes image repositories in a registry. This call returns one page. Use describeRepositoriesPages to read subsequent pages. */
    describeRepositories: bindOperation(describeRepositoriesOperation),
    /** Returns details about the repository creation templates in a registry. The prefixes request parameter can be used to return the details for a specific repository creation template. This call returns one page. Use describeRepositoryCreationTemplatesPages to read subsequent pages. */
    describeRepositoryCreationTemplates: bindOperation(
      describeRepositoryCreationTemplatesOperation,
    ),
    /** Retrieves the account setting value for the specified setting name. */
    getAccountSetting: bindOperation(getAccountSettingOperation),
    /** Retrieves an authorization token. An authorization token represents your IAM authentication credentials and can be used to access any Amazon ECR registry that your IAM principal has access to. The authorization token is valid for 12 hours. */
    getAuthorizationToken: bindOperation(getAuthorizationTokenOperation),
    /** Retrieves the pre-signed Amazon S3 download URL corresponding to an image layer. You can only get URLs for image layers that are referenced in an image. */
    getDownloadUrlForLayer: bindOperation(getDownloadUrlForLayerOperation),
    /** Retrieves the lifecycle policy for the specified repository. */
    getLifecyclePolicy: bindOperation(getLifecyclePolicyOperation),
    /** Retrieves the results of the lifecycle policy preview request for the specified repository. This call returns one page. Use getLifecyclePolicyPreviewPages to read subsequent pages. */
    getLifecyclePolicyPreview: bindOperation(
      getLifecyclePolicyPreviewOperation,
    ),
    /** Retrieves the permissions policy for a registry. */
    getRegistryPolicy: bindOperation(getRegistryPolicyOperation),
    /** Retrieves the scanning configuration for a registry. */
    getRegistryScanningConfiguration: bindOperation(
      getRegistryScanningConfigurationOperation,
    ),
    /** Retrieves the repository policy for the specified repository. */
    getRepositoryPolicy: bindOperation(getRepositoryPolicyOperation),
    /** Retrieves the registry's signing configuration, which defines rules for automatically signing images using Amazon Web Services Signer. */
    getSigningConfiguration: bindOperation(getSigningConfigurationOperation),
    /** Notifies Amazon ECR that you intend to upload an image layer. */
    initiateLayerUpload: bindOperation(initiateLayerUploadOperation),
    /** Lists the artifacts associated with a specified subject image. */
    listImageReferrers: bindOperation(listImageReferrersOperation),
    /** Lists all the image IDs for the specified repository. This call returns one page. Use listImagesPages to read subsequent pages. */
    listImages: bindOperation(listImagesOperation),
    /** Lists the IAM principals that are excluded from having their image pull times recorded. */
    listPullTimeUpdateExclusions: bindOperation(
      listPullTimeUpdateExclusionsOperation,
    ),
    /** Lists the replication backfills for a registry, including their status and progress. This call returns one page. Use listReplicationBackfillsPages to read subsequent pages. */
    listReplicationBackfills: bindOperation(listReplicationBackfillsOperation),
    /** List the tags for an Amazon ECR resource. */
    listTagsForResource: bindOperation(listTagsForResourceOperation),
    /** Allows you to change the basic scan type version or registry policy scope. */
    putAccountSetting: bindOperation(putAccountSettingOperation),
    /** Creates or updates the image manifest and tags associated with an image. */
    putImage: bindOperation(putImageOperation),
    /** The PutImageScanningConfiguration API is being deprecated, in favor of specifying the image scanning configuration at the registry level. For more information, see PutRegistryScanningConfiguration. */
    putImageScanningConfiguration: bindOperation(
      putImageScanningConfigurationOperation,
    ),
    /** Updates the image tag mutability settings for the specified repository. For more information, see Image tag mutability in the Amazon Elastic Container Registry User Guide. */
    putImageTagMutability: bindOperation(putImageTagMutabilityOperation),
    /** Creates or updates the lifecycle policy for the specified repository. For more information, see Lifecycle policy template. */
    putLifecyclePolicy: bindOperation(putLifecyclePolicyOperation),
    /** Creates or updates the permissions policy for your registry. */
    putRegistryPolicy: bindOperation(putRegistryPolicyOperation),
    /** Creates or updates the scanning configuration for your private registry. */
    putRegistryScanningConfiguration: bindOperation(
      putRegistryScanningConfigurationOperation,
    ),
    /** Creates or updates the replication configuration for a registry. The existing replication configuration for a repository can be retrieved with the DescribeRegistry API action. The first time the PutReplicationConfiguration API is called, a service-linked IAM role is created in your account for the replication process. For more information, see Using service-linked roles for Amazon ECR in the Amazon Elastic Container Registry User Guide. For more information on the custom role for replication, see Creating an IAM role for replication. */
    putReplicationConfiguration: bindOperation(
      putReplicationConfigurationOperation,
    ),
    /** Creates or updates the registry's signing configuration, which defines rules for automatically signing images with Amazon Web Services Signer. */
    putSigningConfiguration: bindOperation(putSigningConfigurationOperation),
    /** Adds an IAM principal to the pull time update exclusion list for a registry. Amazon ECR will not record the pull time if an excluded principal pulls an image. */
    registerPullTimeUpdateExclusion: bindOperation(
      registerPullTimeUpdateExclusionOperation,
    ),
    /** Applies a repository policy to the specified repository to control access permissions. For more information, see Amazon ECR Repository policies in the Amazon Elastic Container Registry User Guide. */
    setRepositoryPolicy: bindOperation(setRepositoryPolicyOperation),
    /** Starts a basic image vulnerability scan. */
    startImageScan: bindOperation(startImageScanOperation),
    /** Starts a preview of a lifecycle policy for the specified repository. This allows you to see the results before associating the lifecycle policy with the repository. */
    startLifecyclePolicyPreview: bindOperation(
      startLifecyclePolicyPreviewOperation,
    ),
    /** Starts a replication backfill for a registry. A replication backfill replicates a registry's existing images that match its replication configuration to the specified destination. Use the DescribeReplicationBackfillResults operation to monitor the progress of a replication backfill, and to retrieve its per-image results after it reaches a terminal status. */
    startReplicationBackfill: bindOperation(startReplicationBackfillOperation),
    /** Stops an in progress replication backfill for a registry. The backfill to stop is identified by the replicationBackfillId returned by the StartReplicationBackfill operation. */
    stopReplicationBackfill: bindOperation(stopReplicationBackfillOperation),
    /** Adds specified tags to a resource with the specified ARN. Existing tags on a resource are not changed if they are not specified in the request parameters. Success means AWS accepted the request. */
    tagResource: bindOperation(tagResourceOperation),
    /** Deletes specified tags from a resource. Success means AWS accepted the request. */
    untagResource: bindOperation(untagResourceOperation),
    /** Transitions an image between storage classes. You can transition images from Amazon ECR standard storage class to Amazon ECR archival storage class for long-term storage, or restore archived images back to Amazon ECR standard. */
    updateImageStorageClass: bindOperation(updateImageStorageClassOperation),
    /** Updates an existing pull through cache rule. */
    updatePullThroughCacheRule: bindOperation(
      updatePullThroughCacheRuleOperation,
    ),
    /** Updates an existing repository creation template. */
    updateRepositoryCreationTemplate: bindOperation(
      updateRepositoryCreationTemplateOperation,
    ),
    /** Uploads an image layer part to Amazon ECR. */
    uploadLayerPart: bindOperation(uploadLayerPartOperation),
    /** Validates an existing pull through cache rule for an upstream registry that requires authentication. This will retrieve the contents of the Amazon Web Services Secrets Manager secret, verify the syntax, and then validate that authentication to the upstream registry is successful. */
    validatePullThroughCacheRule: bindOperation(
      validatePullThroughCacheRuleOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeImageScanFindingsPages: bindOperationPages(
      describeImageScanFindingsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeImagesPages: bindOperationPages(describeImagesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describePullThroughCacheRulesPages: bindOperationPages(
      describePullThroughCacheRulesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeReplicationBackfillResultsPages: bindOperationPages(
      describeReplicationBackfillResultsOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeRepositoriesPages: bindOperationPages(
      describeRepositoriesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    describeRepositoryCreationTemplatesPages: bindOperationPages(
      describeRepositoryCreationTemplatesOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    getLifecyclePolicyPreviewPages: bindOperationPages(
      getLifecyclePolicyPreviewOperation,
    ),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listImagesPages: bindOperationPages(listImagesOperation),
    /** Each stream item contains one page. Stop consuming the stream to skip the remaining requests. */
    listReplicationBackfillsPages: bindOperationPages(
      listReplicationBackfillsOperation,
    ),
  };
});
